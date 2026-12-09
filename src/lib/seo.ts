import type { Metadata } from "next";
import { BUSINESS } from "@/content/business";
import { getMessages } from "@/content/messages";
import { routePath, type Locale, type PageKey, type ServiceKey } from "@/content/routes";

function seoFor(pageKey: PageKey, locale: Locale) {
  const m = getMessages(locale);
  if (pageKey === "home") return m.home.seo;
  if (pageKey === "contact") return m.contactPage.seo;
  if (pageKey === "privacy") return m.privacyPage.seo;
  return m.services[pageKey as ServiceKey].seo;
}

export function pageMetadata(pageKey: PageKey, locale: Locale): Metadata {
  const { title, description } = seoFor(pageKey, locale);
  const canonical = routePath(pageKey, locale);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "nl-BE": routePath(pageKey, "nl"),
        "fr-BE": routePath(pageKey, "fr"),
      },
    },
    robots: BUSINESS.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
