import type { GalleryLeague, GalleryMemeAnalysis, GalleryPhoto, HomeGalleryItem } from "./gallery.ts";

// Frontend fallback for newly uploaded photos whose analyses are not yet written to D1 gallery_photo_details.
// D1 `item.analysis` always takes priority once populated.
export const FALLBACK_CURATED_ANALYSES: Record<string, GalleryMemeAnalysis> = {
  // [football] 2026-12-23 Packed meeting room: late entrant walks through the glass door balancing an open silver MacBook while everyone turns around grinning and waving
  "e9c644b3af593d4aefafe419c240228e5d4a2140d2d334d17a7a554e12af153e": {
    title: "《会议室压轴登场：单手托 MacBook，收获全员注目礼》",
    tags: ["压轴入场", "全场回头杀", "会议室满员"],
    punchline:
      "玻璃门一推开，主角右手握手机、左手稳稳托着一台已经掀开屏幕的银色 MacBook 缓缓入场——满屋子九双眼睛瞬间齐刷刷回头，笑得一个比一个灿烂，右边兄弟甚至激动到挥手挥出了残影！",
    analysis:
      "一张自带 BGM 的会议室全景抓拍：屋里早就挤到连后排白板墙根都加座、人手一台电脑抱在腿上办公，此刻门一开，压轴选手托着电脑像端着圣旨闪亮登场，瞬间点燃全屋吃瓜气氛。门后兄弟笑到仰头、左侧全员围观憋笑，唯一的问题是——满屋子看着都挺欢迎他，就是谁也没给他留把椅子。",
    verdict: "进门排面拉满，全员起立鼓掌就差一步——现在请找找哪儿还有空座。",
    provider: "Gemini",
  },
  // [football] 2026-12-21 Working on the mosaic-blurred Gallery page on MacBook with a big bottle of Coke, captured in HD from behind
  "f713194f47774d8b64084eb519b8b4a14a9018c7cc52a4800d754ae2d88cec64": {
    title: "《图库套娃名场面：正在给图库打码，结果自己先上了图库》",
    tags: ["赛博套娃", "打码工程师", "可乐续命"],
    punchline:
      "左手一大瓶快乐水，眼前 MacBook 分屏一边跑 AI 一边调试「联赛图库」全屏马赛克预览版——结果本人正忙着给别人的黑历史打码，背后早就被队友无码偷拍送进了图库。",
    analysis:
      "一张把“第四面墙”撞得粉碎的史诗级套娃：电脑屏幕上 6 张图库缩略图还糊成一团像素马赛克，屏幕外却高清记录了开发者微微炸毛的后脑勺和一丝不苟调页面的背影。更讽刺的是，马赛克版本后来下线了，而这张高清幕后花絮却永远留在了图库里。",
    verdict: "你凝视着图库里的马赛克，图库的镜头正高清凝视着你的后脑勺。",
    provider: "Gemini",
  },
  // [football] 2026-12-21 Curled up asleep with glasses on a cream lounge sofa directly beneath humanoid robotics posters
  "a6661eda5b64c3ec838ecbf519a9b85db4701707b6378b94209a80d0e66c83db": {
    title: "《具身智能真机休眠：头顶高能海报，脚下秒变沙发猫》",
    tags: ["低功耗待机", "毛毛虫沙发", "真机断电"],
    punchline:
      "头顶展架上是热火朝天的「机器人平台与真机实践」「底层运动控制」和 1.4 万浏览爆款海报，底下的奶油色毛毛虫沙发上，身穿安踏羊羔绒的本尊已经双臂抱胸、眼镜都没摘就原地一键休眠。",
    analysis:
      "构图极具反差萌：上面写着「定位 → 抓取 → 搬运 → 放置」的硬核流水线，下面实演「落座 → 抱臂 → 歪头 → 彻底断电」的极简闭环。全身从头到脚严丝合缝嵌进沙发褶皱里，手机还死死压在胳膊底下，仿佛随时准备在梦里继续调参。",
    verdict: "海报里的机器人在卷真机部署，沙发上的人类先一步开启了超级省电模式。",
    provider: "Gemini",
  },
  // [football] 2026-12-21 Pouting innocently at the camera with chopsticks in hand after clearing a Korean stone-pot bibimbap
  "b412ce406b0f3bf9bccfb91f9833b4118d53768b95a6300b22392d6cf5e7c552": {
    title: "《干饭后的反差暴击：石锅见底，嘟嘴上线》",
    tags: ["石锅光盘", "硬核嘟嘴", "干饭人反差萌"],
    punchline:
      "面前的韩式石锅拌饭已经干到只剩几粒米和一把孤独的金勺，右手还稳稳捏着筷子，抬头面对镜头却突然甩出一个毫无防备的灵魂嘟嘴。",
    analysis:
      "一桌黄铜碗杯配乐天粒粒果汁，身后还是气势十足的一整排精酿酒头，原本是硬核聚餐画风——结果主角用一记教科书级的无辜嘟嘴强行把频道切进了偶像剧彩蛋。建议以后桌足赛后复盘输球了，直接甩这张图当免责声明。",
    verdict: "石锅拌饭吃得有多狠，面对镜头的嘟嘴就有多无辜。",
    provider: "Gemini",
  },
  // [football] 2026-12-21 Immediate sequel at the same table: grinning ear-to-ear while throwing a playful POV punch at the camera with chopsticks still in the other hand
  "71199e61ce682b420e225d723fe0a030d7e3f0b81d0a3b0ab8e088610ee152a3": {
    title: "《镜头警告：上一秒嘟嘴，下一秒直接一记快乐直拳！》",
    tags: ["一记直拳", "筷子绝不撒手", "饭桌二连拍"],
    punchline:
      "和上一张石锅拌饭同一机位无缝衔接：前一秒还在无辜嘟嘴，下一秒嘴角咧到耳根、眼睛笑成两条缝，右手砂锅大的拳头直接怼脸砸向镜头！",
    analysis:
      "画面冲击力拉满的 POV 视角名场面：最敬业的是左手筷子依然稳如泰山、绝不离手，右手却已经完成蓄力出拳，连羊羔绒袖口都在镜头前刷足了存在感；背景一排戴着圣诞小帽的啤酒龙头安静围观了这场干饭席上的“热情互动”。",
    verdict: "警告：偷拍干饭人有风险，可能收获一记笑着递过来的友情直拳。",
    provider: "Gemini",
  },
};

const FALLBACK_BY_LEAGUE: Record<GalleryLeague, GalleryMemeAnalysis> = {
  football: {
    title: "《G超桌足 · 新鲜出炉名场面》",
    tags: ["最新上传", "桌足高光", "等待封神"],
    punchline:
      "刚入库的 G超桌足最新抓拍！球桌上的每一秒都可能诞生下一张全员流传的经典表情包。",
    analysis:
      "无论是电光火石的弹反爆冲，还是场边笑到直不起腰的破防瞬间，都已经被永久收录进 GAIR 超级联赛图库档案。",
    verdict: "下一张封神梗图，也许就藏在这局对决里。",
  },
  badminton: {
    title: "《GB 羽毛球 · 球场鲜活瞬间》",
    tags: ["最新上传", "挥拍高光", "球场抓拍"],
    punchline:
      "刚加入 GB 羽毛球图库的新鲜瞬间！11 分一局决胜的节奏里，每拍都在上演极限救球与默契配合。",
    analysis:
      "从轻盈起跳到极限跨步，球场上的高燃与爆笑同样值得被定格留念，点击右下角可放大细看高清原图。",
    verdict: "挥拍上场来真的，顺便再产几张神级表情包。",
  },
};

export function getCuratedGalleryMemeAnalysis(
  item: Pick<GalleryPhoto, "id" | "analysis">,
): GalleryMemeAnalysis | undefined {
  return item.analysis ?? FALLBACK_CURATED_ANALYSES[item.id];
}

export function getGalleryMemeAnalysis(
  item: HomeGalleryItem,
): GalleryMemeAnalysis {
  const analysis = getCuratedGalleryMemeAnalysis(item) ?? FALLBACK_BY_LEAGUE[item.league];
  const caption = item.caption;
  return caption ? { ...analysis, title: caption } : analysis;
}

export function buildRandomOrder(
  length: number,
  avoidFirstIndex?: number,
  random: () => number = Math.random,
): number[] {
  if (length <= 0) return [];
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = order[i];
    order[i] = order[j];
    order[j] = tmp;
  }
  if (
    length > 1 &&
    avoidFirstIndex !== undefined &&
    order[0] === avoidFirstIndex
  ) {
    const swapIdx = 1 + Math.floor(random() * (length - 1));
    const tmp = order[0];
    order[0] = order[swapIdx];
    order[swapIdx] = tmp;
  }
  return order;
}
