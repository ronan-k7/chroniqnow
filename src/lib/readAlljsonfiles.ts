import fs from "fs";
import path from "path";
import { Article } from "@/types/homepage";
import { newestFirst } from "@/lib/articleDates";
import { articleSection } from "@/lib/categories";
import { isCategoryListingEligible, isNewsListingEligible } from "@/lib/editorial";

const dataDir = path.join(process.cwd(), "src", "data");

// read every json files from data folder
export function loadAllArticles(): Article[] {
  const files = fs
    .readdirSync(dataDir)
    .filter((file) => file.endsWith(".json"));

  return files.flatMap((file) => {
    const filePath = path.join(dataDir, file);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const articles: Article[] = JSON.parse(fileContent);
    return articles;
  });
}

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
  return getAllArticles()
    .filter(isCategoryListingEligible)
    .filter((article) => articleSection(article) === section)
    .sort(newestFirst);
}
