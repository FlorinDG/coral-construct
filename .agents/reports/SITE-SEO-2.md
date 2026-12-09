# SITE-SEO-2 Report

Branch: `coder/site`  
Indexing switch: `BUSINESS.indexable` remains `false` (`noindex, nofollow`).

## Changes

1. **One language per page in the browser**
   - Converted `src/components/OnePager.tsx` and `src/components/pages/ContactPageView.tsx` to Server Components; extracted `src/components/HeroQuickStart.tsx` for the hero quick-start buttons.
   - `src/components/form/LeadFormProvider.tsx`, `LeadForm.tsx`, and `LeadSummary.tsx` now receive `flow`, `form`, and `replyPromise` via props from the server instead of importing `@/content/messages` or `@/lib/form/flow`.
   - `src/components/OpenStatus.tsx` and form components import types only from `@/content/messages/types`.

2. **Lenis loaded after first paint (`src/components/SmoothScroll.tsx`)**
   - Removed static `lenis/react` import; `lenis` is dynamically imported inside `useEffect` via `requestAnimationFrame` after first paint.
   - When `prefers-reduced-motion: reduce` matches, `lenis` is never imported (and destroyed if toggled on).

3. **Home titles ≤ 60 chars**
   - Verified `nl.home.seo.title` (58 chars: `"Coral Atelier — Microcement, stucco & afwerking | Merchtem"`) and `fr.home.seo.title` (56 chars: `"Coral Atelier — Béton ciré, stucco & finition | Merchtem"`) are both ≤ 60 chars and include `"Merchtem"` and `"Coral Atelier"`.

4. **Census test (`tests/seo.test.ts`)**
   - Added `SITE-SEO-2` test verifying no `"use client"` file under `src/` imports `@/content/messages`, `@/lib/form/flow`, or statically imports `lenis` / `lenis/react`.

## Client JS per route (before → after, `.next/server/app/*.html` script chunks)

| Route(s) | Before | After | Delta |
| --- | --- | --- | --- |
| `/`, `/fr` | 676.9 KB (11 chunks) | 599.7 KB (10 chunks) | -77.2 KB (-11.4%) |
| `/contact`, `/fr/contact` | 637.2 KB (10 chunks) | 579.5 KB (9 chunks) | -57.7 KB (-9.1%) |
| 14 service & privacy routes | 572.7 KB (9 chunks) | 571.3 KB (9 chunks) | -1.4 KB |

## Verification

- `npm run lint` — passed (0 errors)
- `npx tsc --noEmit` — passed (0 errors)
- `tests/seo.test.ts` (via `jiti`) — 6/6 passed
- `npm run build` — passed (28/28 static routes prerendered)
