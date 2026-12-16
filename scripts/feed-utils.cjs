"use strict";

const fs = require("node:fs");
const path = require("node:path");

const { applyReview, readReviews, noticeDate } = require("./archive-review.cjs");
const SITE_URL = "https://www.chroniqnow.com";
const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;
const PROTECTED_SLUG = "mark-rossini-two-pardons-explained-january-15-january-20";
const CATEGORY_LABELS = {
  business: "Business & Economy",
  health: "Health",
  politics: "U.S. & Politics",
  world: "World",
  science: "Science",
  sports: "Sports",
  technology: "Technology",
  "puerto-rico": "Puerto Rico",
};

function escapeXml(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function unescapeXml(value) {
  return String(value)
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&");
}

/** Parse stored publication dates without inventing a publication time. */
function parsePublicationDate(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const clean = value.trim().replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, "$1");
  const legacy = clean.match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i);
  let dateOnly = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (legacy) {
    const months = "january february march april may june july august september october november december".split(" ");
    const month = months.indexOf(legacy[2].toLowerCase());
    if (month < 0) return null;
    dateOnly = [clean, legacy[3], String(month + 1), legacy[1]];
  }
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]);
    const day = Number(dateOnly[3]);
    const timestamp = Date.UTC(year, month - 1, day);
    const date = new Date(timestamp);
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return { timestamp, value: date.toISOString().slice(0, 10), dateOnly: true };
  }
  // A precise publication timestamp must include its actual timezone.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.test(clean)) return null;
  const timestamp = Date.parse(clean);
  if (!Number.isFinite(timestamp)) return null;
  const calendarDate = clean.slice(0, 10);
  if (!parsePublicationDate(calendarDate)) return null;
  return { timestamp, value: new Date(timestamp).toISOString(), dateOnly: false };
}

function articleUrl(article) {
  for (const key of ["category", "slug"]) {
    if (typeof article[key] !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article[key])) {
      throw new Error(`Invalid ${key} in article: ${JSON.stringify(article[key])}`);
    }
  }
  if (!Object.hasOwn(CATEGORY_LABELS, article.category)) {
    throw new Error(`Unknown article category: ${article.category}`);
  }
  return `${SITE_URL}/${article.category}/${article.slug}/`;
}

function normalizeUrl(value) {
  const url = new URL(value, SITE_URL);
  url.hash = "";
  url.search = "";
  url.pathname = `${url.pathname.replace(/\/+$/, "")}/`;
  return url.href;
}

function isIndexable(article, now = new Date()) {
  if (article.isPublished === false || article.noindex === true || article.excludeFromSitemap === true || article.editorialStatus === "review-required") return false;
  if (article.robots && (article.robots.index === false || article.robots.googleBot?.index === false)) return false;
  const url = articleUrl(article);
  const canonical = article.canonicalUrl || article.canonical;
  if (canonical && normalizeUrl(canonical) !== url) return false;
  const published = parsePublicationDate(article.datePublished || article.date);
  if (article.undatedArchive) return !published;
  return Boolean(published && published.timestamp <= now.getTime());
}

function isNewsEligible(article, now = new Date()) {
  if (!isIndexable(article, now) || !isNewsContent(article)) return false;
  const publication = parsePublicationDate(article.datePublished || article.date);
  const age = now.getTime() - publication.timestamp;
  return age >= 0 && age <= NEWS_WINDOW_MS;
}

function isNewsContent(article) {
  return !article.undatedArchive && article.excludeFromNews !== true && (!article.contentLabel || article.contentLabel === "News" || article.contentLabel === "Investigation");
}

function newestFirst(a, b) {
  return (parsePublicationDate(b.datePublished || b.date)?.timestamp ?? -Infinity) - (parsePublicationDate(a.datePublished || a.date)?.timestamp ?? -Infinity);
}

function loadArticles(projectRoot, originalOrder = false) {
  const dataDir = path.join(projectRoot, "src", "data");
  const articles = [];
  for (const file of fs.readdirSync(dataDir).sort()) {
    if (!Object.hasOwn(CATEGORY_LABELS, file.replace(/\.json$/, "")) || !file.endsWith(".json")) continue;
    const records = JSON.parse(fs.readFileSync(path.join(dataDir, file), "utf8"));
    if (!Array.isArray(records)) throw new Error(`${file} must contain an article array.`);
    articles.push(...records);
  }
  const seen = new Set();
  for (const article of articles) {
    const url = articleUrl(article);
    if (seen.has(url)) throw new Error(`Duplicate article URL: ${url}`);
    seen.add(url);
    if (!parsePublicationDate(article.datePublished || article.date)) throw new Error(`Missing or invalid original publication date: ${url}`);
  }
  // Preserve relative category order before any unconfirmed dates are hidden.
  if (originalOrder) articles.sort(newestFirst);
  const reviews = readReviews(projectRoot);
  return articles.map(a => {
    const article = applyReview(a, reviews, parsePublicationDate);
    if (isIndexable(article) && /^\/images\/[^/]+$/i.test(a.image)) {
      article.imageVariants = ["16x9","4x3","1x1"].map(ratio =>
        `/article-images/${a.category}-${a.slug}-${ratio}.webp`);
    }
    return article;
  });
}

/** Actual fixed pages plus the eight generated category routes. */
function staticPageUrls(projectRoot) {
  const appRoot = path.join(projectRoot, "src", "app");
  const urls = new Set([`${SITE_URL}/`]);
  function visit(dir, segments = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (entry.name.startsWith("[") || entry.name.startsWith("_") || entry.name.startsWith("@")) continue;
        const nextSegments = entry.name.startsWith("(") ? segments : [...segments, entry.name];
        visit(path.join(dir, entry.name), nextSegments);
      } else if (/^page\.(?:tsx|jsx|ts|js)$/.test(entry.name) && segments.join("/") !== "search") {
        // Only the active organizational author profile is indexable.
        if (segments[0] === "our-team" && segments.length > 1 && segments.join("/") !== "our-team/chroniq-now-desk") continue;
        if (segments.length > 1 && Object.hasOwn(CATEGORY_LABELS, segments[0])) continue;
        urls.add(`${SITE_URL}/${segments.length ? `${segments.join("/")}/` : ""}`);
      }
    }
  }
  visit(appRoot);
  for (const category of Object.keys(CATEGORY_LABELS)) urls.add(`${SITE_URL}/${category}/`);
  return urls;
}

function lastModified(article, now = new Date()) {
  const original = parsePublicationDate(article.datePublished || article.date);
  const modified = parsePublicationDate(article.dateModified || article.updatedAt);
  if (article.undatedArchive) return modified?.value;
  return modified && modified.timestamp >= original.timestamp && modified.timestamp <= now.getTime() ? modified.value : original.value;
}

function sitemapXml(articles, staticUrls, now = new Date()) {
  const byUrl = new Map(articles.map((article) => [articleUrl(article), article]));
  const eligible = articles.filter((article) => isIndexable(article, now)).sort(newestFirst);
  const urls = new Map();
  for (const url of [...staticUrls].sort()) {
    // Hand-built article pages obey the same editorial flags as JSON pages.
    if (byUrl.has(url)) continue;
    const pathname = new URL(url).pathname;
    const isListing = pathname === "/" || Object.hasOwn(CATEGORY_LABELS, pathname.replace(/^\/+|\/+$/g, ""));
    const listingArticles = pathname === "/" ? eligible : eligible.filter((article) => `/${article.section || article.category}/` === pathname);
    const dates = isListing ? listingArticles.map((article) => lastModified(article, now)).sort().reverse() : [];
    const changed = isListing || ["/our-team/", "/our-team/chroniq-now-desk/", "/privacy-policy/", "/terms-and-conditions/", "/editorial-policy/", "/correction-policy/", "/right-of-reply-policy/", "/source-methodology/"].includes(pathname);
    urls.set(url, { url, lastmod: changed && (!dates[0] || dates[0] < noticeDate) ? noticeDate : dates[0] });
  }
  for (const article of eligible) {
    urls.set(articleUrl(article), { url: articleUrl(article), lastmod: lastModified(article, now), article: true });
  }
  const body = [...urls.values()].map((entry) => [
    "  <url>",
    `    <loc>${escapeXml(entry.url)}</loc>`,
    ...(entry.lastmod ? [`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`] : []),
    ...(entry.article ? ["    <changefreq>weekly</changefreq>", "    <priority>0.9</priority>"] : []),
    "  </url>",
  ].join("\n")).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function newsSitemapXml(articles, now = new Date()) {
  const eligible = articles.filter((article) => isNewsEligible(article, now)).sort(newestFirst);
  if (eligible.length > 1000) throw new Error("More than 1,000 recent articles: split the news sitemap before publication.");
  const body = eligible.map((article) => [
    "  <url>",
    `    <loc>${escapeXml(articleUrl(article))}</loc>`,
    "    <news:news>",
    "      <news:publication>",
    "        <news:name>Chroniq Now</news:name>",
    "        <news:language>en</news:language>",
    "      </news:publication>",
    `      <news:publication_date>${escapeXml(parsePublicationDate(article.datePublished || article.date).value)}</news:publication_date>`,
    `      <news:title>${escapeXml(article.title)}</news:title>`,
    "    </news:news>",
    "  </url>",
  ].join("\n")).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${body}\n</urlset>\n`;
}

function plainText(value) {
  return String(value ?? "").replace(/<[^>]*>/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
}

function rssXml(articles, now = new Date()) {
  const eligible = articles.filter((article) => isIndexable(article, now) && isNewsContent(article)).sort(newestFirst).slice(0, 50);
  const body = eligible.map((article) => [
    "    <item>",
    `      <title>${escapeXml(article.title)}</title>`,
    `      <link>${escapeXml(articleUrl(article))}</link>`,
    `      <guid isPermaLink="true">${escapeXml(articleUrl(article))}</guid>`,
    // RSS publication times are optional. Never infer midnight from a calendar day.
    ...(parsePublicationDate(article.datePublished || article.date).dateOnly ? [] :
      [`      <pubDate>${new Date(parsePublicationDate(article.datePublished || article.date).timestamp).toUTCString()}</pubDate>`]),
    `      <description>${escapeXml(plainText(article.shortdescription))}</description>`,
    `      <category>${escapeXml(CATEGORY_LABELS[article.section || article.category] || article.category)}</category>`,
    "    </item>",
  ].join("\n")).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>Chroniq Now</title>\n    <link>${SITE_URL}/</link>\n    <description>News and analysis across business and economy, U.S. politics, world affairs, health, science, sports, technology and Puerto Rico.</description>\n    <language>en-US</language>\n    <lastBuildDate>${now.toUTCString()}</lastBuildDate>\n    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>\n${body}\n  </channel>\n</rss>\n`;
}

module.exports = { SITE_URL, NEWS_WINDOW_MS, PROTECTED_SLUG, CATEGORY_LABELS, escapeXml, unescapeXml, parsePublicationDate, articleUrl, isIndexable, isNewsEligible, loadArticles, staticPageUrls, lastModified, sitemapXml, newsSitemapXml, rssXml };
