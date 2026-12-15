import { loadArticles } from "../../scripts/feed-utils.cjs";
import { cache } from "react";
import { Article } from "@/types/homepage";
import { newestFirst } from "@/lib/articleDates";
import { articleSection } from "@/lib/categories";
import { isCategoryListingEligible, isNewsListingEligible } from "@/lib/editorial";

export const loadAllArticles = cache((): Article[] => loadArticles(process.cwd(), true));
 
//return all articles across all data files.

export function getAllArticles(): Article[] {
  return loadAllArticles();
}

//return the most recent `limit` articles, sorted by date descending.

export function getLatestArticles(limit = 5): Article[] {
  return getAllArticles()
    .filter(isNewsListingEligible)
    .filter((article) => article.slug !== "wanda-vazquez-julio-herrera-velutini-and-mark-rossini-from-federal-indictments-to-misdemeanor-plea-in-campaign-finance-case")
    .sort(newestFirst)
    .slice(0, limit);
}


//find a single article by its slug.

export function getArticleBySlug(slug: string, category?: string): Article | undefined {
  return getAllArticles().find((article) => article.slug === slug && (!category || article.category === category));
}

//filter articles by category.

export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((article) => article.category === category).sort(newestFirst);
}

/** Section listings may differ from an article's permanent URL category. */
export function getArticlesBySection(section: string): Article[] {
  const list = getAllArticles()
    .filter(isCategoryListingEligible)
    .filter((article) => articleSection(article) === section);
  return section === "politics" || section === "puerto-rico" ? list : list.sort(newestFirst);
}
