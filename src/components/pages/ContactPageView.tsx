import { replyPromiseText } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale } from "@/content/routes";
import { getFlow } from "@/lib/form/flow";
import { breadcrumbSchema } from "@/lib/schema";
import { ContactCard } from "../ContactCard";
import { JsonLd } from "../JsonLd";
import { SubpageShell } from "../SubpageShell";
import { LeadForm } from "../form/LeadForm";
import { LeadFormProvider } from "../form/LeadFormProvider";
import { LeadSummary } from "../form/LeadSummary";

export function ContactPageView({ locale, className = "" }: { locale: Locale; className?: string }) {
  const m = getMessages(locale);
  const homeLabel = locale === "nl" ? "Home" : "Accueil";

  return (
    <LeadFormProvider
      source={`contact-${locale}`}
      flow={getFlow(locale)}
      form={m.form}
      replyPromise={replyPromiseText(m.replyPromise)}
    >
      <SubpageShell locale={locale} pageKey="contact" className={className}>
        <JsonLd
          data={breadcrumbSchema([
            { name: homeLabel, path: routePath("home", locale) },
            { name: m.contactPage.h1, path: routePath("contact", locale) },
          ])}
        />
        <section className="subpage-sec">
          <header className="sec-head">
            <p className="eyebrow">{m.contactPage.eyebrow}</p>
            <h1 className="subpage-title">{m.contactPage.h1}</h1>
            <p className="sec-lead">{m.contactPage.lead}</p>
          </header>

          <ContactCard locale={locale} />

          <div className="contact-grid">
            <div className="card form-card">
              <LeadForm />
            </div>
            <div className="summary-wrap">
              <LeadSummary />
            </div>
          </div>
        </section>
      </SubpageShell>
    </LeadFormProvider>
  );
}
