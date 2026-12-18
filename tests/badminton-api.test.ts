import { test, before, beforeEach, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildSync } from "esbuild";
import { Miniflare } from "miniflare";
import { emptyBadmintonLeague } from "../lib/badminton.ts";
import { GALLERY_MAX_BYTES, type GalleryPage, type GalleryPhoto } from "../lib/gallery.ts";

let runtime: Miniflare;
let serial = 0;
const key = "local-fixture-admin-key-not-for-production";
before(async () => {
  const output = buildSync({
    entryPoints: ["badminton-api/src/index.ts"],
    bundle: true,
    format: "esm",
    platform: "browser",
    write: false,
    target: "es2022",
  }).outputFiles[0].text;
  runtime = new Miniflare({
    workers: [
      {
        name: "gb",
        modules: true,
        script: output,
        compatibilityDate: "2026-05-15",
        d1Databases: { DB: "gb-test-db" },
        serviceBindings: { AUTH_SERVICE: "football-auth" },
        bindings: { ALLOWED_ORIGINS: "https://league.example" },
      },
      {
        name: "football-auth",
        modules: true,
        compatibilityDate: "2026-05-15",
        script: `export default { async fetch(request) {
    if(new URL(request.url).pathname==='/api/auth')return Response.json({ok:true},{status:request.headers.get('Authorization')===${JSON.stringify(`Bearer ${key}`)}?200:401});
    return Response.json({data:{players:[{id:'source-a',name:'Source A',nickname:'A',photo:''},{id:'source-b',name:'Source B',nickname:'B',photo:''}]}});
  }};`,
      },
    ],
  });
  const db = await runtime.getD1Database("DB", "gb");
  await db
    .prepare(
      "CREATE TABLE badminton_league(id TEXT PRIMARY KEY,data TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 0)",
    )
    .run();
  await db
    .prepare(
      "CREATE TABLE league(id TEXT PRIMARY KEY,data TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 0)",
    )
    .run();
  await db
    .prepare("INSERT INTO league VALUES (?,?,?)")
    .bind("main", '{"preserve":"football-data"}', 713)
    .run();
  for (const migration of ["0002_gallery.sql", "0003_gallery_photo_variants.sql", "0004_gallery_privacy.sql", "0005_gallery_samples.sql"]) {
    const sql = await readFile(`badminton-api/migrations/${migration}`, "utf8");
    await db.batch(sql.split(";").map((statement) => statement.trim()).filter(Boolean).map((statement) => db.prepare(statement)));
  }
});
beforeEach(async () => {
  const db = await runtime.getD1Database("DB", "gb");
  await db.prepare("DELETE FROM badminton_league").run();
  await db
    .prepare("INSERT INTO badminton_league VALUES (?,?,0)")
    .bind("main", JSON.stringify(emptyBadmintonLeague()))
    .run();
});
after(async () => {
  await runtime?.dispose();
});
const call = (
  path: string,
  init: NonNullable<Parameters<Miniflare["dispatchFetch"]>[1]> = {},
) => runtime.dispatchFetch(`https://league.example/api/badminton${path}`, init);
test("both galleries reject unauthenticated uploads before reading legacy or multipart bodies", async () => {
  const db = await runtime.getD1Database("DB", "gb");
  const jpeg = await readFile("tests/fixtures/gallery.jpg");
  const origin = "https://league.example";
  const counts = () => db.prepare(
    "SELECT (SELECT COUNT(*) FROM gallery_photos) AS photos, (SELECT COUNT(*) FROM gallery_original_parts) AS parts",
  ).first();
  const before = await counts();
  for (const league of ["football", "badminton"]) {
    const url = `https://league.example/api/gallery/${league}`;
    const preflight = await runtime.dispatchFetch(url, {
      method: "OPTIONS",
      headers: { Origin: origin, "Access-Control-Request-Headers": "authorization" },
    });
    assert.equal(preflight.status, 204);
    assert.match(preflight.headers.get("Access-Control-Allow-Headers") ?? "", /authorization/i);
    for (const type of ["image/jpeg", "multipart/form-data; boundary=test"]) {
      for (const token of ["", "Bearer invalid"]) {
        const headers: Record<string, string> = { Origin: origin, "Content-Type": type };
        if (token) headers.Authorization = token;
        const response = await runtime.dispatchFetch(url, { method: "POST", headers, body: jpeg });
        assert.equal(response.status, 401);
        assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
      }
    }
  }
  assert.deepEqual(await counts(), before);
});
const galleryAuth = { headers: { Authorization: `Bearer ${key}` } };
test("gallery uploads are bounded, idempotent, and separated by league", async () => {
  const db = await runtime.getD1Database("DB", "gb");
  const jpeg = await readFile("tests/fixtures/gallery.jpg");
  const gallery = (path: string, init?: Parameters<Miniflare["dispatchFetch"]>[1]) =>
    runtime.dispatchFetch(`https://league.example/api/gallery/${path}`, init);
  const upload = (league: string, body: Uint8Array = jpeg, origin = "https://league.example") =>
    gallery(league, { method: "POST", headers: { Origin: origin, Authorization: `Bearer ${key}`, "Content-Type": "image/jpeg" }, body });
  const snapshot = await db.prepare("SELECT data,revision FROM badminton_league WHERE id='main'").first();
  assert.equal((await upload("football", jpeg, "https://other.example")).status, 403);
  assert.equal((await upload("football", new Uint8Array(GALLERY_MAX_BYTES + 1))).status, 413);
  assert.equal((await upload("football", new TextEncoder().encode("not a jpeg"))).status, 415);

  const uploads = await Promise.all([upload("football"), upload("football")]);
  assert.deepEqual(uploads.map((response) => response.status).sort(), [200, 201]);
  const photo = (await uploads[0].json()) as GalleryPhoto;
  assert.deepEqual(await uploads[1].json(), photo);
  for (const league of ["football", "badminton"]) {
    for (const suffix of ["", `/${photo.id}`, `/${photo.id}/thumbnail`]) {
      for (const headers of [{}, { Authorization: "Bearer invalid" }]) {
        const denied = await gallery(league + suffix, { headers });
        assert.equal(denied.status, 401);
        assert.match(denied.headers.get("Cache-Control") ?? "", /no-store/);
      }
    }
  }
  const football = (await (await gallery("football", galleryAuth)).json()) as GalleryPage;
  assert.deepEqual(football.photos, [photo]);
  assert.equal((await gallery("football/previews")).status, 404);
  assert.equal((await gallery(`badminton/${photo.id}`, galleryAuth)).status, 404);
  assert.equal((await upload("badminton")).status, 201);
  const stored = await gallery(`football/${photo.id}`, galleryAuth);
  assert.equal(stored.headers.get("Content-Type"), "image/jpeg");
  assert.deepEqual(Buffer.from(await stored.arrayBuffer()), jpeg);

  assert.equal((await gallery(`football/${photo.id}`, { method: "DELETE" })).status, 401);
  const removed = await gallery(`football/${photo.id}`, {
    method: "DELETE", headers: { Authorization: `Bearer ${key}` },
  });
  assert.equal(removed.status, 204);
  assert.equal((await gallery(`football/${photo.id}`, galleryAuth)).status, 404);
  assert.equal((await gallery(`badminton/${photo.id}`, galleryAuth)).status, 200);
  assert.deepEqual(await db.prepare("SELECT data,revision FROM badminton_league WHERE id='main'").first(), snapshot);
  assert.equal(await db.prepare("SELECT revision FROM league WHERE id='main'").first("revision"), 713);
});
test("gallery serves a small thumbnail and reconstructs the exact original on demand", async () => {
  const db = await runtime.getD1Database("DB", "gb");
  const thumbnail = await readFile("tests/fixtures/gallery.jpg");
  const original = await readFile("src/assets/gb-league-logo.png");
  const body = new FormData();
  body.set("thumbnail", new Blob([thumbnail], { type: "image/jpeg" }), "thumb.jpg");
  body.set("original", new Blob([original], { type: "image/png" }), "original.png");
  const album = "https://league.example/api/gallery/football";
  const multipart = new Request(album, { method: "POST", body });
  const encoded = new Uint8Array(await multipart.arrayBuffer());
  const contentType = multipart.headers.get("Content-Type");
  assert(contentType);
  const upload = () => runtime.dispatchFetch(album, {
    method: "POST", headers: { Origin: "https://league.example", Authorization: `Bearer ${key}`, "Content-Type": contentType }, body: encoded,
  });
  const saved = await upload();
  assert.equal(saved.status, 201, await saved.clone().text());
  const photo = (await saved.json()) as GalleryPhoto;
  assert.equal((await upload()).status, 200);
  const previewUrl = `${album}/samples/1`;
  assert.equal((await runtime.dispatchFetch(previewUrl)).status, 404);
  const sample = Uint8Array.from(await readFile("src/assets/g-super-season-3-animation-poster.jpg"));
  await db.prepare("INSERT INTO gallery_public_samples (league, slot, photo_id, jpeg) VALUES ('football', 1, ?, ?)")
    .bind(photo.id, sample.buffer).run();
  const preview = await runtime.dispatchFetch(previewUrl);
  assert.equal(preview.status, 200);
  assert.equal(preview.headers.get("Content-Type"), "image/jpeg");
  assert.equal(preview.headers.get("Cache-Control"), "private, no-store");
  assert.deepEqual(new Uint8Array(await preview.arrayBuffer()), sample);
  assert.equal((await runtime.dispatchFetch(`${album}/samples/${photo.id}`)).status, 404);
  assert.equal((await runtime.dispatchFetch(`${album}/samples/4`)).status, 404);
  assert.equal((await runtime.dispatchFetch(previewUrl.replace("/football/", "/badminton/"))).status, 404);
  assert.equal((await runtime.dispatchFetch(`${album}/${photo.id}`)).status, 401);
  assert.equal((await runtime.dispatchFetch(`${album}/${photo.id}/thumbnail`)).status, 401);
  const analysis = { title: "测试标题", tags: ["测试"], punchline: "一", analysis: "二", verdict: "三" };
  await db.prepare("UPDATE gallery_photo_details SET caption=?,analysis=? WHERE league='football' AND id=?")
    .bind("私密标题", JSON.stringify(analysis), photo.id).run();
  assert.equal((await runtime.dispatchFetch(`${album}/previews`)).status, 404);
  const listing = await runtime.dispatchFetch(album, galleryAuth);
  assert.deepEqual(await listing.json(), { photos: [{ ...photo, caption: "私密标题", analysis }], next: null });
  const small = await runtime.dispatchFetch(`${album}/${photo.id}/thumbnail`, galleryAuth);
  assert.equal(small.headers.get("Content-Type"), "image/jpeg");
  assert.deepEqual(Buffer.from(await small.arrayBuffer()), thumbnail);
  const full = await runtime.dispatchFetch(`${album}/${photo.id}`, galleryAuth);
  for (const response of [listing, small, full]) {
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
  }
  assert.equal(full.headers.get("Content-Type"), "image/png");
  assert.deepEqual(Buffer.from(await full.arrayBuffer()), original);
  assert.equal((await runtime.dispatchFetch(`${album}/${photo.id}`, {
    method: "DELETE", headers: { Authorization: `Bearer ${key}` },
  })).status, 204);
  assert.equal(await db.prepare("SELECT COUNT(*) AS parts FROM gallery_original_parts WHERE id = ?").bind(photo.id).first("parts"), 0);
  assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM gallery_photo_details WHERE id = ?").bind(photo.id).first("n"), 0);
  assert.equal((await runtime.dispatchFetch(previewUrl)).status, 404);
});
const post = (
  type: string,
  id: string,
  data: unknown,
  revision: number,
  actionId = `api-test-${++serial}`,
) =>
  call("/league", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type,
      id,
      data,
      expectedRevision: revision,
      actionId,
    }),
  });
test("GB runtime exposes public data and rejects writes without a valid existing-service administrator", async () => {
  assert.equal((await call("/league")).status, 200);
  assert.equal((await call("/league", { method: "POST" })).status, 401);
  assert.equal(
    (
      await call("/auth", {
        method: "POST",
        headers: { Authorization: "Bearer invalid" },
      })
    ).status,
    401,
  );
  assert.equal(
    (
      await call("/auth", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}` },
      })
    ).status,
    200,
  );
});
test("GB CORS permits the league origin and rejects an unrelated website", async () => {
  const good = await call("/league", {
    method: "OPTIONS",
    headers: { Origin: "https://league.example" },
  });
  assert.equal(good.status, 204);
  assert.equal(
    good.headers.get("Access-Control-Allow-Origin"),
    "https://league.example",
  );
  const bad = await call("/league", {
    headers: { Origin: "https://unapproved.example" },
  });
  assert.equal(bad.status, 403);
  assert.equal(bad.headers.get("Access-Control-Allow-Origin"), null);
});
test("expected revisions prevent lost updates and a retry returns the committed result", async () => {
  const data = { name: "Test player", nickname: "", bio: "", hand: "unknown" },
    requestId = "retry-player-creation";
  const first = await post("player.save", "a", data, 0, requestId);
  assert.equal(first.status, 200);
  assert.equal(((await first.json()) as { revision: number }).revision, 1);
  const retry = await post("player.save", "a", data, 0, requestId);
  assert.equal(retry.status, 200);
  const stale = await post(
    "player.save",
    "b",
    { ...data, name: "Other player" },
    0,
  );
  assert.equal(stale.status, 409);
  const current = (await (await call("/league")).json()) as {
    data: { players: unknown[] };
    revision: number;
  };
  assert.equal(current.revision, 1);
  assert.equal(current.data.players.length, 1);
});
test("import reads identity from the bound authority and refuses client-supplied forged roster objects", async () => {
  const forged = await post(
    "player.import",
    "import",
    { players: [{ id: "forged", name: "Forged" }] },
    0,
  );
  assert.equal(forged.status, 400);
  const absent = await post(
    "player.import",
    "import",
    { ids: ["not-in-source"] },
    0,
  );
  assert.equal(absent.status, 400);
  const good = await post(
    "player.import",
    "import",
    { ids: ["source-a", "source-b"] },
    0,
  );
  assert.equal(good.status, 200);
  const body = (await good.json()) as {
    data: { players: { id: string; name: string }[]; matches: unknown[] };
  };
  assert.deepEqual(
    body.data.players.map((p) => p.name),
    ["Source A", "Source B"],
  );
  assert.equal(body.data.matches.length, 0);
});
test("oversized request bodies are bounded before JSON processing", async () => {
  const response = await post(
    "player.save",
    "a",
    { name: "a".repeat(34000) },
    0,
  );
  assert.equal(response.status, 400);
});
test("GB runtime persists a 16:14 deuce result and rejects 11:10 and a score beyond the first two-point lead", async () => {
  let revision = 0;
  for (const id of ["a", "b", "c", "d"]) {
    const response = await post("player.save", id, {
      name: `Deuce ${id}`, nickname: "", bio: "", hand: "unknown",
    }, revision++);
    assert.equal(response.status, 200);
  }
  const details = {
    mode: "doubles", time: "2026-11-04T19:00:00+08:00", round: "Deuce test",
    homePlayers: ["a", "b"], awayPlayers: ["c", "d"],
    format: { pointsToWin: 11, bestOf: 1, winBy: 2 },
  };
  for (const game of [{ home: 11, away: 10 }, { home: 16, away: 13 }]) {
    const bad = await post("match.result", "m", { ...details, games: [game] }, revision);
    assert.equal(bad.status, 400);
  }
  const good = await post("match.result", "m", {
    ...details, games: [{ home: 16, away: 14 }],
  }, revision);
  assert.equal(good.status, 200);
  const current = (await (await call("/league")).json()) as {
    data: { matches: { status: string; format: { winBy: number }; games: { home: number; away: number }[] }[] };
    revision: number;
  };
  assert.equal(current.revision, revision + 1);
  assert.equal(current.data.matches.length, 1);
  assert.equal(current.data.matches[0].status, "finished");
  assert.equal(current.data.matches[0].format.winBy, 2);
  assert.deepEqual(current.data.matches[0].games, [{ home: 16, away: 14 }]);
});
test("real D1 writes modify only badminton storage and leave table-football records and revision intact", async () => {
  await post(
    "player.save",
    "a",
    { name: "API player", nickname: "", bio: "", hand: "right" },
    0,
  );
  const db = await runtime.getD1Database("DB", "gb");
  assert.deepEqual(
    await db
      .prepare("SELECT data,revision FROM league WHERE id='main'")
      .first(),
    { data: '{"preserve":"football-data"}', revision: 713 },
  );
  assert.equal(
    (await db
      .prepare("SELECT revision FROM badminton_league WHERE id='main'")
      .first<{ revision: number }>())!.revision,
    1,
  );
});
