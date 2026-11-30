import { KEYS, store } from "@/lib/storage";

export type Theme = "light" | "dark";

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function subscribeTheme(onChange: () => void): () => void {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export function setTheme(theme: Theme): void {
  const html = document.documentElement;
  if (html.dataset.theme === theme) return;
  html.classList.add("theming");
  html.dataset.theme = theme;
  store.set(KEYS.theme, theme);
  syncThemeColor();
  setTimeout(() => html.classList.remove("theming"), 400);
}

export function syncThemeColor(): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = getTheme() === "dark" ? "#07080c" : "#ffffff";
}
