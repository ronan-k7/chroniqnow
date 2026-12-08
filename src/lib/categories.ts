/** Display labels are independent of established URL paths. */
export const categories = [
  { slug: "business", label: "Business & Economy" },
  { slug: "health", label: "Health" },
  { slug: "politics", label: "U.S. & Politics" },
  { slug: "world", label: "World" },
  { slug: "science", label: "Science" },
  { slug: "sports", label: "Sports" },
  { slug: "technology", label: "Technology" },
  { slug: "puerto-rico", label: "Puerto Rico" },
] as const;

export function categoryLabel(slug: string): string {
  return categories.find((category) => category.slug === slug)?.label ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function articleSection(article: { category: string; section?: string }): string {
  return article.section ?? article.category;
}

export function articlePath(article: { category: string; slug: string }): string {
  return `/${article.category}/${article.slug}/`;
}
