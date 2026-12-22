import { SEASON_THREE_START, SEASON_TWO_START, seasonName } from "./seasons.ts";
import type { SeasonId } from "./seasons.ts";
import type { NewsArticle } from "./news.ts";

export const FOOTBALL_FIRST_THEME = "弹反赛季";
export const FOOTBALL_SECOND_THEME = "爆冲流";
export const FOOTBALL_THIRD_THEME = "双球赛季";
export const FOOTBALL_SPIN_TRIAL_PERIOD = "11 月 16 日至 18 日";
export const FOOTBALL_THIRD_PERIOD = "2026.12.07–12.20";
export const SEASON_THREE_NEWS_URL = "#doubles/news/s3-final";
export const FOOTBALL_FOURTH_THEME = "门将赛季";
export const SEASON_FOUR_NEWS_ID = "s4-opening";
export const SEASON_FOUR_NEWS_URL = `#doubles/news/${SEASON_FOUR_NEWS_ID}`;

export function footballSeasonLabel(season: SeasonId) {
  if (season === "s1") return `${seasonName(season)} · ${FOOTBALL_FIRST_THEME}`;
  if (season === "s2") return `${seasonName(season)} · ${FOOTBALL_SECOND_THEME}`;
  if (season === "s3") return `${seasonName(season)} · ${FOOTBALL_THIRD_THEME}`;
  if (season === "s4") return `${seasonName(season)} · ${FOOTBALL_FOURTH_THEME}`;
  return seasonName(season);
}

export type SeasonPromoId = Exclude<SeasonId, "beta">;

type SeasonPromo = {
  id: SeasonPromoId;
  label: string;
  theme: string;
  status: string;
  durationSeconds: number;
  description: string;
  article: NewsArticle;
};

export const footballSeasonPromos: SeasonPromo[] = [
  {
    id: "s1",
    label: "第一赛季",
    theme: FOOTBALL_FIRST_THEME,
    status: "已定榜收官",
    durationSeconds: 26,
    description: "对手先出球，我方借来球的力量弹回去。",
    article: {
      id: "gsl-s1-parry-geometry-trailer",
      title: `${FOOTBALL_FIRST_THEME}｜G超第一赛季`,
      summary: "第一赛季已收官。赛季短片展示如何借对手的来球反击。",
      body: "G超联赛第一赛季「弹反赛季」于 2026 年 11 月 2 日开赛。\n\n赛季短片展示了迎球借力、弹回反击的过程。可切换至第一赛季回看赛程、战绩与段位变化。",
      season: "s1",
      publishedAt: "2026-11-05T06:45:05.000Z",
    },
  },
  {
    id: "s2",
    label: "第二赛季",
    theme: FOOTBALL_SECOND_THEME,
    status: "已封板收官",
    durationSeconds: 15,
    description: "球杆连续快速旋转数圈后高速击球。赛季开幕试行三天，现已定榜封板。",
    article: {
      id: "gsl-s2-full-throttle-preview",
      title: `${FOOTBALL_SECOND_THEME}｜G超第二赛季`,
      summary: `第二赛季已封板收官。北京时间 ${FOOTBALL_SPIN_TRIAL_PERIOD}曾试行爆冲，11 月 19 日恢复常规规则。`,
      body: `G超桌足第二赛季「${FOOTBALL_SECOND_THEME}」于 2026 年 11 月 16 日开赛，现已定榜封板。北京时间 ${FOOTBALL_SPIN_TRIAL_PERIOD}试行爆冲，11 月 19 日 00:00 起恢复常规规则。\n\n可切换至第二赛季回看全部 77 场完赛、终榜与专属称号，或在新闻中心阅读第二赛季收官战报。\n\n下面的赛季短片保留了第二赛季的爆冲射门主题片段。`,
      season: "s2",
      publishedAt: SEASON_TWO_START,
    },
  },
  {
    id: "s3",
    label: "第三赛季",
    theme: FOOTBALL_THIRD_THEME,
    status: "已收官",
    durationSeconds: 18,
    description: `赛期 ${FOOTBALL_THIRD_PERIOD}。重温两颗球同时上桌的开季短片。`,
    article: {
      id: "gsl-s3-double-ball-preview",
      title: `第三赛季正式开赛｜${FOOTBALL_THIRD_THEME}（${FOOTBALL_THIRD_PERIOD}）`,
      summary: `G超第三赛季「${FOOTBALL_THIRD_THEME}」于 12 月 7 日至 20 日正式开打：场上同时会有两个球，段位分按 33% 继承自第二赛季终榜。`,
      body: `G超桌足第三赛季「${FOOTBALL_THIRD_THEME}」已于 2026 年 12 月 7 日 00:00 正式开赛，赛期至 12 月 20 日。\n\n双球赛季里，场上将同时出现两个球！左右开弓、双线攻防、中场双球对撞乃至双球连破球门——这个赛季将会很疯狂。\n\n双打起始分为 1200 加上第二赛季终榜段位分超过 1200 部分的 33%（加分四舍五入），总分、前锋分、后卫分分别继承；每日位置首胜 +10 与参与奖励 +5 照常生效。第二赛季「${FOOTBALL_SECOND_THEME}」数据已正式封板。\n\n下方为 18 秒双球赛季宣传片与 3D 动画版。`,
      season: "s3",
      publishedAt: SEASON_THREE_START,
    },
  },
  {
    id: "s4",
    label: "第四赛季",
    theme: FOOTBALL_FOURTH_THEME,
    status: "进行中",
    durationSeconds: 18,
    description: "门将发球，全场对轰。热身取胜的一方先开球，打到 6:6 再上点球大战。",
    article: {
      id: SEASON_FOUR_NEWS_ID,
      title: "门将赛季开打｜第一脚，从自家门前轰出去",
      summary: "G超桌足第四赛季于 12 月 21 日开赛。前两天打完 9 场双打，正好 100 球。雷可洋首日三战全胜，陆鹏睿次日六战五胜。",
      body: "开场，先猜门将要打哪边。\n\n12 月 21 日，雷可洋连赢三场。第二天的首局，胡竹霖和五点五包办全部 12 球，竹霖以一脚点球把比分定在 7:5。场边很快有了新提议，干脆让门将也来攻一回。\n\n双方先试了一局任意球。陆鹏睿和胡竹霖以 7:1 取胜。接下来的四局，球从自家门前直接轰向对方球门。热身胜方先发，丢球方重新开球。门将既要守住近角，也得找准对面那条缝。\n\n最后一局，陆鹏睿和五点五一度以 2:4 落后。鹏睿连追两球，随后两次扳平，把比赛拖进点球大战。胡竹霖最后一罚未进，鹏睿罚中，7:6。\n\n首轮四场前锋点球、一场任意球和四场门将对轰全部计入第四赛季。点球大战只计制胜一球。双打总分、前锋分和后卫分分别继承上一季高出 1200 分部分的 33%，每日位置首胜和参与奖励照常结算。",
      season: "s4",
      publishedAt: "2026-12-22T15:00:00+08:00",
    },
  },
];
