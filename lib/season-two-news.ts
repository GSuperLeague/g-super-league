import type { SeasonReport, RankingStory, SeasonAward } from "./season-news.ts";
import type { MatchStory } from "./match-stories.ts";
import { seasonTwoTitleEdition } from "./season-two-titles.ts";

// Sealed editorial record from the 2026-12-07 production snapshot (revision 750).
export const seasonTwoSource = {
  file: "G超联赛-2026-12-07.json",
  exportedAt: "2026-12-07T04:36:08.000Z",
  updatedAt: "2026-12-03T14:22:55.206Z",
  revision: 750,
  firstMatchAt: "2026-11-17T04:56:10.000Z",
  lastMatchAt: "2026-12-03T11:40:33.893Z",
};

export type SeasonTwoStandingRow = {
  rank: number;
  playerId: string;
  name: string;
  seed: number;
  overall: number;
  forward: number;
  defender: number;
  games: number;
  wins: number;
  losses: number;
  goals: number;
};

export type SeasonTwoPenaltyDossier = {
  shootoutCount: number;
  cardPenaltyCount: number;
  summary: string;
  highlights: { label: string; value: string; holder: string; note: string }[];
  matches: {
    matchId: string;
    date: string;
    matchup: string;
    decider: string;
  }[];
};

export type SeasonTwoReport = SeasonReport & {
  telemetryBrief: { label: string; value: string; note: string }[];
  disciplineLog: {
    totalCards: number;
    matchesWithCards: number;
    yellow: number;
    red: number;
    leaders: { name: string; yellow: number; red: number; total: number }[];
    headline: string;
  };
  penaltyDossier: SeasonTwoPenaltyDossier;
  standingsTable: SeasonTwoStandingRow[];
  spinTrial: {
    date: string;
    games: number;
    goals: number;
    avgGoals: string;
    paceNote: string;
    standout: string;
  };
};

const top3: SeasonReport["top3"] = [
  {
    player: { id: "7e1a9aeb-798a-48e9-8856-85ff1eae236a", name: "胡竹霖", nickname: "魔术手" },
    rankPoints: { overall: 1530, forward: 1473, defender: 1400 },
    overall: { games: 45, wins: 27, draws: 0, losses: 18, winRate: 27 / 45, longestStreak: 6 },
  },
  {
    player: { id: "2334bf4a-0ae4-4eeb-b6f0-82c23ee8ec22", name: "雷可洋", nickname: "G超梅西" },
    rankPoints: { overall: 1488, forward: 1436, defender: 1403 },
    overall: { games: 61, wins: 35, draws: 0, losses: 26, winRate: 35 / 61, longestStreak: 6 },
  },
  {
    player: { id: "402ac18c-a909-4233-9824-43f1d3cf01ed", name: "张瑞航", nickname: "" },
    rankPoints: { overall: 1488, forward: 1367, defender: 1437 },
    overall: { games: 27, wins: 18, draws: 0, losses: 9, winRate: 18 / 27, longestStreak: 4 },
  },
];

const standingsTable: SeasonTwoStandingRow[] = [
  { rank: 1, playerId: "7e1a9aeb-798a-48e9-8856-85ff1eae236a", name: "胡竹霖", seed: 1301, overall: 1530, forward: 1473, defender: 1400, games: 45, wins: 27, losses: 18, goals: 98 },
  { rank: 2, playerId: "2334bf4a-0ae4-4eeb-b6f0-82c23ee8ec22", name: "雷可洋", seed: 1343, overall: 1488, forward: 1436, defender: 1403, games: 61, wins: 35, losses: 26, goals: 140 },
  { rank: 3, playerId: "402ac18c-a909-4233-9824-43f1d3cf01ed", name: "张瑞航", seed: 1240, overall: 1488, forward: 1367, defender: 1437, games: 27, wins: 18, losses: 9, goals: 62 },
  { rank: 4, playerId: "3202d20b-081c-411e-9b18-114fa454a876", name: "周晨阳", seed: 1288, overall: 1432, forward: 1298, defender: 1363, games: 39, wins: 17, losses: 22, goals: 57 },
  { rank: 5, playerId: "0662b9de-b5d8-40c1-b478-59adc30e5e9c", name: "五点五", seed: 1283, overall: 1428, forward: 1357, defender: 1426, games: 37, wins: 24, losses: 13, goals: 104 },
  { rank: 6, playerId: "02c0b1bc-865e-4199-b86b-5369f24c6405", name: "陆鹏睿", seed: 1311, overall: 1340, forward: 1310, defender: 1265, games: 51, wins: 22, losses: 29, goals: 99 },
  { rank: 7, playerId: "43ea072f-26ff-57e8-b5f6-c7001ea16e58", name: "吴神宇", seed: 1200, overall: 1238, forward: 1241, defender: 1200, games: 1, wins: 1, losses: 0, goals: 4 },
  { rank: 8, playerId: "9155991a-86f5-51fb-828a-090804df6b6f", name: "朱泽木", seed: 1201, overall: 1202, forward: 1175, defender: 1251, games: 20, wins: 6, losses: 14, goals: 18 },
  { rank: 9, playerId: "515ee752-91a0-52c6-bcd3-68820d604e3f", name: "诗雨", seed: 1200, overall: 1166, forward: 1179, defender: 1183, games: 2, wins: 0, losses: 2, goals: 0 },
  { rank: 10, playerId: "9b6a601e-eb75-561c-a52a-69949752835a", name: "贾硕萌", seed: 1200, overall: 1079, forward: 1183, defender: 1020, games: 25, wins: 4, losses: 21, goals: 11 },
];

const rankingStories: RankingStory[] = [
  {
    title: "TOP 1 胡竹霖｜终局一剑定乾坤",
    byline: { surname: "Hu", nickname: "Kenny", givenName: "Zhulin" },
    verse: "终局一剑定乾坤",
    distinction: "总榜冠军 · 前锋榜第一 · 4 场 7:0 零封",
    facts: [
      { label: "终榜 / 前锋榜", value: "1530 / 1473" },
      { label: "战绩 / 胜率", value: "27 胜 18 负 · 60.0%" },
      { label: "零封参与 / 净胜球", value: "4 场 · +52" },
    ],
    body: [
      "前两季，胡竹霖像是给领奖台三号位办了月卡——Beta 第三，第一赛季还是第三。直到第二赛季 12 月 3 日晚上 19:40，他一脚把比分钉在 7:5，才算亲手撕掉了那张‘季军专业户’的标签。1530 分、比身后两位对手足足甩开 42 分，顺手把 1473 分的前锋榜第一也装进口袋。",
      "夺冠从不是顺风顺水的平推。11 月 19 日下午他一度滑到 1252 分，随后靠一波六连胜拉回节奏；真正恐怖的是他的窒息式碾压：整个第二赛季一共只出现五场 7:0，胡竹霖一个人在赢家阵营站了四场，自己则从未被剃过光头。11 月 25 日对阵雷可洋与新人诗雨，他更是一人包办本方全部七球，在 6:3 被追平到 6:6 后亲自完成致命一击。",
      "压轴戏留在 12 月 3 日晚。当天下午五点五还站在 1570 分的高空俯瞰全服，胡竹霖却在夜战里连环出拳：第 5 场联手雷可洋 7:0 零封对手完成反超，第 6 场从 6:2 被追到 6:5 的心跳时刻里，又是胡竹霖打进全季最后一球锁死胜局。起跑线并不靠前，冲线时却最狠——这是魔术手最干净利落的一季。",
    ].join("\n\n"),
  },
  {
    title: "TOP 2 雷可洋｜铁骨横刀战未休",
    byline: { surname: "Lei", nickname: "Cyanide", givenName: "Keyang" },
    verse: "铁骨横刀战未休",
    distinction: "总榜亚军（1488 同分 · 61 场）· 进球王 · 制胜球王",
    facts: [
      { label: "出勤 / 领跑", value: "61 场 · 10 天榜首" },
      { label: "已署名进球 / 制胜球", value: "140 球 / 15 球" },
      { label: "逆转胜 / 单日极值", value: "6 场 / 15 场" },
    ],
    body: [
      "如果只看半程走势，第二赛季几乎又要写成雷可洋的卫冕剧本。11 月 20 日登顶之后，他的名字在收盘榜首连挂了整整十天；全季 77 场比赛，他打了 61 场，12 月 3 日收官日更是一口气连轴转了 15 场。140 粒已署名进球、15 粒终场制胜球、6 次落后两球以上翻盘，每一项高强度输出都摆在最显眼的位置。",
      "更硬核的名场面出现在 12 月 3 日下午第 2 场：当时贾硕萌背着十四连败和全季最低的 1030 分站上球桌，雷可洋镇守后卫位置，硬生生一个人包办全队全部 7 球，在 6:2 被陆鹏睿、五点五追至 6:6 的绝境下通过点球决胜把胜利砸了出来。后场砍七球，全季仅此一份。",
      "收官日体能见底让他一度跌回 1417 分，但在最后两场夜战搭档胡竹霖连拿 7:0 和 7:5，生生把终榜拉回 1488 分。与张瑞航分毫不差，最终凭借 61 场对 27 场的有效出场厚度守住第二。没能连冠，却打出了全服最厚的一本战绩账。",
    ].join("\n\n"),
  },
  {
    title: "TOP 3 张瑞航｜不动如山镇八方",
    byline: { surname: "Zhang", nickname: "Norb", givenName: "Ruihang" },
    verse: "不动如山镇八方",
    distinction: "总榜季军（1488 同分 · 27 场）· 后卫榜第一 · 胜率第一",
    facts: [
      { label: "后卫榜 / 总分跃升", value: "1437（#1）· +248" },
      { label: "战绩 / 胜率", value: "18 胜 9 负 · 66.7%" },
      { label: "两球领先被翻盘 / 乌龙", value: "0 次 / 仅 1 次" },
    ],
    body: [
      "第一赛季收官时，张瑞航排在第六（1322 分），开季继承分只有 1240。到了第二赛季封板，他的名字直接冲进 1488 分——与卫冕冠军雷可洋完全同分，仅因出场次数较少位列第三。短短 27 场比赛，净涨 248 分，18 胜 9 负的 66.7% 胜率领跑所有常规选手。",
      "这趟飙升没有任何水分，全靠极致的容错率撑起来。他以 1437 分登顶后卫榜，前锋榜 1367 分同样杀进前三；更离谱的是两项防守硬指标：只要他所在一方建立过两球以上领先（共 17 场），本季无一被翻盘；27 场比赛仅录得 1 次乌龙（场均 0.037），堪称全服最稳的球杆。",
      "还有一组让对手头皮发麻的搭档数据：张瑞航与胡竹霖搭档 4 战全胜（28:9），与雷可洋搭档 4 战全胜（28:12），与陆鹏睿搭档也是 4 战全胜（28:12）——联手三位核心合计 12 胜 0 负。他不抢最吵的镜头，却总把球桌变成最难被攻破的堡垒。",
    ].join("\n\n"),
  },
];

const competitiveAwards: SeasonAward[] = [
  {
    id: "s2-golden-pair",
    title: "金牌搭档 · 完美阵型",
    subtitle: "四战全胜 28:9，张瑞航百搭通杀",
    winner: "张瑞航、胡竹霖（4 胜 0 负 · 净胜 +19）",
    story:
      "按合作至少 3 场、胜率与净胜球排序，张瑞航与胡竹霖以 4 战全胜、进 28 球仅失 9 球（净胜 +19）夺下金牌搭档；同样保持 4 战全胜的还有张瑞航×雷可洋（+16）与张瑞航×陆鹏睿（+16）——张瑞航简直把百搭写成了定律。高频搭档里，五点五×雷可洋 11 战 10 胜（90.9%、净胜 +35）则是全季最具威慑力的长跑王牌。",
    evidence: "合作 ≥3 场按胜率、场次、净胜球排序；张瑞航×胡竹霖 4-0 (+19) 居首，五点五×雷可洋 10-1 (+35) 为 10 场以上最高。",
    matchIds: ["43aaa7d3-d303-55a5-b3c5-60a78017c47d", "ae6bded8-e855-577a-94b5-559cac6d38ff"],
  },
  {
    id: "s2-win-streak",
    title: "六连胜俱乐部",
    subtitle: "三强齐平赛季最高连胜线",
    winner: "胡竹霖、雷可洋、五点五 · 各 6 连胜",
    story:
      "第二赛季没人能把连胜拉到七场以上，但胡竹霖、雷可洋与五点五全部精准停在了六连胜。换搭档、切攻守，三股势头轮流接管不同阶段，也让整季的争冠悬念一直拖到最后一个夜晚。",
    evidence: "总览口径个人连续完赛胜场，平局或失利中断；三人以 6 连胜并列本季最高。",
    matchIds: [],
  },
  {
    id: "s2-positions",
    title: "双线之巅",
    subtitle: "前锋看魔术手，后场看铁壁",
    winner: "最佳前锋：胡竹霖（1473）｜最佳后卫：张瑞航（1437）",
    story:
      "上季三榜被雷可洋一人包圆，这一季位置王座正式分家：胡竹霖在前锋位 21 场 12 胜、轰下 68 粒已署名进球，以 1473 分夺走前锋榜第一；张瑞航在后卫位 13 场 9 胜，用 1437 分稳坐后场头把交椅。雷可洋（前锋 #2 / 后卫 #3）与五点五（后卫 #2）紧贴身后，位置格局全面开花。",
    evidence: "对应位置有效出场 ≥3 场，按位置终榜段位分排序。",
    matchIds: [],
  },
  {
    id: "s2-shutout-king",
    title: "零封统治者",
    subtitle: "全季五场 7:0，四场站赢家这边",
    winner: "胡竹霖 · 4 场 7:0 零封",
    story:
      "77 场比赛一共只打出五次 7:0 零封，胡竹霖一个人就参与了四次——先后搭档张瑞航、雷可洋（两次）与五点五把对手按在零分线外，自己全年零封吃蛋次数为 0。别人零封靠手热，魔术手零封像开了固定档期。",
    evidence: "按终场失球为 0 的团队完赛统计；胡竹霖 4 次居首，雷可洋、张瑞航各 2 次。",
    matchIds: [
      "43aaa7d3-d303-55a5-b3c5-60a78017c47d",
      "57889850-1c9a-5b14-9c50-3d75685888ad",
      "401f6112-2451-517d-be3a-d0226c904cde",
      "cd4409f6-9a1d-5fa1-8f29-72208c86affc",
    ],
  },
  {
    id: "s2-comeback-king",
    title: "逆风翻盘主理人",
    subtitle: "落后两球？比赛才刚热身",
    winner: "雷可洋 · 6 次逆转获胜",
    story:
      "全季逐球记录中，雷可洋 6 次在至少落后 2 球的局面下完成逆转，包括 11 月 19 日搭档张瑞航从 0:4 爬回来的点球大翻盘。陆鹏睿（5 次）与五点五（4 次）紧追其后。只要终场哨没吹，对面领先两球从来不算安全垫。",
    evidence: "逐球完赛记录中，曾落后对手至少 2 球并最终取胜的场次；雷可洋 6 场第一。",
    matchIds: ["626bef51-c125-51aa-92b0-84679c5758e5", "590f222e-0978-5c5a-97cf-2628af3220d9"],
  },
  {
    id: "s2-efficiency",
    title: "效率天花板",
    subtitle: "出场不贪多，胜率拉最满",
    winner: "张瑞航 66.7%｜五点五 64.9%",
    story:
      "在出场至少 10 场的常规选手中，张瑞航交出 27 场 18 胜（66.7%）的最高胜率，五点五以 37 场 24 胜（64.9%）紧随其后，两人也是本季唯二胜率突破六成四的选手。对比高出勤的拉锯战，他们把每一场有效局的价值榨到了极致。",
    evidence: "限定出场 ≥10 场；张瑞航 18/27 = 66.7%，五点五 24/37 = 64.9%。",
    matchIds: [],
  },
  {
    id: "s2-sprint",
    title: "末节冲刺奖",
    subtitle: "1193 谷底起跑，收官四连胜反超",
    winner: "周晨阳 · 终榜 1432（较谷底 +239）",
    story:
      "11 月 20 日跌到 1193 分时，没人想到周晨阳会抢下第四名。但他先用一场 +67 分的 7:0 大胜稳住阵脚，再在 12 月 1 日晚到 3 日下午打出一波收官四连胜（7:6、7:1、7:5、7:3），硬是反超五点五 4 分冲线。慢热不要紧，冲线够快就行。",
    evidence: "11.20 谷底 1193 分 → 12.03 终榜 1432 分，收官个人 4 连胜为全服最长收官连胜。",
    matchIds: ["f069aa02-3214-563a-bbe8-2b4c13ee13cb", "77dae9d8-df54-5a6e-854c-aea41a6785cd"],
  },
  {
    id: "s2-icebreaker",
    title: "寒冬破冰奖",
    subtitle: "十四连败压顶，点球一击见天光",
    winner: "贾硕萌 · 14 连败后 7:6 止跌",
    story:
      "从 11 月 17 日第 6 场到 12 月 3 日下午第 1 场，贾硕萌扛过了整整 14 场连败，总分跌至全季最低的 1030 分。但下一场他搭档雷可洋 7:6 点球惊险破冰（单场暴涨 +62 分），紧接着又联手张瑞航 7:3 再拿一胜。25 场不逃课，四场胜利全打在锋线——这股不服输的劲儿值得一座奖杯。",
    evidence: "个人连续完赛 14 连败（11.17—12.03），于 12.03 下午第 2 场 7:6 终结。",
    matchIds: ["c538e8cf-e24f-5ac2-883a-a08935fac84c", "46835b58-5c12-5bca-9039-4036455be848", "e9f1669a-ffac-548b-a703-55fa2d84ad55"],
  },
];

const funAwards: SeasonAward[] = [
  {
    id: "s2-discipline",
    title: "红黄牌风云奖",
    subtitle: "G超纪律史上的第一张红牌",
    winner: "陆鹏睿 · 5 黄 1 红（全季 9 牌占 6 牌）",
    story:
      "第二赛季正式上线红黄牌纪录，7 场比赛一共掏出 9 张牌，陆鹏睿一人承包了 5 黄 1 红。从拖延时间吃黄、嘲讽送点吃黄，到 11 月 30 日晚那场载入史册的‘两黄变一红罚下’（叠加 0:7 惨败），他几乎把纪律手册里的条款挨个亲测了一遍。雷可洋（2 黄）与周晨阳（1 黄）只能甘拜下风。",
    evidence: "第二赛季全部 7 场含判罚记录的完赛，共 8 黄 1 红；陆鹏睿 5 黄 1 红居首。",
    matchIds: [
      "fcd79b99-0ef1-51d6-9253-c86762a6dd07",
      "6df684a2-416b-5a16-ab40-60ef950c11b9",
      "57889850-1c9a-5b14-9c50-3d75685888ad",
      "89d0e25a-3a8e-50da-830a-9219bf95922d",
    ],
  },
  {
    id: "s2-iron-spine",
    title: "钢铁脊梁奖",
    subtitle: "腰椎间盘突出？照样身残志坚硬刚 61 场",
    winner: "雷可洋 · 带伤铁人（61 场 / 单日 15 场）",
    story:
      "别人打桌足靠手腕，雷可洋这一季靠的是钢铁般的意志——和一根扛住了一切的腰。在腰椎间盘突出的情况下，他依旧身残志坚准时赴约 G超：全季 77 场比赛打了 61 场（79.2% 出勤率），12 月 3 日收官日甚至一口气连轴转 15 场，顺手轰进全服最高的 140 粒已署名进球与 15 记终场制胜球。轻伤不下火线已经不够形容这份热爱，这座特别奖杯致敬全服最硬的脊梁——顺便提醒：第三赛季双球开打，请先护好腰，再进好球。",
    evidence: "第二赛季特别致敬奖 · 腰椎间盘突出期间坚持出战 61 场，单日最高 15 场、已署名进球 140 粒与制胜球 15 粒均为全季第一。",
    matchIds: ["46835b58-5c12-5bca-9039-4036455be848"],
  },
  {
    id: "s2-same-match-extreme",
    title: "同场冰火奖",
    subtitle: "单季最大火箭与降落伞，出自同一局",
    winner: "周晨阳 (+67) × 陆鹏睿 (−55)",
    story:
      "11 月 19 日下午第 5 场，张瑞航、周晨阳 7:0 横扫陆鹏睿、雷可洋。终场哨一响，数据后台同时蹦出两条赛季极值：周晨阳狂飙 +67 分（基础 +57 + 后卫首胜 +10）登顶单场最大涨幅，对面陆鹏睿直接俯冲 −55 分领走单场最大跌幅。悲喜不相通，但积分表把他们精准钉在了同一行。",
    evidence: "比较全体逐场总榜结算前后变动（含每日奖励）；两项极值均发生于同一场比赛。",
    matchIds: ["f069aa02-3214-563a-bbe8-2b4c13ee13cb"],
  },
  {
    id: "s2-spin-vanguard",
    title: "爆冲三日急先锋",
    subtitle: "40 分钟九连战，狂转球杆我最熟",
    winner: "陆鹏睿 · 爆冲试行期 6 胜 2 负",
    story:
      "第二赛季开局三天开放‘爆冲流’试行，11 月 17 日午间短短 40 分钟内一口气轰完 9 场爆冲实验、灌进 94 球（场均 10.44 球）。陆鹏睿迅速摸透高速旋转节奏，交出 6 胜 2 负领跑试行期，顺势拿下开季前两天的收盘榜首。",
    evidence: "统计北京时间 11 月 16 日至 18 日试行期全部 9 场完赛；陆鹏睿 6 胜 2 负最佳。",
    matchIds: ["8f56807a-f707-5ae3-8beb-14e37233ef09", "a053a4a7-6640-5947-9071-831608f2d503"],
  },
  {
    id: "s2-seven-club",
    title: "一人七球殿堂",
    subtitle: "今天这七个球，不劳队友费心",
    winner: "五点五、胡竹霖、雷可洋",
    story:
      "三位狠人各交出一份‘单场独进七球’的个人秀：11 月 19 日五点五 7:3 率先达阵，11 月 25 日胡竹霖在 7:6 悬念局里一人打穿全场，12 月 3 日雷可洋更是在后卫位置上轰进全部 7 球带队点球绝杀。队友只需安心看戏，记分员手速直接拉满。",
    evidence: "逐球记录中单人正常进球达 7 球（不含乌龙），本季共 3 场。",
    matchIds: [
      "0ef5fc67-53b0-50ee-8b9d-df71a58a1850",
      "f1a886dd-3780-5961-8f31-8865efd94b52",
      "46835b58-5c12-5bca-9039-4036455be848",
    ],
  },
  {
    id: "s2-throne-ten",
    title: "十日铁王座",
    subtitle: "榜首坐得最久，剧本偏要收官翻转",
    winner: "雷可洋 · 10 天收盘榜首",
    story:
      "17 天赛季日历里，雷可洋从 11 月 20 日到 29 日连坐十天头把交椅，占比近六成。五点五在最后阶段接管三天并冲上 1570 分峰值，结果两位长租客全被胡竹霖在 12 月 3 日收官夜一锤定音。领跑天数最长≠最终夺冠，这就是 G超积分榜的残酷魅力。",
    evidence: "11 月 17 日至 12 月 3 日共 17 天每日收盘总榜，无赛日顺延；雷可洋 10 天第一。",
    matchIds: [],
  },
  {
    id: "s2-own-goal",
    title: "金乌龙奖",
    subtitle: "脚感太烫，偶尔分不清哪边球门",
    winner: "朱泽木 · 场均 0.20 次（4 次 / 20 场）",
    story:
      "按逐球完赛场均乌龙排序（至少 3 场），朱泽木以 20 场 4 次乌龙（0.20 次/场）摘得本季金乌龙奖；雷可洋虽然以 11 次领跑乌龙总量，但凭借 61 场的庞大分母以 0.18 次/场惊险避开奖杯。友情提示：下赛季场上同时有两个球，乌龙榜恐怕要迎来史诗级通胀。",
    evidence: "逐球完赛 ≥3 场按场均乌龙排序；朱泽木 4/20 = 0.200 居首，雷可洋 11/61 = 0.180 次之。",
    matchIds: [],
  },
  {
    id: "s2-funny-pair",
    title: "快乐搭档奖",
    subtitle: "十五次联手，送出八份自产大礼",
    winner: "陆鹏睿、雷可洋 · 合作 15 场 8 乌龙",
    story:
      "两位高人气搭档合作了全季最多的 15 场球，战绩 6 胜 9 负，顺便合力贡献 8 粒乌龙球，遥遥领先所有组合。单拎出来都是进攻大杀器，站到同一边却总能整出意想不到的喜剧效果，快乐指数直接拉满。",
    evidence: "合作 ≥3 场且同场两人乌龙总数最高；陆鹏睿×雷可洋 8 次乌龙居首。",
    matchIds: ["bac06fe9-9005-5c33-9f7c-6aa68fcf4232", "f069aa02-3214-563a-bbe8-2b4c13ee13cb"],
  },
  {
    id: "s2-rival",
    title: "头号宿敌",
    subtitle: "二十二次隔桌相望，账本先记下",
    winner: "陆鹏睿 → 雷可洋（8 胜 14 负）",
    story:
      "第二赛季隔桌交手最狠的一对冤家：陆鹏睿 22 次站在雷可洋对面，赢了 8 场，输掉 14 场。另一边，五点五与雷可洋 20 次交手恰好打成 10 胜 10 负平手。旧账封存在第二赛季，第三赛季两颗球同时滚起来，恩怨正好重新算。",
    evidence: "交手 ≥3 场按负场数排序；陆鹏睿对雷可洋 14 负为全季最多。",
    matchIds: [],
  },
  {
    id: "s2-overturned",
    title: "领先体验卡",
    subtitle: "优势先体验，结局先别问",
    winner: "周晨阳 · 6 次领先 ≥2 球遭逆转",
    story:
      "22 次建立过至少两球领先，其中 6 场最终被对手翻盘——周晨阳以 6 次被逆转收下本季领先体验卡（胡竹霖、陆鹏睿各 4 次紧随）。好在他用收官四连胜和总榜第四证明了：体验卡虽多，心态从没掉线。",
    evidence: "逐球完赛中曾领先 ≥2 球但最终落败的场次；周晨阳 6/22 次居首。",
    matchIds: ["626bef51-c125-51aa-92b0-84679c5758e5", "61e62e43-05b4-54d6-8c87-32c88e46a093"],
  },
  {
    id: "s2-penalty-kings",
    title: "点球大心脏",
    subtitle: "一到 6:6 点球决胜，他们从不手软",
    winner: "五点五（5 胜 2 负）& 周晨阳（4 粒决胜球 · 搭档 4-0）",
    story:
      "全季 8 场点球决胜，五点五出战 7 场拿下 5 胜（71.4% 胜率）独占胜场榜首；周晨阳 6 战 4 胜且亲自轰进其中 4 粒终场决胜球（占已署名决胜球 4/7）。两人一搭档更是直接开启点球无敌模式：4 战全胜（100%），还在 11 月 21 日午间背靠背两连场点球双杀陆鹏睿、雷可洋，把 6:6 变成了自家后花园。",
    evidence: "统计本季全部 8 场标注「点球决胜」的 7:6 完赛；五点五×周晨阳 4 胜 0 负、周晨阳 4 粒决胜球均为第一。",
    matchIds: [
      "bac06fe9-9005-5c33-9f7c-6aa68fcf4232",
      "fc7550d1-7a86-550c-8cfb-27d12572166b",
      "d8a28afc-6e4f-5dda-bde4-40e8c15525f1",
      "3bf17cbe-6fbd-5670-b260-938bc352c038",
    ],
  },
  {
    id: "s2-penalty-curse",
    title: "点球魔咒与送点大户",
    subtitle: "6:6 频频饮恨，还有 5 次黄牌送点套餐",
    winner: "陆鹏睿（点球 1 胜 5 负 · 陆雷 0 胜 3 负）",
    story:
      "点球桌上有人欢喜就有人心碎：陆鹏睿 6 次打进点球决胜只赢下 1 场（16.7%），与雷可洋搭档更是遭遇 0 胜 3 负的点球魔咒（三战全败于五点五、周晨阳）。此外本季 8 张黄牌里有 5 张直接附带‘点球套餐’——陆鹏睿与雷可洋各领 2 次（含嘲讽送点、坠球争议送点），周晨阳领 1 次，让点球戏份贯穿整季。",
    evidence: "点球决胜 8 场中陆鹏睿 1-5、陆鹏睿×雷可洋 0-3；另有 5 条黄牌判罚记录明确附带点球。",
    matchIds: [
      "6df684a2-416b-5a16-ab40-60ef950c11b9",
      "f41f0593-ebfa-5541-ab29-b28511fb87c7",
      "f136916c-ccc0-5841-97d5-2d393225ada4",
      "89d0e25a-3a8e-50da-830a-9219bf95922d",
      "77dae9d8-df54-5a6e-854c-aea41a6785cd",
    ],
  },
];

const awards = [
  ...competitiveAwards.map((a) => ({ ...a, category: "竞技荣誉 · 实力与硬仗" })),
  ...funAwards.map((a) => ({ ...a, category: "特别颁奖 · 纪律、名场面与另类榜单" })),
];

const recordBook: NonNullable<SeasonReport["recordBook"]> = {
  entries: [
    {
      label: "赛季最高总榜积分",
      value: "1570",
      name: "五点五",
      note: "12.03 13:53 触顶 · 当晚滑落至 1428，较峰值回撤 142 分",
      matchId: "596d422c-d9d9-5241-8396-9739c0b484e9",
    },
    {
      label: "赛季最低总榜积分",
      value: "1030",
      name: "贾硕萌",
      note: "12.03 13:27 跌至谷底 · 紧接下场 7:6 暴涨 +62 止血",
      matchId: "c538e8cf-e24f-5ac2-883a-a08935fac84c",
    },
    {
      label: "单场最大涨幅",
      value: "+67",
      name: "周晨阳",
      note: "11.19 7:0 零封 · 1204 → 1271（基础 +57，后卫首胜 +10）",
      matchId: "f069aa02-3214-563a-bbe8-2b4c13ee13cb",
    },
    {
      label: "单场最大跌幅",
      value: "−55",
      name: "陆鹏睿",
      note: "11.19 同一场 0:7 · 1449 → 1394，与最大涨幅同框诞生",
      matchId: "f069aa02-3214-563a-bbe8-2b4c13ee13cb",
    },
  ],
  days: [
    { date: "2026-11-17", name: "陆鹏睿", points: 1390 },
    { date: "2026-11-18", name: "陆鹏睿", points: 1390 },
    { date: "2026-11-19", name: "胡竹霖", points: 1386 },
    { date: "2026-11-20", name: "雷可洋", points: 1490 },
    { date: "2026-11-21", name: "雷可洋", points: 1454 },
    { date: "2026-11-22", name: "雷可洋", points: 1454 },
    { date: "2026-11-23", name: "雷可洋", points: 1454 },
    { date: "2026-11-24", name: "雷可洋", points: 1454 },
    { date: "2026-11-25", name: "雷可洋", points: 1444 },
    { date: "2026-11-26", name: "雷可洋", points: 1444 },
    { date: "2026-11-27", name: "雷可洋", points: 1444 },
    { date: "2026-11-28", name: "雷可洋", points: 1444 },
    { date: "2026-11-29", name: "雷可洋", points: 1444 },
    { date: "2026-11-30", name: "五点五", points: 1503 },
    { date: "2026-12-01", name: "五点五", points: 1555 },
    { date: "2026-12-02", name: "五点五", points: 1555 },
    { date: "2026-12-03", name: "胡竹霖", points: 1530 },
  ],
  note: "积分极值按站内公开总榜逐场结算回放（含每日首胜与参与奖励，不含开季继承分）。领跑日历覆盖北京时间 11 月 17 日至 12 月 3 日共 17 天（8 个比赛日），无比赛日沿用前值，仅比较当时已有完赛记录的球员。",
};

const rookies: NonNullable<SeasonReport["rookies"]> = [
  {
    name: "吴神宇",
    debut: "12 月 1 日首秀",
    record: "1 场 · 1 胜 0 负",
    title: "首秀即轰四球，2:6 绝境上演并列最大翻盘",
    body: "只在 12 月 1 日晚出战一场，却直接贡献了第二赛季最具爆炸力的入场式。搭档五点五面对周晨阳、胡竹霖一度陷入 2:6 绝境，吴神宇在前锋位独进四球稳住军心，最终靠点球决胜 7:6 惊天翻盘。1238 分、100% 胜率，一战就让全服记住了名字。",
  },
  {
    name: "诗雨",
    debut: "11 月 25 日首秀",
    record: "2 场 · 0 胜 2 负",
    title: "上来就硬刚终榜冠军，首战打满 6:7 悬念",
    body: "11 月 25 日晚连打两场，先后体验了后卫与前锋两个位置。首秀搭档雷可洋直接碰上胡竹霖、周晨阳，在 3:6 落后下把比分硬生生追到 6:6，最终仅以 6:7 一球惜败。1166 分的第一份档案里，首胜尚未落袋，大心脏已经提前亮过相。",
  },
];

const highlights: MatchStory[] = [
  {
    id: "s2-comeback-four-a",
    title: "0:4 绝境起步，点球决胜翻过四球天堑",
    matchId: "626bef51-c125-51aa-92b0-84679c5758e5",
    time: "2026-11-19T05:46:31.920Z",
    home: "张瑞航、雷可洋",
    away: "陆鹏睿、周晨阳",
    homeScore: 7,
    awayScore: 6,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "陆鹏睿四连击", score: "0:4" },
      { label: "对手赛点", score: "4:6" },
      { label: "追平拖入点球", score: "6:6" },
      { label: "逆转终场", score: "7:6" },
    ],
    paragraphs: [
      "11 月 19 日下午首战刚一恢复常规规则，球桌就送上全季并列最大的四球逆转。陆鹏睿开场手感烫得发红，一口气连灌四球打出 4:0 梦幻开局，随后又借乌龙把比分推到 6:4 拿到赛点。",
      "绝境之下，张瑞航与雷可洋拒绝缴械：先追回三球稳住阵脚，4:6 时连咬两分硬拖进 6:6 点球决胜并笑到最后。整场没有一秒提前松手，也为两人本季 4 战全胜的合作定下硬汉基调。",
    ],
  },
  {
    id: "s2-fire-and-ice",
    title: "7:0 冰火局：全季最大涨幅与最大跌幅同框诞生",
    matchId: "f069aa02-3214-563a-bbe8-2b4c13ee13cb",
    time: "2026-11-19T06:12:19.720Z",
    home: "张瑞航、周晨阳",
    away: "陆鹏睿、雷可洋",
    homeScore: 7,
    awayScore: 0,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "张瑞航连下两城", score: "2:0" },
      { label: "乌龙雪上加霜", score: "4:0" },
      { label: "终场零封", score: "7:0" },
    ],
    paragraphs: [
      "一场把积分曲线直接拉爆的 7:0。张瑞航火力全开独中五元，对面还送出一粒乌龙，最终陆鹏睿与雷可洋颗粒无收吞下惨败。",
      "终场结算写下本季最戏剧化的数字镜像：周晨阳一口气暴涨 +67 分（含 10 分后卫首胜），拿下全季单场最大涨幅；而陆鹏睿同一瞬间狂跌 −55 分，领走单场最大跌幅。同一张球桌，一半是火箭发射场，一半是自由落体。",
    ],
  },
  {
    id: "s2-seesaw-four",
    title: "四度易主，点球绝杀打穿午间拉锯战",
    matchId: "bac06fe9-9005-5c33-9f7c-6aa68fcf4232",
    time: "2026-11-21T05:08:36.160Z",
    home: "五点五、周晨阳",
    away: "陆鹏睿、雷可洋",
    homeScore: 7,
    awayScore: 6,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "客队反超", score: "1:3" },
      { label: "主队连拿四球", score: "5:3" },
      { label: "客队夺回赛点", score: "5:6" },
      { label: "点球绝杀", score: "7:6" },
    ],
    paragraphs: [
      "全季领先权易手最多的一场球（共 4 次）。雷可洋开场先送乌龙，接着陆鹏睿、雷可洋反打 3:1；周晨阳与五点五马上回敬一波四连击翻到 5:3，对面又连追三球反手握住 6:5 赛点。",
      "关键时刻先凭乌龙扳成 6:6，最后由周晨阳稳稳送出制胜一球。没有哪一分钟能喘口气，这场午间点球局把胶着二字拉到了满格。",
    ],
  },
  {
    id: "s2-hu-seven",
    title: "胡竹霖独进七球，新人首秀险些掀翻准冠军",
    matchId: "f1a886dd-3780-5961-8f31-8865efd94b52",
    time: "2026-11-25T11:34:00.000Z",
    home: "胡竹霖、周晨阳",
    away: "雷可洋、诗雨",
    homeScore: 7,
    awayScore: 6,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "雷可洋先声夺人", score: "1:2" },
      { label: "魔术手拉开差距", score: "6:3" },
      { label: "连追三球逼平", score: "6:6" },
      { label: "第七球绝杀", score: "7:6" },
    ],
    paragraphs: [
      "一面是势不可挡的个人秀，一面是初生牛犊的惊艳首秀。胡竹霖包办本方全部七粒进球，从 1:2 落后一路打到 6:3 看似稳操胜券。",
      "但雷可洋带着首秀的诗雨连追三球把悬念硬生生拉回 6:6。最后关头胡竹霖顶住反扑打进个人第七球——冠军的冷血手感和新人的顽强韧劲，在这场 7:6 里正面撞出了火星。",
    ],
  },
  {
    id: "s2-red-card-shutout",
    title: "两黄变一红，一场写进 G超纪律史的 7:0",
    matchId: "57889850-1c9a-5b14-9c50-3d75685888ad",
    time: "2026-11-30T11:13:53.030Z",
    home: "雷可洋、胡竹霖",
    away: "陆鹏睿、五点五",
    homeScore: 7,
    awayScore: 0,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "胡竹霖三连击", score: "3:0" },
      { label: "五点五乌龙", score: "5:0" },
      { label: "两黄变一红 & 零封", score: "7:0" },
    ],
    paragraphs: [
      "11 月 30 日晚第 5 场，比分牌还没写完，纪律手册先添了新章节。胡竹霖开场三球定调、雷可洋补刀三球，加上五点五一记乌龙，雷胡组合一路平推 7:0。",
      "更让全场沸腾的是判罚记录：陆鹏睿单场领到两张黄牌，累积两黄变一红被罚出场，诞生了第二赛季（也是 G超联赛记录中）唯一一张红牌。比分惨烈，节目效果却直接拉满。",
    ],
  },
  {
    id: "s2-rookie-miracle",
    title: "2:6 到 7:6！新人吴神宇首秀演四球惊天逆转",
    matchId: "61e62e43-05b4-54d6-8c87-32c88e46a093",
    time: "2026-12-01T10:58:41.146Z",
    home: "吴神宇、五点五",
    away: "周晨阳、胡竹霖",
    homeScore: 7,
    awayScore: 6,
    moments: [
      { label: "开局", score: "0:0" },
      { label: "陷入绝境", score: "2:6" },
      { label: "吴神宇连追两球", score: "4:6" },
      { label: "乌龙+五点五追平", score: "6:6" },
      { label: "点球绝杀", score: "7:6" },
    ],
    paragraphs: [
      "最好的新人剧本应该怎么写？吴神宇给出的答案是：上来先落后四个球，再把冠军班底掀翻。面对周晨阳、胡竹霖的 6:2 赛点压迫，这位首秀前锋丝毫不怵，包办本方前四粒进球死死咬住生机。",
      "随后胡竹霖一记乌龙送出转折，五点五接管尾声连进两球，在点球决胜中以 7:6 完成连拿五分的史诗大逆转。全场只有这一场出场记录，却足以列入赛季必看回放。",
    ],
  },
  {
    id: "s2-defender-seven",
    title: "后卫独进七球！雷可洋一己之力砸碎十四连败",
    matchId: "46835b58-5c12-5bca-9039-4036455be848",
    time: "2026-12-03T05:36:06.070Z",
    home: "贾硕萌、雷可洋",
    away: "陆鹏睿、五点五",
    homeScore: 7,
    awayScore: 6,
    moments: [
      { label: "雷可洋四连发", score: "4:0" },
      { label: "手握四球赛点", score: "6:2" },
      { label: "被连追四球", score: "6:6" },
      { label: "第七球破冰", score: "7:6" },
    ],
    paragraphs: [
      "站在 14 连败和全季最低 1030 分的悬崖边，贾硕萌等来了本季最硬核的队友火力。坐镇后卫位的雷可洋开场连灌四球，一度把比分拉到 6:2。",
      "陆鹏睿、五点五不甘束手，连追四球硬把比赛拉回 6:6 点球决胜。生死一球，依然是后场的雷可洋一锤定音——单场 7 球全记在后卫名下，既把五点五从 1555 拉下一截，也终于让贾硕萌长舒一口气。",
    ],
  },
  {
    id: "s2-grand-finale",
    title: "收官夜落槌：6:5 惊魂后，胡竹霖亲手封印冠军",
    matchId: "29014370-79f5-5bca-8f7d-31232962b82a",
    time: "2026-12-03T11:40:33.893Z",
    home: "雷可洋、胡竹霖",
    away: "朱泽木、五点五",
    homeScore: 7,
    awayScore: 5,
    moments: [
      { label: "胡竹霖首开纪录", score: "1:0" },
      { label: "拉开四球优势", score: "6:2" },
      { label: "被连追三球惊魂", score: "6:5" },
      { label: "赛季最后一球封王", score: "7:5" },
    ],
    paragraphs: [
      "第二赛季第 77 场、也是最后一战，把所有的排名悬念压缩进最后五分钟。刚在前一场 7:0 零封对手完成榜首反超的胡竹霖与雷可洋，开局一路打到 6:2，眼看冠军已经入囊。",
      "朱泽木与五点五却在绝境下连追三球逼到 6:5（其中还夹着胡竹霖一记乌龙），把心跳拉满。关键时刻胡竹霖没有把剧本交给别人——亲自轰进全季第 796 球，7:5 盖章封王（1530 分），同时也把雷可洋送上 1488 分惊险抢下亚军。",
    ],
  },
];

const opening =
  "17 天日历，8 个比赛日，77 场完赛，796 次球网震颤。G超第二赛季「爆冲流」正式收官：这一季不仅带来狂转球杆的三日爆冲试验，更是 G超历史上首次正式引入红黄牌判罚与点球机制的赛季。赛场规则扩容，戏剧性也随之拉满——12 月 3 日下午还站在 1570 分云端的五点五一夜滑落至第五，连续两季屈居第三的胡竹霖在夜战连胜压线，亲手打进本季最后一球以 1530 分首度加冕；身后雷可洋与张瑞航同积 1488 分，一场 61 场厚度与 66.7% 胜率的正面碰撞分出二、三。77 场里藏着 21 场两球内激战、8 场点球决胜、5 次黄牌送点、5 场 7:0 零封、9 张红黄牌与两位惊艳新人——数据已经锁进档案，现在把整季高光摊开复盘。";

const closing =
  "第二赛季「爆冲流」的 77 场赛果、十人定版称号与 1530 分的冠军纪录，今日正式封板入库。从今天起（2026 年 12 月 7 日至 20 日），G超第三赛季「双球赛季」全面开战——起始段位分按第二赛季终榜超出 1200 部分的 33% 继承，所有胜负清零重启。如果说爆冲流拼的是瞬间转速，那双球赛季拼的就是双线脑速与极限抗压：球桌上同时飞驰两颗球，新王要守擂，同分的追兵要翻盘，红黄牌记录员也已就位。封存这一季的狂飙，去迎接更疯狂的下一章。";

export const seasonTwoReport: SeasonTwoReport = {
  article: {
    id: "s2-final",
    season: "s2",
    publishedAt: "2026-12-07T12:00:00+08:00",
    title: "第二赛季收官：全员上桌，爆冲季把悬念留到了最后一球",
    summary:
      "77 场、796 球、10 人共战。爆冲三日狂飙、新王夜战登顶、1488 同分对决、首张两黄变一红、腰伤铁人 61 场硬刚与新人首秀四球大翻盘——这一季，每个站上球桌的人都写下了名场面。",
    body: [
      opening,
      "新面孔档案\n新人按 Beta 与第一赛季均无完赛、第二赛季首次出场认定，共 2 位。",
      ...rookies.map((r) => `${r.name}｜${r.debut}｜${r.record}\n${r.title}：${r.body}`),
      `终榜 TOP 3：${top3
        .map(
          (p, i) =>
            `TOP ${i + 1} ${p.player.name} ${p.rankPoints.overall} 分（${p.overall.wins} 胜 ${p.overall.losses} 负）`,
        )
        .join("；")}。`,
      ...rankingStories.map((s) => `${s.title}\n${s.body}`),
      "赛季纪录册",
      ...recordBook.entries.map((e) => `${e.label}｜${e.name} ${e.value}\n${e.note}`),
      `17 天收盘榜首流转\n${recordBook.days.map((d) => `${d.date} ${d.name} ${d.points} 分`).join(" / ")}`,
      ...awards.map((a) => `${a.title}｜${a.winner}\n${a.story}`),
      ...highlights.map(
        (h) =>
          `名局复盘｜${h.title}（${h.home} ${h.homeScore}:${h.awayScore} ${h.away}）\n${h.paragraphs.join("\n")}`,
      ),
      seasonTwoTitleEdition.label,
      ...seasonTwoTitleEdition.players.map(
        (p) => `${p.name}｜${p.title}：${p.reason}`,
      ),
      closing,
    ].join("\n\n"),
  },
  top3,
  rankingStories,
  awards,
  rookies,
  highlights,
  recordBook,
  finished: 77,
  detailed: 77,
  titleEdition: seasonTwoTitleEdition,
  seasonLabel: "第二赛季封板终榜",
  closingTitle: "封存爆冲流，直奔双球赛季",
  methodology:
    "封板快照取自 2026 年 12 月 7 日线上库（revision 750），最后一场完赛为北京时间 12 月 3 日 19:40。77 场完赛全部含逐球记录，其中 162 球未归属到个人，个人进球类与制胜球统计均仅计已署名正常进球；部分场次带「比分推断」或「待核」标注，回放严格依据现存记录。",
  numbers: [
    { label: "封板完赛", value: "77 场" },
    { label: "赛季总进球", value: "796 球" },
    { label: "出场球员", value: "10 位" },
    { label: "点球 / 两球内", value: "8 / 21 场" },
  ],
  telemetryBrief: [
    { label: "爆冲试行期", value: "9 场 · 94 球", note: "11.17 午间 40 分钟快节奏轰完，场均 10.44 球" },
    { label: "首次引入红黄牌", value: "8 黄 1 红", note: "本季首启纪律判罚，7 场出牌，陆鹏睿 5 黄 1 红" },
    { label: "首次引入点球机制", value: "8 决胜 · 5 送点", note: "6:6 点球决胜 8 场 + 黄牌附带点球 5 次" },
    { label: "同分名次战", value: "1488 平分", note: "雷可洋 61 场 vs 张瑞航 27 场，按有效局数分列二三" },
  ],
  disciplineLog: {
    totalCards: 9,
    matchesWithCards: 7,
    yellow: 8,
    red: 1,
    leaders: [
      { name: "陆鹏睿", yellow: 5, red: 1, total: 6 },
      { name: "雷可洋", yellow: 2, red: 0, total: 2 },
      { name: "周晨阳", yellow: 1, red: 0, total: 1 },
    ],
    headline: "本赛季首次正式引入红黄牌制度，11 月 30 日晚第 5 场诞生 G超史上首张两黄变一红罚下纪录。",
  },
  penaltyDossier: {
    shootoutCount: 8,
    cardPenaltyCount: 5,
    summary:
      "本赛季首次正式引入点球机制（含 6:6 点球决胜与犯规/黄牌送点）。全季 9 场 7:6 激战中有 8 场走入「点球决胜」，另有 5 次黄牌判罚直接附带点球执行；五点五与周晨阳统治了点球大战，陆鹏睿与雷可洋则屡屡在十二码前吃瘪。",
    highlights: [
      {
        label: "点球决胜胜场王",
        value: "5 胜 2 负",
        holder: "五点五",
        note: "8 场点球局出战 7 场，71.4% 胜率高居全服第一",
      },
      {
        label: "点球终场绝杀王",
        value: "4 粒决胜球",
        holder: "周晨阳",
        note: "7 场已署名决胜球中独占 4 粒，点球战绩 4 胜 2 负",
      },
      {
        label: "点球不败王牌组合",
        value: "4 胜 0 负",
        holder: "五点五 × 周晨阳",
        note: "11.21 午间背靠背两连场点球双杀陆鹏睿、雷可洋",
      },
      {
        label: "点球苦主 & 黄牌送点",
        value: "1 胜 5 负 / 5 次送点",
        holder: "陆鹏睿 & 判罚送点",
        note: "陆雷组合点球 0 胜 3 负；黄牌附带点球陆/雷各 2 次、周 1 次",
      },
    ],
    matches: [
      { matchId: "626bef51-c125-51aa-92b0-84679c5758e5", date: "11.19 13:46", matchup: "张瑞航、雷可洋 7:6 陆鹏睿、周晨阳", decider: "待核" },
      { matchId: "6df684a2-416b-5a16-ab40-60ef950c11b9", date: "11.19 17:12", matchup: "陆鹏睿、胡竹霖 7:6 五点五、张瑞航", decider: "陆鹏睿" },
      { matchId: "bac06fe9-9005-5c33-9f7c-6aa68fcf4232", date: "11.21 13:08", matchup: "五点五、周晨阳 7:6 陆鹏睿、雷可洋", decider: "周晨阳" },
      { matchId: "fc7550d1-7a86-550c-8cfb-27d12572166b", date: "11.21 13:17", matchup: "五点五、周晨阳 7:6 陆鹏睿、雷可洋", decider: "周晨阳" },
      { matchId: "d8a28afc-6e4f-5dda-bde4-40e8c15525f1", date: "11.30 19:37", matchup: "五点五、周晨阳 7:6 雷可洋、胡竹霖", decider: "周晨阳" },
      { matchId: "61e62e43-05b4-54d6-8c87-32c88e46a093", date: "12.01 18:58", matchup: "吴神宇、五点五 7:6 周晨阳、胡竹霖", decider: "五点五" },
      { matchId: "3bf17cbe-6fbd-5670-b260-938bc352c038", date: "12.01 19:23", matchup: "周晨阳、五点五 7:6 雷可洋、陆鹏睿", decider: "周晨阳" },
      { matchId: "46835b58-5c12-5bca-9039-4036455be848", date: "12.03 13:36", matchup: "贾硕萌、雷可洋 7:6 陆鹏睿、五点五", decider: "雷可洋" },
    ],
  },
  standingsTable,
  spinTrial: {
    date: "2026.11.16–11.18（实赛集中于 11.17 午间）",
    games: 9,
    goals: 94,
    avgGoals: "10.44",
    paceNote: "12:56 至 13:35 短短 40 分钟连打 9 场，平均不到 4.5 分钟一局",
    standout: "陆鹏睿 6 胜 2 负领跑爆冲期，抢下开季前两日收盘榜首",
  },
};
