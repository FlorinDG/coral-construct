import { BUSINESS, hasAddress } from "@/content/business";
import type { FaqItem } from "@/content/messages";

const DAY_SCHEMA = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

export function localBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
  };

  if (BUSINESS.legalEntity) schema.legalName = BUSINESS.legalEntity;
  if (BUSINESS.phone) schema.telephone = BUSINESS.phone;
  if (BUSINESS.email) schema.email = BUSINESS.email;
  if (BUSINESS.vat) schema.vatID = BUSINESS.vat;
  if (BUSINESS.serviceArea) schema.areaServed = BUSINESS.serviceArea;

  if (hasAddress(BUSINESS.address)) {
    schema.address = {
      "@type": "PostalAddress",
      ...(BUSINESS.address.street && { streetAddress: BUSINESS.address.street }),
      ...(BUSINESS.address.postalCode && { postalCode: BUSINESS.address.postalCode }),
      ...(BUSINESS.address.city && { addressLocality: BUSINESS.address.city }),
      addressCountry: BUSINESS.address.country,
    };
  }

  if (BUSINESS.openingHours && BUSINESS.openingHours.days.length > 0) {
    schema.openingHoursSpecification = {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: BUSINESS.openingHours.days.map((d) => DAY_SCHEMA[d - 1]).filter(Boolean),
      opens: BUSINESS.openingHours.open,
      closes: BUSINESS.openingHours.close,
    };
  }

  return schema;
}

export function serviceSchema(name: string, description: string, path: string) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BUSINESS.siteUrl}${path}`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      url: BUSINESS.siteUrl,
    },
  };

  if (BUSINESS.serviceArea) schema.areaServed = BUSINESS.serviceArea;
  return schema;
}

export function faqSchema(faqs: FaqItem[]) {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
