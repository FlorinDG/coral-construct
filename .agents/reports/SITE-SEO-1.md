# SITE-SEO-1 Report

Branch: `coder/site`  
Indexing switch: `BUSINESS.indexable` remains `false` (`noindex, nofollow`, `Disallow: /`, empty `sitemap.xml`).

## Changes

1. **Canonical host (`src/content/business.ts`)**
   - Updated `BUSINESS.siteUrl` to `https://www.coral-atelier.be`.
   - Added `BUSINESS_GEO` (`50.9597, 4.2347`, radius `20_000` m around 1785 Merchtem) as the single source for the `GeoCircle` service area.
   - Host census across `src/`: no other hardcoded site host exists.

2. **Per-page metadata NL + FR (`src/lib/seo.ts`, `src/app/(nl)/layout.tsx`, `src/app/(fr)/fr/layout.tsx`)**
   - `pageMetadata` outputs `alternates.canonical`, `alternates.languages` (`nl-BE`, `fr-BE`, `x-default` → NL route), `openGraph` (`url`, `siteName`, `locale`, `alternateLocale`, `type: "website"`), and `twitter: { card: "summary_large_image" }`.
   - `<html lang="nl-BE">` on NL routes and `<html lang="fr-BE">` on FR routes.

3. **Structured data (`src/lib/schema.ts`, `ServicePageView.tsx`, `ContactPageView.tsx`, `PrivacyPageView.tsx`)**
   - `localBusinessSchema()` updated to `@type: "HomeAndConstructionBusiness"` with `@id: "https://www.coral-atelier.be/#business"` and `areaServed` as a `GeoCircle` around Merchtem (20 km). No `priceRange`, `aggregateRating`, or `review` added.
   - `serviceSchema()` links `@id` and `provider` to `BUSINESS_ID` with `GeoCircle` `areaServed`.
   - Added `breadcrumbSchema()` (`BreadcrumbList`) to all subpages (`ServicePageView`, `ContactPageView`, `PrivacyPageView`).
   - `faqSchema()` remains active only on service pages where `content.faqs` is visibly rendered.

4. **Sitemap & robots (`src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`)**
   - `buildSitemap()` includes `lastModified` (build timestamp) and `alternates.languages` (`nl-BE`, `fr-BE`, `x-default`) for all 18 NL/FR routes when `indexable: true`, and returns `[]` when `indexable: false`.
   - `buildRobots()` outputs `Disallow: /` when `indexable: false`, and `Allow: /` + `Sitemap: https://www.coral-atelier.be/sitemap.xml` when `indexable: true`.

5. **Open Graph, icons & manifest**
   - Added `src/lib/og.tsx` + `src/app/(nl)/opengraph-image.tsx` + `src/app/(fr)/fr/opengraph-image.tsx` (branded `next/og` `ImageResponse`, no stock photos).
   - Added `src/app/apple-icon.tsx` (180×180 PNG) and `src/app/manifest.ts` alongside `src/app/icon.svg`.

6. **Core Web Vitals & Speed Insights**
   - `src/lib/fonts.ts`: explicit `display: "swap"` on `Exo_2` and `Inter`.
   - All content images use `next/image` with `fill` and `sizes`.
   - Installed `@vercel/speed-insights` and added `<SpeedInsights />` to `(nl)/layout.tsx` and `(fr)/fr/layout.tsx` (no cookies or other trackers; privacy page unchanged).
   - Largest client chunks in `.next/static/chunks/`: `224K`, `161K`, `110K`, `63K`, `42K`, `34K`. **What to trim later:** `OnePager.tsx` and `ContactPageView.tsx` are `"use client"` components that call `getMessages(locale)`, bundling both `nl.ts` and `fr.ts` into client JS; passing only the active locale's strings from Server Component pages and lazy-loading `lenis` would reduce client JS on `/` and `/fr`.

7. **Tests (`tests/seo.test.ts`)**
   - Verifies `siteUrl` and `indexable: false`, `sitemap` + `robots` in both `indexable: false` and `indexable: true` states, 9 NL + 9 FR metadata uniqueness/lengths/canonical/hreflang/OG/Twitter, `HomeAndConstructionBusiness` + `GeoCircle` + `BreadcrumbList` + empty `FAQPage`, and NAP consistency across `business.ts`, JSON-LD, and messages.

## Verification

- `npm run lint` — passed (0 errors)
- `npx tsc --noEmit` — passed (0 errors)
- `tests/seo.test.ts` (via `jiti`) — 5/5 passed
- `npm run build` — passed (28/28 static routes prerendered, including `/opengraph-image-*`, `/fr/opengraph-image-*`, `/apple-icon`, `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml`)

## Florin's steps for go-live (not done by Coder)

1. **Google Business Profile:** create/verify the **Coral Atelier** profile as a **service-area business** (1785 Merchtem ± 20 km, no street address shown), using `+32 472 74 10 25`, `info@coral-construct.be`, and `https://www.coral-atelier.be`.
2. **Search Console & Bing Webmaster Tools:** verify `https://www.coral-atelier.be` and submit `https://www.coral-atelier.be/sitemap.xml` once ready.
3. **Flip the switch:** set `indexable: true` in `src/content/business.ts` and deploy.
