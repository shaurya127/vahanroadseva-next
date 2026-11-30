import { Icon } from "@/components/ui/Icon";
import { EMAIL, PHONE, PHONE_TEL, homeAnchor, pagePath, type T } from "@/lib/i18n";

export function AboutMain({ tr }: { tr: T }) {
  const { t, lang } = tr;
  return (
    <main id="main">
      <section className="page" aria-labelledby="pgTitle">
        <div className="wrap page-wrap">
          <a className="back" href={pagePath(lang, "home")}><Icon id="chev-l" /><span>{t("page.back")}</span></a>
          <span className="kicker">{t("nav.about")}</span>
          <h1 className="h2" id="pgTitle">{t("page.about.title")}</h1>
          <div className="prose">
            <p>{t("page.about.p1")}</p>
            <p>{t("page.about.p2")}</p>
            <p>{t("page.about.p3")}</p>
            <p className="strong">{t("page.about.p4")}</p>
          </div>
          <div className="page-ctas">
            <a className="btn btn-primary btn-lg" href={homeAnchor(lang, "about", "#download")}><Icon id="download" /><span>{t("nav.download")}</span></a>
            <a className="btn btn-secondary btn-lg" href={pagePath(lang, "contact")}><Icon id="phone" /><span>{t("nav.contact")}</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ContactMain({ tr }: { tr: T }) {
  const { t, lang } = tr;
  return (
    <main id="main">
      <section className="page" aria-labelledby="pgTitle">
        <div className="wrap page-wrap">
          <a className="back" href={pagePath(lang, "home")}><Icon id="chev-l" /><span>{t("page.back")}</span></a>
          <span className="kicker">{t("nav.contact")}</span>
          <h1 className="h2" id="pgTitle">{t("page.contact.title")}</h1>
          <p className="lead">{t("page.contact.sub")}</p>
          <div className="cgrid">
            <a className="ccard" href={`tel:${PHONE_TEL}`}><span className="cic"><Icon id="phone" /></span><small>{t("story.phone.helpline")}</small><b>{PHONE}</b><span className="cgo">{t("page.contact.call")}</span></a>
            <a className="ccard" href={`https://wa.me/${PHONE_TEL.replace("+", "")}`} target="_blank" rel="noopener"><span className="cic green"><Icon id="wa" /></span><small>WhatsApp</small><b>{PHONE}</b><span className="cgo">{t("page.contact.wa")}</span></a>
            <a className="ccard" href={`mailto:${EMAIL}`}><span className="cic"><Icon id="mail" /></span><small>{t("page.contact.email")}</small><b>{EMAIL}</b><span className="cgo">{t("page.contact.write")}</span></a>
          </div>
          <p className="hours"><Icon id="clock" /><span>{t("page.contact.hours")}</span></p>
        </div>
      </section>
    </main>
  );
}
