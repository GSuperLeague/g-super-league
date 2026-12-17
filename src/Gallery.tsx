import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  ImagePlus,
  Images,
  LockKeyhole,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import {
  GALLERY_ORIGINAL_MAX_BYTES,
  GALLERY_THUMB_MAX_BYTES,
  GALLERY_THUMB_MAX_DIMENSION,
  type GalleryLeague,
  type GalleryPage,
  type GalleryPhoto,
} from "../lib/gallery.ts";
import {
  GALLERY_MEME_ANALYSES,
  GALLERY_PHOTO_CAPTIONS,
  getGalleryMemeAnalysis,
} from "../lib/gallery-memes.ts";
import { GalleryVideos } from "./GalleryVideos";
import { adminToken } from "./api";
import { badmintonApiBase, badmintonRequest, badmintonToken } from "./badminton-api";
import footballLogo from "./assets/g-super-league-logo-640.png";
import badmintonLogo from "./assets/gb-league-logo-640.png";
import "./gallery.css";

const leagues = {
  football: { name: "G超桌足联赛", tag: "G超桌足", sport: "桌上足球", logo: footballLogo },
  badminton: { name: "GB 羽毛球联赛", tag: "GB羽毛球", sport: "羽毛球", logo: badmintonLogo },
};

function GeminiStarIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="gallery-gemini-star"
    >
      <path
        d="M12 2C12.7 7.2 16.8 11.3 22 12C16.8 12.7 12.7 16.8 12 22C11.3 16.8 7.2 12.7 2 12C7.2 11.3 11.3 7.2 12 2Z"
        fill="url(#gallery-gemini-spark-grad)"
      />
      <defs>
        <linearGradient
          id="gallery-gemini-spark-grad"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#60A5FA" />
          <stop offset="0.52" stopColor="#A78BFA" />
          <stop offset="1" stopColor="#C5EF83" />
        </linearGradient>
      </defs>
    </svg>
  );
}
const maxBatch = 6;
const albumUrl = (league: GalleryLeague) => `${badmintonApiBase}/api/gallery/${league}`;
const photoUrl = (league: GalleryLeague, photo: GalleryPhoto) => `${albumUrl(league)}/${photo.id}`;
const thumbnailUrl = (league: GalleryLeague, photo: GalleryPhoto) => `${photoUrl(league, photo)}/thumbnail`;
const formatDate = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Shanghai",
});

class GalleryAuthError extends Error {}

async function request(url: string, init: RequestInit = {}) {
  const response = await fetch(url, { ...init, credentials: "omit" });
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    if (response.status === 401) throw new GalleryAuthError(body?.error || "请重新验证管理员密码");
    throw new Error(body?.error || "图库暂时无法连接，请稍后重试");
  }
  return response;
}

async function makeThumbnail(file: File): Promise<Blob> {
  if (file.size > GALLERY_ORIGINAL_MAX_BYTES) throw new Error("原图超过 8 MB，请换一张试试");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new Error("无法打开这张照片，请试试 JPG、PNG 或 WebP 格式");
    });
    const scale = Math.min(1, GALLERY_THUMB_MAX_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("此浏览器暂时无法处理照片");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.88, 0.76, 0.64, 0.52, 0.4, 0.3]) {
      const jpeg = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      if (jpeg?.type === "image/jpeg" && jpeg.size <= GALLERY_THUMB_MAX_BYTES) return jpeg;
    }
    throw new Error("缩略图生成失败，请换一张试试");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function UploadDialog({ league, close, published }: {
  league: GalleryLeague;
  close: () => void;
  published: (league: GalleryLeague, count: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const active = useRef<AbortController | null>(null);
  const [uploadToken, setUploadToken] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [target, setTarget] = useState(league);
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    return () => active.current?.abort();
  }, []);

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active.current) return;
    const input = event.currentTarget.elements.namedItem("password") as HTMLInputElement;
    const password = input.value;
    const controller = new AbortController();
    active.current = controller;
    setVerifying(true);
    setError("");
    try {
      // Keep this credential scoped to the upload dialog, without opening an admin session.
      await badmintonRequest("/auth", {
        method: "POST",
        headers: { Authorization: `Bearer ${password}` },
        signal: controller.signal,
      });
      setUploadToken(password);
    } catch (e) {
      if (controller.signal.aborted) return;
      const invalid = e instanceof Error && "status" in e && e.status === 401;
      setError(invalid ? "管理员密码不正确，请重新输入" : "暂时无法验证管理员密码，请重试");
      input.select();
    } finally {
      active.current = null;
      setVerifying(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploadToken || files.length === 0 || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const failed: File[] = [];
    let detail = "";
    setError("");
    for (let i = 0; i < files.length; i++) {
      setProgress(i + 1);
      try {
        const body = new FormData();
        body.set("thumbnail", await makeThumbnail(files[i]), "thumbnail.jpg");
        body.set("original", files[i]);
        const response = await request(albumUrl(target), {
          method: "POST", body, signal: controller.signal,
          headers: { Authorization: `Bearer ${uploadToken}` },
        });
        const photo = await response.json() as GalleryPhoto;
        if (!photo.id) throw new Error("服务器未确认照片已保存，请重试");
      } catch (e) {
        if (controller.signal.aborted) return;
        if (e instanceof GalleryAuthError) {
          setUploadToken("");
          failed.push(...files.slice(i));
          detail = e.message;
          break;
        }
        failed.push(files[i]);
        if (!detail) detail = e instanceof Error ? e.message : "上传失败，请重试";
      }
    }
    active.current = null;
    const saved = files.length - failed.length;
    setProgress(null);
    setFiles(failed);
    if (saved) published(target, saved);
    if (!failed.length) dialog.current?.close();
    else setError(`${failed.length} 张照片待重试。${detail}`);
  }

  return (
    <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-upload-title"
      onClose={close} onCancel={(event) => { if (progress !== null) event.preventDefault(); }}>
      <form onSubmit={uploadToken ? submit : verify} className="gallery-upload-form">
        <div className="gallery-dialog-heading">
          <h2 id="gallery-upload-title">上传照片</h2>
          <button type="button" className="gallery-icon-button" aria-label="关闭上传"
            disabled={progress !== null} onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        {!uploadToken ? <>
          <label className="gallery-field">G超管理员密码
            <input type="password" name="password" autoComplete="current-password" required
              maxLength={1024} readOnly={verifying} placeholder="验证后即可选择照片" />
          </label>
          {error && <p className="gallery-error" role="alert">{error}</p>}
          <button type="submit" className="gallery-primary" disabled={verifying}>
            <LockKeyhole size={17} />{verifying ? "正在验证…" : "验证并继续"}
          </button>
        </> : <>
          <label className="gallery-field">所属联赛
            <select value={target} disabled={progress !== null}
              onChange={(event) => setTarget(event.target.value === "badminton" ? "badminton" : "football")}>
              <option value="football">G超桌足联赛</option>
              <option value="badminton">GB 羽毛球联赛</option>
            </select>
          </label>
          <label className="gallery-field">选择照片
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={progress !== null}
              onChange={(event) => {
                const chosen = Array.from(event.target.files ?? []);
                event.target.value = "";
                if (!chosen.length) return;
                if (chosen.length > maxBatch) {
                  setFiles([]);
                  setError(`一次最多选择 ${maxBatch} 张照片`);
                } else {
                  setFiles(chosen);
                  setError("");
                }
              }} />
          </label>
          {files.length > 0 && <ul className="gallery-file-list" aria-label="已选照片">
            {files.map((file, i) => <li key={i}>{file.name}</li>)}
          </ul>}
          <p className="gallery-hint">一次最多 {maxBatch} 张，单张原图最多 8 MB。照片会公开显示在选定的图库中。</p>
          {error && <p className="gallery-error" role="alert">{error}</p>}
          <button className="gallery-primary" type="submit" disabled={!files.length || progress !== null}>
            <ImagePlus size={18} />{progress === null ? "上传到图库" : `正在上传 ${progress} / ${files.length}`}
          </button>
        </>}
      </form>
    </dialog>
  );
}

function PhotoDialog({
  league,
  photos,
  index,
  onSelectIndex,
  close,
  removed,
}: {
  league: GalleryLeague;
  photos: GalleryPhoto[];
  index: number;
  onSelectIndex: (nextIndex: number) => void;
  close: () => void;
  removed: (photoId: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = photos[index];
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [imageState, setImageState] = useState<"loading" | "ready" | "error">("loading");
  const token = adminToken() || badmintonToken();
  const total = photos.length;
  const canStep = total > 1;
  const curated = photo ? GALLERY_MEME_ANALYSES[photo.id] : undefined;
  const meme = photo ? getGalleryMemeAnalysis({ ...photo, league }) : null;
  const provider = meme?.provider ?? "Gemini";
  const caption = photo ? GALLERY_PHOTO_CAPTIONS[photo.id] : undefined;
  const commentaryTitle = curated?.title || meme?.title || leagues[league].name;

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  useEffect(() => {
    setImageState("loading");
    setError("");
    setDeleting(false);
  }, [photo?.id]);

  useEffect(() => {
    if (!canStep) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onSelectIndex((index - 1 + total) % total);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onSelectIndex((index + 1) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [canStep, index, total, onSelectIndex]);

  if (!photo || !meme) return null;

  const stepPrev = () => onSelectIndex((index - 1 + total) % total);
  const stepNext = () => onSelectIndex((index + 1) % total);

  async function remove() {
    if (!token || deleting || !window.confirm("删除这张照片？")) return;
    setDeleting(true);
    setError("");
    try {
      await request(photoUrl(league, photo), { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      removed(photo.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "删除失败，请重试");
      setDeleting(false);
    }
  }

  return (
    <dialog ref={dialog} className="gallery-dialog gallery-photo-dialog" aria-label="照片大图与梗图解读" onClose={close}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="gallery-photo-body">
        <div className="gallery-dialog-heading gallery-photo-topbar">
          <div className="gallery-photo-heading-meta">
            <span className={`gallery-league-pill is-${league}`}>
              <i />
              {leagues[league].tag}
            </span>
            <b>{caption ?? leagues[league].name}</b>
            <span className="gallery-photo-counter">{index + 1} / {total}</span>
          </div>
          <div className="gallery-photo-heading-actions">
            {canStep && (
              <div className="gallery-photo-nav" aria-label="切换照片">
                <button type="button" className="gallery-icon-button" aria-label="上一张" title="上一张 (←)" onClick={stepPrev}>
                  <ChevronLeft size={19} />
                </button>
                <button type="button" className="gallery-icon-button" aria-label="下一张" title="下一张 (→)" onClick={stepNext}>
                  <ChevronRight size={19} />
                </button>
              </div>
            )}
            <button type="button" className="gallery-icon-button" aria-label="关闭照片" onClick={() => dialog.current?.close()}>
              <X size={21} />
            </button>
          </div>
        </div>

        <div className="gallery-photo-split" key={photo.id}>
          <div className="gallery-photo-stage">
            <img src={thumbnailUrl(league, photo)} alt="" aria-hidden="true" className="gallery-photo-backdrop" />
            {imageState !== "ready" && (
              <img src={thumbnailUrl(league, photo)} alt="" className="gallery-photo-img" />
            )}
            {imageState !== "error" && (
              <img
                key={`${league}:${photo.id}`}
                src={photoUrl(league, photo)}
                alt={`${leagues[league].name}照片：${commentaryTitle}`}
                className={imageState === "loading" ? "gallery-photo-img gallery-original-pending" : "gallery-photo-img"}
                onLoad={() => setImageState("ready")}
                onError={() => setImageState("error")}
              />
            )}
            {canStep && (
              <>
                <button type="button" className="gallery-stage-arrow is-prev" aria-label="上一张" onClick={stepPrev}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" className="gallery-stage-arrow is-next" aria-label="下一张" onClick={stepNext}>
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            {imageState === "loading" && (
              <span className="gallery-stage-status" role="status">正在加载高清原图…</span>
            )}
            {imageState === "error" && (
              <span className="gallery-stage-status is-error" role="alert">原图加载失败，当前展示缩略图</span>
            )}
          </div>

          <article className="gallery-photo-analysis" aria-label={`${provider} 梗图解读`}>
            <div className="gallery-meme-badge-row">
              <span className="gallery-meme-badge">
                {provider === "Gemini" ? <GeminiStarIcon size={15} /> : <Sparkles size={14} aria-hidden="true" />}
                <span>{provider} 梗图解读</span>
              </span>
              {!curated && <span className="gallery-meme-fallback-pill">默认解读</span>}
            </div>

            <h3>{commentaryTitle}</h3>

            {meme.tags.length > 0 && (
              <div className="gallery-meme-tags">
                {meme.tags.map((tag) => (
                  <span key={tag} className="gallery-meme-tag">#{tag}</span>
                ))}
              </div>
            )}

            <div className="gallery-meme-block">
              <span className="gallery-meme-block-label">
                <Sparkles size={13} aria-hidden="true" /> 笑点直击
              </span>
              <p>{meme.punchline}</p>
            </div>

            <div className="gallery-meme-block">
              <span className="gallery-meme-block-label">画面解析</span>
              <p>{meme.analysis}</p>
            </div>

            <blockquote className="gallery-meme-verdict">
              <b>{provider} 锐评</b>
              <p>“{meme.verdict}”</p>
            </blockquote>
          </article>
        </div>

        <footer>
          <time dateTime={new Date(photo.createdAt).toISOString()}>{formatDate.format(photo.createdAt)} 上传</time>
          <div className="gallery-photo-footer-actions">
            {canStep && (
              <span className="gallery-kbd-hint">支持 ← / → 方向键切换</span>
            )}
            {token && (
              <button type="button" className="gallery-delete" onClick={() => void remove()} disabled={deleting}>
                删除照片
              </button>
            )}
          </div>
        </footer>
        {error && <p className="gallery-error" role="alert">{error}</p>}
      </div>
    </dialog>
  );
}

function Album({ league, upload }: { league: GalleryLeague; upload: () => void }) {
  const controller = useRef<AbortController | null>(null);
  const [page, setPage] = useState<GalleryPage | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  async function load(before?: string) {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setError("");
    setLoading(true);
    try {
      const url = albumUrl(league) + (before ? `?before=${encodeURIComponent(before)}` : "");
      const response = await request(url, { signal: current.signal });
      const next = await response.json() as GalleryPage;
      if (!current.signal.aborted) setPage((old) => before && old
        ? { photos: [...old.photos, ...next.photos], next: next.next }
        : next);
    } catch (e) {
      if (!current.signal.aborted) setError(e instanceof Error ? e.message : "图库加载失败");
    } finally {
      if (!current.signal.aborted) setLoading(false);
    }
  }
  useEffect(() => {
    setSelectedIndex(null);
    void load();
    return () => controller.current?.abort();
  }, [league]);
  return (
    <section aria-label={`${leagues[league].name}图库`} aria-busy={loading}>
      {error && <div className="gallery-load-error" role="alert"><p>{error}</p>
        <button className="gallery-secondary" onClick={() => void load(page?.next ?? undefined)}>重试</button>
      </div>}
      {!page && !error && <p className="gallery-state" role="status">正在加载照片…</p>}
      {page?.photos.length === 0 && <div className="gallery-empty">
        <span className="gallery-empty-icon"><Camera size={32} strokeWidth={1.5} /></span>
        <h2>这个图库还没有照片</h2>
        <p>分享一张比赛现场或联赛合影。</p>
        <button className="gallery-secondary" onClick={upload}><LockKeyhole size={17} /> 管理员上传</button>
      </div>}
      {page && page.photos.length > 0 && <div className="gallery-grid">
        {page.photos.map((photo, index) => {
          const curated = GALLERY_MEME_ANALYSES[photo.id];
          const meme = getGalleryMemeAnalysis({ ...photo, league });
          const cardTitle = GALLERY_PHOTO_CAPTIONS[photo.id] ?? meme.title;
          const provider = meme.provider ?? "Gemini";
          return (
            <figure key={photo.id} className="gallery-card">
              <button
                type="button"
                className="gallery-card-media"
                aria-label={`查看 ${cardTitle} 与梗图解读`}
                onClick={() => setSelectedIndex(index)}
              >
                <img src={thumbnailUrl(league, photo)} alt={`${leagues[league].name}照片：${cardTitle}`} loading="lazy" decoding="async" />
                {curated && (
                  <span className="gallery-card-meme-pill">
                    {provider === "Gemini" ? <GeminiStarIcon size={12} /> : <Sparkles size={11} aria-hidden="true" />}
                    {provider} 梗解读
                  </span>
                )}
                <span className="gallery-enlarge" aria-hidden="true"><Maximize2 size={15} /></span>
              </button>
              <figcaption className="gallery-card-caption">
                <button
                  type="button"
                  className="gallery-card-title"
                  title={cardTitle}
                  onClick={() => setSelectedIndex(index)}
                >
                  {cardTitle}
                </button>
                {meme.tags.length > 0 && (
                  <div className="gallery-card-tags">
                    {meme.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                )}
                <div className="gallery-card-meta">
                  <time dateTime={new Date(photo.createdAt).toISOString()}>{formatDate.format(photo.createdAt)}</time>
                  <button
                    type="button"
                    className="gallery-card-read-btn"
                    onClick={() => setSelectedIndex(index)}
                  >
                    <Sparkles size={12} aria-hidden="true" /> 看解读
                  </button>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>}
      {page?.next && !error && <div className="gallery-more"><button className="gallery-secondary" disabled={loading}
        onClick={() => void load(page.next ?? undefined)}>{loading ? "正在加载…" : "加载更多照片"}</button></div>}
      {selectedIndex !== null && page && page.photos[selectedIndex] && (
        <PhotoDialog
          league={league}
          photos={page.photos}
          index={selectedIndex}
          onSelectIndex={setSelectedIndex}
          close={() => setSelectedIndex(null)}
          removed={(removedId) => {
            setPage((old) => old && { ...old, photos: old.photos.filter((photo) => photo.id !== removedId) });
            setSelectedIndex(null);
          }}
        />
      )}
    </section>
  );
}

export default function Gallery({ league, showVideos = false }: { league: GalleryLeague; showVideos?: boolean }) {
  const [uploading, setUploading] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [notice, setNotice] = useState("");
  const upload = () => setUploading(true);
  return (
    <div className="league-gallery">
      <header className="gair-header gallery-header">
        <a className="gair-wordmark" href="#home">
          <span className="gair-mark">G<span>★</span></span>
          <span><b>GAIR 超级联赛</b><small>ONE LEAGUE. MORE POSSIBILITIES.</small></span>
        </a>
        <a href="#home" className="gair-nav-link"><ArrowLeft size={16} /> 联赛首页</a>
      </header>
      <main className="gallery-main">
        <section className="gallery-hero">
          <div><span className="gallery-eyebrow"><Images size={15} /> GAIR / MATCHDAY GALLERY</span>
            <h1>联赛图库</h1>
            {!showVideos && <p>收集球桌边和球场上的精彩瞬间。点选任意照片，即可查看大图与专属梗图解读。</p>}
          </div>
          {!showVideos && <button className="gallery-primary" onClick={upload}><LockKeyhole size={18} /> 管理员上传</button>}
        </section>
        <nav className="gallery-albums" aria-label="选择联赛图库">
          {(Object.keys(leagues) as GalleryLeague[]).map((key) => <a key={key} href={`#gallery/${key}`}
            aria-current={!showVideos && league === key ? "page" : undefined}>
            <img src={leagues[key].logo} alt="" />
            <span><b>{leagues[key].name}</b><small>{leagues[key].sport} · 照片</small></span>
          </a>)}
          <a href="#gallery/videos" aria-current={showVideos ? "page" : undefined}>
            <Film className="gallery-videos-icon" size={25} aria-hidden="true" />
            <span><b>联赛视频</b><small>视频 · 解读</small></span>
          </a>
        </nav>
        {notice && <p className="gallery-notice" role="status">{notice}</p>}
        {showVideos ? <GalleryVideos /> : <Album key={`${league}:${refresh}`} league={league} upload={upload} />}
      </main>
      {uploading && !showVideos && <UploadDialog league={league} close={() => setUploading(false)} published={(target, count) => {
        setNotice(`已在${leagues[target].name}图库保存 ${count} 张照片。`);
        if (target !== league) window.location.hash = `#gallery/${target}`;
        setRefresh((version) => version + 1);
      }} />}
    </div>
  );
}
