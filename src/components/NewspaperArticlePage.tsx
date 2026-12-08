import Image from "next/image";
import Link from "next/link";
import { EDITORIAL_DESK_URL } from "@/lib/authors";
import { articleSection, categoryLabel } from "@/lib/categories";
import type { EditorialFields } from "@/types/homepage";

/* ─────────────────────────────────────────────────────────────────────────────
   NEWSPAPER ARTICLE PAGE
   Used when an article's JSON has  "articleType": "newspaper".

   This is the design that was originally hand-built for
   /politics/donation-story-leaves-lawfare-argument-unanswered-herrera-velutini-case/
   (cream paper background, double-rule masthead, serif headline, drop cap,
   numbered chapters, "In this article" rail, dark sources box). It now reads
   its text from the article JSON like the other designs.

   The route file ( src/app/[category]/[detail]/page.tsx ) renders <Navbar />
   and <Footer /> around this component, so only the page body lives here.

   JSON fields
   ├─ kicker, title, dek, author, date, image, imagePosition, imageCaption
   ├─ intro?      : string[]  paragraphs before the first chapter (drop cap)
   ├─ leadQuote?  : { text, by }   big pull quote after the intro
   ├─ afterQuote? : string          one paragraph under the pull quote
   ├─ sections    : { heading, content: string[] }[]   (numbered 01, 02 …)
   └─ sources?    : { title, url?, publisher? }[]
   Inline text: **bold**  *italic*  [link text](url)
───────────────────────────────────────────────────────────────────────────── */

export interface NewspaperSource {
  title: string;
  url?: string;
  publisher?: string;
}

export interface NewspaperSection {
  heading?: string;
  content?: string[];
}

export interface NewspaperArticleData extends EditorialFields {
  category: string;
  title: string;
  shortdescription: string;
  slug: string;
  date?: string;
  author?: string;
  image: string;
  imagePosition?: string;
  imageCaption?: string;
  articleType: "newspaper";
  dek?: string;
  kicker?: string;
  intro?: string[];
  leadQuote?: { text: string; by: string };
  afterQuote?: string;
  sections?: NewspaperSection[];
  sources?: NewspaperSource[];
}

export interface NewspaperSidebarArticle {
  slug: string;
  category: string;
  title: string;
  image: string;
  imagePosition?: string;
}

interface Props {
  article: NewspaperArticleData;
  displayDate: string;
  publishedISO: string;
  moreArticles: NewspaperSidebarArticle[];
}

const serif = { fontFamily: "Georgia, 'Times New Roman', serif" };

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Supports **bold**, *italic* and [text](url). External links open in a new tab. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = /^https?:\/\//.test(link[2]);
          return (
            <a
              key={i}
              href={link[2]}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="text-[#1f6f9c] underline decoration-1 underline-offset-[3px] hover:text-red-700"
            >
              {link[1]}
            </a>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const DROP_CAP =
  "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.2rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-red-700";

export default function NewspaperArticlePage({
  article,
  displayDate,
  publishedISO,
  moreArticles,
}: Props) {
  const section = articleSection(article);
  const sectionName = categoryLabel(section);
  const sections = (article.sections ?? []).filter((s) => s.heading);
  const intro = article.intro ?? [];
  const sources = article.sources ?? [];

  const words = [
    ...intro,
    article.afterQuote ?? "",
    ...(article.sections ?? []).flatMap((s) => s.content ?? []),
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  const readTime = `${Math.max(1, Math.round(words / 200))} min read`;

  // With no separate intro, the drop cap opens the first chapter instead.
  const dropCapInChapter = intro.length === 0;

  return (
    <main className="w-full bg-[#faf7f1] text-slate-900">
      {/* ── MASTHEAD ── */}
      <header className="border-b-4 border-double border-slate-900 bg-[#faf7f1]">
        <div className="mx-auto max-w-5xl px-4 pb-10 pt-8 text-center sm:px-6 sm:pt-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-500">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href={`/${section}/`} className="hover:text-red-700">{sectionName}</Link>
          </nav>
          {article.kicker && (
            <p className="mb-5 inline-block border-y border-red-700 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-red-700">
              {article.kicker}
            </p>
          )}
          <h1
            style={serif}
            className="mx-auto max-w-4xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            {article.title}
          </h1>
          {article.dek && (
            <p style={serif} className="mx-auto mt-6 max-w-3xl text-lg italic leading-relaxed text-slate-600 sm:text-xl">
              {article.dek}
            </p>
          )}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-600">
            {article.author && <Link href={EDITORIAL_DESK_URL} className="font-semibold text-slate-900 hover:underline">By {article.author}</Link>}
            {article.author && displayDate && <span aria-hidden="true">•</span>}
            {displayDate && <time dateTime={publishedISO}>{displayDate}</time>}
            <span aria-hidden="true">•</span>
            <span>{readTime}</span>
          </div>
        </div>
      </header>

      {/* ── HERO IMAGE ── */}
      <figure className="mx-auto max-w-5xl px-0 sm:px-6 sm:pt-8">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200 sm:rounded-sm">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
            style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined}
          />
        </div>
        {article.imageCaption && (
          <figcaption className="px-4 pt-2 text-xs italic text-slate-500 sm:px-0">
            {article.imageCaption}
          </figcaption>
        )}
      </figure>

      {/* ── BODY ── */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_13rem] lg:py-14">
        <article className="min-w-0">
          {intro.length > 0 && (
            <div style={serif} className="space-y-6 text-[1.15rem] leading-[1.8] text-slate-800">
              {intro.map((t, i) => (
                <p key={i} className={i === 0 ? DROP_CAP : undefined}>
                  <InlineText text={t} />
                </p>
              ))}
            </div>
          )}

          {article.leadQuote && (
            <blockquote className="my-10 border-y-2 border-slate-900 py-8 text-center">
              <p style={serif} className="text-2xl font-bold italic leading-snug sm:text-3xl">
                “{article.leadQuote.text}”
              </p>
              <footer className="mt-4 text-xs font-bold uppercase tracking-widest text-red-700">
                — {article.leadQuote.by}
              </footer>
            </blockquote>
          )}

          {article.afterQuote && (
            <p style={serif} className="mb-10 text-[1.15rem] leading-[1.8] text-slate-800">
              <InlineText text={article.afterQuote} />
            </p>
          )}

          {sections.map((s, i) => (
            <section key={s.heading} id={slugify(s.heading!)} className="mb-12 scroll-mt-6">
              <div className="mb-5 flex items-baseline gap-4 border-b border-slate-300 pb-3">
                <span style={serif} className="text-4xl font-bold text-red-700/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 style={serif} className="text-2xl font-bold leading-tight sm:text-[1.75rem]">
                  {s.heading}
                </h2>
              </div>
              <div style={serif} className="space-y-6 text-[1.15rem] leading-[1.8] text-slate-800">
                {(s.content ?? []).map((t, j) => (
                  <p key={j} className={dropCapInChapter && i === 0 && j === 0 ? DROP_CAP : undefined}>
                    <InlineText text={t} />
                  </p>
                ))}
              </div>
            </section>
          ))}

          {sources.length > 0 && (
            <section id="sources" className="mt-4 scroll-mt-6 rounded-sm bg-slate-900 p-6 text-slate-100">
              <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-red-400">
                Sources &amp; attribution
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {sources.map((s) => (
                  <li key={s.title}>
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-white"
                      >
                        {s.title}
                      </a>
                    ) : (
                      s.title
                    )}
                    {s.publisher && <span className="text-slate-400"> — {s.publisher}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        {/* right rail: contents */}
        <aside className="hidden lg:block">
          <nav aria-label="In this article" className="sticky top-6 border-l-2 border-slate-900 pl-4">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              In this article
            </p>
            <ol className="space-y-3 text-sm leading-snug">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${slugify(s.heading!)}`} className="group flex gap-2 text-slate-700 hover:text-red-700">
                    <span className="font-bold text-red-700">{String(i + 1).padStart(2, "0")}</span>
                    <span className="group-hover:underline">{s.heading}</span>
                  </a>
                </li>
              ))}
              {sources.length > 0 && (
                <li>
                  <a href="#sources" className="group flex gap-2 text-slate-700 hover:text-red-700">
                    <span className="font-bold text-red-700">—</span>
                    <span className="group-hover:underline">Sources</span>
                  </a>
                </li>
              )}
            </ol>
          </nav>
        </aside>
      </div>

      {/* ── MORE IN SECTION ── */}
      {moreArticles.length > 0 && (
        <section className="border-t-4 border-double border-slate-900 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <h2 style={serif} className="mb-6 text-2xl font-bold">More in {sectionName}</h2>
            <ul className="grid gap-6 sm:grid-cols-3">
              {moreArticles.slice(0, 3).map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.category}/${item.slug}/`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover transition group-hover:scale-105"
                        style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                      />
                    </div>
                    <h3 style={serif} className="mt-3 text-lg font-bold leading-snug group-hover:text-red-700">
                      {item.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
