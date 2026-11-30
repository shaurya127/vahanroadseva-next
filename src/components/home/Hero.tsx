import { HeroPlayer } from "@/components/interactive/HeroPlayer";
import { Icon, v } from "@/components/ui/Icon";
import { FILM, type T } from "@/lib/i18n";

const CHIP_ICONS = ["shield", "pin", "check", "globe"];

export function Hero({ tr }: { tr: T }) {
  const { t, d, lang } = tr;
  const film = FILM[lang];
  return (
    <section className="hero" id="top" aria-labelledby="heroTitle">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <a className="eyebrow" href="#download" data-rv="" style={v({ "--d": "0ms" })}><span className="dot-live"></span><span>{t("hero.eyebrow")}</span></a>
          <h1 className="h1" id="heroTitle" data-rv="" style={v({ "--d": "80ms" })}>{t("hero.line1")}</h1>
          <p className="hero-quote" data-rv="" style={v({ "--d": "160ms" })}>
            <q className="grad-text">{t("hero.line2")}</q>
          </p>
          <p className="lead hero-sub" data-rv="" style={v({ "--d": "240ms" })}>{t("hero.sub")}</p>
          <div className="hero-ctas" data-rv="" style={v({ "--d": "320ms" })}>
            <a className="btn btn-primary btn-lg" href="#download"><Icon id="download" /><span>{t("hero.cta")}</span></a>
            <a className="btn btn-secondary btn-lg" href="#story"><span>{t("hero.ctaSecondary")}</span><Icon id="arrow-r" className="go" /></a>
          </div>
          <ul className="hero-trust" data-rv="" style={v({ "--d": "400ms" })}>
            {(d.hero.chips as string[]).map((c, i) => (
              <li key={i}><span className="ti"><Icon id={CHIP_ICONS[i]} /></span>{c}</li>
            ))}
          </ul>
        </div>

        <div className="hv-wrap">
          <HeroPlayer
            src={`${film.base}.mp4`}
            srcSmall={`${film.base}-540.mp4`}
            poster={`${film.base}-poster.webp`}
            seconds={film.seconds}
            langName={film.name}
            labels={{ watch: t("hero.watch"), mute: t("hero.mute") }}
            icons={{
              play: <Icon id="play-s" className="i-play" />,
              pause: <Icon id="pause" className="i-pause" />,
              sound: <Icon id="play-s" />,
              full: <Icon id="full" />,
            }}
          />
          <div className="hv-meta">
            <span>{t("hero.film")}</span>
            <small><span>{film.name}</span> · <span>{t("hero.soundTap")}</span></small>
          </div>
        </div>
      </div>
    </section>
  );
}
