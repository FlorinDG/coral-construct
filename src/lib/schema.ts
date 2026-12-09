import { BUSINESS, BUSINESS_GEO, hasAddress } from "@/content/business";
import type { FaqItem } from "@/content/messages";

const DAY_SCHEMA = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const BUSINESS_ID = `${BUSINESS.siteUrl}/#business`;

function areaServedGeoCircle() {
  return {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_GEO.latitude,
      longitude: BUSINESS_GEO.longitude,
    },
    geoRadius: BUSINESS_GEO.radiusMeters,
  };
}

export function localBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
  };

  if (BUSINESS.legalEntity) schema.legalName = BUSINESS.legalEntity;
  if (BUSINESS.phone) schema.telephone = BUSINESS.phone;
  if (BUSINESS.email) schema.email = BUSINESS.email;
  if (BUSINESS.vat) schema.vatID = BUSINESS.vat;
  if (BUSINESS.serviceArea) schema.areaServed = areaServedGeoCircle();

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
  const url = `${BUSINESS.siteUrl}${path}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    url,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": BUSINESS_ID,
      name: BUSINESS.name,
      url: BUSINESS.siteUrl,
    },
  };

  if (BUSINESS.serviceArea) schema.areaServed = areaServedGeoCircle();
  return schema;
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: `${BUSINESS.siteUrl}${entry.path}`,
    })),
  };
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
