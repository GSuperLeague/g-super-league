import {
  createContext, useCallback, useContext, useEffect, useRef, useState,
  type FormEvent, type ReactNode,
} from "react";
import { LockKeyhole, X } from "lucide-react";
import { badmintonApiBase, badmintonRequest } from "./badminton-api";
import { isMosaic, MOSAIC_COLUMNS, MOSAIC_ROWS, type GalleryLeague } from "../lib/gallery.ts";
import "./gallery.css";

export const albumUrl = (league: GalleryLeague) => `${badmintonApiBase}/api/gallery/${league}`;

type Access = {
  unlocked: boolean;
  unlock: () => void;
  lock: () => void;
  read: (url: string, signal: AbortSignal) => Promise<Response>;
};
const GalleryContext = createContext<Access | null>(null);

export function useGalleryAccess() {
  const access = useContext(GalleryContext);
  if (!access) throw new Error("Missing gallery access provider");
  return access;
}

export function GalleryPasswordForm({ onVerified, upload = false, notice }: {
  onVerified: (password: string) => void;
  upload?: boolean;
  notice?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const active = useRef<AbortController | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => () => active.current?.abort(), []);

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = input.current?.value;
    if (active.current || !password) return;
    const controller = new AbortController();
    active.current = controller;
    setVerifying(true);
    setError("");
    try {
      await badmintonRequest("/auth", {
        method: "POST",
        headers: { Authorization: `Bearer ${password}` },
        signal: controller.signal,
      });
      if (!controller.signal.aborted) onVerified(password);
    } catch (e) {
      if (controller.signal.aborted) return;
      const invalid = e instanceof Error && "status" in e && e.status === 401;
      setError(invalid ? "管理员密码不正确，请重新输入" : "暂时无法验证管理员密码，请重试");
      input.current?.select();
    } finally {
      active.current = null;
      setVerifying(false);
    }
  }

  return (
    <form onSubmit={verify} className="gallery-form-fields">
      <label className="gallery-field">G超管理员密码
        <input ref={input} type="password" autoComplete="current-password" required
          maxLength={1024} readOnly={verifying} placeholder={upload ? "验证后即可选择照片" : "验证后查看照片和解读"} />
      </label>
      {(error || notice) && <p className="gallery-error" role="alert">{error || notice}</p>}
      <button type="submit" className="gallery-primary" disabled={verifying}>
        <LockKeyhole size={17} />{verifying ? "正在验证…" : upload ? "验证并继续" : "解锁查看"}
      </button>
    </form>
  );
}

export function GalleryAccessProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [password, setPassword] = useState("");
  const [prompt, setPrompt] = useState(false);
  const lock = useCallback(() => {
    setPassword("");
    setPrompt(false);
  }, []);
  useEffect(() => {
    window.addEventListener("pagehide", lock);
    return () => window.removeEventListener("pagehide", lock);
  }, [lock]);
  useEffect(() => {
    if (prompt) dialog.current?.showModal();
  }, [prompt]);

  const read = useCallback(async (url: string, signal: AbortSignal) => {
    if (!password) throw new Error("请先解锁图库");
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${password}` },
      credentials: "omit", cache: "no-store", redirect: "error", signal,
    });
    if (response.status === 401 && !signal.aborted) lock();
    if (!response.ok) throw new Error("图库暂时无法加载，请稍后重试");
    return response;
  }, [password, lock]);

  return (
    <GalleryContext.Provider value={{ unlocked: !!password, unlock: () => setPrompt(true), lock, read }}>
      {children}
      {prompt && (
        <dialog ref={dialog} className="gallery-dialog" aria-labelledby="gallery-view-title" onClose={() => setPrompt(false)}>
          <div className="gallery-upload-form">
            <div className="gallery-dialog-heading">
              <h2 id="gallery-view-title">解锁图库</h2>
              <button type="button" className="gallery-icon-button" aria-label="关闭验证"
                onClick={() => dialog.current?.close()}><X size={21} /></button>
            </div>
            <GalleryPasswordForm onVerified={(value) => {
              setPassword(value);
              setPrompt(false);
            }} />
          </div>
        </dialog>
      )}
    </GalleryContext.Provider>
  );
}

// A protected URL must never be assigned directly to an image or preload.
export function useGalleryImage(url: string | undefined) {
  const { read } = useGalleryAccess();
  const [image, setImage] = useState<{ url: string; src: string }>();
  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    const { signal } = controller;
    let src: string | undefined;
    void read(url, signal).then((response) => response.blob()).then((blob) => {
      if (signal.aborted) return;
      src = URL.createObjectURL(blob);
      setImage({ url, src });
    }).catch(() => {
      if (!signal.aborted) setImage({ url, src: "" });
    });
    return () => {
      controller.abort();
      if (src) URL.revokeObjectURL(src);
    };
  }, [url, read]);
  return image?.url === url ? image?.src : undefined;
}

export function GalleryThumbnail({ url, alt }: { url: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(false);
  const src = useGalleryImage(visible ? url : undefined);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <img ref={ref} src={src || undefined} alt={alt} decoding="async" />;
}

function Mosaic({ colors }: { colors: string | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = ref.current?.getContext("2d");
    if (!context) return;
    const palette = ["456", "574", "685", "898", "9a8", "abc"];
    const valid = isMosaic(colors);
    for (let i = 0; i < MOSAIC_COLUMNS * MOSAIC_ROWS; i++) {
      const cell = valid ? colors.slice(i * 3, i * 3 + 3) : palette[(i * 5 + Math.floor(i / 3)) % palette.length];
      context.fillStyle = "#" + cell;
      context.fillRect(i % MOSAIC_COLUMNS, Math.floor(i / MOSAIC_COLUMNS), 1, 1);
    }
  }, [colors]);
  return <canvas ref={ref} width={MOSAIC_COLUMNS} height={MOSAIC_ROWS} aria-hidden="true" />;
}

export function GalleryPreviews({ league }: { league?: GalleryLeague }) {
  const { unlock } = useGalleryAccess();
  const [previews, setPreviews] = useState<(string | null)[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const albums: GalleryLeague[] = league ? [league] : ["football", "badminton"];
    async function preview(album: GalleryLeague) {
      const res = await fetch(albumUrl(album) + "/previews", {
        signal: controller.signal, credentials: "omit", cache: "no-store",
      });
      if (!res.ok) throw new Error("预览不可用");
      const { mosaics } = await res.json() as { mosaics: (string | null)[] };
      return league ? mosaics : mosaics.slice(0, album === "football" ? 2 : 1);
    }
    void Promise.all(albums.map((album) => preview(album).catch(() => [null]))).then((lists) => {
      if (!controller.signal.aborted) setPreviews(lists.flat());
    });
    return () => controller.abort();
  }, [league]);
  if (previews?.length === 0) return <p className="gallery-state">图库暂时没有照片</p>;
  return (
    <button className="gallery-mosaics" type="button" onClick={unlock} aria-label="解锁查看照片和梗图解读">
      {(previews ?? [null, null, null]).map((colors, index) =>
        <span className="gallery-mosaic" key={index}><Mosaic colors={colors} /></span>
      )}
      <span className="gallery-mosaic-unlock"><LockKeyhole size={17} />解锁查看</span>
    </button>
  );
}
