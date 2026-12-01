import { Download, Film } from "lucide-react";
import {
  FOOTBALL_SPIN_TRIAL_PERIOD,
  footballSeasonPromos,
  type SeasonPromoId,
} from "../lib/season-promos.ts";
import { CURRENT_SEASON } from "../lib/seasons.ts";
import seasonOneVideo from "./assets/g-super-season-1-trailer.mp4";
import seasonTwoVideo from "./assets/g-super-season-2-trailer.mp4";
import seasonThreeVideo from "./assets/g-super-season-3-trailer.mp4";
import doubleBallAnimationVideo from "./assets/g-super-season-3-animation.mp4";
import seasonOnePoster from "./assets/g-super-season-1-poster.jpg";
import seasonTwoPoster from "./assets/g-super-season-2-poster.jpg";
import seasonThreePoster from "./assets/g-super-season-3-poster.jpg";
import doubleBallAnimationPoster from "./assets/g-super-season-3-animation-poster.jpg";
import "./season-trailers.css";

const media: Record<SeasonPromoId, { video: string; poster: string }> = {
  s1: { video: seasonOneVideo, poster: seasonOnePoster },
  s2: { video: seasonTwoVideo, poster: seasonTwoPoster },
  s3: { video: seasonThreeVideo, poster: seasonThreePoster },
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
        const current = promo.id === CURRENT_SEASON;
        const preview = promo.id === "s3";
        const filmLabel = preview ? "宣传片" : "赛季短片";
        const trailers = [{
          ...media[promo.id],
          title: promo.theme,
          description: promo.description,
          filmLabel,
          durationSeconds: promo.durationSeconds,
        }];
        if (preview) trailers.push(doubleBallAnimation);
        const ariaLabel = current
          ? "G超当前赛季"
          : preview
            ? "G超赛季预告"
            : "G超第一赛季回顾";
        const eyebrow = current
          ? "CURRENT SEASON"
          : preview
            ? "NEXT SEASON"
            : "SEASON RECAP";
        const heading = current
          ? "当前赛季"
          : preview
            ? "赛季预告"
            : "第一赛季回顾";
        const note = current
          ? `北京时间 ${FOOTBALL_SPIN_TRIAL_PERIOD}允许爆冲。`
          : preview
            ? "下一季，场上同时会有两个球。这个赛季将会很疯狂。"
            : "第一赛季终榜已公布。";
        return (
          <section
            className="season-trailers"
            aria-label={ariaLabel}
            key={promo.id}
          >
            {withHeading && (
              <header className="season-trailers-heading">
                <div>
                  <span>G SUPER LEAGUE / {eyebrow}</span>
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
