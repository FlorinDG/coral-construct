# SITE-SHAPE-1 · Get the Coral Construct / Coral Atelier site into shape

Source: Florin's compilation `coral-remodeling-pro/artifacts/scratch/Coral Construct website compilation.md`
(09/12/2026; the 14/11 audit, the 08/12 fix order, the SEO and lead engine doc). Central wrote this spec; the second
Coder builds on branch `coder/site` in `/Users/florin/Developer/coral-construct-coder`. Central reviews and pushes;
nothing goes live without Florin's yes.

## Rules for this repo
- Next.js 16.4.5 — read `node_modules/next/dist/docs/` before code (AGENTS.md). Node 24, Tailwind 4, Lenis.
- **No push, never switch branch.** One commit per row, report in `.agents/reports/<ROW>.md`, then STOP.
- **noindex stays ON** until Florin says go (fix order step 8). Build it as one switch, default off-index.
- **No invented facts.** No numbers, years, reviews, testimonials, prices or towns that Florin has not given. Belgian law
  (Book VI WER) forbids fabricated testimonials. Where data is missing: a clearly named field in ONE business config,
  rendered nowhere until filled (never "+32 000…", "example.be", "Street 1").
- Contrast, reduced motion and the existing form engine stay as they are. No redesign: structure and content only.
- `npm run lint` and `npm run build` green before each commit.

## Row SITE-SHAPE-1A · Foundations (no input from Florin needed)
1. **One business config** `src/content/business.ts`: name, legal entity, phone, email, WhatsApp, address or service
   area, KBO/VAT, hours, years, reply promise, minimum job. Every page, footer, schema and the form read it. Empty field →
   the element is hidden (not a placeholder).
2. **Remove unprovable claims:** 250+ projects, 98% on-time, 10-year warranty, the dummy testimonial; "15 years" only from
   the config. Clean stray `^` characters and any raw hex codes shown as text.
3. **Languages:** Dutch at `/`, French at `/fr/` (hreflang nl-BE / fr-BE, a language toggle). All text in message files
   per locale; no text in components. English is not built further.
4. **Page map** (empty copy slots allowed, filled in 1B): `/microcement/`, `/microcement-badkamer/`, `/stucco-veneziano/`,
   `/schilderwerken/`, `/behang-plaatsen/`, `/wanddecoratie/`, `/contact/`, `/privacy/`; FR mirrors under `/fr/` (French
   term for micro-cement: "béton ciré"). Town pages: structure only, none published.
5. **Technical SEO:** unique title (≤60) and description (≤155) per page, one H1 per page, canonical on one host,
   `sitemap.xml` + `robots.txt` (both obey the index switch), LocalBusiness + Service + FAQ JSON-LD from the config, WebP
   images with alt text, custom 404, footer with KBO and VAT from the config.
6. **Privacy page and cookie banner:** a real privacy page (contents from the config's legal entity; Florin reviews the
   text); a cookie banner only if a tracker is added (none today → none).
7. **Form check:** a test request reaches the existing `/api/lead` path; lead forwarding into CoralOS stays OFF.

## Row SITE-SHAPE-1B · Dutch copy (after Florin's inputs, compilation §9)
Write the Dutch home and service pages from compilation §5 (bio, service lines, audience, tone: warm, expert, concrete,
no fluff), leading with micro-cement and stucco, scope and finish over "painting"; then the French mirror. Florin
approves the text before it ships.

## Row SITE-SEO-1 · Local SEO before indexing (Florin 09/12/2026: "seo before we index")
noindex stays ON (`indexable: false`); this row prepares everything so that flipping that one switch is the only step left.
1. **Address:** `siteUrl` → `https://www.coral-atelier.be` (the apex 308-redirects to www; canonical = the host that serves).
   Every canonical, hreflang, sitemap URL, OG URL and JSON-LD `url`/`@id` derives from it — census: no other hardcoded host.
2. **Per page metadata NL + FR:** unique `<title>` (service + "Merchtem / regio" + brand, ≤ 60 chars) and description
   (≤ 155 chars) per page in the messages; `alternates.canonical` + `alternates.languages` (nl-BE, fr-BE, x-default → nl)
   on every page pair; `<html lang>` correct per language.
3. **Structured data:** LocalBusiness → `HomeAndConstructionBusiness` with `@id`, `areaServed` as a GeoCircle around
   Merchtem (20 km, Florin's data) instead of text only, `priceRange` / `aggregateRating` / reviews NOT added (no invented
   facts). `Service` per service page, `BreadcrumbList` per sub page, `FAQPage` only where the FAQ is visible on the page.
4. **Sitemap + robots:** sitemap lists every page in both languages with hreflang alternates and `lastModified` from the
   build — but while `indexable` is false it stays empty and robots says Disallow (as today). One test proves both states.
5. **Open Graph / share:** `opengraph-image` per language (brand name + service, generated with next/og, no stock photo),
   `twitter:card summary_large_image`, a proper favicon / apple-touch icon set and `manifest`.
6. **Speed (Core Web Vitals):** fonts through next/font only with `display: swap`; no layout shift from Lenis or hero; every
   image through next/image with sizes; check the build output for the largest JS per route and name what to trim.
   Add `@vercel/speed-insights` (Vercel Pro has it) — no other tracking, no cookies (privacy page unchanged).
7. **Contact consistency (NAP):** name, phone, email, area identical in footer, contact page, JSON-LD and the messages —
   one source (`business.ts`); test.
8. **Report** `.agents/reports/SITE-SEO-1.md` with, at the end, **Florin's steps for go-live** (not done by the Coder):
   Google Business Profile (service-area, no street), Search Console + Bing for www.coral-atelier.be with the sitemap,
   then `indexable: true`.

## Row SITE-SEO-2 · Speed trim before indexing (Central review of SITE-SEO-1, 09/12/2026)
Audit of the 18 built pages: titles, descriptions, canonical, hreflang, one h1, JSON-LD, alt texts, internal links all clean.
1. **One language per page in the browser:** `OnePager.tsx` and `ContactPageView.tsx` are client components that call
   `getMessages(locale)` and so ship both `nl.ts` and `fr.ts`. The server page passes only the strings that page needs
   (props); no client component imports the messages module — census test.
2. **Lenis loads after first paint** (dynamic import in an effect; reduced motion = never loaded).
3. **Home titles ≤ 60 chars** (NL is 62, FR 60): shorten without losing "Merchtem" and the brand.
4. Report the client JS per route before / after (from the build output). `npm run lint` + `npm run build` green, one commit.

## Row SITE-SEO-3 · Pre-index quality check (Florin 09/12/2026: "make all needed changes until index turns on")
Measure the built site as Google will, fix what falls short; noindex stays ON.
1. **Lighthouse mobile** (`next build && next start`, then `npx lighthouse` headless, mobile preset) on home NL + FR, one
   service page, contact, privacy, 404. Target ≥ 90 for Performance, Accessibility, Best Practices, SEO (SEO is allowed to
   flag only the noindex itself). Fix every finding below target in the code; scores before / after in the report.
2. **Accessibility:** contrast of the neumorphic text and buttons (WCAG AA), form labels and error messages, focus ring
   visible, keyboard order, language toggle and menu usable by keyboard, `alt` on every image. Text ≥ 13px.
3. **Links and redirects:** crawl every internal link of the built site (both languages) — none 404; every redirect in
   `next.config` / `vercel.json` lands on a 200 page in one hop; custom 404 page returns status 404.
4. **Structured data:** each JSON-LD block parses and uses only schema.org types/properties that exist; no field without a
   source in `business.ts` (no invented facts).
5. **Form:** the contact form works without JS errors, shows clear success / error text in NL + FR, and the lead path is
   unchanged (forwarding to CoralOS stays as is).
6. No layout or copy changes beyond what a finding requires (Florin's yes needed for those — list them instead).
   `npm run lint` + `npm run build` + tests green, one commit, report `.agents/reports/SITE-SEO-3.md`, then STOP.

## Later (not now)
Gallery with real before/after photos; price-per-m² pages with Florin's real numbers; project pages per town; domain
remove noindex + Search Console (last step, after SITE-SEO-1). The domain is live since 09/12/2026 (www.coral-atelier.be).

## Florin's decisions (09/12/2026)
- **Design: soft neumorphism stays.** The dark `/modern` page is retired: its route redirects to `/` (nothing deleted
  from git history; its components go when nothing imports them). All new pages are built in the neu design.
- **Name: Coral Atelier** everywhere (site, schema, footer, Google profile, socials). Main domain later coral-atelier.be;
  coral-construct.be will redirect to it (domain switch is Florin + Central, not this row).

## Florin's data (09/12/2026) — in `src/content/business.ts` (Central, 9792e42)
- Legal entity **Coral Construct**; brand on the site **Coral Atelier**.
- Phone +32 472 74 10 25 · info@coral-atelier.be · KBO 0802.494.559 · VAT BE 0802.494.559. (email switched to info@coral-atelier.be, Florin 10/12/2026)
- Based in 1785 Merchtem, works about 20 km around (service-area business; no street shown).
- Experience: at least 25 years (shown as 25+).
- Jobs: **small to medium** wanted; big ones welcome but optional → no minimum-job filter; the copy speaks to
  homeowners with a room, a bathroom, a wall — not to large contractors.
- Photos: Florin puts them in the CMS in CoralOS connected to the site (a later CoralOS-side row). Until then no photos
  are invented or taken from stock; galleries stay hidden.

## Still open for Florin
WhatsApp number (same mobile?); opening hours; reply promise (one working day vs 15 minutes in working hours).
