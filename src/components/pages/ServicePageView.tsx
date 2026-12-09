import Link from "next/link";
import { BUSINESS, phoneHref } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale, type ServiceKey } from "@/content/routes";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { Arrow, PhoneIcon } from "../Icons";
import { JsonLd } from "../JsonLd";
import { SubpageShell } from "../SubpageShell";

export function ServicePageView({
  locale,
  serviceKey,
  className = "",
}: {
  locale: Locale;
  serviceKey: ServiceKey;
  className?: string;
}) {
  const m = getMessages(locale);
  const content = m.services[serviceKey];
  const path = routePath(serviceKey, locale);
  const homePath = routePath("home", locale);
  const homeLabel = locale === "nl" ? "Home" : "Accueil";
  const tel = phoneHref();

  return (
    <SubpageShell locale={locale} pageKey={serviceKey} className={className}>
      <JsonLd data={serviceSchema(content.h1, content.seo.description, path)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: homeLabel, path: homePath },
          { name: content.h1, path },
        ])}
      />
      <JsonLd data={faqSchema(content.faqs)} />

      <section className="subpage-sec">
        <header className="sec-head">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1 className="subpage-title">{content.h1}</h1>
          <p className="sec-lead">{content.lead}</p>
        </header>

        {content.intro && (
          <div className="card subpage-card">
            <p>{content.intro}</p>
          </div>
        )}

        {content.highlights.length > 0 && (
          <div className="card subpage-card">
            <h2>{content.highlightsTitle}</h2>
            <ul className="subpage-list">
              {content.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {content.faqs.length > 0 && (
          <div className="card subpage-card">
            <h2>{content.faqsTitle}</h2>
            <dl className="subpage-faq">
              {content.faqs.map((faq) => (
                <div key={faq.question} className="subpage-faq-item">
                  <dt>{faq.question}</dt>
                  <dd>{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="card subpage-cta">
          <h2>{content.ctaTitle}</h2>
          <p>{content.ctaLead}</p>
          <div className="inline-cta">
            <Link className="btn btn-primary" href={routePath("contact", locale)}>
              {m.home.inlineCta.quote} <Arrow />
            </Link>
            {tel && BUSINESS.phone && (
              <a className="btn btn-ghost" href={tel}>
                <PhoneIcon /> {BUSINESS.phone}
              </a>
            )}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
