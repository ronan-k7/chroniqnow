# Sitemaps and static publishing

This project keeps its existing Next.js static export. The XML files are generated from the article records and the actual page routes; article dates are never replaced by the build date.

## Build and deploy

Run `npm run build` as usual, then deploy the generated `out/` directory. The build regenerates `public/sitemap.xml`, `public/news-sitemap.xml` and `public/rss.xml` before Next.js exports the pages. After export, it verifies that every listed URL has a generated HTML page, is not marked `noindex` and does not point to a different canonical URL.

`npm run sitemaps` refreshes the XML files in `public/` without rebuilding pages. Deploy all three refreshed XML files to the website root together. This command alone does not copy them into an old `out/` directory or publish them to the live website. Prefer a full build whenever article content, flags or routes change.

Because the site is static, an XML file does not change after deployment by itself. Schedule regeneration **and deployment at least once daily**, as well as whenever new stories are published. A full build is the safest scheduled task. For a precise rolling 48-hour window, regenerate and deploy hourly. Without this scheduled publishing step, older entries will remain in the deployed news sitemap until the next deployment.

Submit `https://www.chroniqnow.com/sitemap.xml` and `https://www.chroniqnow.com/news-sitemap.xml` in Google Search Console. Both are declared in `robots.txt`.

## Rules

- Regular sitemap URLs come from actual article records, the eight existing category routes and fixed pages. Search results are omitted.
- `noindex: true`, `editorialStatus: "review-required"`, `excludeFromSitemap: true`, `isPublished: false` and a canonical URL pointing to a different page exclude an article from all feeds.
- `excludeFromNews: true` and the labels `Analysis`, `Opinion` or `Editorial notice` exclude an article from the news sitemap and RSS. It can remain in the regular sitemap if it is indexable. This matches the distinction used by the site's Latest News lists.
- News entries use the original `datePublished` or `date`, never `dateModified`, and must fall within the preceding 48 hours. Future dates are excluded. Stored date-only values stay date-only in the XML; no exact publication time is invented.
- Regular sitemap `lastmod` uses a valid `dateModified` only when it is no earlier than publication and no later than the current time. Otherwise, it uses the stored publication date. Fixed pages have no guessed modification dates.
- More than 1,000 eligible news stories stops generation so that the sitemap can be split properly. Empty news sitemaps are allowed when no eligible stories were published in the last two days.
- Existing category paths remain unchanged. A separate `section` value can affect display labels without changing article URLs.
- All URLs follow the same exclusion flags. The December 15 archive notices use their own modification date. Undated archive entries may appear in the regular sitemap only.

## Checks

`npm run check:feeds` tests date parsing, 48-hour boundaries, future-date handling, editorial exclusions, XML escaping, the 1,000-entry ceiling and archive exclusions. `npm run check:export` checks a completed `out/` directory without rebuilding it.

The two URLs identified in the audit, plus one additional stale sports URL found during the source check, have no source article in this archive and are therefore removed from the generated sitemap. No unrelated redirect or invented replacement article is created:

- `/puerto-rico/federal-crackdown-puerto-rico-drug-trafficking-ring-busted/`
- `/sports/usa-turkey-world-cup-2026-2-2-draw/`
- `/sports/us-advances-world-cup-round-32-win-australia/`

## References

- [Google: News sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap)
- [Google: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

These files help crawlers discover the correct URLs. They do not verify article claims or guarantee indexing or ranking.
