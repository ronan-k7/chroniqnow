"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { SITE_URL, PROTECTED_SLUG, parsePublicationDate, isIndexable, isNewsEligible, articleUrl, sitemapXml, newsSitemapXml, escapeXml, loadArticles, staticPageUrls } = require("./feed-utils.cjs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const now = new Date("2026-12-07T12:00:00Z");
const base = { category: "business", slug: "source-based-report", title: 'Markets & companies <update> "today"', date: "7th December 2026" };

test("publication date parsing preserves date-only precision and rejects invalid dates", () => {
  assert.equal(parsePublicationDate("05th july 2025").value, "2025-07-05");
  assert.equal(parsePublicationDate("7th December 2026").value, "2026-12-07");
  assert.equal(parsePublicationDate("2026-12-07T10:00:00+05:30").value, "2026-12-07T04:30:00.000Z");
  for (const value of ["31st February 2026", "2026-02-30", "2026-12-07T10:00:00", "", undefined]) assert.equal(parsePublicationDate(value), null);
});

test("news sitemap includes only original publication dates in the previous 48 hours", () => {
  assert.equal(isNewsEligible({ ...base, date: "2026-12-05T12:00:00Z" }, now), true);
  assert.equal(isNewsEligible({ ...base, date: "2026-12-05T11:59:59Z" }, now), false);
  assert.equal(isNewsEligible({ ...base, date: "2026-12-07T12:00:01Z" }, now), false);
  assert.equal(isNewsEligible({ ...base, date: "4th December 2026", dateModified: "7th December 2026" }, now), false);
  assert.equal(isNewsEligible({ ...base, excludeFromNews: true }, now), false);
  for (const contentLabel of ["Analysis", "Opinion", "Editorial notice"]) assert.equal(isNewsEligible({ ...base, contentLabel }, now), false);
});

test("editorial and duplicate exclusions apply to sitemaps", () => {
  for (const flags of [{ noindex: true }, { editorialStatus: "review-required" }, { excludeFromSitemap: true }, { isPublished: false }, { canonicalUrl: "/politics/main-story/" }]) {
    assert.equal(isIndexable({ ...base, ...flags }, now), false);
  }
  assert.equal(isIndexable({ ...base, canonicalUrl: articleUrl(base) }, now), true);
});

test("XML escapes source text and news titles use visible title and original date", () => {
  assert.equal(escapeXml("A & B <C>"), "A &amp; B &lt;C&gt;");
  const xml = newsSitemapXml([{ ...base, seoTitle: "Different SEO title" }], now);
  assert.match(xml, /<news:publication_date>2026-12-07<\/news:publication_date>/);
  assert.match(xml, /Markets &amp; companies &lt;update&gt; &quot;today&quot;/);
  assert.doesNotMatch(xml, /Different SEO title/);
  assert.throws(() => newsSitemapXml(Array.from({ length: 1001 }, (_, index) => ({ ...base, slug: `story-${index}` })), now), /1,000/);
  assert.equal((newsSitemapXml([{ ...base, date: "4th December 2026" }], now).match(/<url>/g) || []).length, 0);
});

test("custom article pages cannot bypass the same indexing exclusions", () => {
  const xml = sitemapXml([{ ...base, noindex: true }], new Set([`${SITE_URL}/`, articleUrl(base)]), now);
  assert.doesNotMatch(xml, /source-based-report/);
});

test("actual project sitemap excludes missing and held stories", () => {
  const articles = loadArticles(root);
  const xml = sitemapXml(articles, staticPageUrls(root), now);
  assert.doesNotMatch(xml, /federal-crackdown-puerto-rico-drug-trafficking-ring-busted|usa-turkey-world-cup-2026-2-2-draw/);
  assert.ok(xml.includes(PROTECTED_SLUG));
  assert.doesNotMatch(xml, /kennedy-cancels-preventive-health-panel-meeting|the-rise-and-fall-of-alina-habba/);
});

test("archive dates do not become fresh news", () => {
  const articles = loadArticles(root);
  const today = new Date("2026-12-15T06:00:00Z");
  for (const a of articles) {
    if (a.archiveState) assert.equal(isIndexable(a,today), false);
    if (a.undatedArchive) {
      assert.equal(a.date, "");
      assert.equal(isIndexable(a,today), true);
      assert.equal(isNewsEligible(a,today), false);
    }
  }
});

test("single editorial byline and only active author profile in sitemap", () => {
  const articles = loadArticles(root);
  assert.ok(articles.length > 0);
  assert.ok(articles.every((article) => article.author === "Chroniq Now Editorial Desk"));
  const authorUrls = [...staticPageUrls(root)].filter((url) => url.startsWith(`${SITE_URL}/our-team/`)).sort();
  assert.deepEqual(authorUrls, [`${SITE_URL}/our-team/`, `${SITE_URL}/our-team/chroniq-now-desk/`]);
});

test("the 13 original stories retain their content, section, dates and robots settings", () => {
  const { originalPages } = require("./archive-review.cjs");
  const pages = loadArticles(root, true).filter(a => a.preserveListing);
  assert.equal(pages.length, 13);
  assert.equal(pages.filter(a => a.noindex).length, 10);
  for (const category of ["politics", "puerto-rico"]) {
    const records = require("../src/data/" + category + ".json");
    const selected = pages.filter(a => a.category === category);
    assert.equal(selected.length, category === "politics" ? 5 : 8);
    for (const page of selected) {
      assert.ok(originalPages.has(page.slug));
      const original = records.find(a => a.slug === page.slug);
      const { preserveListing, imageVariants, ...source } = page;
      assert.deepEqual(source, original);
    }
  }
});
