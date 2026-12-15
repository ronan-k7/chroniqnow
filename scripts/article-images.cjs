"use strict";
const path = require("node:path");
const fs = require("node:fs");
const sharp = require("sharp");
const { loadArticles, isIndexable } = require("./feed-utils.cjs");
const root = path.resolve(__dirname, "..");
async function generate() {
  const destination = path.join(root, "out", "article-images");
  fs.mkdirSync(destination, {recursive: true});
  let count = 0;
  const queue = loadArticles(root).filter(a => isIndexable(a) && a.imageVariants);
  async function worker() {
    while (queue.length) {
      const a = queue.pop();
      const source = path.join(root, "public", a.image);
      const heights = [675, 900, 1200];
      for (const [i, url] of a.imageVariants.entries()) {
        await sharp(source).rotate().resize(1200, heights[i], {fit:"cover", position:"centre"})
          .webp({quality:84, effort:1}).toFile(path.join(root, "out", url));
        count++;
      }
    }
  }
  await Promise.all(Array.from({length: 4}, worker));
  console.log("Article image variants generated", count);
}
generate().catch(error => {console.error(error); process.exitCode = 1;});
