import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EDITORIAL_DESK_URL } from "@/lib/authors";
import { articleSection, categoryLabel as sectionLabel } from "@/lib/categories";
import ArticleLabel from "@/components/ArticleLabel";
import type { Article, EditorialFields } from "@/types/homepage";

/* ─────────────────────────────────────────────────────────────────────────────
   EDITORIAL ARTICLE PAGE
   A sixth detail-page design (next to "standard", "longform", "spotlight",
   "feature", "casefile" and "newspaper").
   Used when an article's JSON has  "articleType": "editorial".

   Built for argument pieces that belong to a numbered series ("Editorial 1 of
   5"): every claim that rests on a document or a report ends with a SOURCE CHIP
   that opens the original in a new tab, and every source is repeated, in full,
   in the "Sources and documents" list at the bottom.

   The route file ( src/app/[category]/[detail]/page.tsx ) renders <Navbar />
   and <Footer /> around this component, so only the page body lives here.

   Layout
   ├─ Series bar      : dark strip with the series name + "Editorial n of N" pips
   ├─ Hero            : wide 16:9 photo, title card overlapping its lower edge
   │                    (label chips, serif headline, dek, byline, source count)
   ├─ At a glance     : 3 cells – the question / the grounds / the caveat
   ├─ Reading column  : serif body, trailing SOURCE CHIPS, dark pull-quote,
   │                    "record in order" stepper (vertical on mobile,
   │                    3 columns from md), conclusion panel          (8/12 lg)
   ├─ Sidebar         : series card, "In this editorial" jump list (lg),
   │                    sticky "Latest News"                           (4/12 lg)
   ├─ Sources         : numbered, fully clickable cards
   └─ More in section : 3:2 cards (1 / 2 / 4 columns)

   JSON fields (all optional unless the route needs them)
   ├─ title, dek, shortdescription, author, date, image, imagePosition,
   │  imageAlt, imageCaption, contentLabel ("Opinion" shows the label + note)
   ├─ series   : { title, part, total, parts?: { part, title, url? }[] }
   ├─ glance   : { label, text }[]                       (up to 3 cells)
   ├─ sections : [{ heading?, content: string[],
   │                pullQuote?: { after, text, by?, note?, url? },
   │                timeline?:  { after, title?, items: { date, text,
   │                              linkLabel?, url? }[] },
   │                conclusionFrom?: number }]
   │   · after / conclusionFrom are 0-based paragraph indexes
   │   · a paragraph that ENDS with [label](url) gets that link rendered as a
   │     source chip; other inline links stay inline
   ├─ sources  : { publisher, title, url, kind?: "news"|"filing"|"record",
   │               note? }[]
   └─ topics   : string[]

   Inline text syntax:  **bold**   *italic*   [link text](https://… or /path/)
───────────────────────────────────────────────────────────────────────────── */

/* ─────────────────────────────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────────────────────────────── */

export interface EditorialSeries {
  title: string;
  /** 1-based position of this piece in the series. */
  part: number;
  total: number;
  /** Optional list of the series' pieces; entries with a url become links. */
  parts?: { part: number; title: string; url?: string }[];
}

export interface EditorialGlanceItem {
  label: string;
  text: string;
}

export interface EditorialPullQuote {
  /** Rendered after the paragraph with this 0-based index. */
  after: number;
  text: string;
  by?: string;
  note?: string;
  url?: string;
}

export interface EditorialTimelineItem {
  date: string;
  text: string;
  linkLabel?: string;
  url?: string;
}

export interface EditorialTimeline {
  /** Rendered after the paragraph with this 0-based index. */
  after: number;
  title?: string;
  items: EditorialTimelineItem[];
}

export interface EditorialSection {
  heading?: string;
  content?: string[];
  pullQuote?: EditorialPullQuote;
  timeline?: EditorialTimeline;
  /** Paragraphs from this 0-based index on are shown in the conclusion panel. */
  conclusionFrom?: number;
}

export interface EditorialSource {
  publisher: string;
  title: string;
  url: string;
  kind?: "news" | "filing" | "record";
  note?: string;
}

export interface EditorialArticleData extends EditorialFields {
  category: string;
  title: string;
  shortdescription: string;
  slug: string;
  date?: string;
  author?: string;
  image: string;
  imagePosition?: string;
  imageAlt?: string;
  imageCaption?: string;
  articleType: "editorial";
  seoTitle?: string;
  dek?: string;
  series?: EditorialSeries;
  glance?: EditorialGlanceItem[];
  sections?: EditorialSection[];
  sources?: EditorialSource[];
  topics?: string[];
}

interface Props {
  article: EditorialArticleData;
  displayDate: string;
  publishedISO: string;
  latestArticles: Article[];
  moreArticles: Article[];
}

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */

const imgPos = (pos?: string) => (pos ? { objectPosition: pos } : undefined);

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600";

const KIND_LABEL: Record<NonNullable<EditorialSource["kind"]>, string> = {
  news: "News report",
  filing: "Court filing",
  record: "Government record",
};

const KIND_STYLE: Record<NonNullable<EditorialSource["kind"]>, string> = {
  news: "bg-slate-100 text-slate-700",
  filing: "bg-amber-100 text-amber-900",
  record: "bg-sky-100 text-sky-900",
};

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_]+/g, "");
}

/** Splits "…sentence. [Label](url)" into the sentence and its trailing link. */
function splitTrailingCite(text: string) {
  const m = text.match(/^([\s\S]*?)\s+\[([^\]]+)\]\(([^)]+)\)\s*$/);
  if (!m) return { body: text, cite: null as null | { label: string; url: string } };
  return { body: m[1], cite: { label: m[2], url: m[3] } };
}

function ExternalIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 3h6v6" />
      <path d="M17 3 9 11" />
      <path d="M15 12v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />
    </svg>
  );
}

const inlineLinkCls = `font-medium text-slate-900 underline decoration-red-600/60 decoration-2 underline-offset-[3px] hover:decoration-red-600 ${focusRing}`;

/** **bold**, *italic* and [text](url) – external links open in a new tab. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={i} className="font-bold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const href = link[2];
          if (href.startsWith("/")) {
            return (
              <Link key={i} href={href} className={inlineLinkCls}>
                {link[1]}
              </Link>
            );
          }
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLinkCls}
            >
              {link[1]}
            </a>
          );
        }

        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SMALL PIECES
───────────────────────────────────────────────────────────────────────────── */

/** Trailing citation – opens the original source in a new tab. */
function SourceChip({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 whitespace-normal rounded-full border border-red-200 bg-red-50 px-3 py-1 align-middle font-sans text-[13px] font-semibold leading-tight text-red-800 no-underline transition hover:border-red-700 hover:bg-red-700 hover:text-white ${focusRing}`}
    >
      <span>{label}</span>
      <ExternalIcon className="h-3 w-3 shrink-0" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Paragraph({
  text,
  lede = false,
}: {
  text: string;
  lede?: boolean;
}) {
  const { body, cite } = splitTrailingCite(text);
  return (
    <p
      className={`mb-6 font-serif leading-[1.8] text-slate-800 ${
        lede
          ? "text-[1.15rem] sm:text-[1.3rem] sm:leading-[1.75]"
          : "text-[1.0625rem] sm:text-[1.1875rem]"
      }`}
    >
      <InlineText text={body} />
      {cite && (
        <>
          {" "}
          <SourceChip label={cite.label} url={cite.url} />
        </>
      )}
    </p>
  );
}

function SeriesPips({
  part,
  total,
  tone,
}: {
  part: number;
  total: number;
  tone: "dark" | "light";
}) {
  return (
    <ol
      className="flex items-center gap-1.5"
      aria-label={`Editorial ${part} of ${total}`}
    >
      {Array.from({ length: total }).map((_, i) => {
        const n = i + 1;
        const cls =
          n === part
            ? "bg-red-500"
            : tone === "dark"
              ? "bg-white/25"
              : "bg-slate-300";
        return <li key={n} aria-hidden="true" className={`h-1.5 w-6 rounded-full sm:w-8 ${cls}`} />;
      })}
    </ol>
  );
}

function PullQuote({ quote }: { quote: EditorialPullQuote }) {
  return (
    <figure className="my-9 bg-slate-900 p-6 text-white sm:my-12 sm:p-10">
      <svg
        viewBox="0 0 48 36"
        aria-hidden="true"
        className="h-8 w-10 text-red-500 sm:h-10 sm:w-12"
        fill="currentColor"
      >
        <path d="M0 36V21.6C0 9.6 6.4 2.2 18 0l2 4.4C13.6 6.2 10.8 9.8 10.4 15H20v21H0Zm28 0V21.6C28 9.6 34.4 2.2 46 0l2 4.4C41.6 6.2 38.8 9.8 38.4 15H48v21H28Z" />
      </svg>
      <blockquote className="mt-4">
        <p className="font-serif text-[1.65rem] font-bold leading-[1.2] tracking-tight sm:text-4xl">
          {quote.text}
        </p>
      </blockquote>
      {(quote.by || quote.note || quote.url) && (
        <figcaption className="mt-6 border-t border-white/20 pt-4 font-sans">
          {quote.by && (
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-300">
              {quote.by}
            </p>
          )}
          {quote.note && (
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {quote.note}
            </p>
          )}
          {quote.url && (
            <a
              href={quote.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-4 inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-slate-900 ${focusRing}`}
            >
              Read the report
              <ExternalIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function RecordStepper({ timeline }: { timeline: EditorialTimeline }) {
  return (
    <section
      id="record"
      aria-label={timeline.title ?? "Timeline"}
      className="my-9 scroll-mt-6 border border-slate-200 bg-slate-50 p-5 font-sans sm:my-12 sm:p-8"
    >
      <h3 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl">
        {timeline.title ?? "Timeline"}
      </h3>
      <ol className="mt-6 md:grid md:grid-cols-3 md:gap-6">
        {timeline.items.map((item, i) => (
          <li
            key={`${item.date}-${i}`}
            className="relative ml-2 border-l-2 border-slate-300 pb-8 pl-6 last:pb-0 md:ml-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-2 md:pt-6"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-[3px] border-slate-50 bg-red-700 ring-1 ring-red-700 md:-top-[9px] md:left-0"
            />
            <p className="text-sm font-bold text-red-700">{item.date}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-800">
              {item.text}
            </p>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1 text-[13px] font-semibold text-red-800 transition hover:border-red-700 hover:bg-red-700 hover:text-white ${focusRing}`}
              >
                {item.linkLabel ?? hostOf(item.url)}
                <ExternalIcon className="h-3 w-3" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

function SourceCard({
  source,
  index,
}: {
  source: EditorialSource;
  index: number;
}) {
  const kind = source.kind ?? "news";
  return (
    <li id={`source-${index + 1}`} className="scroll-mt-6">
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex gap-4 border border-slate-200 bg-white p-4 transition hover:border-slate-900 hover:shadow-md sm:p-5 ${focusRing}`}
      >
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white group-hover:bg-red-700"
        >
          {index + 1}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              className={`rounded-sm px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${KIND_STYLE[kind]}`}
            >
              {KIND_LABEL[kind]}
            </span>
            <span className="text-sm font-semibold text-slate-900">
              {source.publisher}
            </span>
          </span>
          <span className="mt-1.5 block text-[15px] leading-snug text-slate-800 group-hover:text-red-700 sm:text-base">
            {source.title}
          </span>
          {source.note && (
            <span className="mt-1 block text-sm leading-snug text-slate-500">
              {source.note}
            </span>
          )}
          <span className="mt-2 flex items-center gap-1.5 break-all text-xs font-medium text-red-700">
            {hostOf(source.url)}
            <ExternalIcon className="h-3 w-3 shrink-0" />
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </span>
      </a>
    </li>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */

export default function EditorialArticlePage({
  article,
  displayDate,
  publishedISO,
  latestArticles,
  moreArticles,
}: Props) {
  const section = articleSection(article);
  const sectionName = sectionLabel(section);
  const sections = article.sections ?? [];
  const sources = article.sources ?? [];
  const glance = (article.glance ?? []).slice(0, 3);
  const series = article.series;
  const isOpinion = article.contentLabel === "Opinion";

  const words = sections
    .flatMap((s) => s.content ?? [])
    .map(plainText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  const readMinutes = Math.max(1, Math.round(words / 200));

  const hasRecord = sections.some((s) => s.timeline);
  const jump: { id: string; label: string }[] = [];
  if (glance.length) jump.push({ id: "glance", label: "The argument at a glance" });
  jump.push({ id: "editorial", label: "The editorial" });
  if (hasRecord) jump.push({ id: "record", label: "The record, in order" });
  if (sources.length) jump.push({ id: "sources", label: "Sources and documents" });

  return (
    <main className="w-full bg-white text-slate-900">


      {/* ══════════════════════════ HEADER ══════════════════════════ */}
      <header>
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-8 sm:pt-7">
          <nav aria-label="Breadcrumb" className="text-xs font-bold text-slate-500 sm:text-sm">
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-1">
              <li>
                <Link title="Home" href="/" className="text-red-600 hover:underline">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true" className="mx-1">
                »
              </li>
              <li>
                <Link
                  title={`${sectionName} news`}
                  href={`/${section}/`}
                  className="text-red-600 hover:underline"
                >
                  {sectionName.toUpperCase()}
                </Link>
              </li>
              <li aria-hidden="true" className="mx-1">
                »
              </li>
              <li className="w-full truncate text-slate-700 sm:w-auto sm:max-w-md">
                {article.title}
              </li>
            </ol>
          </nav>
        </div>

        {/* Hero photo – full-bleed on phones, inset from sm */}
        <figure className="mx-auto mt-4 max-w-6xl sm:mt-6 sm:px-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200 lg:aspect-[2/1]">
            <Image
              src={article.image}
              alt={article.imageAlt ?? article.title}
              fill
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="object-cover"
              style={imgPos(article.imagePosition ?? "50% 25%")}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/45 to-transparent"
            />
          </div>
          {article.imageCaption && (
            <figcaption className="px-4 pt-2 text-xs leading-snug text-slate-500 sm:px-0">
              {article.imageCaption}
            </figcaption>
          )}
        </figure>

        {/* Title card overlapping the photo */}
        <div className="relative z-10 mx-auto -mt-10 max-w-4xl px-4 sm:-mt-20 sm:px-8">
          <div className="border-t-4 border-red-700 bg-white p-5 shadow-[0_18px_50px_-18px_rgba(15,23,42,0.45)] sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              {article.contentLabel && (
                <span className="bg-red-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                  {article.contentLabel}
                </span>
              )}

            </div>

            <h1 className="mt-4 font-serif text-[1.85rem] font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-[2.6rem] lg:text-[3rem]">
              {article.title}
            </h1>

            {article.dek && (
              <p className="mt-4 font-serif text-lg italic leading-relaxed text-slate-600 sm:text-xl">
                {article.dek}
              </p>
            )}

            {/* stacked rows on phones, one dotted row from sm */}
            <div className="mt-6 flex flex-col gap-1.5 border-t border-slate-200 pt-4 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              {article.author && (
                <Link
                  title="go to author page"
                  href={EDITORIAL_DESK_URL}
                  className="font-semibold text-slate-900 hover:underline"
                >
                  By {article.author}
                </Link>
              )}
              <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                •
              </span>
              <span className="flex items-center gap-3 sm:gap-4">
                {displayDate && <time dateTime={publishedISO}>{displayDate}</time>}
                {displayDate && (
                  <span aria-hidden="true" className="text-slate-300">
                    •
                  </span>
                )}
              </span>
              {sources.length > 0 && (
                <>
                  <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                    •
                  </span>
                  <a
                    href="#sources"
                    className={`font-semibold text-red-700 hover:underline ${focusRing}`}
                  >
                    {sources.length} sources cited
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ══════════════════════════ AT A GLANCE ══════════════════════════ */}
      {glance.length > 0 && (
        <section
          id="glance"
          aria-labelledby="glance-heading"
          className="mx-auto mt-8 max-w-6xl scroll-mt-6 px-4 sm:mt-10 sm:px-8"
        >
          <h2
            id="glance-heading"
            className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500"
          >
            The argument at a glance
          </h2>
          <ol
            className={`grid grid-cols-1 gap-px border border-slate-200 bg-slate-200 ${
              glance.length === 3 ? "md:grid-cols-3" : glance.length === 2 ? "md:grid-cols-2" : ""
            }`}
          >
            {glance.map((item, i) => (
              <li key={item.label} className="bg-white p-5 sm:p-6">
                <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-red-700">
                  <span className="font-serif text-2xl leading-none text-slate-900">
                    {i + 1}
                  </span>
                  {item.label}
                </p>
                <p className="mt-3 font-serif text-base leading-relaxed text-slate-800 sm:text-[1.0625rem]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* ══════════════════════ BODY + SIDEBAR ══════════════════════ */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-14">
        {/* ── Reading column ── */}
        <article id="editorial" className="min-w-0 scroll-mt-6 lg:col-span-8">
          {sections.map((sec, si) => {
            const paragraphs = sec.content ?? [];
            const conclusionAt =
              typeof sec.conclusionFrom === "number" ? sec.conclusionFrom : paragraphs.length;
            const nodes: ReactNode[] = [];
            const conclusion: ReactNode[] = [];

            paragraphs.forEach((text, pi) => {
              const node = <Paragraph key={`p-${si}-${pi}`} text={text} lede={si === 0 && pi === 0} />;
              if (pi >= conclusionAt) conclusion.push(node);
              else nodes.push(node);

              if (sec.pullQuote && sec.pullQuote.after === pi) {
                nodes.push(<PullQuote key={`q-${si}`} quote={sec.pullQuote} />);
              }
              if (sec.timeline && sec.timeline.after === pi) {
                nodes.push(<RecordStepper key={`t-${si}`} timeline={sec.timeline} />);
              }
            });

            return (
              <section key={`s-${si}`}>
                {sec.heading && (
                  <h2 className="mb-4 mt-10 font-serif text-2xl font-bold leading-snug text-slate-900 sm:text-[1.75rem]">
                    {sec.heading}
                  </h2>
                )}
                {nodes}
                {conclusion.length > 0 && (
                  <aside
                    aria-label="Conclusion"
                    className="mt-10 border-t-4 border-red-700 bg-slate-50 p-5 sm:p-8"
                  >
                    <p className="mb-4 flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-red-700">
                      <svg
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 17V3" />
                        <path d="M5 4h10l-2.5 3.5L15 11H5" />
                      </svg>
                      Conclusion
                    </p>
                    {conclusion}
                  </aside>
                )}
              </section>
            );
          })}

          {isOpinion && (
            <p className="mt-8 border-l-4 border-slate-900 bg-slate-100 p-4 font-sans text-sm leading-relaxed text-slate-700">
              <strong className="text-slate-900">About this editorial.</strong> It states a
              position of the Chroniq Now Editorial Desk and is separate from our news
              reporting. See our{" "}
              <Link href="/editorial-policy/" className="font-semibold text-red-700 underline underline-offset-2">
                editorial policy
              </Link>{" "}
              and{" "}
              <Link href="/right-of-reply-policy/" className="font-semibold text-red-700 underline underline-offset-2">
                right-of-reply policy
              </Link>
              .
            </p>
          )}

          {article.topics && article.topics.length > 0 && (
            <section aria-label="Topics" className="mt-8 font-sans">
              <ul className="flex flex-wrap gap-2">
                {article.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 sm:text-sm"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {sources.length > 0 && (
            <section
              id="sources"
              aria-labelledby="sources-heading"
              className="mt-12 scroll-mt-6 border-t-2 border-slate-900 pt-6 font-sans"
            >
              <h2
                id="sources-heading"
                className="font-serif text-2xl font-bold text-slate-900 sm:text-[1.75rem]"
              >
                Sources and documents
              </h2>
              <ol className="mt-5 space-y-3">
                {sources.map((src, i) => (
                  <SourceCard key={src.url} source={src} index={i} />
                ))}
              </ol>
            </section>
          )}
        </article>

        {/* ── Sidebar ── */}
        <aside className="min-w-0 lg:col-span-4">
          {series && (
            <section
              aria-label="Series"
              className="mb-8 border border-slate-200 border-t-4 border-t-slate-900 bg-slate-50 p-5"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
                The series
              </p>
              <p className="mt-2 font-serif text-lg font-bold leading-snug text-slate-900">
                {series.title}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <SeriesPips part={series.part} total={series.total} tone="light" />
                <span className="text-xs font-semibold text-slate-600">
                  {series.part} of {series.total}
                </span>
              </div>
              {series.parts && series.parts.length > 0 && (
                <ol className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                  {series.parts.map((p) => (
                    <li key={p.part} className="flex gap-2.5">
                      <span className="font-bold text-red-700">{p.part}</span>
                      {p.url && p.part !== series.part ? (
                        <Link href={p.url} className="text-slate-800 hover:text-red-700 hover:underline">
                          {p.title}
                        </Link>
                      ) : (
                        <span className={p.part === series.part ? "font-semibold text-slate-900" : "text-slate-500"}>
                          {p.title}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {jump.length > 1 && (
            <nav
              aria-label="In this editorial"
              className="mb-8 hidden border-l-2 border-slate-900 pl-4 lg:block"
            >
              <p className="text-sm font-bold text-slate-900">In this editorial</p>
              <ul className="mt-3 space-y-2">
                {jump.map((j) => (
                  <li key={j.id}>
                    <a
                      href={`#${j.id}`}
                      className={`text-sm leading-snug text-slate-600 hover:text-red-700 hover:underline ${focusRing}`}
                    >
                      {j.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="lg:sticky lg:top-6">
            <h2 className="border-b-2 border-slate-900 pb-2 text-xl font-bold text-slate-900">
              Latest News
            </h2>
            <ul className="mt-4 space-y-4">
              {latestArticles.slice(0, 5).map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.category}/${item.slug}/`} className="group flex items-center gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden bg-slate-200 sm:h-20 sm:w-20">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                        style={imgPos(item.imagePosition)}
                      />
                    </div>
                    <span className="text-sm font-bold leading-snug text-slate-900 group-hover:text-red-700">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* ══════════════════════ MORE IN SECTION ══════════════════════ */}
      {moreArticles.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
            <h2 className="mb-6 font-serif text-2xl font-bold text-slate-900">
              More in {sectionName}
            </h2>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {moreArticles.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${item.category}/${item.slug}/`}
                    className="group block h-full bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="aspect-[3/2] w-full overflow-hidden bg-slate-200">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={400}
                        height={267}
                        className="h-full w-full object-cover"
                        style={imgPos(item.imagePosition)}
                      />
                    </div>
                    <div className="p-4">
                      <ArticleLabel article={item} />
                      <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-red-700">
                        {item.title}
                      </h3>
                    </div>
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
