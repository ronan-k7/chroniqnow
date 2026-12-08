"use strict";

// Assign the organizational byline only. No random/round-robin personal names.
// Run: node add-authors.js --dry    (preview missing/legacy desk bylines)
// Run: node add-authors.js          (fill missing/legacy desk bylines)
// Other named bylines require manual verification; do not overwrite them blindly.
const fs = require("node:fs");
const path = require("node:path");
const NAME = "Chroniq Now Editorial Desk";
const args = process.argv.slice(2);
if (args.some((arg) => arg !== "--dry")) {
  console.error("Only --dry is supported. Random or forced personal byline assignment is disabled.");
  process.exit(1);
}
const dry = args.includes("--dry");
const dataDir = path.join(__dirname, "src", "data");
const files = fs.readdirSync(dataDir).filter((file) => file.endsWith(".json")).sort();
let updated = 0;
let needsReview = 0;
for (const file of files) {
  const filePath = path.join(dataDir, file);
  const raw = fs.readFileSync(filePath, "utf8");
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) throw new Error(`${file} must contain an article array.`);
  let count = 0;
  for (const article of data) {
    if (article.author === NAME) continue;
    if (!article.author || article.author === "Chroniq Now Desk") {
      article.author = NAME;
      count++;
    } else {
      console.warn(`Review existing named byline manually: ${file} / ${article.slug}`);
      needsReview++;
    }
  }
  if (count && !dry) {
    fs.writeFileSync(`${filePath}.bak.${new Date().toISOString().replace(/[:.]/g, "-")}`, raw, "utf8");
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  }
  updated += count;
}
console.log(`${dry ? "Would update" : "Updated"} ${updated} bylines; ${needsReview} need manual review.`);
if (needsReview) process.exitCode = 1;
