import { SEASON_THREE_START, SEASON_TWO_START, seasonName } from "./seasons.ts";
import type { SeasonId } from "./seasons.ts";
import type { NewsArticle } from "./news.ts";

export const FOOTBALL_FIRST_THEME = "弹反赛季";
export const FOOTBALL_SECOND_THEME = "爆冲流";
export const FOOTBALL_THIRD_THEME = "双球赛季";
export const FOOTBALL_SPIN_TRIAL_PERIOD = "11 月 16 日至 18 日";
export const FOOTBALL_THIRD_PERIOD = "2026.12.07–12.20";
export const SEASON_THREE_NEWS_URL = "#doubles/news/s3-final";
export const SEASON_FOUR_PREVIEW_ID = "s4-preview";
export const SEASON_FOUR_PREVIEW_URL = `#doubles/news/${SEASON_FOUR_PREVIEW_ID}`;

export function footballSeasonLabel(season: SeasonId) {
  if (season === "s1") return `${seasonName(season)} · ${FOOTBALL_FIRST_THEME}`;
  if (season === "s2") return `${seasonName(season)} · ${FOOTBALL_SECOND_THEME}`;
  if (season === "s3") return `${seasonName(season)} · ${FOOTBALL_THIRD_THEME}`;
  return seasonName(season);
}

export type SeasonPromoId = "s1" | "s2" | "s3" | "s4";
// A preview can be published before the competition and its scoring rules exist.
export type FootballNews = NewsArticle | (Omit<NewsArticle, "season"> & { season: "s4" });

type SeasonPromo = {
  id: SeasonPromoId;
  label: string;
  theme: string;
  status: string;
  durationSeconds: number;
  description: string;
  article: FootballNews;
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
    theme: "点球赛季",
    status: "赛季预告",
    durationSeconds: 18,
    description: "发球就是点球。比分还是 0:0，门将已经在猜第一脚往哪儿打。",
    article: {
      id: SEASON_FOUR_PREVIEW_ID,
      title: "第四赛季预告｜发球就是点球",
      summary: "上赛季，35 场双打里有 6 场靠点球决胜。到了「点球赛季」，第一脚就能改写比分。",
      body: "还记得张瑞航和五点五各进六球的那一场吗？当时比分是 6:6，张瑞航罚进最后一球，7:6 拿下比赛。\n\n第四赛季，把那一刻搬到开场。发球就踢点球，射手和门将从 0:0 开始斗心眼。\n\n如果第一球交给你，对面门将已经往左挪了半步。你打右边，还是赌他会扑回来？\n\n开赛时间和具体罚球细则将在赛前公布。",
      season: "s4",
      publishedAt: "2026-12-21T16:18:00+08:00",
    },
  },
];
