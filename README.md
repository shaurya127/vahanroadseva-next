# VahanRoadSeva — website

The vahanroadseva.in marketing site: Next.js (App Router) exported to static HTML, one URL per language.

## How it is built

- **Every language has its own URL**: `/` (Gujarati, the default), `/hi`, `/en`, each with `/about` and
  `/contact`. The full text is in the HTML, so search engines index every language. Language switchers are
  plain links; a remembered choice still opens `/` in that language, and `?lang=gu|hi|en` still works.
- **Server first.** Every section is a React Server Component. The browser receives finished HTML and no copy
  as data.
- **Small client islands** (`src/components/interactive`, all `"use client"`) add behaviour only where a section
  needs it: the hero film player, storyboard animation, service filter, feature switcher, language menu,
  mobile menu, theme switch, notify form. Most take server-rendered markup as `children`, so their bundles hold
  logic, not content. `Enhance` handles page-wide behaviour (scroll reveal, nav state, progress bar,
  back-to-top, mobile action bar, image fade-in).
- **Media**: photos ship in 2–3 widths with `srcset`/`sizes`. The hero film downloads nothing until it plays.
  It autoplays muted on desktop while on screen; phones get a 540p cut and autoplay only on Wi-Fi, never on
  Data Saver or 2G/3G.
- **SEO**: canonical + `hreflang` (gu-IN, hi-IN, en-IN, x-default = Gujarati), Open Graph / Twitter cards,
  JSON-LD (`Organization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage` with breadcrumbs,
  `MobileApplication`, an `OfferCatalog` of the 15 services, `VideoObject`), `sitemap.xml` with language
  alternates, `robots.txt`, and a trilingual 404.

## Layout

- `src/app/(gu|hi|en)/…` — one root layout per language, because only a root layout can set `<html lang>` and
  Gujarati has no URL prefix. Pages are one line each.
- `src/components/site` — `Shell` (html, head, fonts), `Site` (one page), `Chrome` (nav, mobile menu, footer,
  language links), `Pages` (about, contact).
- `src/components/home` — the home page sections. `src/components/ui` — `Icon`, `Sprite`, `Phone` (app mockup).
- `src/components/interactive` — the client islands described above.
- `src/content/content.json` — all copy (gu/hi/en), services, groups, fleet. Edit copy here.
- `src/lib` — `i18n` (languages, paths, films), `seo` (metadata, JSON-LD), `img` (responsive photos), `fonts`,
  `motion`, `theme`, `storage`.
- `src/styles/site.css` — the site's CSS.

Rule: client components never import `src/lib/i18n.ts` or `content.json`; pass them the strings they need.

## Commands

```bash
npm install
npm run dev      # http://localhost:8768
npm run build    # static export to out/
npm run serve    # serve out/ on http://localhost:8769
npm run images   # after adding or replacing a photo: makes its smaller srcset copies
```

Deploy (Cloudflare Pages project `vahanroadseva`):

```bash
npx wrangler pages deploy out --project-name vahanroadseva --branch main
```

The canonical origin is `SITE` in `src/lib/i18n.ts` (`https://vahanroadseva.in`).
