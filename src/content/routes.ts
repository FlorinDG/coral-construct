export type Locale = "nl" | "fr";

export type PageKey =
  | "home"
  | "microcement"
  | "microcementBathroom"
  | "stucco"
  | "painting"
  | "wallpaper"
  | "decoration"
  | "contact"
  | "privacy";

export type ServiceKey =
  | "microcement"
  | "microcementBathroom"
  | "stucco"
  | "painting"
  | "wallpaper"
  | "decoration";

export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: { nl: "/", fr: "/fr" },
  microcement: { nl: "/microcement", fr: "/fr/beton-cire" },
  microcementBathroom: { nl: "/microcement-badkamer", fr: "/fr/beton-cire-salle-de-bain" },
  stucco: { nl: "/stucco-veneziano", fr: "/fr/stucco-veneziano" },
  painting: { nl: "/schilderwerken", fr: "/fr/peinture" },
  wallpaper: { nl: "/behang-plaatsen", fr: "/fr/pose-papier-peint" },
  decoration: { nl: "/wanddecoratie", fr: "/fr/decoration-murale" },
  contact: { nl: "/contact", fr: "/fr/contact" },
  privacy: { nl: "/privacy", fr: "/fr/privacy" },
};

export const SERVICE_KEYS: ServiceKey[] = [
  "microcement",
  "microcementBathroom",
  "stucco",
  "painting",
  "wallpaper",
  "decoration",
];

export function routePath(key: PageKey, locale: Locale): string {
  return ROUTES[key][locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "nl" ? "fr" : "nl";
}
