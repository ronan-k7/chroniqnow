import Image from "next/image";
import Link from "next/link";
import ArticleLabel from "@/components/ArticleLabel";
import { articleTimestamp } from "@/lib/articleDates";
import { articlePath } from "@/lib/categories";
import type { Article } from "@/types/homepage";

function ArticleDate({ value }: { value: string }) {
  const timestamp = articleTimestamp(value);
  if (!Number.isFinite(timestamp)) return <span>{value}</span>;
  const date = new Date(timestamp);
  return <time dateTime={date.toISOString()}>{date.toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  })}</time>;
}

/** Curated analysis and visible correction notices retain their original URLs. */
export default function CategoryFeatures({ featured, updates }: {
  featured: Article[];
  updates: Article[];
}) {
  if (!featured.length && !updates.length) return null;

  return (
    <div className="my-12 space-y-10 sm:my-16">
      {featured.length > 0 && (
        <section id="featured-analysis" aria-labelledby="featured-analysis-heading" className="scroll-mt-6 border-t-2 border-red-700 pt-6 sm:pt-8">
          <div className="mb-6 max-w-3xl">
            <h2 id="featured-analysis-heading" className="font-serif text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Featured analysis</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">Selected analysis with linked sources and a clearly stated scope. Publication and update dates are shown on each article.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {featured.map((article) => (
              <article key={article.slug} data-article-slug={article.slug} className="flex h-full flex-col overflow-hidden border border-gray-200 bg-white shadow-sm">
                <Link href={articlePath(article)} title={article.title} className="block aspect-[16/9] overflow-hidden bg-gray-100">
                  <Image src={article.image} alt={article.title} width={800} height={450}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                    style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined} />
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <ArticleLabel article={article} />
                  <h3 className="text-xl font-bold leading-snug text-gray-900 sm:text-2xl"><Link href={articlePath(article)} className="hover:text-red-700 hover:underline">{article.title}</Link></h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">{article.shortdescription}</p>
                  <div className="mt-auto pt-5 text-xs leading-relaxed text-gray-500">
                    <p>Published <ArticleDate value={article.date} /></p>
                    {article.dateModified && <p className="mt-1">Updated <ArticleDate value={article.dateModified} /></p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {updates.length > 0 && (
        <section id="editorial-updates" aria-labelledby="editorial-updates-heading" className="scroll-mt-6 border border-gray-200 bg-stone-50 p-5 sm:p-7">
          <h2 id="editorial-updates-heading" className="text-xl font-bold text-gray-900 sm:text-2xl">Editorial updates</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">These pages remain available with correction or review notices. The notices explain what changed and link to relevant coverage where available.</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {updates.map((article) => (
              <li key={article.slug} data-article-slug={article.slug} className="border-l-2 border-gray-300 pl-4">
                <ArticleLabel article={article} />
                <Link href={articlePath(article)} className="text-sm font-semibold leading-relaxed text-gray-900 underline decoration-gray-300 underline-offset-4 hover:text-red-700 hover:decoration-red-700">{article.title}</Link>
                {article.dateModified && <p className="mt-2 text-xs text-gray-500">Updated <ArticleDate value={article.dateModified} /></p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
