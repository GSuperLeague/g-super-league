import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Crosshair,
  Flame,
  LockKeyhole,
  Medal,
  ShieldAlert,
  Sparkles,
  Trophy,
  UsersRound,
  Zap,
} from "lucide-react";
import type { League } from "../lib/league.ts";
import type { SeasonTwoReport } from "../lib/season-two-news.ts";
import { rankTier } from "../lib/rating.ts";
import leagueLogo from "./assets/g-super-league-logo-640.png";
import "./season-two-news.css";

const LEADER_COLORS: Record<string, string> = {
  陆鹏睿: "#2563eb",
  胡竹霖: "#e03a2f",
  雷可洋: "#ea7a1f",
  五点五: "#0d9488",
};

const dateLabel = (time: string) =>
  new Date(time).toLocaleDateString("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

const dateTimeLabel = (time: string) =>
  new Date(time).toLocaleString("zh-CN", {
    timeZone: "Asia/Shanghai",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

export function SeasonTwoNewsView({
  report,
  league,
  onMatch,
}: {
  report: SeasonTwoReport;
  league: League;
  onMatch?: (id: string) => void;
}) {
  const { article, top3, rankingStories, awards, highlights, rookies, recordBook, titleEdition } =
    report;
  const opening = article.body.split("\n\n")[0];
  const closing = article.body.split("\n\n").at(-1) || "";
  const competitive = awards.filter((a) => a.category?.startsWith("竞技荣誉"));
  const special = awards.filter((a) => !a.category?.startsWith("竞技荣誉"));

  // Build consecutive leader segments for the proportional 17-day bar.
  const days = recordBook?.days ?? [];
  const segments: { name: string; count: number; start: string; end: string }[] = [];
  for (const d of days) {
    const prev = segments.at(-1);
    if (prev && prev.name === d.name) {
      prev.count += 1;
      prev.end = d.date;
    } else {
      segments.push({ name: d.name, count: 1, start: d.date, end: d.date });
    }
  }
  const leaderNames = [...new Set(days.map((d) => d.name))];
  const podiumEntries = top3.map((player, i) => ({
    player,
    story: rankingStories[i],
    rank: i + 1,
    enFallback: player.player.name === "张瑞航" ? "ZHANG RUIHANG" : player.player.name,
  }));
  const recordTones = ["tone-peak", "tone-low", "tone-gain", "tone-loss"];

  return (
    <article className="s2-report" data-report="s2-final">
      {/* 1. Kinetic Hero Broadsheet */}
      <header className="s2-hero">
        <div className="s2-hero-inner">
          <div className="s2-hero-bar">
            <div className="s2-brand">
              <img src={leagueLogo} alt="G超联赛" width={44} height={44} />
              <div className="s2-brand-text">
                <strong>G SUPER LEAGUE // S02</strong>
                <span>爆冲流赛季 · 封板特刊</span>
              </div>
            </div>
            <div className="s2-hero-badges">
              <span className="s2-sealed-stamp">
                <LockKeyhole size={12} aria-hidden="true" />
                已封板 · REV 750
              </span>
              <span className="s2-date-pill">
                <CalendarDays size={12} aria-hidden="true" />
                2026.11.16 — 12.06
              </span>
            </div>
          </div>

          <div className="s2-hero-main">
            <span className="s2-kicker-tag">
              <Zap size={14} aria-hidden="true" />
              FULL THROTTLE DISPATCH / 发布于 {dateLabel(article.publishedAt)}
            </span>
            <h1>{article.title}</h1>
            <p className="s2-hero-deck">{article.summary}</p>
          </div>

          {report.numbers && (
            <dl className="s2-hero-metrics" aria-label="第二赛季核心数据">
              {report.numbers.map((item) => (
                <div className="s2-hero-metric" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {/* 2. Lead Narrative + Telemetry Brief */}
      <section className="s2-lead-grid" aria-label="开篇综述与赛季切片">
        <div className="s2-lead-copy">
          <p>{opening}</p>
          {report.methodology && (
            <div className="s2-method-bar">
              <strong>封板口径：</strong>
              {report.methodology}
            </div>
          )}
        </div>
        <aside className="s2-brief-panel">
          <h2 className="s2-brief-title">
            <span>TELEMETRY BRIEF</span>
            <span>赛季关键切片</span>
          </h2>
          <dl className="s2-brief-list">
            {report.telemetryBrief.map((row) => (
              <div className="s2-brief-item" key={row.label}>
                <div className="s2-brief-row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
                <small>{row.note}</small>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* 3. Rookie Dossiers (before TOP 3) */}
      {rookies && rookies.length > 0 && (
        <section className="s2-section s2-rookies" aria-labelledby="s2-rookies-title">
          <header className="s2-section-head">
            <div>
              <span className="s2-section-kicker">NEW ARRIVALS / SEASON 02</span>
              <h2 id="s2-rookies-title">
                <UsersRound size={20} aria-hidden="true" />
                新面孔档案
              </h2>
            </div>
            <p>Beta 与第一赛季均无出场记录、第二赛季首次登台的 2 位新球员。</p>
          </header>
          <div className="s2-rookie-grid">
            {rookies.map((rookie, idx) => (
              <article className="s2-rookie-card" key={rookie.name}>
                <div className="s2-rookie-top">
                  <span className="s2-rookie-tag">ROOKIE 0{idx + 1}</span>
                  <span className="s2-rookie-record">{rookie.record}</span>
                </div>
                <h3>
                  {rookie.name}
                  <small>{rookie.debut}</small>
                </h3>
                <h4>{rookie.title}</h4>
                <p>{rookie.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. TOP 1 / TOP 2 / TOP 3 Dedicated Art Panels */}
      <section className="s2-section s2-podium" aria-labelledby="s2-podium-title">
        <header className="s2-section-head">
          <div>
            <span className="s2-section-kicker">HALL OF SEASON 02 / TOP 1 · TOP 2 · TOP 3</span>
            <h2 id="s2-podium-title">
              <Trophy size={20} aria-hidden="true" />
              第二赛季封板终榜 TOP 3
            </h2>
          </div>
          <p>胡竹霖 1530 分首度加冕；雷可洋与张瑞航同积 1488 分，凭有效场次（61 场 vs 27 场）分列二、三。</p>
        </header>

        <div className="s2-top-stack">
          {podiumEntries.map(({ player, story, rank, enFallback }) => (
            <article
              className={`s2-top-panel is-rank-${rank}`}
              key={player.player.id}
              aria-labelledby={`s2-top-heading-${player.player.id}`}
            >
              <svg
                className="s2-top-art"
                viewBox="0 0 420 220"
                fill="none"
                aria-hidden="true"
              >
                {rank === 1 ? (
                  <>
                    <circle cx="326" cy="96" r="108" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.4" />
                    <circle cx="326" cy="96" r="76" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="6 6" />
                    <path d="M210 218 L345 16 M252 218 L387 16 M294 218 L418 32" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" />
                    <polygon points="326,42 340,76 376,76 347,98 358,132 326,110 294,132 305,98 276,76 312,76" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.4" />
                  </>
                ) : rank === 2 ? (
                  <>
                    <path d="M180 220 L318 0 M220 220 L358 0 M260 220 L398 0 M300 220 L420 28" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.6" />
                    <rect x="260" y="34" width="118" height="118" rx="14" transform="rotate(14 319 93)" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.4" />
                    <rect x="282" y="56" width="74" height="74" rx="8" transform="rotate(14 319 93)" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="5 5" />
                  </>
                ) : (
                  <>
                    <polygon points="328,22 396,62 396,142 328,182 260,142 260,62" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
                    <polygon points="328,46 376,74 376,130 328,158 280,130 280,74" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="6 5" />
                    <path d="M216 196 H414 M246 210 H414" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.4" />
                  </>
                )}
              </svg>
              <span className="s2-top-watermark" aria-hidden="true">
                0{rank}
              </span>

              <header className="s2-top-head">
                <div className="s2-top-topline">
                  <span className="s2-top-rank-badge">TOP {rank}</span>
                  <span className="s2-top-season-tag">第二赛季封板终榜</span>
                  {story.distinction && (
                    <span className="s2-top-distinction">{story.distinction}</span>
                  )}
                </div>

                <div className="s2-top-identity">
                  <div className="s2-top-names">
                    <h3 id={`s2-top-heading-${player.player.id}`} className="s2-top-en">
                      {story.byline ? (
                        <>
                          {story.byline.surname}{" "}
                          <strong>&ldquo;{story.byline.nickname}&rdquo;</strong>{" "}
                          {story.byline.givenName}
                        </>
                      ) : (
                        enFallback
                      )}
                    </h3>
                    <div className="s2-top-cn-line">
                      <span className="s2-top-cn">{player.player.name}</span>
                      <b className="s2-top-verse">{story.verse}</b>
                    </div>
                  </div>

                  <div className="s2-top-crest">
                    <span className="s2-top-crest-label">
                      <Trophy size={13} aria-hidden="true" />
                      终榜段位分
                    </span>
                    <strong>{player.rankPoints.overall}</strong>
                    <small>
                      {rankTier(player.rankPoints.overall).name}段位 · 前锋 {player.rankPoints.forward} / 后卫 {player.rankPoints.defender}
                    </small>
                  </div>
                </div>
              </header>

              {story.facts && (
                <dl className="s2-top-facts">
                  {story.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="s2-top-copy">
                {story.body.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Record Book Vault + 17-Day Leader Timeline */}
      {recordBook && (
        <section className="s2-section s2-records" aria-labelledby="s2-records-title">
          <header className="s2-section-head">
            <div>
              <span className="s2-section-kicker">THE VAULT / RECORDS & TIMELINE</span>
              <h2 id="s2-records-title">
                <Sparkles size={20} aria-hidden="true" />
                极值纪录与十七日榜首流转
              </h2>
            </div>
            <p>四次易主、十天霸榜，以及收官夜最剧烈的一次洗牌。</p>
          </header>

          <div className="s2-record-grid">
            {recordBook.entries.map((entry, idx) => (
              <article className={`s2-record-card ${recordTones[idx] || ""}`} key={entry.label}>
                <span className="s2-record-label">{entry.label}</span>
                <div className="s2-record-val">
                  {entry.value}
                  <small>分</small>
                </div>
                <b className="s2-record-name">{entry.name}</b>
                <p className="s2-record-note">{entry.note}</p>
                {onMatch && (
                  <button
                    className="s2-jump-btn"
                    onClick={() => onMatch(entry.matchId)}
                    aria-label={`查看纪录比赛：${entry.label}`}
                  >
                    回看该场
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                )}
              </article>
            ))}
          </div>

          <div className="s2-timeline-box">
            <div className="s2-timeline-head">
              <h3>
                <CalendarDays size={17} aria-hidden="true" />
                十七日榜首更迭（11.17 — 12.03）
              </h3>
              <div className="s2-leader-legend">
                {leaderNames.map((name) => {
                  const count = days.filter((d) => d.name === name).length;
                  return (
                    <span className="s2-legend-chip" key={name}>
                      <i
                        className="s2-legend-dot"
                        style={{ background: LEADER_COLORS[name] || "#64748b" }}
                      />
                      {name} <b>{count}天</b>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="s2-bar-strip" aria-hidden="true">
              {segments.map((seg) => (
                <div
                  key={`${seg.name}-${seg.start}`}
                  className="s2-bar-seg"
                  style={{
                    flexGrow: seg.count,
                    background: LEADER_COLORS[seg.name] || "#64748b",
                  }}
                  title={`${seg.name}：${seg.start} 至 ${seg.end}（${seg.count}天）`}
                />
              ))}
            </div>

            <ol className="s2-day-grid" aria-label="每日收盘榜首">
              {days.map((day, idx) => (
                <li
                  key={day.date}
                  className={`s2-day-tile${idx === days.length - 1 ? " is-finale" : ""}`}
                  style={{ ["--leader-color" as string]: LEADER_COLORS[day.name] || "#64748b" }}
                >
                  <time dateTime={day.date}>{day.date.slice(5).replace("-", ".")}</time>
                  <b>{day.name}</b>
                  <span>{day.points} 分</span>
                </li>
              ))}
            </ol>
            <p className="s2-note-foot">{recordBook.note}</p>
          </div>
        </section>
      )}

      {/* 5B. Penalty Shootout & Penalty Kick Dossier */}
      <section className="s2-section s2-penalty" aria-labelledby="s2-penalty-title">
        <header className="s2-section-head">
          <div>
            <span className="s2-section-kicker">
              FIRST-EVER PENALTY ERA // 本季首启点球机制 · {report.penaltyDossier.shootoutCount} 场决胜 · {report.penaltyDossier.cardPenaltyCount} 次黄牌送点
            </span>
            <h2 id="s2-penalty-title">
              <Crosshair size={20} aria-hidden="true" />
              点球风云录
            </h2>
          </div>
          <p>{report.penaltyDossier.summary}</p>
        </header>

        <div className="s2-penalty-grid">
          {report.penaltyDossier.highlights.map((item) => (
            <article className="s2-penalty-stat" key={item.label}>
              <span className="s2-penalty-label">{item.label}</span>
              <strong className="s2-penalty-value">{item.value}</strong>
              <b className="s2-penalty-holder">{item.holder}</b>
              <p>{item.note}</p>
            </article>
          ))}
        </div>

        <div className="s2-penalty-ledger">
          <div className="s2-penalty-ledger-head">
            <strong>全部 8 场点球决胜战报</strong>
            <span>6:6 战平后一击定音</span>
          </div>
          <ol className="s2-penalty-list">
            {report.penaltyDossier.matches.map((item, idx) => (
              <li key={item.matchId}>
                <span className="s2-penalty-idx">P{idx + 1}</span>
                <time>{item.date}</time>
                <b className="s2-penalty-matchup">{item.matchup}</b>
                <span className="s2-penalty-decider">决胜球：{item.decider}</span>
                {onMatch && (
                  <button
                    className="s2-jump-btn"
                    onClick={() => onMatch(item.matchId)}
                    aria-label={`查看点球决胜：${item.matchup}`}
                  >
                    回看
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Competitive Honors */}
      <section className="s2-section s2-awards" aria-labelledby="s2-comp-awards-title">
        <header className="s2-section-head">
          <div>
            <span className="s2-section-kicker">HONOR ROLL / COMPETITIVE</span>
            <h2 id="s2-comp-awards-title">
              <Award size={20} aria-hidden="true" />
              竞技荣誉榜
            </h2>
          </div>
          <p>硬仗、胜率、零封与逆转，用实打实的赛果颁出 8 座竞技奖杯。</p>
        </header>
        <div className="s2-award-grid">
          {competitive.map((award, idx) => (
            <article className="s2-award-card" key={award.id}>
              <div className="s2-award-top">
                <span className="s2-award-title">{award.title}</span>
                <span className="s2-award-num">#{String(idx + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="s2-award-winner">{award.winner}</h3>
              <span className="s2-award-sub">{award.subtitle}</span>
              <p className="s2-award-story">{award.story}</p>
              <small className="s2-award-evidence">{award.evidence}</small>
              {onMatch && award.matchIds.length > 0 && (
                <details className="s2-award-links">
                  <summary>关联比赛 · {award.matchIds.length} 场</summary>
                  <div className="s2-award-links-list">
                    {award.matchIds.map((id) => {
                      const m = league.matches.find((x) => x.id === id);
                      return (
                        <button className="s2-jump-btn" key={id} onClick={() => onMatch(id)}>
                          {m ? `${dateLabel(m.time)} · ${m.round}` : "查看比赛"}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </details>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 8. Special & Discipline Awards */}
      <section className="s2-section s2-special-awards" aria-labelledby="s2-special-awards-title">
        <header className="s2-section-head">
          <div>
            <span className="s2-section-kicker">SPECIAL DISPATCH / CARDS & STORIES</span>
            <h2 id="s2-special-awards-title">
              <ShieldAlert size={20} aria-hidden="true" />
              特别颁奖与纪律风云
            </h2>
          </div>
          <p>爆冲试行、首张红牌、同场冰火与另类趣味纪录。</p>
        </header>

        <div className="s2-discipline-banner" role="region" aria-label="第二赛季纪律总览">
          <div className="s2-discipline-copy">
            <span>FIRST-EVER DISCIPLINE SYSTEM // 本季首启红黄牌制度 · {report.disciplineLog.matchesWithCards} 场出牌 · 共 {report.disciplineLog.totalCards} 牌</span>
            <strong>{report.disciplineLog.headline}</strong>
          </div>
          <div className="s2-discipline-chips">
            {report.disciplineLog.leaders.map((entry) => (
              <span className="s2-card-tally" key={entry.name}>
                <span>{entry.name}</span>
                <span>
                  <i className="s2-mini-card yellow" aria-hidden="true" />
                  {entry.yellow}黄
                </span>
                {entry.red > 0 && (
                  <span>
                    <i className="s2-mini-card red" aria-hidden="true" />
                    {entry.red}红
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="s2-award-grid">
          {special.map((award, idx) => (
            <article
              className={`s2-award-card is-special${award.id === "s2-discipline" ? " is-discipline" : ""}${award.id === "s2-iron-spine" ? " is-heroic" : ""}`}
              key={award.id}
            >
              <div className="s2-award-top">
                <span className="s2-award-title">{award.title}</span>
                <span className="s2-award-num">SP-{String(idx + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="s2-award-winner">{award.winner}</h3>
              <span className="s2-award-sub">{award.subtitle}</span>
              <p className="s2-award-story">{award.story}</p>
              <small className="s2-award-evidence">{award.evidence}</small>
              {onMatch && award.matchIds.length > 0 && (
                <details className="s2-award-links">
                  <summary>关联比赛 · {award.matchIds.length} 场</summary>
                  <div className="s2-award-links-list">
                    {award.matchIds.map((id) => {
                      const m = league.matches.find((x) => x.id === id);
                      return (
                        <button className="s2-jump-btn" key={id} onClick={() => onMatch(id)}>
                          {m ? `${dateLabel(m.time)} · ${m.round}` : "查看比赛"}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </details>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 9. Eight Classic Matches Film Strip */}
      <section className="s2-section s2-highlights" aria-labelledby="s2-highlights-title">
        <header className="s2-section-head">
          <div>
            <span className="s2-section-kicker">GAME FILM / 08 CLASSICS</span>
            <h2 id="s2-highlights-title">
              <Flame size={20} aria-hidden="true" />
              八大名局逐球复盘
            </h2>
          </div>
          <p>每一场都严格校对逐球比分序列，点击可直达赛果详情。</p>
        </header>
        <div className="s2-match-list">
          {highlights.map((h, idx) => (
            <article className="s2-match-card" key={h.id} data-highlight={h.id}>
              <div className="s2-match-bar">
                <strong>CLASSIC {String(idx + 1).padStart(2, "0")}</strong>
                <time dateTime={h.time}>{dateTimeLabel(h.time)}</time>
                {onMatch && (
                  <button
                    className="s2-jump-btn"
                    aria-label={`查看比赛：${h.home}对${h.away}`}
                    onClick={() => onMatch(h.matchId)}
                  >
                    回看逐球
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="s2-match-body">
                <h3>{h.title}</h3>
                <div className="s2-scoreboard">
                  <span>{h.home}</span>
                  <b>
                    {h.homeScore} : {h.awayScore}
                  </b>
                  <span>{h.away}</span>
                </div>
                <ol className="s2-moments" aria-label="关键比分节点">
                  {h.moments.map((m, i) => (
                    <li key={i}>
                      <b>{m.score}</b>
                      <span>{m.label}</span>
                    </li>
                  ))}
                </ol>
                <div className="s2-match-copy">
                  {h.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. Sealed Player Titles */}
      {titleEdition && (
        <section className="s2-section s2-titles" aria-labelledby="s2-titles-heading">
          <header className="s2-section-head">
            <div>
              <span className="s2-section-kicker">SEALED ROSTER / S02 TITLES</span>
              <h2 id="s2-titles-heading">
                <Medal size={20} aria-hidden="true" />
                {titleEdition.label}
              </h2>
            </div>
            <p>{titleEdition.note}</p>
          </header>
          <div className="s2-title-grid">
            {titleEdition.players.map((p, idx) => (
              <article className="s2-title-card" key={p.playerId}>
                <div className="s2-title-top">
                  <div className="s2-title-player">
                    <span className="s2-title-idx">{String(idx + 1).padStart(2, "0")}</span>
                    <b>{p.name}</b>
                  </div>
                  <span className="s2-title-seal">{p.title}</span>
                </div>
                <dl className="s2-title-facts">
                  {p.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <p>{p.reason}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 11. Season 3 Launchpad */}
      <footer className="s2-launchpad">
        <div className="s2-dual-orbs" aria-hidden="true">
          <i />
          <i />
        </div>
        <span className="s2-launchpad-kicker">NEXT CHAPTER // SEASON 03 · 2026.12.07 — 12.20</span>
        <h2>{report.closingTitle || "封存爆冲流，直奔双球赛季"}</h2>
        <p>{closing}</p>
      </footer>
    </article>
  );
}
