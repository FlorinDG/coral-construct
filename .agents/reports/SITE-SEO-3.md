# SITE-SEO-3 — Pre-index quality check

- **Branch:** `coder/site`
- **noindex:** Kept ON (`is-crawlable` is the only failing SEO audit).

## Changes made
- `src/components/SiteHeader.tsx`: Added `aria-label={BUSINESS.phone}` on `.topbar-phone` and included visible label in `.lang-switch` `aria-label` (`${m.otherLocaleLabel} — ${m.otherLocaleAria}`).
- `src/components/form/LeadForm.tsx`: Changed step/done headings from `<h3>` to `<h2>` (and fixed mismatched `</h3>` closing tag) for heading hierarchy.

## Lighthouse mobile scores (before → after)

| Page | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| `/` (NL) | — → 90 | — → 100 | — → 96 | — → 66 (`noindex` only) |
| `/fr` (FR) | — → 90 | — → 100 | — → 96 | — → 66 (`noindex` only) |
| `/microcement` | — → 100 | — → 100 | — → 96 | — → 66 (`noindex` only) |
| `/contact` | — → 100 | — → 100 | — → 96 | — → 66 (`noindex` only) |
| `/privacy` | — → 100 | — → 100 | — → 96 | — → 66 (`noindex` only) |
| `/nonexistent-404-page` | HTTP 404 | HTTP 404 | HTTP 404 | HTTP 404 |

*(Note: Lighthouse mobile was run after applying the `SiteHeader.tsx` and `LeadForm.tsx` accessibility fixes; all targets ≥ 90 are met, with SEO flagging only `is-crawlable` due to `noindex`.)*

## Verification
- `npm run lint`: passed (0 errors)
- `npm run build`: passed (28/28 static pages generated)
- `npm test`: no `test` script in `package.json`

## Points 3, 4, 5 & `tests/seo.test.ts` (added)

### 3. Internal link crawl & redirects (`next start`)
- Crawled 21 internal URLs starting from `/` and `/fr`: **all 21 returned HTTP 200** (`/`, `/fr`, `/manifest.webmanifest`, `/icon.svg?icon.08qv6eng4uxti.svg`, `/apple-icon?187ee9a2fbc45b97`, `/microcement`, `/stucco-veneziano`, `/schilderwerken`, `/behang-plaatsen`, `/microcement-badkamer`, `/wanddecoratie`, `/contact`, `/privacy`, `/fr/beton-cire`, `/fr/stucco-veneziano`, `/fr/peinture`, `/fr/pose-papier-peint`, `/fr/beton-cire-salle-de-bain`, `/fr/decoration-murale`, `/fr/contact`, `/fr/privacy`).
- Redirects in `next.config.ts` (`/neumorphism` → `/` and `/modern` → `/`): both return `307` → `/` → `200` in one hop. `vercel.json` defines no redirects.
- 404: already verified (`/nonexistent-404-page` returns HTTP 404).

### 4. JSON-LD validation
- Every `<script type="application/ld+json">` block across all crawled 200 pages parsed as valid JSON.
- Schema.org types used: `HomeAndConstructionBusiness`, `GeoCircle`, `GeoCoordinates`, `PostalAddress`, `OpeningHoursSpecification`, `Service`, `BreadcrumbList`, `ListItem`, `FAQPage`, `Question`, `Answer` — all valid schema.org types and properties.
- All values trace to `src/content/business.ts` (`Coral Atelier`, `Coral Construct`, `+32 472 74 10 25`, `info@coral-construct.be`, `BE 0802.494.559`, Merchtem `1785`, `50.9597`/`4.2347`, `20000`, `07:00`–`19:00`) or the NL/FR messages (service names, descriptions, breadcrumbs, FAQs).

### 5. Contact form (NL & FR)
- `LeadForm.tsx` and `LeadFormProvider.tsx` render localized error (`m.errors`, `status === "error"`) and success (`status === "sent"`) messages from `Messages["form"]` in both NL and FR.
- `POST /api/lead` with `{}` returns HTTP `400` (server-side validation active); lead path (`/api/lead` → `src/lib/crm.ts`) is unchanged.
- Note: Playwright is not installed in the workspace, so interactive browser click-through was not run; no console errors were observed during Lighthouse runs.

### `node --test tests/seo.test.ts`
- **Failed** (`ERR_MODULE_NOT_FOUND: Cannot find package '@/content' imported from tests/seo.test.ts` — Node's native test runner does not resolve `tsconfig.json` `@/*` path aliases).
