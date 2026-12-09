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
  legalEntity: "",
  phone: "",
  email: "",
  /** International digits or full number for WhatsApp link — hidden until filled. */
  whatsapp: "",
  address: {
    street: "",
    postalCode: "",
    city: "",
    country: "BE",
  } satisfies BusinessAddress,
  /** Region / radius description — hidden until filled. */
  serviceArea: "",
  /** Belgian enterprise number (KBO / BCE) — hidden until filled. */
  kbo: "",
  /** Belgian VAT number (BTW / TVA) — hidden until filled. */
  vat: "",
  /** Human-readable opening hours — hidden until filled. */
  hours: "",
  /** Structured opening hours for live status + JSON-LD — null until filled. */
  openingHours: null as OpeningHours | null,
  /** Years of experience — null until confirmed. */
  years: null as number | null,
  /** Reply time promise — hidden until confirmed. */
  replyPromise: "",
  /** Minimum job size — hidden until confirmed. */
  minimumJob: "",
  copyrightYear: 2026,
  /** Canonical host for metadata, sitemap, robots and JSON-LD. */
  siteUrl: "https://coral-atelier.be",
  /**
   * Master search-engine indexing switch.
   * Keep false until Florin approves going public (noindex + Disallow: / + empty sitemap).
   */
  indexable: false,
} as const;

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
