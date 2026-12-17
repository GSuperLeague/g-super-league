export type GalleryLeague = "football" | "badminton";

export type GalleryMemeAnalysis = {
  title: string;
  tags: string[];
  punchline: string;
  analysis: string;
  verdict: string;
  provider?: "Gemini" | "ChatGPT";
};
export type GalleryPhoto = {
  id: string;
  createdAt: number;
  caption?: string;
  analysis?: GalleryMemeAnalysis;
};
export type GalleryPage = { photos: GalleryPhoto[]; next: string | null };
export type HomeGalleryItem = GalleryPhoto & { league: GalleryLeague };

export const GALLERY_MAX_BYTES = 600_000;
export const GALLERY_MAX_DIMENSION = 1600;
export const GALLERY_THUMB_MAX_BYTES = 70_000;
export const GALLERY_THUMB_MAX_DIMENSION = 480;
export const GALLERY_ORIGINAL_MAX_BYTES = 8_000_000;

// Each cell contains three hexadecimal digits (RGB444), never encoded media.
export const MOSAIC_COLUMNS = 8;
export const MOSAIC_ROWS = 6;
export function isMosaic(value: unknown): value is string {
  return typeof value === "string" &&
    value.length === MOSAIC_COLUMNS * MOSAIC_ROWS * 3 &&
    /^[0-9a-f]+$/.test(value);
}

export function shuffleAndSampleGallery<T>(
  pool: readonly T[],
  limit = 16,
  random: () => number = Math.random,
): T[] {
  if (limit <= 0 || pool.length === 0) return [];
  const copy = pool.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, limit);
}
