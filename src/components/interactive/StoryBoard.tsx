"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { calm, frameLoop, isStatic } from "@/lib/motion";
import { showScreen } from "./phoneScreens";

const ORDER = ["store", "services", "company", "shops"];
const CHAT_MS = 7000;
const APP_MS = 9600;

type StoreLabels = { get: string; installing: string; open: string };
type Card = HTMLElement & { _t?: number; _key?: string };

function appFrame(f: number): [string, string] {
  if (f < 0.12) return ["store", "get"];
  if (f < 0.24) return ["store", "installing"];
  if (f < 0.32) return ["store", "open"];
  if (f < 0.52) return ["services", ""];
  if (f < 0.72) return ["company", ""];
  if (f < 0.9) return ["shops", ""];
  return ["shops", "calling"];
}

export function StoryBoard({ store, children }: { store: StoreLabels; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sb = root.current!;
    const cards = Array.from(sb.querySelectorAll<Card>(".sb-card"));
    if (calm()) {
      sb.querySelectorAll(".chat .bub").forEach((b) => b.classList.add("on"));
      const ph = sb.querySelector('[data-loop="app"] .phone');
      if (ph) showScreen(ph, "company", ORDER);
    }
    if (isStatic() || !("IntersectionObserver" in window)) { cards.forEach((c) => c.classList.add("vis")); return; }

    const visible = new Set<Card>();
    let stop: (() => void) | null = null;
    const tick = (dt: number) => visible.forEach((c) => {
      if (!c.dataset.loop) return;
      c._t = (c._t || 0) + dt;
      if (c.dataset.loop === "chat") {
        const f = (c._t % CHAT_MS) / CHAT_MS, b = c.querySelectorAll(".chat .bub");
        b[0]?.classList.toggle("on", f > 0.04 && f < 0.93);
        b[1]?.classList.toggle("on", f > 0.22 && f < 0.93);
        b[2]?.classList.toggle("on", f > 0.42 && f < 0.93);
        return;
      }
      const [k, sub] = appFrame((c._t % APP_MS) / APP_MS);
      if (k + sub === c._key) return;
      c._key = k + sub;
      const ph = c.querySelector<HTMLElement>(".phone");
      if (!ph) return;
      ph.dataset.sub = sub;
      showScreen(ph, k, ORDER);
      const lb = ph.querySelector(".store-get .lbl");
      if (lb) lb.textContent = sub === "installing" ? store.installing : sub === "open" ? store.open : store.get;
    });

    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const c = e.target as Card;
        c.classList.toggle("vis", e.isIntersecting);
        if (e.isIntersecting) visible.add(c); else visible.delete(c);
      });
      const loops = !calm() && [...visible].some((c) => c.dataset.loop);
      if (loops && !stop) stop = frameLoop(tick);
      if (!loops && stop) { stop(); stop = null; }
    }, { threshold: 0.35 });
    cards.forEach((c) => io.observe(c));
    return () => { io.disconnect(); stop?.(); };
  }, [store]);

  return <div className="sb" id="sb" ref={root}>{children}</div>;
}
