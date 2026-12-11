import { Sparkles } from "lucide-react";
import officeStandbyVideo from "./assets/gallery-office-standby.mp4";
import officeStandbyPoster from "./assets/gallery-office-standby-poster.jpg";
import matchViewingVideo from "./assets/gallery-match-viewing.mp4";
import matchViewingPoster from "./assets/gallery-match-viewing-poster.jpg";

const videos = [
  {
    title: "工位待机实录",
    source: officeStandbyVideo,
    poster: officeStandbyPoster,
    punchline: "耳机戴得稳稳的，脑袋靠着椅背，从显示器后面露出半张脸。",
    picture: "镜头先向右扫过隔板，再向左转回来。工位在画面里换了位置，椅背上的人还保持着同一个姿势。",
    verdict: "镜头已经换边，选手仍在待机。",
  },
  {
    title: "一会儿不看快输了",
    source: matchViewingVideo,
    poster: matchViewingPoster,
    punchline: "红卫衣往椅背上一靠，耳机戴着，手机还横在手里。群里刚有人说「看手机看睡着了」，就接上了「一会儿不看快输了」。",
    picture: "手机屏幕还亮着，镜头在工位和椅子之间移动。配上群里的「看比赛 xd」，这把工学椅就成了临时观赛席。",
    verdict: "建议观赛席加个功能，赛点一到就自动抬椅背。",
  },
];

export function GalleryVideos() {
  return (
    <section className="gallery-video-list" aria-label="联赛视频">
      {videos.map(({ title, source, poster, punchline, picture, verdict }) => (
        <article key={source} className="gallery-video-entry">
          <video width={1280} height={720} controls playsInline preload="none" poster={poster} aria-label={title}>
            <source src={source} type="video/mp4" />
            <a href={source}>打开视频</a>
          </video>
          <div className="gallery-photo-analysis gallery-video-analysis">
            <div className="gallery-meme-badge-row">
              <span className="gallery-meme-badge"><Sparkles size={14} aria-hidden="true" /> ChatGPT 视频解读</span>
            </div>
            <h3>{title}</h3>
            <div className="gallery-meme-block">
              <span className="gallery-meme-block-label">笑点直击</span>
              <p>{punchline}</p>
            </div>
            <div className="gallery-meme-block">
              <span className="gallery-meme-block-label">画面解析</span>
              <p>{picture}</p>
            </div>
            <blockquote className="gallery-meme-verdict">
              <b>ChatGPT 锐评</b>
              <p>{verdict}</p>
            </blockquote>
          </div>
        </article>
      ))}
    </section>
  );
}
