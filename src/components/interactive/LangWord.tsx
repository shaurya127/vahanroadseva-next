"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calm, watchVisibility } from "@/lib/motion";

export function LangWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [snap, setSnap] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm()) return;
    let visible = false, n = 0;
    const unwatch = watchVisibility(root.current!, (v) => { visible = v; }, 0.1);
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      n++;
      setSnap(false);
      setI(n);
      if (n === words.length) setTimeout(() => { n = 0; setSnap(true); setI(0); }, 750);
    }, 2200);
    return () => { unwatch(); clearInterval(id); };
  }, [words.length]);

  const style: CSSProperties = i ? { transform: `translateY(${-i * 1.5}em)` } : snap ? { transition: "none", transform: "none" } : {};
  return (
    <div className="word" aria-hidden="true" ref={root}>
      <div style={style}>{[...words, words[0]].map((w, k) => <span key={k}>{w}</span>)}</div>
    </div>
  );
}
