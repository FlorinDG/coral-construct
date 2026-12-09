/**
 * Single source of truth for all Coral Atelier business facts.
 * Missing data stays empty ("", null, []) and is hidden everywhere until filled.
 * Never put placeholder numbers, emails, addresses or unverified claims here.
 */

export type OpeningHours = {
  timeZone: string;
  /** 1 = Monday … 7 = Sunday */
  days: number[];
  open: string;
  close: string;
};

export type BusinessAddress = {
  street: string;
  postalCode: string;
  city: string;
  country: string;
};

export const BUSINESS = {
  /** Brand name used everywhere (site, schema, footer). */
  name: "Coral Atelier",
  /** Legal entity name (e.g. BV / SRL) — hidden until confirmed. */
  legalEntity: "Coral Construct",
  phone: "+32 472 74 10 25",
  email: "info@coral-construct.be",
  /** International digits or full number for WhatsApp link — hidden until filled. */
  /** Florin 09/12/2026: the same mobile, "for now". */
  whatsapp: "+32 472 74 10 25",
  address: {
    street: "",
    postalCode: "1785",
    city: "Merchtem",
    country: "BE",
  } satisfies BusinessAddress,
  /** Region / radius description — hidden until filled. */
  /** Language-neutral: shown as-is on the NL and FR pages (Florin 09/12/2026: Merchtem and ±20 km around). */
  serviceArea: "1785 Merchtem · ± 20 km",
  /** Belgian enterprise number (KBO / BCE) — hidden until filled. */
  kbo: "0802.494.559",
  /** Belgian VAT number (BTW / TVA) — hidden until filled. */
  vat: "BE 0802.494.559",
  /** Human-readable opening hours — hidden until filled. */
  hours: "",
  /** Structured opening hours for live status + JSON-LD — null until filled. */
  /** Florin 09/12/2026: no fixed schedule; reachable 07:00–19:00 every day. */
  openingHours: { timeZone: "Europe/Brussels", days: [1, 2, 3, 4, 5, 6, 7], open: "07:00", close: "19:00" } as OpeningHours | null,
  /** Years of experience — null until confirmed. */
  /** Florin 09/12/2026: "at least 25" — rendered as 25+. */
  years: 25 as number | null,
  /** Reply time promise in hours, within the opening hours (Florin 09/12/2026: 1 hour). Wording lives in the messages. */
  replyWithinHours: 1 as number | null,
  /** Minimum job size — hidden until confirmed. */
  minimumJob: "",
  copyrightYear: 2026,
  /** Canonical host for metadata, sitemap, robots and JSON-LD. */
  siteUrl: "https://www.coral-atelier.be",
  /**
   * Master search-engine indexing switch.
   * Keep false until Florin approves going public (noindex + Disallow: / + empty sitemap).
   */
  indexable: false,
} as const;

/** Service-area centre (1785 Merchtem) and radius for JSON-LD GeoCircle. */
export const BUSINESS_GEO = {
  latitude: 50.9597,
  longitude: 4.2347,
  radiusMeters: 20_000,
} as const;

/** The reply promise in the page's language, or "" when hours or the promise are not set. */
export function replyPromiseText(template: string): string {
  const h = BUSINESS.openingHours;
  if (BUSINESS.replyWithinHours === null || !h) return "";
  return template
    .replace("{hours}", String(BUSINESS.replyWithinHours))
    .replace("{open}", h.open)
    .replace("{close}", h.close);
}

export function phoneHref(phone: string = BUSINESS.phone): string | null {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

export function emailHref(email: string = BUSINESS.email): string | null {
  const trimmed = email.trim();
  return trimmed ? `mailto:${trimmed}` : null;
}

export function whatsappHref(whatsapp: string = BUSINESS.whatsapp): string | null {
  const digits = whatsapp.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

export function hasAddress(addr: BusinessAddress = BUSINESS.address): boolean {
  return Boolean(addr.street.trim() || addr.postalCode.trim() || addr.city.trim());
}

export function formatAddress(addr: BusinessAddress = BUSINESS.address): string {
  const cityLine = [addr.postalCode.trim(), addr.city.trim()].filter(Boolean).join(" ");
  return [addr.street.trim(), cityLine].filter(Boolean).join(", ");
}

/** Brand colour swatches for the decorative paint-chip fan (no hex text rendered). */
export const SWATCHES = [
  { key: "lagoon", hex: "#339989" },
  { key: "moss", hex: "#344B46" },
  { key: "sage", hex: "#97B1AB" },
  { key: "linen", hex: "#F3EADA" },
  { key: "plum", hex: "#734978" },
  { key: "ochre", hex: "#9A8A3A" },
  { key: "coral", hex: "#FF8559" },
] as const;
