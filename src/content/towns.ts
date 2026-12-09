import type { Locale } from "./routes";

/**
 * Town pages structure — none published in SITE-SHAPE-1A.
 * Add verified towns here only when Florin provides the region, radius and copy.
 */
export type TownEntry = {
  slug: string;
  name: Record<Locale, string>;
  province: Record<Locale, string>;
  postalCodes: string[];
  published: boolean;
};

export const TOWNS: TownEntry[] = [];

export function publishedTowns(): TownEntry[] {
  return TOWNS.filter((t) => t.published);
}
