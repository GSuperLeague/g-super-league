import type { League } from "./league.ts";
import { matchSeason, type SeasonId } from "./seasons.ts";

export type CardColor = "yellow" | "red";

export type MatchCard = {
  id: string;
  playerId: string;
  color: CardColor;
  refereeId?: string;
  refereeName?: string;
  note?: string;
};

export type CardCount = {
  id: string;
  name: string;
  yellow: number;
  red: number;
  total: number;
};

export type CardSort = "total" | CardColor;
export type DisciplineRange = "all" | SeasonId;

export function countDiscipline(league: League, range?: DisciplineRange) {
  const archive = range && league.seasonArchives?.beta;
  const currentMatches = archive
    ? league.matches.filter(match => matchSeason(match.time) !== "beta")
    : league.matches;
  const matches = [...(archive ? archive.matches : []), ...currentMatches];
  const roster = [...(archive ? archive.players : []), ...league.players];
  const names = new Map(roster.map(({ id, name }) => [id, name]));
  const players = new Map<string, CardCount>();
  const referees = new Map<string, CardCount>();
  let unknownReferee = 0;

  function count(map: Map<string, CardCount>, id: string, name: string, color: CardColor) {
    const row = map.get(id) ?? { id, name, yellow: 0, red: 0, total: 0 };
    row[color] += 1;
    row.total += 1;
    map.set(id, row);
  }

  for (const match of matches) {
    if (match.status === "scheduled" || (range && range !== "all" && matchSeason(match.time) !== range)) continue;
    for (const card of match.cards ?? []) {
      count(players, card.playerId, names.get(card.playerId) ?? "已归档球员", card.color);
      if (card.refereeId) {
        count(referees, `player:${card.refereeId}`, names.get(card.refereeId) ?? "已归档裁判", card.color);
      } else if (card.refereeName) {
        const key = card.refereeName.normalize("NFKC").toLowerCase();
        count(referees, `name:${key}`, card.refereeName, card.color);
      } else {
        unknownReferee += 1;
      }
    }
  }
  return { players: [...players.values()], referees: [...referees.values()], unknownReferee };
}

export function rankCards(entries: CardCount[], sortBy: CardSort) {
  const rows = entries.filter(row => row[sortBy] > 0).sort(
    (a, b) => b[sortBy] - a[sortBy] || a.name.localeCompare(b.name, "zh"),
  );
  let rank = 0;
  return rows.map((row, index) => {
    if (row[sortBy] !== rows[index - 1]?.[sortBy]) rank = index + 1;
    return { ...row, rank };
  });
}
