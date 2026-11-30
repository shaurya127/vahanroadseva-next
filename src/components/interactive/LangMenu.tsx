"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function LangMenu({ button, children }: { button: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={open ? "lang open" : "lang"} ref={root}>
      <button className="icon-btn lang-btn" type="button" aria-haspopup="true" aria-expanded={open} aria-controls="langMenu" onClick={() => setOpen((o) => !o)}>
        {button}
      </button>
      <div className="lang-menu" id="langMenu">{children}</div>
    </div>
  );
}
