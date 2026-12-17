import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Images, UserRound, Users } from "lucide-react";
import Doubles from "./App";
import Singles from "./Singles";
import "./gair.css";
import { GalleryAccessProvider } from "./GalleryAccess";
import gbLeagueFavicon from "./assets/gb-league-favicon.png";
import gSuperLeagueFavicon from "./assets/g-super-league-favicon.png";
import "./gb-logo.css";
import "./g-super-logo.css";
const GairHome = lazy(() => import("./GairHome"));
const Badminton = lazy(() => import("./Badminton"));
const Gallery = lazy(() => import("./Gallery"));

function initialRoute() {
  if (window.location.hash) return window.location.hash;
  return "#home";
}
export default function LeagueApp() {
  const [route, setRoute] = useState(initialRoute);
  useEffect(() => {
    const update = () => setRoute(window.location.hash || "#home");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const parts = route.replace(/^#/, "").split("/");
  const mode = parts[0] === "singles" ? "singles" : "doubles";
  const isBadminton = parts[0] === "badminton";
  const isGallery = parts[0] === "gallery";
  const isHome = !["doubles", "singles", "badminton", "gallery"].includes(parts[0]);
  useEffect(() => {
    document.title = isGallery
      ? "联赛图库 · GAIR超级联赛"
      : isHome
        ? "GAIR超级联赛"
        : isBadminton
          ? "GB羽毛球联赛 · GAIR超级联赛"
          : "G超桌足联赛 · GAIR超级联赛";
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon) {
      favicon.href = isBadminton
        ? gbLeagueFavicon
        : isHome || isGallery
          ? `${import.meta.env.BASE_URL}favicon.svg`
          : gSuperLeagueFavicon;
      favicon.type = isHome || isGallery ? "image/svg+xml" : "image/png";
    }
  }, [isHome, isBadminton, isGallery]);
  useEffect(() => {
    if (isHome || isBadminton || isGallery) return;
    try {
      localStorage.setItem("g-super-league:mode", mode);
    } catch {}
  }, [mode, isHome, isBadminton, isGallery]);
  const switcher = (
    <div className="gair-football-switch">
      <a className="gair-parent-link" href="#home">
        <ArrowLeft size={13} /> GAIR 超级联赛
      </a>
      <nav className="league-mode-switch" aria-label="赛事板块">
        <a
          href="#doubles"
          aria-current={mode === "doubles" ? "page" : undefined}
        >
          <Users size={17} />
          双打
        </a>
        <a
          href="#singles"
          aria-current={mode === "singles" ? "page" : undefined}
        >
          <UserRound size={17} />
          单打
        </a>
      </nav>
      <a className="gair-other-sport" href="#badminton">
        GB 羽毛球联赛 <ArrowUpRight size={13} />
      </a>
      <a className="gair-other-sport" href="#gallery/football">
        联赛图库 <Images size={13} />
      </a>
    </div>
  );
  if (isGallery || isHome)
    return (
      <GalleryAccessProvider>
        <Suspense fallback={<div className="gair-loading">{isGallery ? "正在打开联赛图库…" : "正在打开 GAIR 超级联赛…"}</div>}>
          {isGallery
            ? <Gallery league={parts[1] === "badminton" ? "badminton" : "football"} showVideos={parts[1] === "videos"} />
            : <GairHome />}
        </Suspense>
      </GalleryAccessProvider>
    );
  if (isBadminton)
    return (
      <Suspense
        fallback={<div className="gair-loading">正在连接 GB 羽毛球联赛…</div>}
      >
        <Badminton route={parts.slice(1)} />
      </Suspense>
    );
  return mode === "singles" ? (
    <Singles route={parts.slice(1)} modeSwitch={switcher} />
  ) : (
    <Doubles modeSwitch={switcher} routePage={parts[1]} />
  );
}
