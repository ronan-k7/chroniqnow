"use client";

import { useState } from "react";
import Link from "next/link";
import ArticleLabel from "@/components/ArticleLabel";
import { articlePath } from "@/lib/categories";
import type { Article } from "@/types/homepage";

/** Topic navigation within the existing Business section; no new category URLs. */
export default function SectionTopics({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const topics = ["Economy", "Markets", "Companies"];
  const filtered = selected ? articles.filter((article) => article.subcategory === selected) : [];
  return (
    <section className="mb-8 border-y border-gray-200 py-4" aria-label="Business topics">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm font-semibold">Browse by topic</span>
        {[null, ...topics].map((topic) => (
          <button key={topic ?? "all"} type="button" aria-pressed={selected === topic}
            onClick={() => setSelected(topic)}
            className={`rounded-full border px-4 py-2 text-sm transition ${selected === topic ? "border-red-700 bg-red-700 text-white" : "border-gray-300 text-gray-700 hover:border-red-700"}`}>
            {topic ?? "All stories"}
          </button>
        ))}
      </div>
      {selected && (
        <div className="mt-4" aria-live="polite">
          <h2 className="mb-3 text-lg font-semibold">{selected}</h2>
          {filtered.length ? <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => <li key={article.slug} className="border-l-2 border-red-200 pl-3">
              <ArticleLabel article={article} />
              <Link href={articlePath(article)} className="text-sm font-semibold leading-snug hover:text-red-700 hover:underline">{article.title}</Link>
              <p className="mt-1 text-xs text-gray-500">{article.date}</p>
            </li>)}
          </ul> : <p className="text-sm text-gray-600">No articles in this topic yet.</p>}
        </div>
      )}
    </section>
  );
}
