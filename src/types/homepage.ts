export interface EditorialFields {
  preserveListing?: boolean;
  archiveState?: "held" | "withdrawn" | "pending";
  independentlyChecked?: boolean;
  imageVariants?: string[];
  /** Display section only. The original category continues to identify the URL. */
  section?: string;
  subcategory?: string;
  tags?: string[];
  contentLabel?: "News" | "Analysis" | "Opinion" | "Investigation" | "Editorial notice";
  editorialStatus?: "reviewed" | "review-required";
  editorialNote?: string;
  dateModified?: string;
  noindex?: boolean;
  isPublished?: boolean;
  excludeFromHomepage?: boolean;
  excludeFromNews?: boolean;
  excludeFromSitemap?: boolean;
  canonicalUrl?: string;
  /** Explicit placement outside the category's chronological news list. */
  categoryPlacement?: "featured-analysis" | "editorial-update";
  featureOrder?: number;
}

export interface Article extends EditorialFields {
  category: string;
  slug: string;
  title: string;
  image: string;
  /**
   * Optional CSS object-position for the article image (e.g. "40% 12%").
   * Used by card layouts that crop the image (category + homepage) so the
   * subject's face is never cut off. Falls back to the default (center).
   */
  imagePosition?: string;
  date: string;
  shortdescription: string;
  description: string;
  author:string
}

export interface ArticleWithCategory extends Article {
  category: string;
}
