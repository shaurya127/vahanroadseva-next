import type { Metadata } from "next";
import Link from "next/link";
import { fontVars } from "@/lib/fonts";
import "@/styles/site.css";
import "@/styles/fonts.css";

export const metadata: Metadata = {
  title: "404 · VahanRoadSeva",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="gu" data-theme="light" className={fontVars}>
      <body>
        <main id="main">
          <section className="page" aria-labelledby="nfTitle">
            <div className="wrap page-wrap">
              <span className="kicker">404</span>
              <h1 className="h2" id="nfTitle">આ પાનું મળ્યું નથી.</h1>
              <p className="lead">यह पेज नहीं मिला। · This page could not be found.</p>
              <div className="page-ctas">
                <Link className="btn btn-primary btn-lg" href="/">ગુજરાતી</Link>
                <Link className="btn btn-secondary btn-lg" href="/hi">हिंदी</Link>
                <Link className="btn btn-secondary btn-lg" href="/en">English</Link>
              </div>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
