import { ArrowUpRight, Award, Trophy } from "lucide-react";
import {
  seasonThreeArticle, seasonThreeDiscipline, seasonThreeHeadline, seasonThreeHonors, seasonThreeNote,
  seasonThreeNumbers, seasonThreeStandings, seasonThreeStories,
} from "../lib/season-three-news.ts";
import recapPhoto from "./assets/season-three-recap.jpg";
import "./season-three-news.css";

export function SeasonThreeNews({ onMatch }: { onMatch?: (id: string) => void }) {
  return (
    <article className="s3-report" data-report="s3-final">
      <header className="s3-cover">
        <img src={recapPhoto} alt="两颗球同时穿过桌足中场" width={480} height={270} />
        <div className="s3-cover-copy">
          <div className="s3-dateline">
            <span>G超桌足双打 · 双球赛季收官特刊</span>
            <time dateTime={seasonThreeArticle.publishedAt}>2026.12.21</time>
          </div>
          <h1>{seasonThreeHeadline.map(line => <span key={line}>{line}</span>)}</h1>
          <p>{seasonThreeArticle.summary}</p>
        </div>
      </header>
      <dl className="s3-figures" aria-label="双球赛季数据">
        {seasonThreeNumbers.map(({label, value, unit}) => (
          <div key={label}><dt>{label}</dt><dd>{value}<small>{unit}</small></dd></div>
        ))}
      </dl>
      <div className="s3-stories">
        {seasonThreeStories.map((story) => (
          <section className="s3-story" key={story.title}>
            <h2>{story.title}</h2>
            {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="s3-replays">
              {story.matches.map(match => (
                <div className="s3-game" key={match.id}>
                  <div className="s3-result">
                    <span>{match.date}</span>
                    <strong>{match.home}</strong>
                    <b>{match.score}</b>
                    <strong>{match.away}</strong>
                    {onMatch && <button type="button" className="text-btn" onClick={() => onMatch(match.id)}
                      aria-label={`查看比赛：${match.home} ${match.score} ${match.away}`}>
                      查看比赛 <ArrowUpRight size={14} />
                    </button>}
                  </div>
                  {match.steps && <ol aria-label="关键比分">{match.steps.map(step => <li key={step}>{step}</li>)}</ol>}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="s3-standings">
        <h2><Trophy size={21} />双打个人终榜</h2>
        <p>按出场球员总段位分排序，胜负从球员所在队伍计算。</p>
        <div className="s3-table-wrap">
          <table aria-label="第三赛季出场球员终榜">
            <thead><tr>
              <th scope="col">球员</th><th scope="col">总段位分</th><th scope="col">胜 / 负</th>
              <th scope="col">胜率</th><th scope="col">前锋分</th><th scope="col">后卫分</th><th scope="col">进球</th>
            </tr></thead>
            <tbody>
              {seasonThreeStandings.map((row, index) => (
                <tr key={row.name}>
                  <th scope="row"><span>{index + 1}</span>{row.name}</th>
                  <td>{row.points}</td>
                  <td>{row.wins} / {row.games - row.wins}</td>
                  <td>{(100 * row.wins / row.games).toFixed(1)}%</td>
                  <td>{row.forward}</td><td>{row.defender}</td><td>{row.goals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="s3-honors">
        <h2><Award size={22} />双球赛季荣誉榜</h2>
        <div className="s3-honor-grid">
          {seasonThreeHonors.map(honor => (
            <div key={honor.label}>
              <span>{honor.label}</span>
              <h3>{honor.name}<b>{honor.stat}</b></h3>
              <p>{honor.text}</p>
            </div>
          ))}
        </div>
      </section>
      <footer><p>{seasonThreeDiscipline}</p><p>{seasonThreeNote}</p></footer>
    </article>
  );
}
