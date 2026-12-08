"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { SITE_URL, PROTECTED_SLUG, loadArticles, staticPageUrls, isIndexable, isNewsEligible, articleUrl, sitemapXml, newsSitemapXml, rssXml } = require("./feed-utils.cjs");

const projectRoot = path.resolve(__dirname, "..");
const now = new Date();
const articles = loadArticles(projectRoot);
const editorialDeskName = "Chroniq Now Editorial Desk";
for (const article of articles) {
  if (article.author !== editorialDeskName) {
    throw new Error(`Unexpected byline at ${articleUrl(article)}. Use ${editorialDeskName} or review the author policy before changing it.`);
  }
}
const protectedArticle = articles.find((article) => article.slug === PROTECTED_SLUG);
if (!protectedArticle || !isIndexable(protectedArticle, now) || protectedArticle.category !== "puerto-rico") {
  throw new Error("The protected Rossini article is missing or its indexing/URL settings changed. Review before building.");
}

const files = {
  "sitemap.xml": sitemapXml(articles, staticPageUrls(projectRoot), now),
  "news-sitemap.xml": newsSitemapXml(articles, now),
  "rss.xml": rssXml(articles, now),
};
for (const [name, xml] of Object.entries(files)) {
  fs.writeFileSync(path.join(projectRoot, "public", name), xml);
}

console.log(`Generated sitemap.xml (${articles.filter((article) => isIndexable(article, now)).length} eligible articles plus fixed pages), news-sitemap.xml (${articles.filter((article) => isNewsEligible(article, now)).length} articles from the last 48 hours), and rss.xml.`);
console.log(`Preserved protected URL: ${articleUrl(protectedArticle)}`);
console.log(`Static hosting: regenerate and deploy these XML files at least daily, and whenever articles change. News sitemap: ${SITE_URL}/news-sitemap.xml`);
