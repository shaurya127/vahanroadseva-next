"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { calm, frameLoop, watchVisibility } from "@/lib/motion";
import { pad } from "@/lib/format";
import { CursorGlow } from "./CursorGlow";
import { useCalm } from "./useCalm";

type Row = { icon: ReactNode; title: string; body: string };

const DURATION = [5200, 3200, 3200, 3600, 3200, 3200];

export function FeatureSwitcher({ rows, panes }: { rows: Row[]; panes: ReactNode[] }) {
  const [cur, setCur] = useState(0);
  const still = useCalm();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ cur: 0, t: 0, visible: false, hold: false });

  const count = rows.length;
  const select = useCallback((i: number) => {
    const n = (i + count) % count;
    state.current.cur = n;
    state.current.t = 0;
    btns.current.forEach((b) => b?.style.setProperty("--p", "0"));
    setCur(n);
  }, [count]);

  useEffect(() => {
    if (calm()) return;
    const s = state.current;
    const unwatch = watchVisibility(root.current!, (v) => { s.visible = v; }, 0.2);
    const stop = frameLoop((dt) => {
      if (!s.visible || s.hold || !stage.current?.offsetParent) return;
      s.t += dt;
      const p = Math.min(1, s.t / DURATION[s.cur]);
      btns.current[s.cur]?.style.setProperty("--p", String(p));
      if (p >= 1) select(s.cur + 1);
    });
    return () => { unwatch(); stop(); };
  }, [select]);

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (cur + d + rows.length) % rows.length;
    select(n);
    btns.current[n]?.focus();
  };
  const holdOn = () => { state.current.hold = true; };
  const holdOff = () => { state.current.hold = false; };

  return (
    <div className={still ? "fx calm" : "fx"} ref={root}>
      <div className="fx-list" role="tablist" aria-orientation="vertical" data-rv="" onKeyDown={onKey}
        onPointerEnter={holdOn} onPointerLeave={holdOff} onFocus={holdOn} onBlur={holdOff}>
        {rows.map((r, i) => (
          <button key={i} ref={(el) => { btns.current[i] = el; }} className={i === cur ? "fx-it on" : "fx-it"} type="button" role="tab"
            id={`fxt-${i}`} aria-controls={`fxp-${i}`} aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} onClick={() => select(i)}>
            <span className="fx-ic" aria-hidden="true">{r.icon}</span>
            <span className="fx-tx">
              <b>{r.title}</b>
              <span className="fx-body"><span><span>{r.body}</span></span></span>
            </span>
            <span className="fx-n" aria-hidden="true">0{i + 1}</span>
            <span className="fx-bar" aria-hidden="true"><i></i></span>
          </button>
        ))}
      </div>
      <CursorGlow className="fx-stage" data-rv="" style={{ "--d": "120ms" } as CSSProperties} ref={stage}>
        <div className="fx-top" aria-hidden="true"><span className="fx-live"><i></i>VahanRoadSeva</span><span className="fx-count"><b>{pad(cur + 1)}</b> / 06</span></div>
        {panes.map((pane, i) => (
          <div key={i} className={i === cur ? "fx-pane on" : "fx-pane"} id={`fxp-${i}`} role="tabpanel" aria-labelledby={`fxt-${i}`} inert={i !== cur}>{pane}</div>
        ))}
      </CursorGlow>
    </div>
  );
}
