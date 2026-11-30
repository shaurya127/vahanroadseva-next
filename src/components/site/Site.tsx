import { preload } from "react-dom";
import { Apps } from "@/components/home/Apps";
import { Download, Statement } from "@/components/home/Closing";
import { Features } from "@/components/home/Features";
import { Fleet } from "@/components/home/Fleet";
import { Hero } from "@/components/home/Hero";
import { Owners } from "@/components/home/Owners";
import { Services } from "@/components/home/Services";
import { Story } from "@/components/home/Story";
import { FabTop, Footer, MobileBar, Nav } from "@/components/site/Chrome";
import { AboutMain, ContactMain } from "@/components/site/Pages";
import { FILM, translator, type Lang, type Page } from "@/lib/i18n";
import { jsonLd, ldScript } from "@/lib/seo";

export function Site({ lang, page }: { lang: Lang; page: Page }) {
  const tr = translator(lang);
  if (page === "home") preload(`${FILM[lang].base}-poster.webp`, { as: "image", fetchPriority: "high" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldScript(jsonLd(lang, page)) }} />
      <Nav tr={tr} page={page} />
      {page === "home" ? (
        <main id="main">
          <Hero tr={tr} />
          <Fleet tr={tr} />
          <Story tr={tr} />
          <Apps tr={tr} />
          <Services tr={tr} />
          <Features tr={tr} />
          <Owners tr={tr} />
          <Statement tr={tr} />
          <Download tr={tr} />
        </main>
      ) : page === "about" ? (
        <AboutMain tr={tr} />
      ) : (
        <ContactMain tr={tr} />
      )}
      <MobileBar tr={tr} page={page} />
      <Footer tr={tr} page={page} />
      <FabTop />
    </>
  );
}
