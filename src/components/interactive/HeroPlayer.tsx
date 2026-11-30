"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { calm, watchVisibility } from "@/lib/motion";

type Props = {
  src: string;
  srcSmall: string;
  poster: string;
  seconds: number;
  langName: string;
  labels: { watch: string; mute: string };
  icons: { play: ReactNode; pause: ReactNode; sound: ReactNode; full: ReactNode };
};

const fmt = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;

type Conn = { saveData?: boolean; effectiveType?: string; type?: string };

const SMALL = "(max-width: 760px)";

function mayAutoplay(): boolean {
  if (calm()) return false;
  const c = (navigator as Navigator & { connection?: Conn }).connection;
  if (c?.saveData || (c?.effectiveType && /(^|-)(2g|3g)$/.test(c.effectiveType))) return false;
  return !matchMedia(SMALL).matches || c?.type === "wifi";
}

export function HeroPlayer({ src, srcSmall, poster, seconds, langName, labels, icons }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const seek = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(seconds);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    const small = matchMedia(SMALL).matches;
    if (small && !v.currentSrc.endsWith(srcSmall)) v.src = srcSmall;
    if (!mayAutoplay()) return;
    return watchVisibility(v, (on) => { if (on) v.play().catch(() => {}); else v.pause(); }, 0.3);
  }, [srcSmall]);

  const toggle = () => {
    const v = vid.current!;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  const seekTo = (x: number) => {
    const v = vid.current!, r = seek.current!.getBoundingClientRect();
    v.currentTime = Math.max(0, Math.min(1, (x - r.left) / r.width)) * (v.duration || duration);
  };
  const toggleSound = () => {
    const v = vid.current!;
    if (v.muted) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); } else v.muted = true;
    setMuted(v.muted);
  };
  const fullscreen = () => {
    const v = vid.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current?.requestFullscreen) box.current.requestFullscreen();
    else v.webkitEnterFullscreen?.();
  };

  const pct = duration ? (time / duration) * 100 : 0;
  const soundLabel = muted ? labels.watch : labels.mute;
  return (
    <div className="hero-video" id="heroPlayer" ref={box} onClick={(e) => { if (e.target === box.current) toggle(); }}>
      <video
        ref={vid}
        id="heroVid"
        muted
        loop
        playsInline
        preload="none"
        tabIndex={0}
        poster={poster}
        aria-label="VahanRoadSeva film"
        src={src}
        onClick={toggle}
        onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(); } }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <span className="hv-tag" id="hvTag">{Math.round(duration)} sec · {langName}</span>
      <div className="hv-bar">
        <button type="button" className={playing ? "hv-btn hv-play playing" : "hv-btn hv-play"} aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
          {icons.play}{icons.pause}
        </button>
        <span className="hv-time">{fmt(time)} / {fmt(duration)}</span>
        <div
          className="hv-seek"
          ref={seek}
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          tabIndex={0}
          onPointerDown={(e) => {
            seekTo(e.clientX);
            const mv = (ev: PointerEvent) => seekTo(ev.clientX);
            const up = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
            addEventListener("pointermove", mv);
            addEventListener("pointerup", up);
          }}
          onKeyDown={(e) => {
            const v = vid.current!;
            if (e.key === "ArrowRight") v.currentTime += 2;
            if (e.key === "ArrowLeft") v.currentTime -= 2;
          }}
        >
          <i style={{ width: `${pct}%` }}></i>
        </div>
        <button type="button" className={muted ? "hv-btn hv-sound" : "hv-btn hv-sound on"} aria-label={soundLabel} onClick={toggleSound}>
          {icons.sound}<span>{soundLabel}</span>
        </button>
        <button type="button" className="hv-btn" aria-label="Fullscreen" onClick={fullscreen}>{icons.full}</button>
      </div>
    </div>
  );
}
