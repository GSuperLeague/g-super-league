import type { NewsArticle } from "./news.ts";

// Editorial snapshot of the doubles leaderboard on 2026-12-21, production revision 754.
export const seasonThreeStandings = [
  { name: "张瑞航", games: 19, wins: 14, points: 1475, forward: 1296, defender: 1498, goals: 56 },
  { name: "胡竹霖", games: 21, wins: 13, points: 1436, forward: 1341, defender: 1413, goals: 47 },
  { name: "周晨阳", games: 12, wins: 7, points: 1372, forward: 1313, defender: 1320, goals: 28 },
  { name: "五点五", games: 10, wins: 6, points: 1366, forward: 1337, defender: 1300, goals: 34 },
  { name: "雷可洋", games: 28, wins: 11, points: 1345, forward: 1236, defender: 1364, goals: 67 },
  { name: "陆鹏睿", games: 27, wins: 12, points: 1290, forward: 1344, defender: 1181, goals: 65 },
  { name: "朱泽木", games: 7, wins: 3, points: 1262, forward: 1254, defender: 1218, goals: 12 },
  { name: "诗雨", games: 3, wins: 1, points: 1221, forward: 1249, defender: 1166, goals: 1 },
  { name: "贾硕萌", games: 13, wins: 3, points: 1173, forward: 1244, defender: 1108, goals: 21 },
];

export const seasonThreeNumbers = [
  { label: "完赛", value: 35, unit: "场" },
  { label: "总进球", value: 366, unit: "球" },
  { label: "出场球员", value: 9, unit: "人" },
  { label: "点球决胜", value: 6, unit: "场" },
];

export const seasonThreeStories = [
  {
    title: "四人上桌，13 球由两人包办",
    paragraphs: [
      "12 月 10 日下午，张瑞航和胡竹霖以 3:5 落后于五点五和陆鹏睿。翻开进球记录，前八球只出现了两个名字。接下来的五球也一样。",
      "张瑞航连进两球追平，五点五又打进个人第六球。张瑞航再追到 6:6，随后罚进决胜点球。翻完这张记分表，张瑞航包办本队 7 球，五点五包办对面 6 球。",
    ],
    matches: [
      { id: "d4d1f17a-2fe9-5080-b3b1-6d6e997912d2", date: "12 月 10 日", home: "张瑞航／胡竹霖", score: "7:6", away: "五点五／陆鹏睿", steps: ["3:5", "5:5", "5:6", "6:6", "7:6"] },
    ],
  },
  {
    title: "从落后 105 分，到第一次冲上 1500",
    paragraphs: [
      "这场对攻发生在张瑞航六连胜的第五场。倒回当天开局，他连输两场，掉到 1337 分。卫冕冠军胡竹霖两战全胜，已经拿到 1442 分。两个人之间，隔着整整 105 分。",
      "接下来两场，陆鹏睿打前锋，张瑞航守后场。第一场从 1:1 打到 7:1，陆鹏睿单场涨了 57 分，胡竹霖掉了 47 分。第二场打到 6:6，张瑞航一脚点球把自己送回榜首，1413 分对 1366 分。",
      "这波六连胜里，张瑞航先后搭档陆鹏睿、五点五、胡竹霖和雷可洋。第六场，雷可洋在前，张瑞航在后，两人以 7:2 取胜。张瑞航的总分冲到赛季最高的 1502 分。他以一负一胜结束当天的比赛，最终以 1475 分夺冠。再看位置榜，他打后卫的 11 场赢了 10 场。",
    ],
    matches: [
      { id: "27683ddc-19bd-5816-8078-e043b158226a", date: "12 月 10 日", home: "陆鹏睿／张瑞航", score: "7:1", away: "五点五／胡竹霖" },
      { id: "be37e627-a6f9-5e95-be7c-371cb9593b8d", date: "12 月 10 日", home: "陆鹏睿／张瑞航", score: "7:6", away: "胡竹霖／五点五" },
      { id: "3724f54c-4d66-5185-8cd4-5cf63a49c47c", date: "12 月 10 日", home: "雷可洋／张瑞航", score: "7:2", away: "陆鹏睿／五点五" },
    ],
  },
  {
    title: "周晨阳没上桌，第三名却换了两次",
    paragraphs: [
      "周晨阳在 12 月 15 日打完自己的最后一场，留下 1372 分。两天后，朱泽木先替胡竹霖拿下点球大战，胡竹霖追到 1444 分，距张瑞航还差 31 分。下一局，朱泽木换到雷可洋身后，两人打出 7:1。雷可洋升到 1373 分，刚好高出周晨阳 1 分。",
      "最后一局，贾硕萌和胡竹霖一度以 4:1 领先，又被朱泽木和雷可洋追到 5:5。贾硕萌打进第六球。第七球进门时，场边先喊了发球乌龙，随后确认贾硕萌碰到了球。两次终场报分都把这球记在了他名下。",
      "贾硕萌这场包办 5 球，拿到本季第三胜。胡竹霖以 1436 分收获亚军。雷可洋回落到 1345 分，周晨阳在场下重返第三，最终只领先第四名五点五 6 分。",
    ],
    matches: [
      { id: "46f2f37d-cacc-5f11-b234-1a6ea0a6c358", date: "12 月 17 日", home: "朱泽木／胡竹霖", score: "7:6", away: "雷可洋／贾硕萌" },
      { id: "60ee10b9-d868-5b93-8ee8-06393778f967", date: "12 月 17 日", home: "雷可洋／朱泽木", score: "7:1", away: "胡竹霖／贾硕萌" },
      { id: "2b345a16-a843-591d-9c1b-05cc45dfc62d", date: "12 月 17 日", home: "贾硕萌／胡竹霖", score: "7:5", away: "朱泽木／雷可洋", steps: ["4:1", "4:4", "5:4", "5:5", "7:5"] },
    ],
  },
];

export const seasonThreeHonors = [
  { label: "射手王", name: "雷可洋", stat: "67 球", text: "28 次出场全季最多，署名进球比陆鹏睿多两球。最后一个比赛日，他在四场里打进了 11 球。" },
  { label: "最佳前锋", name: "陆鹏睿", stat: "1344 分", text: "14 次站上锋线，赢下 9 场。他以 3 分优势力压胡竹霖，拿下前锋榜第一。" },
  { label: "最佳后卫", name: "张瑞航", stat: "1498 分", text: "和陆鹏睿搭档时，由陆鹏睿打前锋、张瑞航打后卫的六场，合计打出 41:25，赢下五场。" },
  { label: "全胜搭档", name: "五点五／张瑞航", stat: "3 战 3 胜", text: "同一天三次联手，轮流打前锋，比分依次是 7:3、7:4、7:2。两人站到对面，又贡献了那场 13 球对攻。" },
  { label: "点球搭档", name: "胡竹霖", stat: "5 战 4 胜", text: "全季六场点球大战，他参加了五场。四次获胜，打进决胜球的依次是陆鹏睿、五点五、张瑞航和朱泽木。" },
  { label: "换位首胜", name: "诗雨", stat: "7:5", text: "诗雨与雷可洋搭档，前两局都守后场，第二局惜败于点球。第三局换到前锋，诗雨打进追平至 3:3 的一球，和老搭档一起赢了回来。" },
];

export const seasonThreeDiscipline = "全季共登记 5 张黄牌，雷可洋 2 张，陆鹏睿、五点五、朱泽木各 1 张。红牌为零。";

export const seasonThreeNote =
  "按 12 月 21 日已登记的 35 场桌足双打统计，包含 12 月 17 日的单球局。比分按逐球记录排列，同轮双球的先后以登记顺序为准。366 球中有 17 球为乌龙，18 球的进球人待核，个人进球只计已署名的正常进球，含决胜点球。";

const standingsText = seasonThreeStandings.map((row) =>
  `${row.name}　${row.points} 分，${row.wins} 胜 ${row.games - row.wins} 负，前锋 ${row.forward} 分，后卫 ${row.defender} 分，${row.goals} 球`,
);

export const seasonThreeHeadline = ["张瑞航六连胜登顶", "周晨阳在场下重返前三"];

export const seasonThreeArticle: NewsArticle = {
  id: "s3-final",
  season: "s3",
  publishedAt: "2026-12-21T15:47:00+08:00",
  title: `双球赛季收官｜${seasonThreeHeadline.join("，")}`,
  summary: "张瑞航以 1475 分拿下双打个人总榜冠军，领先上赛季冠军胡竹霖 39 分。最后一场打到 5:5 时，季军还在雷可洋手里。",
  body: [
    seasonThreeNumbers.map((item) => `${item.label} ${item.value} ${item.unit}`).join(" · "),
    ...seasonThreeStories.map((story) => [
      story.title,
      ...story.paragraphs,
      ...story.matches.map((match) => `${match.date}　${match.home} ${match.score} ${match.away}`),
    ].join("\n")),
    "双打个人终榜\n" + standingsText.join("\n"),
    ...seasonThreeHonors.map((h) => `${h.label} · ${h.name} · ${h.stat}\n${h.text}`),
    seasonThreeDiscipline,
    seasonThreeNote,
  ].join("\n\n"),
};
