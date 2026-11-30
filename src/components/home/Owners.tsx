import { Icon, v } from "@/components/ui/Icon";
import { pad, type T } from "@/lib/i18n";
import { photo } from "@/lib/img";

const STEP_SIZES = "(max-width: 760px) 110px, (max-width: 1200px) 30vw, 220px";

export function Owners({ tr }: { tr: T }) {
  const { t, d } = tr;
  const O = d.owners;
  const steps = d.ownerSteps as { title: string; desc: string }[];
  return (
    <section className="sec own" id="owners" aria-labelledby="ownTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("owners.kicker")}</span>
          <h2 className="h2" id="ownTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("owners.title")}</h2>
          <p className="lead" data-rv="" style={v({ "--d": "160ms" })}>{t("owners.sub")}</p>
        </div>
        <ol className="os">
          {steps.map((s, i) => (
            <li key={i} className="os-card" data-rv="" style={v({ "--d": `${i * 80}ms` })}>
              <div className="os-img"><img alt={`${O.stepLabel} ${i + 1} — ${s.title}`} {...photo("steps", `/assets/steps/step-${i + 1}`, STEP_SIZES)} /></div>
              <div className="os-body">
                <span className="os-row"><span className="os-n" aria-hidden="true">{pad(i + 1)}</span><small>{O.stepLabel} {i + 1}/5</small></span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="os-done" data-rv=""><span><span className="ok"><Icon id="check" /></span><span>{t("owners.done")}</span></span></p>
        <div className="own-cta" data-rv="">
          <div className="oc-l">
            <h3>{t("owners.ctaTitle")}</h3>
            <ul className="ben">
              {(O.benefits as string[]).map((b, i) => <li key={i}><span className="ck"><Icon id="check" /></span>{b}</li>)}
            </ul>
            <div className="oc-act">
              <a className="btn btn-primary btn-lg" href="#download"><Icon id="store" /><span>{t("owners.cta")}</span></a>
              <span className="note"><Icon id="clock" /><span>{t("owners.note")}</span></span>
            </div>
          </div>
          <div className="oc-r" aria-hidden="true">
            <div className="oc-shop">
              <div className="oc-img"><img alt="" {...photo("steps", "/assets/steps/step-1", "(max-width: 760px) 80vw, 350px")} /><span className="oc-km">1.2 {String(d.features.radius.value).replace(/^[\d.]+\s*/, "")}</span></div>
              <div className="oc-b">
                <b>{t("story.phone.shop")}</b>
                <small>{t("story.phone.owner")}</small>
                <div className="oc-tags">
                  <span className="v"><Icon id="check" /><span>{t("story.phone.verified")}</span></span>
                  <span className="t"><Icon id="shield" /><span>{t("story.phone.trusted")}</span></span>
                </div>
                <span className="oc-call"><Icon id="phone" /></span>
              </div>
            </div>
            <div className="oc-ring"><span className="ic"><Icon id="phone" /></span><span><small>{t("story.phone.calling")}</small><b>{t("story.phone.name")}</b></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
