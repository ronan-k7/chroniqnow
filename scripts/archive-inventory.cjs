"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { parsePublicationDate, articleUrl, loadArticles } = require("./feed-utils.cjs");
const { sensitive, fingerprint } = require("./archive-review.cjs");
const root = path.resolve(__dirname, "..");
const states = new Map(loadArticles(root).map(a => [articleUrl(a), a.preserveListing ? (a.noindex ? "original category listing - noindex" : "original category listing - indexable") : a.reviewReason || (a.undatedArchive ? "listed without publication date" : "listed")]));
const dir = path.join(root,"src","data");
const rows = [["URL","Stored day","Earlier than registration","Previously noindex","External URLs in JSON","Sensitive material","Disposition","SHA256"]];
for (const file of fs.readdirSync(dir).sort().filter(f=>f.endsWith(".json"))) {
  for (const a of JSON.parse(fs.readFileSync(path.join(dir,file),"utf8"))) {
    const date = parsePublicationDate(a.datePublished || a.date).value;
    const links = new Set((JSON.stringify(a).match(/https?:\/\/[^\s")]+/g)||[]).filter(url => !url.includes("chroniqnow.com")));
    rows.push([articleUrl(a), date, date < "2026-10-31", !!a.noindex, links.size, sensitive(a), states.get(articleUrl(a)), fingerprint(a)]);
  }
}
fs.writeFileSync(path.join(root,"editorial","archive.csv"),rows.map(row=>row.join(",")).join("\n")+"\n");
