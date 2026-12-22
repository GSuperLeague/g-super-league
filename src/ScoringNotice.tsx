import { Award, LockKeyhole, Newspaper, Zap } from "lucide-react";
import { spinTrialActive } from "../lib/seasons.ts";
import type { FirstWinPolicy, SeasonId } from "../lib/seasons.ts";
import { FOOTBALL_SPIN_TRIAL_PERIOD, SEASON_THREE_NEWS_URL, SEASON_FOUR_NEWS_URL } from "../lib/season-promos.ts";
import "./scoring-policy.css";
export function ScoringNotice({
  season,
  locked,
  policy,
  singles = false,
}: {
  season: SeasonId;
  locked: boolean;
  policy?: FirstWinPolicy;
  singles?: boolean;
}) {
  if (season === "beta" && locked)
    return (
      <div className="scoring-policy-notice archived" role="note">
        <LockKeyhole size={16} />
        <span>
          <b>beta赛季已封存</b> · 分数与旧计分规则保持不变，赛果仅供查看。
        </span>
      </div>
    );
  if (season === "beta") return null;
  if (season === "s2" && locked && !singles)
    return (
      <div className="scoring-policy-notice archived" role="note">
        <LockKeyhole size={16} />
        <span>
          <b>第二赛季已封板</b> · 爆冲流终榜与 77 场赛果已定稿锁定，赛果仅供查阅。
        </span>
      </div>
    );
  return (
    <>
      {season === "s4" && !singles && (
        <div className="scoring-policy-notice spin-trial" role="note">
          <Newspaper size={16} aria-hidden="true" />
          <span>
            <b>门将赛季开赛</b> · 前两日 9 场双打，100 粒进球。<a href={SEASON_FOUR_NEWS_URL}>阅读开赛战报</a>
          </span>
        </div>
      )}
      {season === "s3" && !singles && (
        <div className="scoring-policy-notice spin-trial" role="note">
          <Newspaper size={16} aria-hidden="true" />
          <span>
            <b>双球赛季已收官</b>
            {" · "}35 场比赛，366 粒进球。<a href={SEASON_THREE_NEWS_URL}>阅读收官特刊</a>
          </span>
        </div>
      )}
      {season === "s2" && (
        <div className="scoring-policy-notice spin-trial" role="note">
          <Zap size={16} aria-hidden="true" />
          <span>
            <b>{spinTrialActive() ? "爆冲试行中" : "爆冲试行已结束"}</b>
            {" · "}北京时间 {FOOTBALL_SPIN_TRIAL_PERIOD}允许爆冲，11 月 19 日 00:00 起恢复常规规则。
          </span>
        </div>
      )}
      {policy && (
        <div className="scoring-policy-notice" role="note">
          <Award size={16} />
          <span>
            {singles ? (
              <>
                <b>每日首胜 +10 / 参与 +5</b> · 每天二选一，首胜替代参与分
              </>
            ) : (
              <>
                <b>前锋首胜 +10，后卫首胜 +10</b> · 当天没有首胜时参与 +5，二者互斥
              </>
            )}{" "}
            · 按北京时间 {season === "s1" ? "从 11 月 2 日起补算。" : "每天 00:00 刷新。"}
          </span>
        </div>
      )}
    </>
  );
}
