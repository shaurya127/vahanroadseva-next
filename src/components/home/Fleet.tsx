import { Icon, v } from "@/components/ui/Icon";
import { FLEET, type T } from "@/lib/i18n";
import { photo } from "@/lib/img";

const ICONS = ["car", "truck", "bus", "pickup"];

export function Fleet({ tr }: { tr: T }) {
  const { t, d } = tr;
  const F = d.fleet;
  const seen = new Set<string>();
  const all: string[] = [];
  FLEET.companies.forEach((list) => list.forEach((c) => { if (!seen.has(c)) { seen.add(c); all.push(c); } }));
  return (
    <section className="sec sec-soft fleet" id="fleet" aria-labelledby="fleetTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("fleet.kicker")}</span>
          <h2 className="h2" id="fleetTitle" data-rv="" style={v({ "--d": "80ms" })}>
            <span>{t("fleet.title")}</span> <span className="t2 grad-text">{t("fleet.title2")}</span>
          </h2>
          <p className="lead" data-rv="" style={v({ "--d": "160ms" })}>{t("fleet.sub")}</p>
        </div>
        <div className="vgrid">
          {(F.items as { name: string; sub: string }[]).map((it, i) => (
            <article key={i} className="vc" data-rv="" style={v({ "--d": `${i * 90}ms` })}>
              <div className="vc-art"><img alt={it.name} {...photo("fleet", `/assets/fleet/${FLEET.ids[i]}`, "(max-width: 760px) 42vw, (max-width: 1000px) 45vw, 280px")} /></div>
              <div className="vc-body">
                <span className="vc-row"><span className="vc-ic" aria-hidden="true"><Icon id={ICONS[i]} /></span><h3>{it.name}</h3></span>
                <p>{it.sub}</p>
                <span className="vc-ct"><b>{FLEET.counts[i]}</b>{F.companies}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="brands" data-rv="">
          <p>{t("fleet.popular")}</p>
          <div className="marq"><div className="marq-track">{all.concat(all).map((c, i) => <span key={i}>{c}</span>)}</div></div>
        </div>
      </div>
    </section>
  );
}
