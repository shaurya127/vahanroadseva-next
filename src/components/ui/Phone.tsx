import { Icon } from "@/components/ui/Icon";
import { SERVICES, SVC_ICON, type T } from "@/lib/i18n";

export type Screen = "store" | "services" | "company" | "shops" | "splash";

function Head({ tr }: { tr: T }) {
  const p = tr.d.story.phone;
  return (
    <div className="app-head">
      <div><small>{p.welcome}</small><b>{p.name}</b></div>
      <span className="app-help"><Icon id="phone" />{p.helpline}</span>
    </div>
  );
}

const cls = (base: string, k: Screen, cur: Screen) => `scr ${base}${k === cur ? " on" : ""}`;

function Scr({ k, cur, tr }: { k: Screen; cur: Screen; tr: T }) {
  const { d } = tr;
  const p = d.story.phone;
  switch (k) {
    case "store": {
      const s = d.story.store;
      return (
        <div className={cls("scr-store", k, cur)} data-k="store">
          <div className="store-top"><div className="store-search"><Icon id="search" />{s.search}</div></div>
          <div className="store-app">
            <img src="/assets/brand/logo-128.webp" alt="" loading="lazy" />
            <div><b>{s.search}</b><small>{s.sub}</small><span className="store-get"><span className="pr"></span><span className="lbl">{s.get}</span></span></div>
          </div>
          <div className="store-shots"><i></i><i></i><i></i></div>
        </div>
      );
    }
    case "services":
      return (
        <div className={cls("scr-services", k, cur)} data-k="services">
          <Head tr={tr} />
          <div className="app-loc"><Icon id="pin" /><div><b>{p.location}</b><small>{p.nearby}</small></div></div>
          <div className="app-title">{p.servicesTitle}</div>
          <div className="app-grid all">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`app-tile${i === 0 ? " on" : ""}`}><span className="ti"><Icon id={SVC_ICON[s.id]} /></span>{(s.name as Record<string, string>)[tr.lang] || s.name.en}</div>
            ))}
          </div>
        </div>
      );
    case "company":
      return (
        <div className={cls("scr-company", k, cur)} data-k="company">
          <Head tr={tr} />
          <div className="app-crumb">{p.companyStep} · 2/4</div>
          <div className="app-title">{p.companyTitle}</div>
          <div className="app-list">
            {(p.companies as string[]).map((c, i) => (
              <div key={i} className={`app-row${i === 1 ? " on" : ""}`}><span className="av">{c[0]}</span>{c}{i === 1 ? <Icon id="check" /> : null}</div>
            ))}
          </div>
          <div className="app-btn">{p.next} →</div>
        </div>
      );
    case "shops": {
      const car = d.fleet.items[0].name;
      const ver = <span className="badge-v"><Icon id="shield" />{p.verified}</span>;
      const tru = <span className="badge-t"><Icon id="badge" />{p.trusted}</span>;
      return (
        <div className={cls("scr-shops", k, cur)} data-k="shops">
          <Head tr={tr} />
          <div className="app-title">{p.shopsTitle}</div>
          <div className="app-tabs"><span className="on">{p.within}</span><span>{p.services[0]}</span><span>{car}</span><span>Hyundai</span></div>
          <div className="shop">
            <div className="shop-img"><img src="/assets/services/mechanics-640.webp" alt="" width={640} height={429} loading="lazy" /><div className="tags">{ver}{tru}</div><span className="dist">1.2 km</span></div>
            <div className="shop-body"><div><b>{p.shop}</b><small>{p.owner}</small></div><span className="shop-call"><Icon id="phone" />{p.call}</span></div>
          </div>
          <div className="shop s2">
            <div className="shop-img"><img src="/assets/services/tyreshop-640.webp" alt="" width={640} height={429} loading="lazy" /><div className="tags">{ver}</div><span className="dist">2.8 km</span></div>
            <div className="shop-body"><div><b>{p.shop2}</b></div></div>
          </div>
          <div className="overlay ov-call">
            <div className="av"><img src="/assets/services/mechanics-640.webp" alt="" width={640} height={429} loading="lazy" /></div>
            <b>{p.shop}</b><small>{p.calling}</small><span className="end"><Icon id="phone" /></span>
          </div>
        </div>
      );
    }
    case "splash":
      return (
        <div className="scr splash on" data-k="splash">
          <span className="ring"></span><span className="ring r2"></span>
          <img src="/assets/brand/logo-384.webp" alt="" loading="lazy" />
          <span className="wordmark">Vahan<b>Road</b>Seva</span>
          <p>{d.story.logoTag}</p>
        </div>
      );
  }
}

export function Phone({ tr, keys, cur, light, id }: { tr: T; keys: Screen[]; cur: Screen; light?: boolean; id?: string }) {
  return (
    <div className="phone" id={id}>
      <div className="screen">
        <div className="p-island"></div>
        <div className="p-status" style={light ? { color: "#fff" } : undefined}>
          <span>9:41</span>
          <span style={{ display: "flex", alignItems: "center", gap: ".35em" }}><span className="sig"><i></i><i></i><i></i></span><span className="bat"></span></span>
        </div>
        {keys.map((k) => <Scr key={k} k={k} cur={cur} tr={tr} />)}
        <div className="p-home" style={light ? { background: "#fff" } : undefined}></div>
      </div>
    </div>
  );
}
