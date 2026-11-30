import { StoryBoard } from "@/components/interactive/StoryBoard";
import { Icon, v } from "@/components/ui/Icon";
import { Phone } from "@/components/ui/Phone";
import { pad, type T } from "@/lib/i18n";
import { photo } from "@/lib/img";

const SIZES = "(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 400px";

function Stage({ i, tr }: { i: number; tr: T }) {
  const S = tr.d.story;
  const p = S.phone;
  const img = i === 6 ? photo("storyWide", "/assets/story/scene-7", "(max-width: 1200px) 52vw, 680px") : photo("story", `/assets/story/scene-${i + 1}`, SIZES);
  return (
    <div className="stage" data-s={i} aria-hidden="true">
      <img className="stg-photo" alt="" {...img} />
      {i === 0 && <div className="stg-sign"><div>{S.sign}</div></div>}
      {i === 6 && (
        <>
          <div className="stg-logo"><img src="/assets/brand/logo-128.webp" alt="" loading="lazy" /></div>
          <div className="bub blue thanks">{S.thanks}</div>
        </>
      )}
      {i === 2 && <div className="bub thought">{S.thought}</div>}
      {i === 3 && (
        <div className="chat"><div className="bub ask">{S.ask}</div><div className="bub reply">{S.reply}</div><div className="bub blue helper">{S.helper}</div></div>
      )}
      {i === 4 && <div className="stg-phone"><Phone tr={tr} keys={["store", "services", "company", "shops"]} cur="store" /></div>}
      {i === 5 && (
        <div className="stg-arrive"><img src="/assets/services/mechanics-640.webp" alt="" width={640} height={429} loading="lazy" /><span><b>{p.shop}</b><small>{p.onWay}</small></span></div>
      )}
    </div>
  );
}

export function Story({ tr }: { tr: T }) {
  const { t, d } = tr;
  const scenes = d.story.scenes as { tag: string; title: string; body: string }[];
  const st = d.story.store;
  return (
    <section className="sec" id="story" aria-labelledby="storyTitle">
      <div className="wrap">
        <div className="sec-head center">
          <span className="kicker" data-rv="">{t("nav.story")}</span>
          <h2 className="h2" id="storyTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("story.label")}</h2>
        </div>
        <StoryBoard store={{ get: st.get, installing: st.installing, open: st.open }}>
          {scenes.map((s, i) => (
            <article
              key={i}
              className={`sb-card${i === 6 ? " wide" : ""}`}
              data-loop={i === 3 ? "chat" : i === 4 ? "app" : undefined}
              data-rv=""
              style={v({ "--d": `${i === 6 ? 0 : (i % 3) * 90}ms` })}
            >
              <Stage i={i} tr={tr} />
              <div className="sb-body">
                <div className="sb-meta"><b>{pad(i + 1)}</b><span>{s.tag}</span></div>
                <h3>{s.title}</h3>
                <p className="sb-txt">{s.body}</p>
                {i === 6 && <a className="btn btn-primary" href="#download"><Icon id="download" /><span>{d.hero.cta}</span></a>}
              </div>
            </article>
          ))}
        </StoryBoard>
      </div>
    </section>
  );
}
