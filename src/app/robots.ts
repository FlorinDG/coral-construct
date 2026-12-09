import type { MetadataRoute } from "next";
import { BUSINESS } from "@/content/business";

export default function robots(): MetadataRoute.Robots {
  if (!BUSINESS.indexable) {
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
