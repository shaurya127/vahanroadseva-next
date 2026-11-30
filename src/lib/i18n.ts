import content from "@/content/content.json";

export type Lang = "en" | "gu" | "hi";
export type Page = "home" | "about" | "contact";

export const LANGS: Lang[] = ["gu", "hi", "en"];
export const DEFAULT_LANG: Lang = "gu";
export const SITE = "https://vahanroadseva.in";
export const HREFLANG: Record<Lang, string> = { en: "en-IN", gu: "gu-IN", hi: "hi-IN" };
export const OG_LOCALE: Record<Lang, string> = { en: "en_IN", gu: "gu_IN", hi: "hi_IN" };
export const PHONE = "+91 95123 32735";
export const PHONE_TEL = "+919512332735";
export const EMAIL = "help@vahanroadseva.in";
export const LEGAL_NAME = "HARIPRIYA AUTO SERVICES PRIVATE LIMITED";

export type Dict = (typeof content.i18n)["gu"];

export const SERVICES = content.services;
export const GROUPS = content.groups;
export const FLEET = content.fleet;

export function dict(lang: Lang): Dict {
  return (content.i18n as Record<Lang, Dict>)[lang];
}

export function translator(lang: Lang) {
  const d = dict(lang);
  const t = (path: string): string => {
    const v = path.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), d);
    return typeof v === "string" ? v : "";
  };
  return { d, t, lang };
}

export type T = ReturnType<typeof translator>;

const PAGE_PATH: Record<Page, string> = { home: "", about: "/about", contact: "/contact" };

export function pagePath(lang: Lang, page: Page): string {
  const p = (lang === DEFAULT_LANG ? "" : `/${lang}`) + PAGE_PATH[page];
  return p || "/";
}

export function homeAnchor(lang: Lang, page: Page, hash: string): string {
  return page === "home" ? hash : `${pagePath(lang, "home")}${hash}`;
}

export function alternates(page: Page): Record<Lang, string> {
  return { en: pagePath("en", page), gu: pagePath("gu", page), hi: pagePath("hi", page) };
}

export type Film = { base: string; seconds: number; lang: "gu" | "hi"; name: string };

export const FILM: Record<Lang, Film> = {
  gu: { base: "/assets/video/hero-gu", seconds: 74.9, lang: "gu", name: "ગુજરાતી" },
  hi: { base: "/assets/video/hero-hi", seconds: 65.1, lang: "hi", name: "हिंदी" },
  en: { base: "/assets/video/hero-hi", seconds: 65.1, lang: "hi", name: "Hindi" },
};

export const LANG_LABELS: Record<Lang, { name: string; short: string; code: string }> = {
  gu: { name: "ગુજરાતી", short: "ગુજ", code: "GU" },
  hi: { name: "हिंदी", short: "हिं", code: "HI" },
  en: { name: "English", short: "EN", code: "EN" },
};

export const SVC_ICON: Record<string, string> = {
  mechanics: "wrench", towing: "truck", puncture: "puncture", battery: "battery", crane: "crane", autoparts: "cog",
  electrical: "zap", key: "key", bs6: "cpu", tyreshop: "tyre", denting: "spray", washing: "droplets", scrap: "recycle",
  ev: "plug", cng: "fuel",
};

export { pad } from "@/lib/format";
