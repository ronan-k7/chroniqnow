# Chroniq Now archive review · December 15, 2026

## Installation

Merge these files into the project directory containing package.json. Keep the existing src/data files except for the included sports.json. If you edited sports.json since this snapshot, merge only the Bears–Seahawks article. Keep editorial/ private. Run `npm ci`, `npm run check:feeds` and `npm run build`. Deploy the complete fresh out/ directory, including .htaccess, replacing stale output. Purge old cached HTML, search and feed files.

The Apache 410 rule requires mod_rewrite and an enabled .htaccess file. On another host, configure a permanent 410 response for /politics/kennedy-cancels-preventive-health-panel-meeting/ with and without the final slash. Otherwise visitors get a noindex withdrawal notice. Verify the live response after deployment. Do not block crawling of withdrawn or noindex URLs.

After deployment submit both sitemaps in Search Console. Inspect the team page, desk profile, corrected pages and representative former byline URLs. Request recrawling of updated indexable pages. Check that held URLs expose noindex. Refresh the static news sitemap and deploy regularly to maintain its 48-hour window.

## Reading archive.csv

This is a screening inventory. External URL counts include links in article JSON, not handwritten page templates. Counts alone cannot establish accuracy or prove that anyone reviewed quotations. Run `node scripts/archive-inventory.cjs` to refresh the inventory. Original values remain in the private project for research. October 31 is the registration cutoff supplied in the audit, not a substitute publication date.

- 107 dated articles and 52 undated archive articles follow the standard archive rules. Undated articles stay out of news, RSS and homepage lists.
- 13 selected original articles keep their bodies, dates, templates, labels and category eligibility. Five appear under Politics and eight under Puerto Rico. All 10 original noindex flags remain. Three articles remain indexable. Seven of these 13 have pre-registration dates retained by request, including the indexable Todd Blanche analysis. Their dates remain unverified.
- 62 older articles remain readable by direct URL with noindex because both the recorded date and the lack of linked supporting evidence need review.
- The RFK article remains withdrawn. The other 13 selected pages have no added archive notice. Remove a slug from originalPages in scripts/archive-review.cjs before applying the regular archive workflow to that page.

## Restoring a story

Find the earliest actual public release in deployment logs, CMS history or dated captures. A source's date, event date, upload time and file modification time are insufficient by themselves. Preserve date-only precision if that is all you have. For a source-backed article, set date to the documented first publication date and dateModified to the actual correction date. Use an ISO timestamp with a timezone when available. Keep a visible explanation of substantive corrections. Adding a link alone can remove a pending hold, so check facts and quotes before deploying any such edit.

For a documented human review, use editorial/reviews.json keyed by category/slug. Record the current SHA256 from the refreshed inventory, firstPublished, reviewedAt and modifiedAt with timezones, reviewer, sourceRecord, publicationRecord and originalContribution. Record factsChecked, quotesChecked, bylineChecked and collaborativeBrief as true only when substantiated. Use private evidence identifiers. A change to the article invalidates that review fingerprint. Reviewed desk briefs can display a positive verification notice. There is no blanket certification of the archive.

For sensitive material record provenance, corroboration and replyRecord as well. Keep the actual subject, contact method, questions, sent time, deadline, supporting documents and reply or lack of response in a private outreach log. Identify any supplier, shared commissioning or syndication relationship and disclose it if supported. Remove existing noindex and review-required flags only after clearance. Review custom pages separately because their metadata and text are defined in the page template. Do not publish private outreach records.

## Editorial process

Choose stories on evidence and value to readers. Prioritize Puerto Rico public records, local interviews and explanations of how decisions affect residents. There is no daily category quota. Verify the identity, contribution and relevant experience of specialists before adding any person profile or changing the current desk-only byline check. Do not attribute expertise to the desk without evidence.

The production build creates three centered WebP crops per indexable local article image in out/article-images. Check framing before release. The original social image remains unchanged. Development mode does not generate those production crops.
