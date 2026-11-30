"use client";

import type { CSSProperties, ReactNode } from "react";
import { setTheme } from "@/lib/theme";
import { useTheme } from "./useTheme";

export function ThemeToggle({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const theme = useTheme();
  return (
    <button
      className="icon-btn theme-btn"
      type="button"
      style={style}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {children}
    </button>
  );
}

export function ThemeSegment({ light, dark }: { light: ReactNode; dark: ReactNode }) {
  const theme = useTheme();
  return (
    <div className="seg" role="group" aria-label="Theme">
      <button type="button" aria-pressed={theme === "light"} onClick={() => setTheme("light")}>{light}</button>
      <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>{dark}</button>
    </div>
  );
}
