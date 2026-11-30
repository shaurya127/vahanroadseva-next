import type { Metadata } from "next";
import {
  EMAIL, FILM, GROUPS, HREFLANG, LANGS, LEGAL_NAME, OG_LOCALE, PHONE, SERVICES, SITE,
  alternates, pagePath, translator, type Lang, type Page,
} from "@/lib/i18n";

const PAGE_TITLE: Record<Exclude<Page, "home">, Record<Lang, string>> = {
  about: { en: "About VahanRoadSeva", gu: "વાહનરોડસેવા વિશે", hi: "वाहनरोडसेवा के बारे में" },
  contact: { en: "Contact & Helpline · VahanRoadSeva", gu: "સંપર્ક અને હેલ્પલાઇન · વાહનરોડસેવા", hi: "संपर्क और हेल्पलाइन · वाहनरोडसेवा" },
};

const OG_IMAGE: Record<Page, string> = { home: "og-home.png", about: "og-about.png", contact: "og-contact.png" };

export function pageTitle(lang: Lang, page: Page): string {
  return page === "home" ? translator(lang).t("meta.title") : PAGE_TITLE[page][lang];
}

export function pageDescription(lang: Lang, page: Page): string {
  const { t } = translator(lang);
  if (page === "home") return t("meta.description");
  if (page === "about") return t("page.about.p2");
  return `${t("page.contact.sub")} ${PHONE} · WhatsApp · ${EMAIL} · ${t("page.contact.hours")}`;
}

export function pageMetadata(lang: Lang, page: Page): Metadata {
  const title = pageTitle(lang, page);
  const description = pageDescription(lang, page);
  const abs = (p: string) => (p === "/" ? `${SITE}/` : `${SITE}${p}`);
  const alt = alternates(page);
  const url = abs(pagePath(lang, page));
  const image = { url: `/assets/og/${OG_IMAGE[page]}`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    applicationName: "VahanRoadSeva",
    alternates: {
      canonical: url,
      languages: {
        [HREFLANG.en]: abs(alt.en),
        [HREFLANG.gu]: abs(alt.gu),
        [HREFLANG.hi]: abs(alt.hi),
        "x-default": abs(alt.gu),
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: {
      type: "website",
      siteName: "VahanRoadSeva",
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    formatDetection: { telephone: true, email: true, address: false },
    category: "automotive",
  };
}

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const APP_ID = `${SITE}/#app`;

function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "VahanRoadSeva",
    alternateName: ["Vahan Road Seva", "વાહનરોડસેવા", "वाहनरोडसेवा"],
    legalName: LEGAL_NAME,
    url: `${SITE}/`,
    logo: { "@type": "ImageObject", url: `${SITE}/assets/brand/logo-384.png`, width: 362, height: 384 },
    telephone: PHONE,
    email: EMAIL,
    areaServed: { "@type": "State", name: "Gujarat", containedInPlace: { "@type": "Country", name: "India" } },
    knowsLanguage: ["gu", "hi", "en"],
    contactPoint: [{
      "@type": "ContactPoint",
      telephone: PHONE,
      email: EMAIL,
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["Gujarati", "Hindi", "English"],
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" },
    }],
  };
}

function website() {
  return { "@type": "WebSite", "@id": SITE_ID, url: `${SITE}/`, name: "VahanRoadSeva", inLanguage: ["en-IN", "gu-IN", "hi-IN"], publisher: { "@id": ORG_ID } };
}

function breadcrumbs(lang: Lang, page: Page) {
  const { t } = translator(lang);
  const items = [{ name: "VahanRoadSeva", url: `${SITE}${pagePath(lang, "home") === "/" ? "/" : pagePath(lang, "home")}` }];
  if (page !== "home") items.push({ name: t(page === "about" ? "nav.about" : "nav.contact"), url: `${SITE}${pagePath(lang, page)}` });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function jsonLd(lang: Lang, page: Page) {
  const { t, d } = translator(lang);
  const url = `${SITE}${pagePath(lang, page) === "/" ? "/" : pagePath(lang, page)}`;
  const webPage = {
    "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: pageTitle(lang, page),
    description: pageDescription(lang, page),
    inLanguage: HREFLANG[lang],
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/assets/og/${OG_IMAGE[page]}`, width: 1200, height: 630 },
    breadcrumb: breadcrumbs(lang, page),
  };
  const graph: object[] = [organization(), website(), webPage];
  if (page === "home") {
    graph.push({
      "@type": "MobileApplication",
      "@id": APP_ID,
      name: "VahanRoadSeva",
      operatingSystem: "Android, iOS",
      applicationCategory: "UtilitiesApplication",
      description: t("hero.sub"),
      inLanguage: ["gu", "hi", "en"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@id": ORG_ID },
    });
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${url}#services`,
      name: t("services.title"),
      description: t("services.sub"),
      itemListElement: GROUPS.filter((g) => g.id !== "all").map((g) => ({
        "@type": "OfferCatalog",
        name: g.name[lang],
        itemListElement: SERVICES.filter((s) => s.group === g.id).map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name[lang],
            description: s.desc[lang],
            serviceType: s.name.en,
            provider: { "@id": ORG_ID },
            areaServed: { "@type": "State", name: "Gujarat" },
            image: `${SITE}/assets/services/${s.id}.webp`,
          },
        })),
      })),
    });
    const film = FILM[lang];
    const secs = Math.round(film.seconds);
    graph.push({
      "@type": "VideoObject",
      name: d.hero.line1,
      description: t("hero.sub"),
      thumbnailUrl: `${SITE}${film.base}-poster.webp`,
      contentUrl: `${SITE}${film.base}.mp4`,
      uploadDate: "2026-11-25",
      duration: `PT${Math.floor(secs / 60)}M${secs % 60}S`,
      inLanguage: film.lang,
      publisher: { "@id": ORG_ID },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function ldScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
