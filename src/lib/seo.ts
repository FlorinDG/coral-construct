import type { Metadata, MetadataRoute } from "next";
import { BUSINESS } from "@/content/business";
import { getMessages } from "@/content/messages";
import { ROUTES, routePath, type Locale, type PageKey, type ServiceKey } from "@/content/routes";

const BUILD_LAST_MODIFIED = new Date();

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
  const nlPath = routePath(pageKey, "nl");
  const frPath = routePath(pageKey, "fr");
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "nl-BE": nlPath,
        "fr-BE": frPath,
        "x-default": nlPath,
      },
    },
    openGraph: {
      title,
      description,
      url: `${BUSINESS.siteUrl}${canonical}`,
      siteName: BUSINESS.name,
      locale: locale === "nl" ? "nl_BE" : "fr_BE",
      alternateLocale: locale === "nl" ? ["fr_BE"] : ["nl_BE"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: BUSINESS.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export function buildRobots(indexable: boolean = BUSINESS.indexable): MetadataRoute.Robots {
  if (!indexable) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BUSINESS.siteUrl}/sitemap.xml`,
  };
}

export function buildSitemap(
  indexable: boolean = BUSINESS.indexable,
  lastModified: Date = BUILD_LAST_MODIFIED,
): MetadataRoute.Sitemap {
  if (!indexable) {
    return [];
  }

  const entries: MetadataRoute.Sitemap = [];
  for (const key of Object.keys(ROUTES) as PageKey[]) {
    const nlUrl = `${BUSINESS.siteUrl}${ROUTES[key].nl}`;
    const frUrl = `${BUSINESS.siteUrl}${ROUTES[key].fr}`;
    const alternates = {
      languages: {
        "nl-BE": nlUrl,
        "fr-BE": frUrl,
        "x-default": nlUrl,
      },
    };
    entries.push({ url: nlUrl, lastModified, alternates });
    entries.push({ url: frUrl, lastModified, alternates });
  }
  return entries;
}
