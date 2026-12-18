import { useEffect, useRef, useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";
import { badmintonApiBase, badmintonRequest } from "./badminton-api";
import type { GalleryLeague } from "../lib/gallery.ts";
import "./gallery.css";

export const albumUrl = (league: GalleryLeague) => `${badmintonApiBase}/api/gallery/${league}`;

export async function readGallery(url: string, signal: AbortSignal) {
  const response = await fetch(url, { credentials: "omit", cache: "no-store", signal });
  if (!response.ok) throw new Error("图库暂时无法加载，请稍后重试");
  return response;
}

export function GalleryPasswordForm({ onVerified, notice }: {
  onVerified: (password: string) => void;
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
          maxLength={1024} readOnly={verifying} placeholder="验证后即可选择照片" />
      </label>
      {(error || notice) && <p className="gallery-error" role="alert">{error || notice}</p>}
      <button type="submit" className="gallery-primary" disabled={verifying}>
        <LockKeyhole size={17} />{verifying ? "正在验证…" : "验证并继续"}
      </button>
    </form>
  );
}
