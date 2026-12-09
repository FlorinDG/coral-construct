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
