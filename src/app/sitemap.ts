import type { MetadataRoute } from "next";
import { DEFAULT_LANG, HREFLANG, LANGS, SITE, alternates, pagePath, type Page } from "@/lib/i18n";

export const dynamic = "force-static";

const PAGES: { page: Page; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { page: "home", priority: 1, changeFrequency: "weekly" },
  { page: "about", priority: 0.6, changeFrequency: "monthly" },
  { page: "contact", priority: 0.7, changeFrequency: "monthly" },
];

const abs = (p: string) => `${SITE}${p === "/" ? "/" : p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.flatMap(({ page, priority, changeFrequency }) => {
    const alt = alternates(page);
    const languages = Object.fromEntries([...LANGS.map((l) => [HREFLANG[l], abs(alt[l])]), ["x-default", abs(alt.gu)]]);
    return LANGS.map((lang) => ({
      url: abs(pagePath(lang, page)),
      lastModified,
      changeFrequency,
      priority: lang === DEFAULT_LANG ? priority : Math.round(priority * 90) / 100,
      alternates: { languages },
      images: page === "home" ? [`${SITE}/assets/og/og-home.png`] : undefined,
    }));
  });
}
