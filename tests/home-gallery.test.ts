import test from "node:test";
import assert from "node:assert/strict";
import { shuffleAndSampleGallery, type HomeGalleryItem } from "../lib/gallery.ts";
import {
  buildRandomOrder,
  FALLBACK_CURATED_ANALYSES,
  getCuratedGalleryMemeAnalysis,
  getGalleryMemeAnalysis,
} from "../lib/gallery-memes.ts";

const makePool = (count: number): HomeGalleryItem[] =>
  Array.from({ length: count }, (_, idx) => ({
    id: `${idx}`.padStart(64, "0"),
    createdAt: 1_700_000_000_000 + idx * 1000,
    league: idx % 2 === 0 ? "football" : "badminton",
  }));

test("shuffleAndSampleGallery returns a random subset without mutating input", () => {
  const pool = makePool(25);
  const snapshot = pool.map((item) => item.id);
  let seed = 42;
  const deterministicRandom = () => {
    seed = (seed * 1664525 + 1013904223) % 0x100000000;
    return seed / 0x100000000;
  };

  const sampled = shuffleAndSampleGallery(pool, 16, deterministicRandom);
  assert.equal(sampled.length, 16);
  assert.equal(new Set(sampled.map((item) => item.id)).size, 16);
  assert.deepEqual(
    pool.map((item) => item.id),
    snapshot,
  );
});

test("buildRandomOrder avoids repeating the previous item at cycle boundary", () => {
  for (let avoid = 0; avoid < 8; avoid++) {
    const order = buildRandomOrder(8, avoid, () => 0);
    assert.equal(order.length, 8);
    assert.equal(new Set(order).size, 8);
    assert.notEqual(order[0], avoid);
  }
  assert.deepEqual(buildRandomOrder(0), []);
  assert.deepEqual(buildRandomOrder(1, 0), [0]);
});

test("authenticated commentary and caption take priority over generic league text", () => {
  const item = makePool(1)[0];
  const analysis = {
    title: "比赛瞬间", tags: ["双打"], punchline: "比分追平",
    analysis: "决胜局", verdict: "精彩",
  };
  assert.deepEqual(getGalleryMemeAnalysis({ ...item, analysis }), analysis);
  assert.deepEqual(getGalleryMemeAnalysis({ ...item, analysis, caption: "自定义" }), {
    ...analysis, title: "自定义",
  });
  const unknownFootball = getGalleryMemeAnalysis({
    id: "f".repeat(64),
    createdAt: Date.now(),
    league: "football",
  });
  assert.ok(unknownFootball.title.includes("G超"));

  const unknownBadminton = getGalleryMemeAnalysis({
    id: "e".repeat(64),
    createdAt: Date.now(),
    league: "badminton",
  });
  assert.ok(unknownBadminton.title.includes("GB"));

  const fallbackEntries = Object.entries(FALLBACK_CURATED_ANALYSES);
  assert.equal(fallbackEntries.length, 5);
  for (const [id, entry] of fallbackEntries) {
    assert.match(id, /^[0-9a-f]{64}$/);
    assert.ok(entry.title.length > 0);
    assert.ok(entry.tags.length >= 2);
    assert.ok(entry.punchline.length > 10);
    assert.ok(entry.analysis.length > 10);
    assert.ok(entry.verdict.length > 5);
    assert.deepEqual(
      getCuratedGalleryMemeAnalysis({ id, analysis: undefined }),
      entry,
    );
    assert.deepEqual(
      getGalleryMemeAnalysis({ id, createdAt: Date.now(), league: "football", analysis }),
      analysis,
    );
  }
});
