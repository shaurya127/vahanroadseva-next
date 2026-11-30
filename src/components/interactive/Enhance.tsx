"use client";

import { useEffect } from "react";
import { calm, isStatic } from "@/lib/motion";
import { KEYS, store } from "@/lib/storage";
import { syncThemeColor } from "@/lib/theme";

export function Enhance() {
  useEffect(() => {
    const D = document, H = D.documentElement;
    const STATIC = isStatic(), CALM = calm();
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      addEventListener(t, fn, o);
      off.push(() => removeEventListener(t, fn, o));
    };
    const onDoc = <K extends keyof DocumentEventMap>(t: K, fn: (e: DocumentEventMap[K]) => void, o?: boolean | AddEventListenerOptions) => {
      D.addEventListener(t, fn, o);
      off.push(() => D.removeEventListener(t, fn, o));
    };
    const io = (cb: IntersectionObserverCallback, o?: IntersectionObserverInit) => {
      const obs = new IntersectionObserver(cb, o);
      off.push(() => obs.disconnect());
      return obs;
    };
    const hasIO = "IntersectionObserver" in window;

    syncThemeColor();

    const pending = () => Array.from(D.querySelectorAll<HTMLElement>("[data-rv]:not(.in)"));
    if (STATIC || !hasIO) pending().forEach((el) => el.classList.add("in"));
    else {
      const rv = io((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      pending().forEach((el) => rv.observe(el));
    }

    const nav = D.getElementById("nav"), bar = D.getElementById("sprog"), fab = D.getElementById("fabTop");
    let tick = false;
    const onScroll = () => {
      tick = false;
      const y = scrollY, max = H.scrollHeight - innerHeight;
      nav?.classList.toggle("scrolled", y > 8);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      fab?.classList.toggle("show", y > innerHeight * 1.2);
      pending().forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add("in"); });
    };
    const queue = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
    on("scroll", queue, { passive: true });
    on("resize", queue);
    onScroll();
    if (fab) {
      const top = () => scrollTo({ top: 0, behavior: CALM ? "auto" : "smooth" });
      fab.addEventListener("click", top);
      off.push(() => fab.removeEventListener("click", top));
    }

    const links = Array.from(D.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]'));
    if (hasIO && links.length) {
      const act = io((es) => es.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
      }), { rootMargin: "-45% 0px -50% 0px" });
      links.forEach((a) => { const s = D.getElementById(a.getAttribute("href")!.slice(1)); if (s) act.observe(s); });
    }

    const mbar = D.getElementById("mbar");
    if (mbar && hasIO) {
      const near = new Map<Element, boolean>();
      const sync = () => { const show = ![...near.values()].some(Boolean); mbar.classList.toggle("show", show); mbar.setAttribute("aria-hidden", String(!show)); };
      const obs = io((es) => { es.forEach((e) => near.set(e.target, e.isIntersecting)); sync(); });
      [".hero-ctas", "#download", ".ft"].forEach((s) => { const el = D.querySelector(s); if (el) { near.set(el, true); obs.observe(el); } });
    }

    const mark = (img: HTMLImageElement) => img.classList.add("ld");
    onDoc("load", (e) => { const t = e.target as HTMLElement; if (t?.tagName === "IMG") mark(t as HTMLImageElement); }, true);
    D.querySelectorAll("img").forEach((img) => { if (img.complete && img.naturalWidth) mark(img); });

    onDoc("click", (e) => {
      const t = e.target as Element;
      const lang = t.closest<HTMLAnchorElement>("a[data-lang]");
      if (lang) store.set(KEYS.lang, lang.dataset.lang!);
      if (!t.closest('a.btn[href$="#download"], a.ft-notify')) return;
      const input = D.querySelector<HTMLInputElement>("#notify input");
      if (input) setTimeout(() => input.focus({ preventScroll: true }), CALM ? 50 : 900);
    });

    if (STATIC) H.classList.add("loaded");
    else Promise.race([D.fonts?.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => requestAnimationFrame(() => H.classList.add("loaded")));

    return () => off.forEach((f) => f());
  }, []);
  return null;
}
