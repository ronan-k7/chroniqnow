import type { EditorialFields } from "@/types/homepage";

export const SITE_URL = "https://www.chroniqnow.com";
export const PROTECTED_ROSSINI_SLUG = "mark-rossini-two-pardons-explained-january-15-january-20";

type EditorialArticle = EditorialFields & { slug?: string; category?: string };

export function isProtectedArticle(article: { slug?: string }): boolean {
  return article.slug === PROTECTED_ROSSINI_SLUG;
}

export function absoluteUrl(value: string): string {
  return new URL(value, SITE_URL).href;
}

function hasSelfCanonical(article: EditorialArticle): boolean {
  if (!article.canonicalUrl) return true;
  if (!article.slug || !article.category) return false;
  const ownUrl = `${SITE_URL}/${article.category}/${article.slug}/`;
  try {
    return absoluteUrl(article.canonicalUrl).replace(/\/$/, "") === ownUrl.replace(/\/$/, "");
  } catch {
    return false;
  }
}

export function isPublicListingEligible(article: EditorialArticle): boolean {
  if (article.isPublished === false || article.noindex || article.excludeFromHomepage ||
      article.editorialStatus === "review-required") return false;
  return hasSelfCanonical(article);
}

export function isNewsListingEligible(article: EditorialArticle): boolean {
  return isPublicListingEligible(article) && !article.excludeFromNews &&
    (!article.contentLabel || article.contentLabel === "News" || article.contentLabel === "Investigation");
}

export function isCategoryListingEligible(article: EditorialArticle): boolean {
  return article.isPublished !== false && hasSelfCanonical(article) &&
    (article.preserveListing === true || (!article.noindex && article.editorialStatus !== "review-required"));
}

/** Search and byline archives: everything listed in a category except noindex pages. */
export function isPublicArchiveEligible(article: EditorialArticle): boolean {
  return isCategoryListingEligible(article) && !article.noindex;
}
