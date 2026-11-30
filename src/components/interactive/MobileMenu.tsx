"use client";

import { useCallback, useEffect, useState, type MouseEvent, type ReactNode } from "react";

const EVENT = "vrs:menu";

function setMenu(open: boolean) {
  document.body.classList.toggle("menu-open", open);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: open }));
}

function useMenuOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return open;
}

export function MenuToggle({ children }: { children: ReactNode }) {
  const open = useMenuOpen();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onResize = () => { if (innerWidth > 1060 && document.body.classList.contains("menu-open")) setMenu(false); };
    document.addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <button className="icon-btn menu-btn" type="button" aria-label="Menu" aria-expanded={open} aria-controls="mmenu" onClick={() => setMenu(!open)}>
      {children}
    </button>
  );
}

export function MobileMenuPanel({ children }: { children: ReactNode }) {
  const open = useMenuOpen();
  const onClick = useCallback((e: MouseEvent) => {
    if ((e.target as Element).closest("a")) setMenu(false);
  }, []);
  return (
    <div className="mmenu" id="mmenu" aria-hidden={!open} inert={!open} onClick={onClick}>
      {children}
    </div>
  );
}
