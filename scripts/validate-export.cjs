"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { SITE_URL, PROTECTED_SLUG, unescapeXml, parsePublicationDate, NEWS_WINDOW_MS, loadArticles, articleUrl, isIndexable, isNewsEligible } = require("./feed-utils.cjs");

const projectRoot = path.resolve(__dirname, "..");
const outDir = path.join(projectRoot, "out");
const articles = loadArticles(projectRoot);
const byUrl = new Map(articles.map((article) => [articleUrl(article), article]));
const now = new Date();
const errors = [];

function requireFile(relative) {
  const target = path.join(outDir, relative);
  if (!fs.existsSync(target)) throw new Error(`Missing static export file: ${relative}. Run npm run build.`);
  return fs.readFileSync(target, "utf8");
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((match) => unescapeXml(match[1]));
}

function checkPage(url, origin) {
  let parsed;
  try { parsed = new URL(url); } catch { errors.push(`${origin}: invalid URL ${url}`); return; }
  if (parsed.origin !== SITE_URL || !parsed.pathname.endsWith("/") || parsed.search || parsed.hash) {
    errors.push(`${origin}: noncanonical URL ${url}`);
    return;
  }
  const file = path.join(outDir, decodeURIComponent(parsed.pathname), "index.html");
  if (!fs.existsSync(file)) {
    errors.push(`${origin}: no exported page for ${url}`);
    return;
  }
  const html = fs.readFileSync(file, "utf8");
  const tags = html.match(/<meta\s+[^>]*>/gi) || [];
  if (tags.some((tag) => /name=["'](?:robots|googlebot)["']/i.test(tag) && /content=["'][^"']*\bnoindex\b/i.test(tag))) {
    errors.push(`${origin}: URL is marked noindex: ${url}`);
  }
  const canonicalTag = (html.match(/<link\s+[^>]*>/gi) || []).find((tag) => /rel=["']canonical["']/i.test(tag));
  const canonicalHref = canonicalTag?.match(/href=["']([^"']+)["']/i)?.[1];
  if (canonicalHref) {
    try {
      const canonical = new URL(unescapeXml(canonicalHref), SITE_URL);
      const canonicalPath = `${canonical.pathname.replace(/\/+$/, "")}/`;
      if (canonical.origin !== SITE_URL || canonicalPath !== parsed.pathname || canonical.search || canonical.hash) {
        errors.push(`${origin}: page canonical points elsewhere: ${url} -> ${canonical.href}`);
      }
    } catch {
      errors.push(`${origin}: invalid page canonical: ${url}`);
    }
  }
  const article = byUrl.get(url);
  if (article && !isIndexable(article, now)) errors.push(`${origin}: excluded article is listed: ${url}`);
}

const sitemap = requireFile("sitemap.xml");
const sitemapUrls = extractLocs(sitemap);
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push("sitemap.xml contains duplicate URLs.");
for (const url of sitemapUrls) checkPage(url, "sitemap.xml");
const protectedUrl = `${SITE_URL}/puerto-rico/${PROTECTED_SLUG}/`;
if (!sitemapUrls.includes(protectedUrl)) errors.push("Protected Rossini URL is missing from sitemap.xml.");

const news = requireFile("news-sitemap.xml");
if (!news.includes('xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"')) errors.push("News namespace is missing.");
const entries = [...news.matchAll(/<url>([\s\S]*?)<\/url>/g)];
if (entries.length > 1000) errors.push("News sitemap exceeds 1,000 entries.");
for (const [, entry] of entries) {
  const url = extractLocs(entry)[0];
  checkPage(url, "news-sitemap.xml");
  const article = byUrl.get(url);
  if (!article || !isNewsEligible(article, now)) errors.push(`news-sitemap.xml: ineligible article ${url}`);
  const date = entry.match(/<news:publication_date>([^<]+)<\/news:publication_date>/)?.[1];
  const parsed = parsePublicationDate(date);
  if (!parsed || now.getTime() - parsed.timestamp < 0 || now.getTime() - parsed.timestamp > NEWS_WINDOW_MS) errors.push(`news-sitemap.xml: date outside 48-hour window: ${url}`);
  if (article && parsed?.value !== parsePublicationDate(article.datePublished || article.date)?.value) errors.push(`news-sitemap.xml: publication date changed: ${url}`);
  if (!/<news:name>Chroniq Now<\/news:name>/.test(entry) || !/<news:language>en<\/news:language>/.test(entry) || !/<news:title>[^<]+<\/news:title>/.test(entry)) errors.push(`news-sitemap.xml: required publication/title data missing: ${url}`);
}
const rss = requireFile("rss.xml");
for (const [, encoded] of rss.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g)) checkPage(unescapeXml(encoded), "rss.xml");
const robots = requireFile("robots.txt");
for (const name of ["sitemap.xml", "news-sitemap.xml"]) {
  if (!robots.includes(`Sitemap: ${SITE_URL}/${name}`)) errors.push(`robots.txt is missing ${name}.`);
}
if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Export checks passed: ${sitemapUrls.length} sitemap URLs resolve to generated, indexable pages; ${entries.length} news entries meet the 48-hour rule; RSS and robots.txt are consistent.`);
}
