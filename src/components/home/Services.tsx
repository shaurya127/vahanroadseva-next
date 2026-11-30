import { ServicesFilter } from "@/components/interactive/ServicesFilter";
import { Icon, v } from "@/components/ui/Icon";
import { GROUPS, SERVICES, SVC_ICON, type T } from "@/lib/i18n";
import { photo } from "@/lib/img";

const NEW = new Set(["ev", "cng"]);
const SIZES = "(max-width: 760px) 42vw, (max-width: 1060px) 30vw, 280px";

export function Services({ tr }: { tr: T }) {
  const { t, d, lang } = tr;
  const S = d.services;
  const groups = GROUPS.map((g) => ({ id: g.id, name: g.name[lang], count: g.id === "all" ? SERVICES.length : SERVICES.filter((s) => s.group === g.id).length }));
  return (
    <section className="sec" id="services" aria-labelledby="svcTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("services.kicker")}</span>
          <h2 className="h2" id="svcTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("services.title")}</h2>
          <p className="lead" data-rv="" style={v({ "--d": "160ms" })}>{t("services.sub")}</p>
        </div>
        <ServicesFilter groups={groups}>
          {SERVICES.map((s, i) => (
            <a key={s.id} className="svc-card" href="#download" data-g={s.group} data-rv="" style={v({ "--d": `${(i % 4) * 70}ms` })}>
              <span className="svc-img">
                <img alt={s.name[lang]} {...photo("services", `/assets/services/${s.id}`, SIZES)} />
                {NEW.has(s.id) && <span className="svc-new">{S.newLabel}</span>}
              </span>
              <span className="svc-body">
                <span className="svc-row"><span className="svc-ic"><Icon id={SVC_ICON[s.id]} /></span><h3>{s.name[lang]}</h3></span>
                <p>{s.desc[lang]}</p>
                <span className="svc-go">{S.find}<Icon id="arrow-ur" /></span>
              </span>
            </a>
          ))}
        </ServicesFilter>
      </div>
    </section>
  );
}
