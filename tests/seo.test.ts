import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { BUSINESS, BUSINESS_GEO } from "@/content/business";
import { getMessages } from "@/content/messages";
import { ROUTES, SERVICE_KEYS, routePath, type Locale, type PageKey } from "@/content/routes";
import { breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { buildRobots, buildSitemap, pageMetadata } from "@/lib/seo";

const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];
const LOCALES: Locale[] = ["nl", "fr"];

describe("SITE-SEO-1", () => {
  it("uses https://www.coral-atelier.be and keeps indexable false", () => {
    assert.equal(BUSINESS.siteUrl, "https://www.coral-atelier.be");
    assert.equal(BUSINESS.indexable, false);
  });

  it("sitemap and robots obey both indexable=false and indexable=true", () => {
    const offRobots = buildRobots(false);
    assert.deepEqual(offRobots.rules, { userAgent: "*", disallow: "/" });
    assert.equal(offRobots.sitemap, undefined);
    assert.deepEqual(buildSitemap(false), []);

    const onRobots = buildRobots(true);
    assert.deepEqual(onRobots.rules, { userAgent: "*", allow: "/" });
    assert.equal(onRobots.sitemap, "https://www.coral-atelier.be/sitemap.xml");

    const buildDate = new Date("2026-12-09T18:00:00Z");
    const entries = buildSitemap(true, buildDate);
    assert.equal(entries.length, PAGE_KEYS.length * 2);

    for (const entry of entries) {
      assert.ok(entry.url.startsWith("https://www.coral-atelier.be"));
      assert.equal(entry.lastModified, buildDate);
      assert.ok(entry.alternates?.languages?.["nl-BE"]);
      assert.ok(entry.alternates?.languages?.["fr-BE"]);
      assert.ok(entry.alternates?.languages?.["x-default"]);
      assert.equal(entry.alternates.languages["x-default"], entry.alternates.languages["nl-BE"]);
    }
  });

  it("generates unique, bounded metadata with canonical, hreflang, OG and twitter card", () => {
    for (const locale of LOCALES) {
      const titles = new Set<string>();
      const descriptions = new Set<string>();

      for (const pageKey of PAGE_KEYS) {
        const meta = pageMetadata(pageKey, locale);
        const title = String(meta.title ?? "");
        const description = String(meta.description ?? "");

        assert.ok(title.length > 0 && title.length <= 60, `${locale}:${pageKey} title length ${title.length}`);
        assert.ok(
          description.length > 0 && description.length <= 155,
          `${locale}:${pageKey} description length ${description.length}`,
        );
        assert.ok(!titles.has(title), `Duplicate title: ${title}`);
        assert.ok(!descriptions.has(description), `Duplicate description: ${description}`);
        titles.add(title);
        descriptions.add(description);

        assert.equal(meta.alternates?.canonical, routePath(pageKey, locale));
        assert.equal(meta.alternates?.languages?.["nl-BE"], routePath(pageKey, "nl"));
        assert.equal(meta.alternates?.languages?.["fr-BE"], routePath(pageKey, "fr"));
        assert.equal(meta.alternates?.languages?.["x-default"], routePath(pageKey, "nl"));
        assert.equal(meta.openGraph?.url, `https://www.coral-atelier.be${routePath(pageKey, locale)}`);
        assert.equal((meta.twitter as { card?: string } | undefined)?.card, "summary_large_image");
        assert.deepEqual(meta.robots, { index: false, follow: false });
      }
    }
  });

  it("outputs HomeAndConstructionBusiness GeoCircle JSON-LD without invented facts", () => {
    const lb = localBusinessSchema();
    assert.equal(lb["@type"], "HomeAndConstructionBusiness");
    assert.equal(lb["@id"], "https://www.coral-atelier.be/#business");
    assert.equal(lb.url, "https://www.coral-atelier.be");
    assert.equal(lb.priceRange, undefined);
    assert.equal(lb.aggregateRating, undefined);
    assert.equal(lb.review, undefined);
    assert.deepEqual(lb.areaServed, {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS_GEO.latitude,
        longitude: BUSINESS_GEO.longitude,
      },
      geoRadius: 20_000,
    });

    const svc = serviceSchema("Microcement", "Desc", "/microcement");
    assert.equal(svc["@type"], "Service");
    assert.equal(svc["@id"], "https://www.coral-atelier.be/microcement#service");
    assert.deepEqual(svc.areaServed, lb.areaServed);

    const crumbs = breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Microcement", path: "/microcement" },
    ]);
    assert.equal(crumbs?.["@type"], "BreadcrumbList");
    assert.equal(crumbs?.itemListElement.length, 2);
    assert.equal(faqSchema([]), null);
  });

  it("keeps NAP consistent across business config, JSON-LD, and messages", () => {
    const lb = localBusinessSchema();
    assert.equal(lb.name, BUSINESS.name);
    assert.equal(lb.telephone, BUSINESS.phone);
    assert.equal(lb.email, BUSINESS.email);

    for (const locale of LOCALES) {
      const m = getMessages(locale);
      assert.ok(m.home.seo.title.includes(BUSINESS.name));
      assert.ok(m.home.seo.title.includes("Merchtem"));
      for (const key of SERVICE_KEYS) {
        assert.ok(m.services[key].seo.title.includes(BUSINESS.name));
      }
    }
  });
});

function walkSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkSourceFiles(full));
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) out.push(full);
  }
  return out;
}

describe("SITE-SEO-2", () => {
  it("no client component imports the messages module, form/flow, or static lenis", () => {
    const srcDir = path.resolve(process.cwd(), "src");
    const files = walkSourceFiles(srcDir);
    const clientFiles = files.filter((file) => {
      const head = fs.readFileSync(file, "utf8").trimStart();
      return head.startsWith('"use client"') || head.startsWith("'use client'");
    });

    assert.ok(clientFiles.length > 0, "Expected at least one client component");

    for (const file of clientFiles) {
      const rel = path.relative(process.cwd(), file);
      const code = fs.readFileSync(file, "utf8");

      assert.doesNotMatch(
        code,
        /from\s+["']@\/content\/messages(?:\/(?:index|nl|fr))?["']/,
        `${rel} must not import @/content/messages`,
      );
      assert.doesNotMatch(
        code,
        /from\s+["']@\/lib\/form\/flow["']/,
        `${rel} must not import @/lib/form/flow`,
      );
      assert.doesNotMatch(
        code,
        /^\s*import\s+(?!type\b).*from\s+["']lenis(?:\/react)?["']/m,
        `${rel} must not statically import lenis`,
      );
    }
  });
});
