# Report · SITE-SHAPE-1A

Branch: `coder/site`  
Scope: Foundations only (no invented facts, `noindex` ON, `/modern` retired to `/`, soft neumorphism retained, Coral Atelier branding).

## Summary of Changes

1. **Single Business Config (`src/content/business.ts`)**
   - Created `BUSINESS` with `name: "Coral Atelier"`, `siteUrl: "https://coral-atelier.be"`, `indexable: false`, `copyrightYear: 2026`, and empty fields (`""`, `null`, `[]`) for `legalEntity`, `phone`, `email`, `whatsapp`, `address`, `serviceArea`, `kbo`, `vat`, `hours`, `openingHours`, `years`, `replyPromise`, and `minimumJob`.
   - Added helpers `phoneHref`, `emailHref`, `whatsappHref`, `hasAddress`, `formatAddress`.
   - Every page, header, contact card, mobile dock, footer, form, `robots.ts`, `sitemap.ts`, and JSON-LD schema reads `BUSINESS`; empty fields hide their UI/schema elements.

2. **Removed Unprovable Claims & Cleanup**
   - Removed `src/content/site.ts`, `250+`, `98%`, `10y`, and the dummy testimonial. `years` is only rendered if `BUSINESS.years !== null`.
   - Removed all stray `^` characters across `src/content/`, `src/components/`, `src/lib/form/engine.ts`, and `src/lib/crm.ts`.
   - Removed raw hex code text (`sw.hex.slice(1)`) from `.swatch` and `.chip` in `src/components/OnePager.tsx`.

3. **Languages & Message Files (`nl-BE` / `fr-BE`)**
   - Created `src/content/routes.ts` (`ROUTES` mapping NL and FR slugs, `SERVICE_KEYS`, `routePath`, `otherLocale`) and `src/content/towns.ts` (`TOWNS: []` structure, none published).
   - Created `src/content/messages/types.ts`, `src/content/messages/nl.ts`, `src/content/messages/fr.ts`, `src/content/messages/index.ts`.
   - Added separate root layouts `src/app/(nl)/layout.tsx` (`lang="nl-BE"`) and `src/app/(fr)/fr/layout.tsx` (`lang="fr-BE"`), plus language toggle in `src/components/SiteHeader.tsx`.

4. **Page Map & Retired `/modern`**
   - NL routes under `src/app/(nl)/`: `/`, `/microcement`, `/microcement-badkamer`, `/stucco-veneziano`, `/schilderwerken`, `/behang-plaatsen`, `/wanddecoratie`, `/contact`, `/privacy`.
   - FR routes under `src/app/(fr)/fr/`: `/fr`, `/fr/beton-cire`, `/fr/beton-cire-salle-de-bain`, `/fr/stucco-veneziano`, `/fr/peinture`, `/fr/pose-papier-peint`, `/fr/decoration-murale`, `/fr/contact`, `/fr/privacy`.
   - Retired `/modern`: removed `src/app/modern/page.tsx` and `src/styles/modern.css`; added `/modern -> /` redirect in `next.config.ts`.

5. **Technical SEO, JSON-LD, 404 & Footer**
   - `src/lib/seo.ts`: `pageMetadata` sets unique title (≤52 chars) and description (≤136 chars), canonical + `hreflang` (`nl-BE`, `fr-BE`), and `robots` obeying `BUSINESS.indexable`.
   - `src/lib/schema.ts` & `src/components/JsonLd.tsx`: `LocalBusiness`, `Service`, and `FAQPage` (rendered when `faqs.length > 0`) JSON-LD from `BUSINESS`.
   - `src/app/robots.ts` and `src/app/sitemap.ts` obey `BUSINESS.indexable` (currently `Disallow: /` and empty `<urlset>`).
   - `src/app/global-not-found.tsx` (with `experimental.globalNotFound: true` in `next.config.ts`) provides custom neu-styled 404.
   - `src/components/Footer.tsx` reads `BUSINESS.name`, `BUSINESS.legalEntity`, `BUSINESS.kbo`, and `BUSINESS.vat`, and links to `/privacy` / `/fr/privacy`.

6. **Privacy Page & Cookie Banner**
   - `src/components/pages/PrivacyPageView.tsx` renders GDPR/AVG privacy policy using `BUSINESS` fields and notes no tracking cookies are used (no cookie banner added).

7. **Lead Form Localization & `/api/lead` Check**
   - Updated `src/lib/form/flow.ts` (`getFlow(locale)` + `FLOW`), `src/lib/form/engine.ts` (error codes), `LeadFormProvider.tsx`, `LeadForm.tsx`, and `LeadSummary.tsx`.
   - Verified `POST /api/lead` against `next start`: returned `202 {"ok":true}` with `[lead] (CRM not connected)` logged (CoralOS forwarding remains OFF).

## Verification

- `npm run lint`: passed (0 errors, 0 warnings).
- `npm run build`: passed (24/24 static pages + `/api/lead`).
- Runtime check (`next start -p 3099`): `GET /` `200`, `GET /fr` `200`, `GET /modern` `307`, `GET /nonexistent-404` `404`, `/robots.txt` `Disallow: /`, `/sitemap.xml` empty `<urlset>`, `POST /api/lead` `202`.
