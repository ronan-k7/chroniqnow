"use strict";
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const noticeDate = "2026-12-15";
const withdrawn = "kennedy-cancels-preventive-health-panel-meeting";
const custom = new Set([
  "donation-story-leaves-lawfare-argument-unanswered-herrera-velutini-case",
  "the-rise-and-fall-of-alina-habba",
  "outrageous-government-conduct-allegations-wanda-vazquez-case",
]);
const fingerprint = a => createHash("sha256").update(JSON.stringify(a)).digest("hex");
// Pin holds to the disputed reports, not every story mentioning the same people.
const disputed = new Set([
  ...custom,
  "vanity-of-alina-habba-mildon-herrera-velutini-banking-dynasty",
  "wanda-vazquez-julio-herrera-velutini-and-mark-rossini-from-federal-indictments-to-misdemeanor-plea-in-campaign-finance-case",
  "bribery-case-collapses-into-minor-campaign-finance-violation",
  "alina-habba-priorities-100-million-legal-empire-new-husband-accountability-questions",
  "natalia-zequeira-ocif-investigation-croqueta-fee-allied-aaa",
  "driven-advisors-bancredito-receivership-dispute-scrutiny",
  "ryan-marin-enjoys-life-with-bancredito-funds-and-others",
]);
// Preserve existing public articles and category placement independently of robots directives.
const originalPages = new Set([
  ...disputed,
  "anuel-aa-pardon-revives-case-for-clemency-against-lawfare",
  "mark-rossini-two-pardons-explained-january-15-january-20",
  "todd-blanche-bancredito-denial-puerto-rico-visit",
]);
const sensitive = a => disputed.has(a.slug) || a.requiresRightOfReply === true;
const recorded = value => typeof value === "string" && value.trim().length > 0;
function applyReview(a, reviews, parse, now = Date.now()) {
  const key = a.category + "/" + a.slug;
  const r = reviews[key];
  if (originalPages.has(a.slug) && ["politics", "puerto-rico"].includes(a.category)) {
    return { ...a, preserveListing: true };
  }
  const original = parse(a.datePublished || a.date);
  const special = sensitive(a) || custom.has(a.slug);
  const removed = a.slug === withdrawn;
  const published = parse(r?.firstPublished);
  const checked = parse(r?.reviewedAt);
  const changed = parse(r?.modifiedAt || r?.reviewedAt);
  const approved = !removed && !custom.has(a.slug) && a.editorialStatus !== "review-required" &&
    !a.noindex && !a.excludeFromSitemap && a.isPublished !== false &&
    a.robots?.index !== false && a.robots?.googleBot?.index !== false &&
    r?.sha256 === fingerprint(a) && r.factsChecked === true && r.quotesChecked === true &&
    r.bylineChecked === true && r.collaborativeBrief === true &&
    [r.reviewer, r.sourceRecord, r.publicationRecord, r.originalContribution].every(recorded) &&
    (!special || [r.provenance, r.corroboration, r.replyRecord].every(recorded)) &&
    published && !published.dateOnly && published.timestamp >= Date.parse("2026-10-31") &&
    checked && !checked.dateOnly && checked.timestamp <= now &&
    changed && !changed.dateOnly && changed.timestamp >= published.timestamp &&
    changed.timestamp >= Date.parse(noticeDate) && changed.timestamp <= now;
  if (approved) return { ...a, date: published.value, datePublished: published.value,
    dateModified: changed.value, editorialStatus: "reviewed", independentlyChecked: true };
  const legacy = original && original.value < "2026-10-31";
  const linked = /https?:\/\/(?!([^/]+\.)?chroniqnow\.com\/)/i.test(JSON.stringify([a.sections, a.description, a.internalLinks, a.sources]));
  const reason = removed ? "withdrawn" : special ? "sensitive" :
    a.noindex || a.editorialStatus === "review-required" ? "existing hold" :
    !original || original.timestamp > now ? "invalid or future date" :
    legacy && !linked ? "pre-registration date and no supporting links" : null;
  if (reason) return { ...a, noindex: true, excludeFromHomepage: true, excludeFromNews: true,
    excludeFromSitemap: true, editorialStatus: "review-required", date: "", datePublished: "",
    dateModified: noticeDate, independentlyChecked: false, reviewReason: reason,
    archiveState: removed ? "withdrawn" : reason === "pre-registration date and no supporting links" ? "pending" : "held" };
  const modified = parse(a.dateModified);
  const dateModified = modified && modified.timestamp <= now && modified.timestamp >= Date.parse(noticeDate) &&
    modified.timestamp >= original.timestamp ? modified.value :
    original.timestamp <= Date.parse(noticeDate) ? noticeDate : original.value;
  return { ...a, dateModified, independentlyChecked: false,
    ...(legacy ? { date: "", datePublished: "", undatedArchive: true, excludeFromNews: true,
      excludeFromHomepage: true } : {date: original.value, datePublished: original.value}) };
}
function readReviews(root) {
  return JSON.parse(fs.readFileSync(path.join(root,"editorial","reviews.json"),"utf8"));
}
module.exports = { applyReview, readReviews, fingerprint, sensitive, noticeDate, withdrawn, custom, originalPages };
