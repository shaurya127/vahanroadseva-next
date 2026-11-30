import { LangMenu } from "@/components/interactive/LangMenu";
import { MenuToggle, MobileMenuPanel } from "@/components/interactive/MobileMenu";
import { ThemeSegment, ThemeToggle } from "@/components/interactive/ThemeControls";
import { CursorGlow } from "@/components/interactive/CursorGlow";
import { Icon } from "@/components/ui/Icon";
import { HREFLANG, LANGS, LANG_LABELS, LEGAL_NAME, PHONE, PHONE_TEL, alternates, homeAnchor, pagePath, type Page, type T } from "@/lib/i18n";

type P = { tr: T; page: Page };

export function LangLinks({ tr, page, label = "name", code }: P & { label?: "name" | "short"; code?: boolean }) {
  const alt = alternates(page);
  return LANGS.map((l) => (
    <a key={l} href={alt[l]} hrefLang={HREFLANG[l]} lang={l} data-lang={l} aria-current={l === tr.lang ? "true" : undefined}>
      {LANG_LABELS[l][label]}
      {code && <> <small>{LANG_LABELS[l].code}</small></>}
    </a>
  ));
}

const SunMoon = () => (
  <>
    <Icon id="moon" className="i-moon" />
    <Icon id="sun" className="i-sun" />
  </>
);

function ext(tr: T, key: string) {
  return `https://vahanroadseva.in/${tr.lang}/${key}/`;
}

export function Nav({ tr, page }: P) {
  const { t, lang } = tr;
  const a = (h: string) => homeAnchor(lang, page, h);
  const sections: [string, string][] = [["#story", "nav.story"], ["#services", "nav.services"], ["#features", "nav.features"], ["#owners", "nav.owners"]];
  const pages: ["about" | "contact", string][] = [["about", "nav.about"], ["contact", "nav.contact"]];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="sprog" id="sprog" aria-hidden="true"></div>
      <header className="nav" id="nav">
        <div className="wrap nav-in">
          <a className="brand" href={page === "home" ? "#top" : pagePath(lang, "home")} aria-label="VahanRoadSeva home">
            <img src="/assets/brand/logo-128.webp" alt="" width={34} height={36} />
            <span className="wordmark">Vahan<b>Road</b>Seva</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {sections.map(([h, k]) => <a key={h} href={a(h)}>{t(k)}</a>)}
            {pages.map(([p, k]) => <a key={p} href={pagePath(lang, p)} aria-current={page === p ? "page" : undefined}>{t(k)}</a>)}
          </nav>
          <div className="nav-r">
            <LangMenu
              button={<><Icon id="globe" /><span className="lang-cur">{lang.toUpperCase()}</span><Icon id="chev" className="chev" /><span className="sr-only">{t("nav.lang")}</span></>}
            >
              <LangLinks tr={tr} page={page} code />
            </LangMenu>
            <ThemeToggle><SunMoon /></ThemeToggle>
            <a className="btn btn-primary btn-sm nav-cta" href={a("#download")}><span>{t("nav.download")}</span></a>
            <MenuToggle><Icon id="menu" className="i-menu" /><Icon id="x" className="i-x" /></MenuToggle>
          </div>
        </div>
      </header>

      <MobileMenuPanel>
        <nav className="mmenu-links" aria-label="Mobile">
          {sections.map(([h, k]) => <a key={h} href={a(h)}><span>{t(k)}</span><Icon id="chev-r" /></a>)}
          {pages.map(([p, k]) => <a key={p} href={pagePath(lang, p)}><span>{t(k)}</span><Icon id="chev-r" /></a>)}
        </nav>
        <div className="mmenu-foot">
          <div className="seg" role="group" aria-label="Language"><LangLinks tr={tr} page={page} /></div>
          <ThemeSegment
            light={<><Icon id="sun" /><span>{t("misc.themeLight")}</span></>}
            dark={<><Icon id="moon" /><span>{t("misc.themeDark")}</span></>}
          />
          <a className="btn btn-primary btn-lg" href={a("#download")}><Icon id="download" /><span>{t("nav.download")}</span></a>
        </div>
      </MobileMenuPanel>
    </>
  );
}

export function MobileBar({ tr, page }: P) {
  const { t, lang } = tr;
  return (
    <div className="mbar" id="mbar" aria-hidden="true">
      <a className="btn btn-secondary" href={`tel:${PHONE_TEL}`}><Icon id="phone" /><span>{t("story.phone.helpline")}</span></a>
      <a className="btn btn-primary" href={homeAnchor(lang, page, "#download")}><Icon id="download" /><span>{t("nav.download")}</span></a>
    </div>
  );
}

export function Footer({ tr, page }: P) {
  const { t, lang } = tr;
  const a = (h: string) => homeAnchor(lang, page, h);
  const top = page === "home" ? "#top" : pagePath(lang, "home");
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-brand">
            <a className="brand" href={top}><img src="/assets/brand/logo-128.webp" alt="" width={40} height={42} loading="lazy" /><span className="wordmark">Vahan<b>Road</b>Seva</span></a>
            <p className="ft-tag">{t("footer.tagline")}</p>
            <p className="ft-langs">{t("hero.chips.3")}</p>
            <a className="help-pill" href={`tel:${PHONE_TEL}`}><span className="ic"><Icon id="phone" /></span><span><small>{t("story.phone.helpline")}</small><b>{PHONE}</b></span></a>
          </div>
          <div>
            <h2>{t("footer.product")}</h2>
            <ul>
              <li><a href={a("#story")}>{t("nav.story")}</a></li>
              <li><a href={a("#services")}>{t("nav.services")}</a></li>
              <li><a href={a("#features")}>{t("nav.features")}</a></li>
              <li><a href={a("#owners")}>{t("nav.owners")}</a></li>
            </ul>
          </div>
          <div>
            <h2>{t("footer.company")}</h2>
            <ul>
              <li><a href={pagePath(lang, "about")}>{t("footer.about")}</a></li>
              <li><a href={pagePath(lang, "contact")}>{t("footer.contact")}</a></li>
            </ul>
          </div>
          <div>
            <h2>{t("footer.legal")}</h2>
            <ul>
              <li><a href={ext(tr, "privacy")} target="_blank" rel="noopener">{t("footer.privacy")}</a></li>
              <li><a href={ext(tr, "terms")} target="_blank" rel="noopener">{t("footer.terms")}</a></li>
              <li><a href={ext(tr, "delete-account")} target="_blank" rel="noopener">{t("footer.deleteAccount")}</a></li>
            </ul>
          </div>
          <div className="ft-app">
            <h2>{t("nav.download")}</h2>
            <a className="ft-store" href={a("#download")}><Icon id="play" /><span><small>{t("download.soon")}</small><b>{t("download.android")}</b></span></a>
            <a className="ft-store" href={a("#download")}><Icon id="apple" /><span><small>{t("download.soon")}</small><b>{t("download.ios")}</b></span></a>
            <a className="ft-notify" href={a("#download")}><Icon id="bell" /><span>{t("hero.notify")}</span></a>
          </div>
        </div>
        <div className="ft-bottom">
          <span>© 2026 VahanRoadSeva · <span>{t("footer.rights")}</span></span>
          <span><span>{t("footer.ownedBy")}</span> <b>{LEGAL_NAME}</b></span>
          <span><span className="flag" role="img" aria-label="India"></span><span>{t("footer.madeIn")}</span> · vahanroadseva.in</span>
          <div className="ft-ctrl">
            <div className="seg sm" role="group" aria-label="Language"><LangLinks tr={tr} page={page} label="short" /></div>
            <ThemeToggle style={{ border: "1px solid var(--line-2)" }}><SunMoon /></ThemeToggle>
            <a className="to-top" href={top} aria-label="Back to top"><Icon id="arrow-d" /></a>
          </div>
        </div>
        <CursorGlow as="a" className="ft-mark" href={top} tabIndex={-1} aria-hidden="true"><span>VahanRoadSeva</span><span className="ft-mark-fill">VahanRoadSeva</span></CursorGlow>
      </div>
    </footer>
  );
}

export function FabTop() {
  return <button className="fab-top" id="fabTop" type="button" aria-label="Back to top"><Icon id="arrow-d" /></button>;
}
