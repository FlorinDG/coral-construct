import type { MetadataRoute } from "next";
import { BUSINESS } from "@/content/business";
import { ROUTES, type PageKey } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!BUSINESS.indexable) {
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
      },
    };
    entries.push({ url: nlUrl, alternates });
    entries.push({ url: frUrl, alternates });
  }
  return entries;
}
