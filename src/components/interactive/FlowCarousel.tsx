"use client";

import { useRef, useState, type ReactNode } from "react";
import { calm } from "@/lib/motion";

export function FlowCarousel({ count, children }: { count: number; children: ReactNode }) {
  const flow = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [cur, setCur] = useState(0);
  const items = () => Array.from(flow.current!.querySelectorAll<HTMLElement>(".flow-item"));

  const onScroll = () => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const f = flow.current!, mid = f.scrollLeft + f.clientWidth / 2;
      let best = 0, bd = Infinity;
      items().forEach((el, i) => { const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      setCur(best);
    });
  };
  const go = (i: number) => {
    const f = flow.current!, it = items()[i];
    if (it) f.scrollTo({ left: it.offsetLeft + it.offsetWidth / 2 - f.clientWidth / 2, behavior: calm() ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="flow" id="flow" ref={flow} onScroll={onScroll}>{children}</div>
      <div className="flow-dots" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => <i key={i} className={i === cur ? "on" : undefined} onClick={() => go(i)}></i>)}
      </div>
    </>
  );
}
