import type { ReactNode } from "react";
import { FeatureSwitcher } from "@/components/interactive/FeatureSwitcher";
import { LangWord } from "@/components/interactive/LangWord";
import { Radar } from "@/components/interactive/Radar";
import { LangLinks } from "@/components/site/Chrome";
import { Icon, v } from "@/components/ui/Icon";
import { LANGS, LANG_LABELS, PHONE, PHONE_TEL, type T } from "@/lib/i18n";

const ROWS: [string, string | null][] = [
  ["radius", "pin"], ["verified", "shield"], ["trusted", "badge"], ["lang", "globe"], ["free", null], ["helpline", "phone"],
];

function MapPane({ tr }: { tr: T }) {
  const { t, d } = tr;
  const r = d.features.radius;
  const p = d.story.phone;
  const unit = String(r.value || "15 km").replace(/^[\d.]+\s*/, "");
  return (
    <Radar phases={r.phases as string[]}>
      <div className="nm-in">
        <svg className="nm-svg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
          <rect className="nm-park" x="196" y="20" width="78" height="62" rx="14" />
          <rect className="nm-park" x="18" y="228" width="64" height="58" rx="14" />
          <g className="nm-st"><path d="M-10 55H310M-10 110H310M-10 205H310M70 -10V310M150 -10V310M245 -10V310" /></g>
          <path className="nm-hw" d="M-20 270C70 230 120 175 170 150S260 70 320 40" />
          <path className="nm-hw-c" d="M-20 270C70 230 120 175 170 150S260 70 320 40" />
          <circle className="nm-r2" cx="150" cy="150" r="138" />
          <circle className="nm-r" cx="150" cy="150" r="105" />
          <path className="nm-route r1" pathLength={1} d="M150 150V110H192" />
          <path className="nm-route r3" pathLength={1} d="M150 150V205H262" />
        </svg>
        <span className="nm-tag">{t("features.radius.value")}</span>
        <span className="nm-scan"></span>
        <span className="nm-pin near" style={v({ "--x": "64%", "--y": "36.7%" })}><i></i></span>
        <span className="nm-pin" style={v({ "--x": "23.3%", "--y": "68.3%", "--dl": "120ms" })}><i></i></span>
        <span className="nm-pin" style={v({ "--x": "75%", "--y": "68.3%", "--dl": "220ms" })}><i></i></span>
        <span className="nm-pin" style={v({ "--x": "33.3%", "--y": "26.7%", "--dl": "320ms" })}><i></i></span>
        <span className="nm-pin far" style={v({ "--x": "87.3%", "--y": "68.3%" })}><i></i></span>
        <span className="nm-me"></span>
      </div>
      <div className="nm-card c1"><span className="ic"><Icon id="store" /></span><span className="tx"><b>{p.shop}</b><small><em>1.2 {unit}</em><span className="ok"><Icon id="check" /><span>{p.verified}</span></span></small></span></div>
      <div className="nm-card c3"><span className="ic"><Icon id="pin" /></span><span className="tx"><b>{r.beyond}</b><small><em>18.6 {unit}</em></small></span></div>
    </Radar>
  );
}

function panes(tr: T): ReactNode[] {
  const { t } = tr;
  return [
    <MapPane key="map" tr={tr} />,
    <div key="ver" className="fxv fxv-ver" aria-hidden="true">
      <div className="idw">
        <div className="idc"><span className="av"></span><span className="ls"><i></i><i></i><i></i></span><span className="bar"></span><span className="scan"></span></div>
        <span className="idc-ok"><Icon id="check" /></span>
      </div>
      <div className="ids"><span><Icon id="check" />Aadhaar</span><span><Icon id="check" />GST</span></div>
    </div>,
    <div key="fan" className="fxv fxv-fan" aria-hidden="true">
      <div className="fan">
        <img src="/assets/services/tyreshop-640.webp" alt="" width={640} height={429} loading="lazy" />
        <img src="/assets/services/mechanics-640.webp" alt="" width={640} height={429} loading="lazy" />
        <img src="/assets/services/battery-640.webp" alt="" width={640} height={429} loading="lazy" />
        <span className="n">3+</span>
      </div>
    </div>,
    <div key="lang" className="fxv fxv-lang">
      <LangWord words={LANGS.map((l) => LANG_LABELS[l].name)} />
      <div className="lang-pills" role="group" aria-label="Language"><LangLinks tr={tr} page="home" /></div>
    </div>,
    <div key="free" className="fxv fxv-free" aria-hidden="true">
      <div className="flow">
        <span className="nd"><Icon id="users" /></span><span className="wr"><i></i></span>
        <span className="zero">{t("features.free.value")}</span>
        <span className="wr w2"><i></i></span><span className="nd"><Icon id="store" /></span>
      </div>
      <span className="cut">%</span>
    </div>,
    <div key="help" className="fxv fxv-help">
      <span className="ring-ic"><Icon id="phone" /></span>
      <div className="num">{PHONE}</div>
      <a className="btn btn-primary btn-lg" href={`tel:${PHONE_TEL}`}><Icon id="phone" /><span>{t("features.helpline.cta")}</span></a>
    </div>,
  ];
}

export function Features({ tr }: { tr: T }) {
  const { t } = tr;
  const rows = ROWS.map(([k, ic]) => ({ icon: ic ? <Icon id={ic} /> : "₹", title: t(`features.${k}.title`), body: t(`features.${k}.body`) }));
  return (
    <section className="sec sec-soft" id="features" aria-labelledby="featTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("features.kicker")}</span>
          <h2 className="h2" id="featTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("features.title")}</h2>
        </div>
        <FeatureSwitcher rows={rows} panes={panes(tr)} />
      </div>
    </section>
  );
}
