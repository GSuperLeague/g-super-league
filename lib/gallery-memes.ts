import type { GalleryLeague, GalleryMemeAnalysis, HomeGalleryItem } from "./gallery.ts";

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

export function getGalleryMemeAnalysis(
  item: HomeGalleryItem,
): GalleryMemeAnalysis {
  const analysis = item.analysis ?? FALLBACK_BY_LEAGUE[item.league];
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
