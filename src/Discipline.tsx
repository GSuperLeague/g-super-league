import { useState } from "react";
import { Flag, Trash2 } from "lucide-react";
import { countDiscipline, rankCards } from "../lib/discipline.ts";
import type { CardSort, DisciplineRange, MatchCard } from "../lib/discipline.ts";
import { SEASONS, type SeasonId } from "../lib/seasons.ts";
import type { League, Match, Player } from "../lib/league.ts";
import "./discipline.css";

const colors = { yellow: "黄牌", red: "红牌" };
const boards = [["players", "球员红黄牌榜"], ["referees", "裁判榜"]] as const;
const cardSorts = [["total", "总牌数"], ["yellow", "黄牌"], ["red", "红牌"]] as const;
type Board = typeof boards[number][0];

export function DisciplinePage({ league, onPlayer }: {
  league: League;
  onPlayer: (id: string, season?: SeasonId) => void;
}) {
  const [range, setRange] = useState<DisciplineRange>("all");
  const [board, setBoard] = useState<Board>("players");
  const [sortBy, setSortBy] = useState<CardSort>("total");
  const { players, referees, unknownReferee } = countDiscipline(league, range);
  const yellowCards = players.reduce((sum, row) => sum + row.yellow, 0);
  const redCards = players.reduce((sum, row) => sum + row.red, 0);
  const byReferee = board === "referees";
  const rows = rankCards(byReferee ? referees : players, sortBy);
  const heading = boards.find(([id]) => id === board)?.[1];
  const emptyLabel = byReferee
    ? "暂无可排名的裁判出牌记录"
    : sortBy === "total"
      ? "暂无红黄牌记录"
      : `暂无${colors[sortBy]}记录`;

  return (
    <>
      <div className="page-heading">
        <div><h1>判罚榜</h1><p>已登记黄牌 {yellowCards} 张、红牌 {redCards} 张，合计 {yellowCards + redCards} 张。同数并列。</p></div>
      </div>
      <div className="tabs discipline-tabs discipline-ranges" aria-label="判罚统计范围">
        <button className={range === "all" ? "active" : ""} aria-pressed={range === "all"}
          onClick={() => setRange("all")}>所有赛季累计</button>
        {SEASONS.map(({ id, name }) => (
          <button key={id} className={range === id ? "active" : ""} aria-pressed={range === id}
            onClick={() => setRange(id)}>{name}</button>
        ))}
      </div>
      <div className="tabs discipline-tabs" aria-label="判罚榜类别">
        {boards.map(([id, label]) => (
          <button key={id} className={board === id ? "active" : ""} aria-pressed={board === id}
            onClick={() => setBoard(id)}>{label}</button>
        ))}
      </div>
      <section className="panel">
        <div className="panel-heading">
          <h2>{heading}</h2>
          <div className="tabs discipline-tabs" aria-label={byReferee ? "裁判出牌排序" : "红黄牌排序"}>
            {cardSorts.map(([id, label]) => (
              <button key={id} className={sortBy === id ? "active" : ""} aria-pressed={sortBy === id}
                onClick={() => setSortBy(id)}>{label}</button>
            ))}
          </div>
        </div>
        {rows.length ? (
          <div className="own-table-scroll"><table className="own-table">
            <thead><tr>
              <th scope="col">排名</th><th scope="col">{byReferee ? "裁判" : "球员"}</th>
              <th scope="col">黄牌</th><th scope="col">红牌</th><th scope="col">合计</th>
            </tr></thead>
            <tbody>{rows.map(row => (
              <tr key={row.id}>
                <td>{row.rank}</td>
                <td>{byReferee || !league.players.some(player => player.id === row.id) ? row.name
                  : <button className="own-person" onClick={() => onPlayer(row.id, range === "all" ? undefined : range)}><b>{row.name}</b></button>}</td>
                <td><span className={`discipline-count is-yellow${row.yellow ? "" : " is-zero"}`}>{row.yellow}</span></td>
                <td><span className={`discipline-count is-red${row.red ? "" : " is-zero"}`}>{row.red}</span></td>
                <td><strong>{row.total}</strong></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : (
          <div className="empty"><Flag size={26} aria-hidden="true" />
            <h3>{emptyLabel}</h3>
            <p>管理员可在比赛详情的「本场判罚」登记。</p>
          </div>
        )}
        {byReferee && unknownReferee > 0 && (
          <div className="panel-note">{unknownReferee} 张牌的裁判待核，已计入球员红黄牌榜。</div>
        )}
      </section>
    </>
  );
}

export function MatchDiscipline({
  match, players, editable, busy, onAdd, onRemove,
}: {
  match: Match;
  players: Player[];
  editable: boolean;
  busy: boolean;
  onAdd: (card: MatchCard) => Promise<boolean>;
  onRemove: (card: MatchCard) => void;
}) {
  const [referee, setReferee] = useState("");
  const cards = match.cards ?? [];
  const rosterIds = new Set([...match.homePlayers, ...match.awayPlayers]);
  const roster = players.filter(player => rosterIds.has(player.id));
  const name = (id: string) => players.find(player => player.id === id)?.name ?? "已归档球员";
  const otherReferee = referee === "other";

  return (
    <section className="panel match-discipline">
      <div className="panel-heading"><h2>本场判罚</h2><span className="muted">{cards.length} 张</span></div>
      {cards.length ? (
        <ul className="discipline-events">
          {cards.map(card => <li key={card.id}>
            <span className={`discipline-card is-${card.color}`}>{colors[card.color]}</span>
            <div>
              <b>{name(card.playerId)}</b>
              <small>裁判 {card.refereeId ? name(card.refereeId) : card.refereeName || "待核"}</small>
              {card.note && <small>{card.note}</small>}
            </div>
            {editable && <button type="button" className="icon-btn" disabled={busy}
              aria-label={`撤销${name(card.playerId)}的${colors[card.color]}`} onClick={() => onRemove(card)}>
              <Trash2 size={15} />
            </button>}
          </li>)}
        </ul>
      ) : <p className="panel-note">本场暂无已登记的判罚。</p>}
      {editable && (
        <form className="entity-form discipline-form" onSubmit={async event => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const saved = await onAdd({
            id: crypto.randomUUID(),
            playerId: String(data.get("playerId") ?? ""),
            color: data.get("color") === "red" ? "red" : "yellow",
            refereeId: otherReferee ? undefined : referee || undefined,
            refereeName: otherReferee ? String(data.get("refereeName") ?? "") : undefined,
            note: String(data.get("note") ?? ""),
          });
          if (saved) {
            const note = form.elements.namedItem("note");
            if (note instanceof HTMLInputElement) note.value = "";
          }
        }}>
          <div className="form-grid">
            <label>受罚球员<select name="playerId" required defaultValue="">
              <option value="">选择本场球员</option>
              {roster.map(player => <option key={player.id} value={player.id}>{player.name}</option>)}
            </select></label>
            <label>牌色<select name="color" defaultValue="yellow">
              <option value="yellow">黄牌</option><option value="red">红牌</option>
            </select></label>
            <label>裁判<select value={referee} onChange={event => setReferee(event.target.value)}>
              <option value="">暂未记录</option>
              {players.map(player => <option key={player.id} value={player.id}>{player.name}</option>)}
              <option value="other">其他裁判</option>
            </select></label>
            {otherReferee && <label>裁判姓名<input name="refereeName" required maxLength={40} /></label>}
            <label>判罚备注（选填）<input name="note" maxLength={160} /></label>
          </div>
          <button type="submit" className="btn primary" disabled={busy || !roster.length}>
            <Flag size={16} aria-hidden="true" />登记判罚
          </button>
        </form>
      )}
    </section>
  );
}
