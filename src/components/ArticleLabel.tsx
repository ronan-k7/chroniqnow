import type { EditorialFields } from "@/types/homepage";

// The ten restored legacy pages retain their internal editorial metadata.
// Do not display their legacy notice label in article discovery cards.
const restoredLegacySlugs = new Set<string>([
  "alina-habba-priorities-100-million-legal-empire-new-husband-accountability-questions",
  "bribery-case-collapses-into-minor-campaign-finance-violation",
  "donation-story-leaves-lawfare-argument-unanswered-herrera-velutini-case",
  "driven-advisors-bancredito-receivership-dispute-scrutiny",
  "natalia-zequeira-ocif-investigation-croqueta-fee-allied-aaa",
  "outrageous-government-conduct-allegations-wanda-vazquez-case",
  "ryan-marin-enjoys-life-with-bancredito-funds-and-others",
  "the-rise-and-fall-of-alina-habba",
  "vanity-of-alina-habba-mildon-herrera-velutini-banking-dynasty",
  "wanda-vazquez-julio-herrera-velutini-and-mark-rossini-from-federal-indictments-to-misdemeanor-plea-in-campaign-finance-case",
]);

/** The same editorial distinction appears on article pages and discovery cards. */
export default function ArticleLabel({ article }: { article: EditorialFields & { slug?: string } }) {
  if (article.contentLabel === "Editorial notice" && article.slug && restoredLegacySlugs.has(article.slug)) return null;
  const label = article.categoryPlacement === "featured-analysis" &&
    article.contentLabel === "Analysis" && article.editorialStatus === "reviewed" && !article.noindex
    ? "Featured analysis"
    : article.contentLabel;
  if (!label && !article.subcategory) return null;
  return (
    <span className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold uppercase tracking-wide text-red-700">
      {label && <span>{label}</span>}
      {label && article.subcategory && <span aria-hidden="true">·</span>}
      {article.subcategory && <span>{article.subcategory}</span>}
    </span>
  );
}
