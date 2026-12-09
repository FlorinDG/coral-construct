"use client";

import { BUSINESS, SWATCHES, emailHref, phoneHref, replyPromiseText } from "@/content/business";
import { getMessages, type Messages } from "@/content/messages";
import type { Locale } from "@/content/routes";
import { BeforeAfter } from "./BeforeAfter";
import { ContactCard } from "./ContactCard";
import { Footer } from "./Footer";
import { Arrow, Brush, Check, PhoneIcon } from "./Icons";
import { MobileDock } from "./MobileDock";
import { Services } from "./Services";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll, useScrollTo, useSectionReveal } from "./SmoothScroll";
import { LeadForm } from "./form/LeadForm";
import { LeadFormProvider, useLeadForm } from "./form/LeadFormProvider";
import { LeadSummary } from "./form/LeadSummary";

export function OnePager({ locale, className = "" }: { locale: Locale; className?: string }) {
  return (
    <SmoothScroll>
      <LeadFormProvider source={`neu-${locale}`} locale={locale}>
        <Page locale={locale} className={className} />
      </LeadFormProvider>
    </SmoothScroll>
  );
}

function d(n: number) {
  return { "--d": n } as React.CSSProperties;
}

function Page({ locale, className }: { locale: Locale; className: string }) {
  useSectionReveal();
  const scrollTo = useScrollTo();
  const { start } = useLeadForm();
  const m = getMessages(locale);

  const tel = phoneHref();
  const mail = emailHref();
  const showHeroContact = Boolean((tel && BUSINESS.phone) || (mail && BUSINESS.email) || replyPromiseText(m.replyPromise));
  const showYears = BUSINESS.years !== null;

  return (
    <div className={`site ${className}`} data-variant="neu">
      <a className="skip" href="#contact">
        {m.skipToContact}
      </a>

      <SiteHeader locale={locale} pageKey="home" isHome />

      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section id="top" className="sec hero" data-section>
          <div className="hero-shapes" aria-hidden>
            <span className="shape shape-1" />
            <span className="shape shape-2" />
            <span className="shape shape-3" />
            <span className="shape shape-4" />
            <span className="shape shape-5" />
          </div>

          <div className="hero-copy">
            <p className="eyebrow" data-r style={d(0)}>
              {m.home.hero.eyebrow}
            </p>
            <h1 className="hero-title">
              {m.home.hero.title.map((line, i) => (
                <span key={i} data-r style={d(1 + i)}>
                  {line}
                  {i === m.home.hero.title.length - 1 && <Brush />}
                </span>
              ))}
            </h1>
            <p className="hero-lead" data-r style={d(3)}>
              {m.home.hero.lead}
            </p>

            {showHeroContact && (
              <div className="hero-contact" data-r style={d(4)}>
                {tel && BUSINESS.phone && (
                  <a className="hero-phone" href={tel}>
                    <PhoneIcon />
                    <span>
                      <small>{m.contactLabels.callNow}</small>
                      {BUSINESS.phone}
                    </span>
                  </a>
                )}
                {mail && BUSINESS.email && (
                  <a className="hero-mail" href={mail}>
                    {BUSINESS.email}
                  </a>
                )}
                {replyPromiseText(m.replyPromise) && (
                  <p className="hero-promise">
                    <span className="dot" aria-hidden /> {replyPromiseText(m.replyPromise)}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="hero-card card" data-r style={d(5)}>
            <p className="hero-card-label">{m.home.hero.quickStartLabel}</p>
            <div className="quick">
              {m.form.projectTypes.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  className="quick-option"
                  onClick={() => {
                    start(p.value);
                    scrollTo("#contact");
                  }}
                >
                  <span>{p.label}</span>
                  <small>{p.hint}</small>
                  <Arrow />
                </button>
              ))}
            </div>
          </div>

          <div className="hero-foot">
            <div className="swatches" aria-hidden style={{ "--n": SWATCHES.length } as React.CSSProperties}>
              {SWATCHES.map((sw, i) => (
                <span key={sw.hex} className="swatch" style={{ "--i": i, "--c": sw.hex } as React.CSSProperties}>
                  <small>{m.swatches[sw.key]}</small>
                </span>
              ))}
            </div>
            {showYears && (
              <ul className="hero-stats">
                <li data-r style={d(6)}>
                  <strong>{BUSINESS.years}+</strong>
                  <span>{m.contactLabels.yearsLabel}</span>
                </li>
              </ul>
            )}
          </div>
        </section>

        {/* ── Services ─────────────────────────────────────────── */}
        <section id="services" className="sec services" data-section>
          <SectionHead eyebrow={m.home.services.eyebrow} title={m.home.services.title} swatches={m.swatches} chip={2} />
          <div className="svc-wrap" data-r style={d(2)}>
            <Services
              items={m.home.services.items}
              locale={locale}
              ctaLabel={m.home.services.cta}
              ctaAriaPrefix={m.home.services.ctaAriaPrefix}
              moreInfoLabel={m.home.services.moreInfo}
            />
          </div>
          <InlineCta label={m.home.inlineCta.quote} />
        </section>

        {/* ── Proof ────────────────────────────────────────────── */}
        <section id="proof" className="sec proof" data-section>
          <SectionHead eyebrow={m.home.proof.eyebrow} title={m.home.proof.title} swatches={m.swatches} chip={4} />
          <div className="proof-grid">
            <div className="card proof-ba" data-r style={d(2)}>
              <BeforeAfter {...m.home.proof.beforeAfter} />
            </div>
            <div className="proof-side">
              <ul className="proof-points">
                {m.home.proof.points.map((pt, i) => (
                  <li key={pt} data-r style={d(3 + i)}>
                    <Check /> {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <InlineCta label={m.home.inlineCta.quote} />
        </section>

        {/* ── Process ──────────────────────────────────────────── */}
        <section id="process" className="sec process" data-section>
          <SectionHead eyebrow={m.home.process.eyebrow} title={m.home.process.title} swatches={m.swatches} chip={5} />
          <ol className="steps">
            {m.home.process.steps.map((s, i) => (
              <li key={i} className="card step" data-r style={d(2 + i)}>
                <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <InlineCta label={m.home.inlineCta.quote} />
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section id="contact" className="sec contact" data-section>
          <SectionHead
            eyebrow={m.home.contact.eyebrow}
            title={m.home.contact.title}
            lead={m.home.contact.lead}
            swatches={m.swatches}
            chip={1}
          />
          <ContactCard locale={locale} />
          <div className="contact-grid">
            <div className="card form-card" data-r style={d(3)}>
              <LeadForm />
            </div>
            <div className="summary-wrap" data-r style={d(4)}>
              <LeadSummary />
            </div>
          </div>
          <Footer locale={locale} />
        </section>
      </main>

      <MobileDock locale={locale} isHome />
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  swatches,
  chip,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  swatches: Messages["swatches"];
  chip?: number;
}) {
  const sw = chip === undefined ? null : SWATCHES[chip];
  const tilt = (chip ?? 0) % 2 ? "-7deg" : "6deg";
  return (
    <>
      {sw && (
        <span className="chip" aria-hidden data-r style={{ "--c": sw.hex, "--tilt": tilt, "--d": 2 } as React.CSSProperties}>
          <small>{swatches[sw.key]}</small>
        </span>
      )}
      <header className="sec-head">
        <p className="eyebrow" data-r style={d(0)}>
          {eyebrow}
        </p>
        <h2 data-r style={d(1)}>
          {title}
        </h2>
        {lead && (
          <p className="sec-lead" data-r style={d(1)}>
            {lead}
          </p>
        )}
      </header>
    </>
  );
}

function InlineCta({ label }: { label: string }) {
  const tel = phoneHref();
  return (
    <div className="inline-cta" data-r style={d(7)}>
      <a className="btn btn-primary" href="#contact">
        {label} <Arrow />
      </a>
      {tel && BUSINESS.phone && (
        <a className="btn btn-ghost" href={tel}>
          <PhoneIcon /> {BUSINESS.phone}
        </a>
      )}
    </div>
  );
}
