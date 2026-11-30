"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { calm, watchVisibility } from "@/lib/motion";
import { useCalm } from "./useCalm";

export function Radar({ phases, children }: { phases: string[]; children: ReactNode }) {
  const [tick, setPhase] = useState(0);
  const phase = useCalm() ? 1 : tick;
  const [swap, setSwap] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm()) return;
    let visible = false;
    const unwatch = watchVisibility(root.current!, (v) => { visible = v; }, 0.1);
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      setPhase((p) => (p + 1) % phases.length);
      setSwap((s) => s + 1);
    }, 2600);
    return () => { unwatch(); clearInterval(id); };
  }, [phases.length]);

  return (
    <div className="fxv fxv-map" ref={root}>
      <div className="radar-status" aria-live="polite"><i></i><span key={swap} className={swap ? "swap" : undefined}>{phases[phase]}</span></div>
      <div className="nmap" aria-hidden="true" data-s={phase}>{children}</div>
    </div>
  );
}
