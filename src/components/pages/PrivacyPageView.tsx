import { BUSINESS, formatAddress, hasAddress } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale } from "@/content/routes";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "../JsonLd";
import { SubpageShell } from "../SubpageShell";

export function PrivacyPageView({ locale, className = "" }: { locale: Locale; className?: string }) {
  const m = getMessages(locale);
  const p = m.privacyPage;
  const addr = hasAddress() ? formatAddress() : "";
  const homeLabel = locale === "nl" ? "Home" : "Accueil";

  return (
    <SubpageShell locale={locale} pageKey="privacy" className={className}>
      <JsonLd
        data={breadcrumbSchema([
          { name: homeLabel, path: routePath("home", locale) },
          { name: p.h1, path: routePath("privacy", locale) },
        ])}
      />
      <section className="subpage-sec">
        <header className="sec-head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="subpage-title">{p.h1}</h1>
          <p className="sec-lead">{p.lead}</p>
        </header>

        <div className="card subpage-card">
          <h2>{p.labels.controller}</h2>
          <dl className="privacy-meta">
            <div>
              <dt>{p.labels.controller}</dt>
              <dd>{BUSINESS.name}</dd>
            </div>
            {BUSINESS.legalEntity && (
              <div>
                <dt>{p.labels.legalEntity}</dt>
                <dd>{BUSINESS.legalEntity}</dd>
              </div>
            )}
            {BUSINESS.kbo && (
              <div>
                <dt>{p.labels.kbo}</dt>
                <dd>{BUSINESS.kbo}</dd>
              </div>
            )}
            {BUSINESS.vat && (
              <div>
                <dt>{p.labels.vat}</dt>
                <dd>{BUSINESS.vat}</dd>
              </div>
            )}
            {addr && (
              <div>
                <dt>{p.labels.address}</dt>
                <dd>{addr}</dd>
              </div>
            )}
            {BUSINESS.email && (
              <div>
                <dt>{p.labels.email}</dt>
                <dd>{BUSINESS.email}</dd>
              </div>
            )}
          </dl>
        </div>

        {p.sections.map((sec) => (
          <div key={sec.title} className="card subpage-card">
            <h2>{sec.title}</h2>
            {sec.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        ))}
      </section>
    </SubpageShell>
  );
}
