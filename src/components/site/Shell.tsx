import type { ReactNode } from "react";
import { Enhance } from "@/components/interactive/Enhance";
import { Sprite } from "@/components/ui/Sprite";
import { fontVars } from "@/lib/fonts";
import type { Lang } from "@/lib/i18n";
import "@/styles/site.css";
import "@/styles/fonts.css";
import "@/styles/first-paint.css";

const EARLY = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=new URLSearchParams(location.search);var th=p.get('theme')||localStorage.getItem('vrs3-theme');if(th==='dark'||th==='light')d.setAttribute('data-theme',th);if(p.has('static'))d.classList.add('static');var m=location.pathname.match(/^\\/(en|hi)(\\/.*)?$/),rest=m?(m[2]||''):location.pathname.replace(/\\/$/,''),alt={gu:rest||'/',en:'/en'+rest,hi:'/hi'+rest};var q=p.get('lang'),l=localStorage.getItem('vrs-lang2'),go=(q==='en'||q==='gu'||q==='hi')?q:(!m&&(l==='en'||l==='hi')?l:null);if(go&&go!==d.lang){p.delete('lang');var s=p.toString();location.replace(alt[go]+(s?'?'+s:'')+location.hash);}}catch(e){}})();`;

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-theme="light" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EARLY }} />
      </head>
      <body>
        <Sprite />
        {children}
        <Enhance />
      </body>
    </html>
  );
}
