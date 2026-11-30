import { Fragment } from "react";
import { InView } from "@/components/interactive/InView";
import { NotifyForm } from "@/components/interactive/NotifyForm";
import { Icon, v } from "@/components/ui/Icon";
import { Phone } from "@/components/ui/Phone";
import type { T } from "@/lib/i18n";

export function Statement({ tr }: { tr: T }) {
  const text: string = tr.d.statement;
  const parts = text.split(/(?<=[.।!?])\s+/);
  let i = 0;
  return (
    <section className="stmt" id="statement" aria-label="Statement">
      <div className="wrap">
        <span className="stmt-pin" aria-hidden="true"><Icon id="pin" /></span>
        <InView as="p" className="stmt-t" aria-label={text}>
          {parts.map((s, k) => (
            <span key={k} className={`ln${k === parts.length - 1 ? " last" : ""}`}>
              {s.split(/\s+/).map((w, j) => (
                <Fragment key={j}>{j > 0 ? " " : null}<span className="w" style={v({ "--i": i++ })}>{w}</span></Fragment>
              ))}
            </span>
          ))}
        </InView>
      </div>
    </section>
  );
}

export function Download({ tr }: { tr: T }) {
  const { t } = tr;
  return (
    <section className="sec dl" id="download" aria-labelledby="dlTitle" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="dl-card" data-rv="zoom">
          <div>
            <span className="kicker">{t("download.kicker")}</span>
            <h2 className="h2" id="dlTitle">{t("download.title")}</h2>
            <p className="lead">{t("download.sub")}</p>
            <div className="stores">
              <div className="store" aria-disabled="true"><Icon id="play" /><span><small>{t("download.soon")}</small><b>{t("download.android")}</b></span></div>
              <div className="store" aria-disabled="true"><Icon id="apple" /><span><small>{t("download.soon")}</small><b>{t("download.ios")}</b></span></div>
            </div>
            <NotifyForm
              labels={{ placeholder: t("download.notifyPlaceholder"), button: t("download.notifyBtn"), error: t("download.notifyError"), done: t("download.notifyDone") }}
              bell={<Icon id="bell" />}
              check={<Icon id="check" />}
            />
          </div>
          <div className="dl-phones" aria-hidden="true">
            <div className="p a"><Phone tr={tr} keys={["splash"]} cur="splash" light /></div>
            <div className="p b"><Phone tr={tr} keys={["services"]} cur="services" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
