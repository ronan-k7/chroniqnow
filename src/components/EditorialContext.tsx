import Link from "next/link";
import ArticleLabel from "@/components/ArticleLabel";
import { articleTimestamp } from "@/lib/articleDates";
import type { EditorialFields } from "@/types/homepage";

export default function EditorialContext({ article }: { article: EditorialFields & { date?: string } }) {
  if (!article.contentLabel && !article.editorialNote && !article.subcategory && !article.dateModified) return null;
  const modified = articleTimestamp(article.dateModified);
  return (
    <section aria-label="Article context" className="mx-2 mt-4 border-l-4 border-red-700 bg-stone-50 px-4 py-3 sm:mx-20">
      <ArticleLabel article={article} />
      {article.editorialNote && <p className="max-w-5xl text-sm leading-relaxed text-gray-700">{article.editorialNote}</p>}
      {Number.isFinite(modified) && modified !== articleTimestamp(article.date) && (
        <p className="mt-2 text-xs text-gray-600">Updated <time dateTime={article.dateModified}>{new Date(modified).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>
      )}
      {article.editorialNote && <Link href="/right-of-reply-policy/" className="mt-2 inline-block text-xs font-medium text-red-700 underline underline-offset-2">Corrections and right of reply</Link>}
    </section>
  );
}
