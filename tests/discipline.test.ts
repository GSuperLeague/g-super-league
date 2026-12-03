import { test } from "node:test";
import assert from "node:assert/strict";
import { applyAction, emptyLeague } from "../lib/league.ts";
import { archiveBetaLeague, leagueForSeason } from "../lib/analytics.ts";
import { countDiscipline, rankCards } from "../lib/discipline.ts";

const lineup = {
  kind: "pickup",
  homeForwardId: "p1",
  homeDefenderId: "p2",
  awayForwardId: "p3",
  awayDefenderId: "p4",
  round: "测试赛",
  time: "2026-12-03T11:00:00Z",
};
function result(id = "m", data = {}) {
  return { type: "match.result", id, data: { ...lineup, homeScore: 7, awayScore: 3, ...data } };
}
function card(id: string, data = {}, match = "m") {
  return { type: "match.card.add", id: match, data: { id, playerId: "p1", color: "yellow", ...data } };
}
function fixture() {
  const league = emptyLeague();
  league.players = [1, 2, 3, 4, 5].map(i => ({
    id: `p${i}`, name: `球员${i}`, nickname: "", number: i, position: "全能型",
    value: 0, bio: "", photo: "", skills: [50, 50, 50, 50, 50, 50],
  }));
  return applyAction(league, result());
}

test("cards are idempotent, counted by recipient and referee, and reversible", () => {
  const league = fixture();
  applyAction(league, card("a", { refereeId: "p5" }));
  applyAction(league, card("a", { refereeId: "p5" }));
  applyAction(league, card("b", { playerId: "p2" }));
  applyAction(league, card("c", { color: "red", refereeId: "p5" }));
  const counts = countDiscipline(league);
  assert.equal(league.matches[0].summary?.homeScore, 7);
  assert.deepEqual(rankCards(counts.players, "yellow").map(({ yellow, rank }) => [yellow, rank]), [[1, 1], [1, 1]]);
  assert.deepEqual(rankCards(counts.players, "red").map(({ id }) => id), ["p1"]);
  assert.deepEqual(counts.referees, [{ id: "player:p5", name: "球员5", yellow: 1, red: 1, total: 2 }]);
  assert.equal(counts.unknownReferee, 1);
  applyAction(league, { type: "match.card.delete", id: "m", cardId: "c" });
  assert.equal(rankCards(countDiscipline(league).players, "red").length, 0);
});

test("cards survive score correction and restrict inconsistent lineup changes", () => {
  const league = fixture();
  applyAction(league, card("a", { refereeId: "p5" }));
  applyAction(league, result("m", { homeScore: 6 }));
  assert.equal(league.matches[0].cards?.length, 1);
  assert.throws(() => applyAction(league, result("m", { homeForwardId: "p5" })), /撤销.*判罚/);
  assert.throws(() => applyAction(league, card("b", { playerId: "p5" })), /本场出场球员/);
  assert.throws(() => applyAction(league, { type: "player.delete", id: "p5" }));
  applyAction(league, { type: "match.delete", id: "m" });
  assert.equal(countDiscipline(league).players.length, 0);
});

test("discipline counts only the selected season and groups typed referee names", () => {
  const league = fixture();
  applyAction(league, result("older", { time: "2026-11-08T11:00:00Z" }));
  applyAction(league, card("a", { refereeName: "ＣＡＰ" }, "older"));
  applyAction(league, card("b", { refereeName: "Cap" }));
  applyAction(league, card("c", { color: "red", refereeName: "cap" }));
  const second = countDiscipline(leagueForSeason(league, "s2"));
  assert.equal(second.referees.length, 1);
  assert.equal(second.referees[0].total, 2);
  assert.equal(countDiscipline(leagueForSeason(league, "s1")).referees[0].total, 1);
});

test("cards cannot be added to a scheduled match", () => {
  const league = fixture();
  applyAction(league, { type: "match.save", id: "later", data: {
    kind: "pickup", homePlayers: ["p1", "p2"], awayPlayers: ["p3", "p4"],
    round: lineup.round, time: lineup.time,
  } });
  assert.throws(() => applyAction(league, card("a", {}, "later")), /进行中或已完赛/);
});

test("the cumulative view includes each season and counts archived beta matches once", () => {
  const league = fixture();
  applyAction(league, result("beta-match", { time: "2026-10-20T11:00:00Z" }));
  applyAction(league, result("first-season", { time: "2026-11-09T11:00:00Z" }));
  applyAction(league, card("beta-card", {}, "beta-match"));
  applyAction(league, card("first-card", {}, "first-season"));
  applyAction(league, card("second-card", { color: "red" }));
  const archived = archiveBetaLeague(league, {
    lockedAt: "2026-11-02T00:00:00+08:00", sourceRevision: 1, sourceCommit: "fixture",
  });
  const totals = (range: Parameters<typeof countDiscipline>[1]) =>
    countDiscipline(archived, range).players.map(({ yellow, red }) => [yellow, red]);
  assert.deepEqual(totals("beta"), [[1, 0]]);
  assert.deepEqual(totals("s1"), [[1, 0]]);
  assert.deepEqual(totals("s2"), [[0, 1]]);
  assert.deepEqual(totals("all"), [[2, 1]]);
});
