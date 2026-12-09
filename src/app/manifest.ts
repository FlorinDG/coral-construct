import type { MetadataRoute } from "next";
import { BUSINESS } from "@/content/business";
import { getMessages } from "@/content/messages";

export default function manifest(): MetadataRoute.Manifest {
  const nl = getMessages("nl");
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.name,
    description: nl.home.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f3eada",
    theme_color: "#001804",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
