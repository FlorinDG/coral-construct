import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { BUSINESS } from "@/content/business";
import { getMessages } from "@/content/messages";
import { fontVars } from "@/lib/fonts";
import "./globals.css";
import "@/styles/neu.css";

const nl = getMessages("nl").notFound;

export const metadata: Metadata = {
  title: nl.title,
  description: nl.description,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function GlobalNotFound() {
  return (
    <html lang="nl-BE" className="antialiased">
      <body>
        <div className={`site ${fontVars}`} data-variant="neu">
          <main className="subpage-main">
            <section className="subpage-sec">
              <header className="sec-head">
                <p className="eyebrow">404 · {BUSINESS.name}</p>
                <h1 className="subpage-title">{nl.heading}</h1>
                <p className="sec-lead">{nl.body}</p>
              </header>
              <div className="inline-cta">
                <Link className="btn btn-primary" href="/">
                  {nl.homeCta}
                </Link>
                <Link className="btn btn-ghost" href="/fr">
                  {nl.frCta}
                </Link>
              </div>
            </section>
          </main>
        </div>
      </body>
    </html>
  );
}
