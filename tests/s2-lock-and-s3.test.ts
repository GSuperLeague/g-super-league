import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Miniflare } from "miniflare";
import {
  analyzeLeague,
  archiveSeasonTwoLeague,
  leagueForSeason,
  matchRatings,
} from "../lib/analytics.ts";
import { countDiscipline } from "../lib/discipline.ts";
import { applyAction, emptyLeague } from "../lib/league.ts";
import type { League } from "../lib/league.ts";
import { DOUBLES_TRUESKILL_POLICY } from "../lib/rating-trueskill-v1.ts";
import {
  CURRENT_SEASON,
  FIRST_WIN_POLICY,
  SEASON_THREE_START,
  SEASON_FOUR_START,
  SEASON_TWO_START,
  inheritRating,
  isSeasonLocked,
  matchSeason,
} from "../lib/seasons.ts";

function fixture(): League {
  let league: League = {
    ...emptyLeague(),
    firstWinPolicy: FIRST_WIN_POLICY,
    doublesRatingPolicy: DOUBLES_TRUESKILL_POLICY,
  };
  for (const id of ["a", "b"]) {
    league = applyAction(league, {
      type: "team.save",
      id,
      data: { name: id, short: id, color: "#365c49", bio: "" },
    });
  }
  for (let i = 1; i <= 4; i++) {
    league = applyAction(league, {
      type: "player.save",
      id: `p${i}`,
      data: {
        name: `p${i}`,
        nickname: "",
        teamIds: ["a", "b"],
        number: i,
        position: "全能型",
        value: 0,
        bio: "",
        photo: "",
        skills: [50, 50, 50, 50, 50, 50],
      },
    });
  }
  return league;
}

function record(league: League, id: string, time: string, homeScore = 7, awayScore = 4) {
  return applyAction(league, {
    type: "match.result",
    id,
    data: {
      homeId: "a",
      awayId: "b",
      homeForwardId: "p1",
      homeDefenderId: "p2",
      awayForwardId: "p3",
      awayDefenderId: "p4",
      time,
      round: id,
      homeScore,
      awayScore,
    },
  });
}

test("season 3 starts on 2026-12-07 Beijing midnight", () => {
  assert.equal(matchSeason("2026-12-06T23:59:59.999+08:00"), "s2");
  assert.equal(matchSeason("2026-12-06T16:00:00Z"), "s3");
  assert.equal(matchSeason(SEASON_THREE_START), "s3");
});

test("archiveSeasonTwoLeague seals S2 writes, preserves S2 final ratings and seeds S3 with TrueSkill", () => {
  let league = record(fixture(), "s2-m1", SEASON_TWO_START, 7, 3);
  league = applyAction(league, {
    type: "match.card.add",
    id: "s2-m1",
    data: { id: "c1", playerId: "p3", color: "yellow" },
  });
  const s2Before = analyzeLeague(leagueForSeason(league, "s2"));

  const sealed = archiveSeasonTwoLeague(league, {
    lockedAt: SEASON_THREE_START,
    sourceRevision: 750,
    sourceCommit: "seal-s2",
  });

  assert.equal(isSeasonLocked("s2", sealed.seasonArchives), true);
  assert.equal(isSeasonLocked("s3", sealed.seasonArchives), false);
  assert.throws(() => archiveSeasonTwoLeague(sealed, {
    lockedAt: SEASON_THREE_START,
    sourceRevision: 751,
    sourceCommit: "dup",
  }), /已经封板/);

  // S2 write protection blocks edits, deletions, new S2 results and card mutations.
  assert.throws(() => record(sealed, "s2-m1", SEASON_TWO_START, 0, 7), /第二赛季已封板/);
  assert.throws(() => record(sealed, "s2-new", "2026-12-03T12:00:00+08:00", 7, 5), /第二赛季已封板/);
  assert.throws(() => applyAction(sealed, { type: "match.delete", id: "s2-m1" }), /第二赛季已封板/);
  assert.throws(
    () =>
      applyAction(sealed, {
        type: "match.card.add",
        id: "s2-m1",
        data: { id: "c2", playerId: "p1", color: "red" },
      }),
    /第二赛季已封板/,
  );

  // S3 inherits 33% of S2 closing ratings + uncertainty and accepts new S3 matches.
  const s3Opening = leagueForSeason(sealed, "s3");
  assert.equal(s3Opening.matches.length, 0);
  for (const p of analyzeLeague(s3Opening).players) {
    const final = s2Before.players.find((x) => x.player.id === p.player.id)!;
    assert.equal(p.overall.games, 0);
    for (const role of ["overall", "forward", "defender"] as const) {
      assert.equal(
        p.rankPoints[role],
        inheritRating(final.rankPoints[role], final.mmr[role]).rankPoints,
      );
    }
  }

  const withS3 = record(sealed, "s3-open", SEASON_THREE_START, 7, 2);
  const s3After = leagueForSeason(withS3, "s3");
  const s3Stats = analyzeLeague(s3After);
  assert.equal(s3Stats.finished.length, 1);
  assert.equal(
    matchRatings(s3After, s3After.matches[0]).players[0].overall.before,
    s3Opening.ratingSeeds!.p1.overall.rankPoints,
  );
  assert.equal(s3Stats.players[0].firstWinPoints.forward, 10);
  assert.equal(s3Stats.players[2].participationPoints, 5);
  assert.ok(s3Stats.players[0].ratingUncertainty!.forward < s3Opening.ratingUncertaintySeeds!.p1.forward);

  // Archived S2 discipline counts are not double-counted in "all".
  assert.deepEqual(
    countDiscipline(withS3, "all").players.map((p) => [p.id, p.yellow]),
    [["p3", 1]],
  );
});

test("D1 migration 0004_s2_archive_lock protects archived S2 rows while allowing S3 writes", async () => {
  const mf = new Miniflare({
    modules: true,
    script: 'export default {fetch(){return new Response("test")}}',
    compatibilityDate: "2026-05-15",
    d1Databases: { DB: "frozen-s2-test" },
  });
  try {
    const db = await mf.getD1Database("DB");
    await db
      .prepare(
        "CREATE TABLE league (id TEXT PRIMARY KEY,data TEXT NOT NULL,revision INTEGER NOT NULL DEFAULT 0)",
      )
      .run();
    const data = {
      matches: [
        { id: "s2", time: "2026-12-03T11:40:33Z", summary: { homeScore: 7, awayScore: 5 } },
        { id: "s3", time: "2026-12-07T04:00:00Z", summary: { homeScore: 7, awayScore: 4 } },
      ],
      seasonArchives: {
        s2: {
          lockedAt: "2026-12-07T00:00:00+08:00",
          finalRatings: { a: 1530 },
        },
      },
    };
    await db
      .prepare("INSERT INTO league VALUES (?,?,0)")
      .bind("main", JSON.stringify(data))
      .run();
    const sql = await readFile(
      new URL("../backend/migrations/0004_s2_archive_lock.sql", import.meta.url),
      "utf8",
    );
    const triggers = sql.match(/CREATE TRIGGER[\s\S]*?END;/g)!;
    assert.equal(triggers.length, 3);
    for (const trigger of triggers) await db.prepare(trigger).run();

    for (const change of [
      "json_set(data,'$.matches[0].summary.homeScore',99)",
      "json_remove(data,'$.matches[0]')",
      "json_set(data,'$.matches[1].time','2026-12-01T10:00:00+08:00')",
    ]) {
      await assert.rejects(
        db
          .prepare(`UPDATE league SET data=${change},revision=revision+1 WHERE id='main'`)
          .run(),
        /S2_MATCHES_LOCKED/,
      );
    }
    for (const change of [
      "json_set(data,'$.seasonArchives.s2.finalRatings.a',9999)",
      "json_remove(data,'$.seasonArchives.s2')",
    ]) {
      await assert.rejects(
        db
          .prepare(`UPDATE league SET data=${change},revision=revision+1 WHERE id='main'`)
          .run(),
        /S2_ARCHIVE_LOCKED/,
      );
    }
    await assert.rejects(
      db.prepare("DELETE FROM league WHERE id='main'").run(),
      /S2_ARCHIVE_LOCKED/,
    );

    // S3 match updates are allowed.
    await db
      .prepare(
        "UPDATE league SET data=json_set(data,'$.matches[1].summary.homeScore',8),revision=revision+1 WHERE id='main'",
      )
      .run();
    const after = await db
      .prepare("SELECT data,revision FROM league WHERE id='main'")
      .first<{ data: string; revision: number }>();
    assert.equal(after!.revision, 1);
    assert.equal(JSON.parse(after!.data).matches[1].summary.homeScore, 8);
  } finally {
    await mf.dispose();
  }
});

test("keeper season starts at Beijing midnight, seeds from S3 and keeps previous standings", () => {
  assert.equal(CURRENT_SEASON, "s4");
  assert.equal(matchSeason("2026-12-20T15:59:59.999Z"), "s3");
  assert.equal(matchSeason("2026-12-20T16:00:00Z"), "s4");
  const prior = record(fixture(), "s3-final", "2026-12-20T22:00:00+08:00", 7, 4);
  const before = analyzeLeague(leagueForSeason(prior, "s3"));
  const league = record(prior, "s4-1", SEASON_FOUR_START, 7, 5);
  const current = leagueForSeason(league, "s4");
  assert.deepEqual(analyzeLeague(leagueForSeason(league, "s3")), before);
  assert.deepEqual(current.matches.map(m => m.id), ["s4-1"]);
  const after = analyzeLeague(current);
  for (const player of before.players) {
    for (const role of ["overall", "forward", "defender"] as const) {
      const expected = inheritRating(player.rankPoints[role], player.mmr[role]);
      const seed = current.ratingSeeds![player.player.id][role];
      assert.equal(seed.rankPoints, expected.rankPoints);
      assert.equal(seed.mmr, expected.mmr);
      assert.ok(seed.uncertainty);
    }
  }
  const winner = after.players.find(p => p.player.id === "p1")!;
  assert.equal(winner.firstWinPoints.forward, 10);
  assert.ok(winner.ratingUncertainty!.forward < current.ratingUncertaintySeeds!.p1.forward);
  assert.equal(after.players.find(p => p.player.id === "p3")!.participationPoints, 5);
});
