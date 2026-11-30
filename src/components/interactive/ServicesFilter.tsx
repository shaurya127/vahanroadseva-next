"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { calm } from "@/lib/motion";

type Group = { id: string; name: string; count: number };

export function ServicesFilter({ groups, children }: { groups: Group[]; children: ReactNode }) {
  const [filter, setFilter] = useState("all");
  const [pill, setPill] = useState<CSSProperties>({});
  const tabs = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const place = useCallback(() => {
    const b = tabs.current?.querySelector<HTMLElement>(`button[data-f="${filter}"]`);
    if (b) setPill({ width: `${b.offsetWidth}px`, transform: `translateX(${b.offsetLeft}px)` });
  }, [filter]);

  useLayoutEffect(place, [place]);
  useEffect(() => {
    addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => removeEventListener("resize", place);
  }, [place]);

  useEffect(() => {
    const animate = !first.current && !calm();
    first.current = false;
    let n = 0;
    grid.current!.querySelectorAll<HTMLElement>(".svc-card").forEach((c) => {
      const show = filter === "all" || c.dataset.g === filter;
      c.hidden = !show;
      if (show && animate) {
        c.classList.add("in");
        c.classList.remove("pop");
        void c.offsetWidth;
        c.style.setProperty("--d", `${n * 50}ms`);
        c.classList.add("pop");
      }
      if (show) n++;
    });
  }, [filter]);

  const choose = (id: string, el: HTMLElement) => {
    if (id === filter) return;
    setFilter(id);
    el.scrollIntoView({ block: "nearest", inline: "center", behavior: calm() ? "auto" : "smooth" });
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const b = Array.from(tabs.current!.querySelectorAll<HTMLButtonElement>("button"));
    const i = b.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    const next = b[(i + (e.key === "ArrowRight" ? 1 : b.length - 1)) % b.length];
    next.focus();
    choose(next.dataset.f!, next);
  };

  return (
    <>
      <div className="svc-top" data-rv="" style={{ "--d": "200ms" } as CSSProperties}>
        <div className="tabs" ref={tabs} role="group" aria-label="Filter services" onKeyDown={onKey}>
          <span className="pill" aria-hidden="true" style={pill}></span>
          {groups.map((g) => (
            <button key={g.id} type="button" data-f={g.id} aria-pressed={g.id === filter} onClick={(e) => choose(g.id, e.currentTarget)}>
              {g.name}<small>{g.count}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="svc-grid" ref={grid}>{children}</div>
    </>
  );
}
