import { Download, Film } from "lucide-react";
import {
  SEASON_THREE_NEWS_URL,
  SEASON_FOUR_PREVIEW_URL,
  footballSeasonPromos,
  type SeasonPromoId,
} from "../lib/season-promos.ts";
import seasonOneVideo from "./assets/g-super-season-1-trailer.mp4";
import seasonTwoVideo from "./assets/g-super-season-2-trailer.mp4";
import seasonThreeVideo from "./assets/g-super-season-3-trailer.mp4";
import doubleBallAnimationVideo from "./assets/g-super-season-3-animation.mp4";
import seasonOnePoster from "./assets/g-super-season-1-poster.jpg";
import seasonTwoPoster from "./assets/g-super-season-2-poster.jpg";
import seasonThreePoster from "./assets/g-super-season-3-poster.jpg";
import doubleBallAnimationPoster from "./assets/g-super-season-3-animation-poster.jpg";
import seasonFourVideo from "./assets/g-super-season-4-penalty-preview.mp4";
import seasonFourPoster from "./assets/g-super-season-4-penalty-poster.jpg";
import "./season-trailers.css";

const media: Record<SeasonPromoId, { video: string; poster: string }> = {
  s1: { video: seasonOneVideo, poster: seasonOnePoster },
  s2: { video: seasonTwoVideo, poster: seasonTwoPoster },
  s3: { video: seasonThreeVideo, poster: seasonThreePoster },
  s4: { video: seasonFourVideo, poster: seasonFourPoster },
};

const doubleBallAnimation = {
  video: doubleBallAnimationVideo,
  poster: doubleBallAnimationPoster,
  title: "双球赛季 · 动画版",
  description: "3D 桌足动画，配原创音乐。",
  filmLabel: "宣传片动画版",
  durationSeconds: 16,
};

export function SeasonTrailers({
  season,
  seasons,
  withHeading = true,
}: {
  season?: SeasonPromoId;
  seasons?: SeasonPromoId[];
  withHeading?: boolean;
}) {
  const promos = seasons
    ? seasons
        .map((id) => footballSeasonPromos.find((promo) => promo.id === id))
        .filter((promo): promo is (typeof footballSeasonPromos)[number] => Boolean(promo))
    : footballSeasonPromos.filter((promo) => !season || promo.id === season);
  const single = promos.length === 1;
  return (
    <div className={`season-showcase${single ? " is-single" : ""}`}>
      {promos.map((promo) => {
        const hasAnimation = promo.id === "s3";
        const preview = promo.id === "s4";
        const filmLabel = preview ? "预告片" : hasAnimation ? "宣传片" : "赛季短片";
        const trailers = [{
          ...media[promo.id],
          title: promo.theme,
          description: promo.description,
          filmLabel,
          durationSeconds: promo.durationSeconds,
        }];
        if (hasAnimation) trailers.push(doubleBallAnimation);
        const heading = `${promo.label}${preview ? "预告" : "回顾"}`;
        const note = preview
          ? <a href={SEASON_FOUR_PREVIEW_URL}>阅读赛季预告</a>
          : promo.id === "s3"
          ? <>张瑞航六连胜登顶，周晨阳在场下重返前三。<a href={SEASON_THREE_NEWS_URL}>阅读收官特刊</a></>
          : promo.id === "s2"
            ? "第二赛季已封板收官，终榜与收官战报已发布。"
            : "第一赛季终榜已公布。";
        return (
          <section
            className="season-trailers"
            aria-label={`G超${heading}`}
            key={promo.id}
          >
            {withHeading && (
              <header className={`season-trailers-heading${preview ? " is-preview" : ""}`}>
                <div>
                  <span>G SUPER LEAGUE / SEASON {preview ? "PREVIEW" : "RECAP"}</span>
                  <h2><Film size={21} aria-hidden="true" /> {heading}</h2>
                </div>
                <p>{note}</p>
              </header>
            )}
            {trailers.map((trailer) => (
              <article className={`season-trailer-card ${promo.id}`} key={trailer.video}>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={trailer.poster}
                  width={1920}
                  height={1080}
                  aria-label={`${promo.label}「${promo.theme}」${trailer.filmLabel}，${trailer.durationSeconds}秒，带音乐`}
                >
                  <source src={trailer.video} type="video/mp4" />
                  浏览器暂不支持视频，请使用下方链接下载观看。
                </video>
                <div className="season-trailer-copy">
                  <div className="season-trailer-label">
                    <span>{promo.label}</span>
                    <b>{promo.status}</b>
                  </div>
                  <h3>{trailer.title}</h3>
                  <p>{trailer.description}</p>
                  <footer>
                    <span>{trailer.durationSeconds}秒 · 1080p · 含音乐</span>
                    <a href={trailer.video} download={`G超_${promo.label}_${promo.theme}_${trailer.filmLabel}.mp4`}>
                      <Download size={14} aria-hidden="true" /> 下载{trailer.filmLabel}
                    </a>
                  </footer>
                </div>
              </article>
            ))}
          </section>
        );
      })}
    </div>
  );
}
