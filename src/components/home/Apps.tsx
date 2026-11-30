import { Fragment } from "react";
import { FlowCarousel } from "@/components/interactive/FlowCarousel";
import { Icon, v } from "@/components/ui/Icon";
import { Phone, type Screen } from "@/components/ui/Phone";
import type { T } from "@/lib/i18n";

export function Apps({ tr }: { tr: T }) {
  const { t, d } = tr;
  const p = d.story.phone;
  const steps: [Screen, string][] = [["services", p.servicesTitle], ["company", p.companyTitle], ["shops", p.shopsTitle]];
  return (
    <section className="sec sec-soft apps" id="app" aria-labelledby="appTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("hero.eyebrow")}</span>
          <h2 className="h2" id="appTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("story.logoTag")}</h2>
          <p className="lead" data-rv="" style={v({ "--d": "160ms" })}>{t("story.scenes.4.body")}</p>
        </div>
        <FlowCarousel count={steps.length}>
          {steps.map(([k, cap], i) => (
            <Fragment key={k}>
              {i > 0 && <span className="flow-arrow" aria-hidden="true"><Icon id="arrow-r" /></span>}
              <div className="flow-item" data-rv="" style={v({ "--d": `${i * 140}ms` })}>
                <Phone tr={tr} keys={[k]} cur={k} />
                <p className="flow-cap"><i>{i + 1}</i><span>{cap}</span></p>
              </div>
            </Fragment>
          ))}
        </FlowCarousel>
      </div>
    </section>
  );
}
