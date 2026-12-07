import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { analyzeLeague, leagueForSeason } from "../lib/analytics.ts";
import { countDiscipline, rankCards } from "../lib/discipline.ts";
import type { League } from "../lib/league.ts";
import { score } from "../lib/league.ts";
import { recordedMatchFlow } from "../lib/match-stories.ts";
import { applyNewsAction } from "../lib/news.ts";
import { playerPosition, playerPositionOptions } from "../lib/player-positions.ts";
import { seasonRecords } from "../lib/season-records.ts";
import { seasonTwoReport as report, seasonTwoSource } from "../lib/season-two-news.ts";
import { seasonTwoTitles, seasonTwoTitleEdition } from "../lib/season-two-titles.ts";

test("S2 final titles are registered cleanly without leaking across seasons", () => {
  assert.equal(report.titleEdition, seasonTwoTitleEdition);
  assert.equal(seasonTwoTitles.length, 10);
  assert.equal(new Set(seasonTwoTitles.map((p) => p.playerId)).size, 10);
  assert.equal(new Set(seasonTwoTitles.map((p) => p.title)).size, 10);
  for (const player of seasonTwoTitles) {
    assert.ok(playerPositionOptions.includes(player.title));
    assert.equal(playerPosition({ id: player.playerId, position: "全能型" }, "s2"), player.title);
    assert.equal(playerPosition({ id: player.playerId, position: "全能型" }, "s3"), "全能型");
    assert.equal(playerPosition({ id: player.playerId, position: "全能型" }, "beta"), "全能型");
    assert.ok(report.article.body.includes(`${player.name}｜${player.title}`));
  }
});

test("S2 final report passes news validation, edit and restore round-trip", () => {
  const original = report.article.body;
  assert.ok(original.length <= 12000);
  const saved = applyNewsAction([], {
    type: "news.save",
    id: report.article.id,
    data: report.article,
  });
  assert.equal(saved[0].body, original);
  const edited = applyNewsAction(saved, {
    type: "news.save",
    id: report.article.id,
    data: { ...report.article, body: "修订后的第二赛季封板战报" },
  });
  assert.equal(edited.length, 1);
  assert.equal(edited[0].body, "修订后的第二赛季封板战报");
  assert.deepEqual(applyNewsAction(edited, { type: "news.delete", id: report.article.id }), []);
});

test(
  "S2 final report standings, records, discipline, rookies and highlights match the sealed snapshot",
  { skip: !existsSync(seasonTwoSource.file) },
  () => {
    const snapshot = JSON.parse(readFileSync(seasonTwoSource.file, "utf8")) as {
      league: League;
      exportedAt: string;
      revision: number;
    };
    assert.equal(snapshot.revision, seasonTwoSource.revision);
    const league = leagueForSeason(snapshot.league, "s2");
    const stats = analyzeLeague(league);
    const beta = analyzeLeague(leagueForSeason(snapshot.league, "beta"));
    const s1 = analyzeLeague(leagueForSeason(snapshot.league, "s1"));

    assert.equal(stats.finished.length, report.finished);
    assert.equal(stats.finished[0].time, seasonTwoSource.firstMatchAt);
    assert.equal(stats.finished.at(-1)!.time, seasonTwoSource.lastMatchAt);
    assert.equal(
      stats.finished.reduce((n, m) => n + score(m)[0] + score(m)[1], 0),
      796,
    );
    assert.equal(stats.finished.filter(recordedMatchFlow).length, report.detailed);
    assert.equal(stats.players.filter((p) => p.overall.games > 0).length, 10);
    assert.equal(
      stats.finished.filter((m) => Math.abs(score(m)[0] - score(m)[1]) <= 2).length,
      21,
    );
    assert.equal(stats.finished.filter((m) => score(m).includes(0)).length, 5);
    assert.equal(stats.finished.flatMap((m) => m.goals).filter((g) => !g.playerId).length, 162);

    const ranked = stats.players
      .filter((p) => p.ratedGames.overall > 0)
      .sort(
        (a, b) =>
          b.rankPoints.overall - a.rankPoints.overall ||
          b.ratedGames.overall - a.ratedGames.overall ||
          a.player.id.localeCompare(b.player.id),
      );
    assert.deepEqual(
      seasonTwoTitles.map((p) => [p.playerId, p.name]),
      ranked.map((p) => [p.player.id, p.player.name]),
    );

    const records = seasonRecords(league);
    assert.deepEqual(records.days, report.recordBook!.days);
    assert.deepEqual(records.leaders, [
      { name: "陆鹏睿", days: 2 },
      { name: "胡竹霖", days: 2 },
      { name: "雷可洋", days: 10 },
      { name: "五点五", days: 3 },
    ]);

    for (const [index, key] of (["highest", "lowest", "gain", "loss"] as const).entries()) {
      assert.equal(records[key].length, 1);
      const actual = records[key][0];
      const entry = report.recordBook!.entries[index];
      assert.equal(entry.name, actual.name);
      assert.equal(entry.matchId, actual.matchId);
      assert.equal(
        Number(entry.value.replace("−", "-")),
        key === "gain" || key === "loss" ? actual.delta : actual.after,
      );
    }

    report.top3.forEach((p, i) => {
      const actual = ranked[i];
      assert.equal(p.player.id, actual.player.id);
      assert.deepEqual(p.rankPoints, actual.rankPoints);
      for (const key of ["games", "wins", "draws", "losses", "winRate", "longestStreak"] as const) {
        assert.equal(p.overall[key], actual.overall[key]);
      }
    });

    // Verify all 10 standingsTable rows match actual ratings, seeds and signed goals.
    report.standingsTable.forEach((row, i) => {
      const actual = ranked[i];
      const pers = records.personal.find((x) => x.name === actual.player.name)!;
      assert.equal(row.rank, i + 1);
      assert.equal(row.playerId, actual.player.id);
      assert.equal(row.name, actual.player.name);
      assert.equal(row.seed, league.ratingSeeds?.[actual.player.id]?.overall.rankPoints ?? 1200);
      assert.equal(row.overall, actual.rankPoints.overall);
      assert.equal(row.forward, actual.rankPoints.forward);
      assert.equal(row.defender, actual.rankPoints.defender);
      assert.equal(row.games, actual.overall.games);
      assert.equal(row.wins, actual.overall.wins);
      assert.equal(row.losses, actual.overall.losses);
      assert.equal(row.goals, pers.goals);
    });

    // Verify rookies (no matches in Beta or S1).
    const rookies = stats.players.filter(
      (p) =>
        p.overall.games > 0 &&
        !(beta.players.find((b) => b.player.id === p.player.id)?.overall.games) &&
        !(s1.players.find((x) => x.player.id === p.player.id)?.overall.games),
    );
    assert.deepEqual(
      rookies.map((p) => p.player.name).sort(),
      report.rookies!.map((r) => r.name).sort(),
    );

    // Verify discipline summary.
    const disc = countDiscipline(snapshot.league, "s2");
    const rankedCards = rankCards(disc.players, "total");
    assert.deepEqual(
      report.disciplineLog.leaders,
      rankedCards.map(({ name, yellow, red, total }) => ({ name, yellow, red, total })),
    );

    // Verify penalty shootout & card-penalty dossier.
    const shootouts = stats.finished.filter((m) => m.round.includes("点球"));
    assert.equal(shootouts.length, report.penaltyDossier.shootoutCount);
    assert.deepEqual(
      report.penaltyDossier.matches.map((m) => m.matchId),
      shootouts.map((m) => m.id),
    );
    const cardPenalties = stats.finished.flatMap((m) =>
      (m.cards ?? []).filter((c) => c.note?.includes("点球")),
    );
    assert.equal(cardPenalties.length, report.penaltyDossier.cardPenaltyCount);

    // Verify every award matchId exists in S2.
    for (const award of report.awards) {
      for (const id of award.matchIds) {
        assert.ok(stats.finished.some((m) => m.id === id), `${award.id}: missing match ${id}`);
      }
    }

    // Verify every highlight matchId, metadata and exact score moment progression.
    for (const highlight of report.highlights) {
      const match = stats.finished.find((m) => m.id === highlight.matchId)!;
      assert.ok(match, `missing highlight match ${highlight.matchId}`);
      assert.equal(match.time, highlight.time);
      const names = (ids: string[]) =>
        ids.map((id) => league.players.find((p) => p.id === id)!.name).join("、");
      assert.equal(names(match.homePlayers), highlight.home);
      assert.equal(names(match.awayPlayers), highlight.away);
      assert.deepEqual(score(match), [highlight.homeScore, highlight.awayScore]);
      const flow = recordedMatchFlow(match)!;
      const sequence = flow.points.map((pt) => `${pt.home}:${pt.away}`);
      let previous = -1;
      for (const moment of highlight.moments) {
        const index = sequence.indexOf(moment.score, previous + 1);
        assert.ok(index > previous, `${highlight.id}: invalid scoring sequence ${moment.score}`);
        previous = index;
      }
    }
  },
);
