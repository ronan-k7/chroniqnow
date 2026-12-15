import { ArchiveNotice, ArchiveHold, holdMetadata } from "@/components/ArchiveNotice";
import { articleTimestamp, newestFirst } from "@/lib/articleDates";
import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LongFormArticlePage, {
  type LongFormArticleData,
} from "@/components/LongFormArticlePage";
import SpotlightArticlePage, {
  type SpotlightArticleData,
} from "@/components/SpotlightArticlePage";
import FeatureStoryPage, {
  type FeatureArticleData,
} from "@/components/FeatureStoryPage";
import CaseFileArticlePage, {
  type CaseFileArticleData,
} from "@/components/CaseFileArticlePage";
import {
  getArticleBySlug,
  getLatestArticles,
  getArticlesByCategory,
  getArticlesBySection,
} from "@/lib/readAlljsonfiles";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Article } from "@/types/homepage";
import { EDITORIAL_DESK_NAME, EDITORIAL_DESK_URL, editorialDeskStructuredData } from "@/lib/authors";
import { articleSection, categoryLabel } from "@/lib/categories";
import { absoluteUrl, isProtectedArticle, isCategoryListingEligible } from "@/lib/editorial";
import EditorialContext from "@/components/EditorialContext";
import NewspaperArticlePage, {
  type NewspaperArticleData,
} from "@/components/NewspaperArticlePage";
import EditorialArticlePage, {
  type EditorialArticleData,
} from "@/components/EditorialArticlePage";
import ArticleLabel from "@/components/ArticleLabel";

/* ─────────────────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────────────────── */

function safeISOString(value: string | undefined | null): string {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(articleTimestamp(value));
  return isNaN(d.getTime()) ? "" : d.toISOString();
}

function capitalize(text: string) {
  return text
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDisplayDate(value: string | undefined | null): string {
  if (!value) return "";
  const d = new Date(articleTimestamp(value));
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** **bold** and [text](url) inside standard-layout paragraphs. */
function StandardInlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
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
              className="text-red-700 underline underline-offset-2"
            >
              {link[1]}
            </a>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   TYPES
───────────────────────────────────────────────────────────────────────────── */

interface DetailPageProps {
  params: Promise<{
    category: string;
    detail: string;
  }>;
}

/* ─────────────────────────────────────────────────────────────────────────────
   METADATA
───────────────────────────────────────────────────────────────────────────── */

function buildMetadata({
  title,
  description,
  image,
  category,
  slug,
  date,
  author,
  article,
}: {
  title: string;
  description: string | undefined;
  image: string;
  category: string;
  slug: string;
  date?: string;
  author?: string;
  article?: Article;
}): Metadata {
  const preserve = isProtectedArticle({ slug });
  const url = !preserve && article?.canonicalUrl ? absoluteUrl(article.canonicalUrl) : `https://www.chroniqnow.com/${category}/${slug}/`;
  const safeDescription = description ?? "Chroniq Now – Global News Hub";
  const capitalized = preserve ? capitalize(category) : categoryLabel(articleSection(article ?? { category }));
  const publishedTime = safeISOString(date);
  const modifiedTime = (article?.dateModified ? safeISOString(article.dateModified) : publishedTime) || undefined;
  const authorUrl = EDITORIAL_DESK_URL;
  const imageUrl = absoluteUrl(image);
  const indexable = (!article?.noindex && article?.editorialStatus !== "review-required" && article?.isPublished !== false);

  return {
    metadataBase: new URL("https://www.chroniqnow.com"),
    title,
    description: safeDescription,
    keywords: [
      `${capitalized.toLowerCase()} news`,
      "breaking news",
      "Chroniq Now",
      ...(author ? [author] : []),
    ],
    authors: [
      { name: EDITORIAL_DESK_NAME, url: authorUrl },
    ],
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": "https://www.chroniqnow.com/rss.xml",
      },
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: "Chroniq Now",
      url,
      title,
      description: safeDescription,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      publishedTime: publishedTime || undefined,
      modifiedTime,
      section: capitalized,
      authors: [authorUrl],
    },
    twitter: {
      card: "summary_large_image",
      site: "@ChroniqNow",
      creator: "@ChroniqNow",
      title,
      description: safeDescription,
      images: [imageUrl],
    },
    robots: {
      index: indexable,
      follow: true,
      googleBot: {
        index: indexable,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { category, detail: slug } = await params;
  const article = getArticleBySlug(slug, category);

  if (!article) {
    return {
      title: "Chroniq Now – Global News Hub",
      description:
        "Chroniq Now delivers breaking news and in-depth analysis on global events.",
      metadataBase: new URL("https://www.chroniqnow.com"),
      robots: { index: false, follow: false },
    };
  }

  if (article.archiveState === "held" || article.archiveState === "withdrawn")
    return holdMetadata(`/${category}/${slug}/`, article.archiveState === "withdrawn");

  // For longform articles, use seoTitle if available
  const title =
    (article as unknown as LongFormArticleData).seoTitle ?? article.title;

  return buildMetadata({
    title,
    description: article.shortdescription,
    image: article.image,
    category,
    slug,
    date: article.date,
    author: article.author,
    article,
  });
}

/* ─────────────────────────────────────────────────────────────────────────────
   STATIC PARAMS
───────────────────────────────────────────────────────────────────────────── */

export async function generateStaticParams() {
  const categories = [
    "business",
    "health",
    "politics",
    "world",
    "science",
    "sports",
    "puerto-rico",
    "technology",
  ];

  const articles = categories.flatMap((cat) => getArticlesByCategory(cat));

  // If an article has its OWN hand-built page at
  // src/app/<category>/<slug>/page.tsx, do NOT also generate it from this
  // template. Both would write the same /<category>/<slug>/index.html on
  // build, and the generic template could overwrite the custom design.
  const hasCustomPage = (category: string, slug: string) =>
    fs.existsSync(
      path.join(process.cwd(), "src", "app", category, slug, "page.tsx")
    );

  return articles
    .filter(
      (article) =>
        typeof article.category === "string" &&
        article.category.trim() !== "" &&
        typeof article.slug === "string" &&
        article.slug.trim() !== "" &&
        !hasCustomPage(article.category, article.slug)
    )
    .map((article) => ({
      category: article.category,
      detail: article.slug,
    }));
}

/* ─────────────────────────────────────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────────────────────────────────────── */

export default async function DetailPage({ params }: DetailPageProps) {
  const { category, detail: slug } = await params;

  const article = getArticleBySlug(slug, category);
  if (!article || article.isPublished === false) return notFound();
  if (article.archiveState === "held" || article.archiveState === "withdrawn")
    return <ArchiveHold path={`/${category}/${slug}/`} withdrawn={article.archiveState === "withdrawn"} />;
  const preserve = isProtectedArticle(article);
  const section = articleSection(article);
  const legacyLayout = [
    "bribery-case-collapses-into-minor-campaign-finance-violation",
    "wanda-vazquez-julio-herrera-velutini-and-mark-rossini-from-federal-indictments-to-misdemeanor-plea-in-campaign-finance-case",
    "ryan-marin-enjoys-life-with-bancredito-funds-and-others",
    "driven-advisors-bancredito-receivership-dispute-scrutiny",
    "natalia-zequeira-ocif-investigation-croqueta-fee-allied-aaa",
    "alina-habba-priorities-100-million-legal-empire-new-husband-accountability-questions",
    "vanity-of-alina-habba-mildon-herrera-velutini-banking-dynasty",
  ].includes(slug);
  const displaySection = legacyLayout ? category : section;
  const displaySectionLabel = legacyLayout ? capitalize(category) : categoryLabel(section);

  const latestArticles = getLatestArticles(10).filter(
  (item) => item.slug !== slug
);
  const categoryArticles = (preserve || legacyLayout) ? getArticlesByCategory(category) : getArticlesBySection(section);

  const moreArticles = categoryArticles
    .filter((item) => item.slug !== slug && isCategoryListingEligible(item))
    .sort(newestFirst)
    .slice(0, 4);

  const articleUrl = `https://www.chroniqnow.com/${category}/${slug}/`;
  const publishedISO = safeISOString(article.date);
  const modifiedISO = (article.dateModified ? safeISOString(article.dateModified) : publishedISO) || undefined;
  const displayDate = formatDisplayDate(article.date);

  /* ── JSON-LD (shared by all layouts) ──────────────────────────────────── */
  const newsArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": !preserve && article.contentLabel && ["Analysis", "Opinion", "Editorial notice"].includes(article.contentLabel) ? "Article" : "NewsArticle",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.shortdescription,
    url: articleUrl,
    inLanguage: "en-US",
    image: article.imageVariants?.length ? article.imageVariants.map(absoluteUrl) : {
      "@type": "ImageObject",
      url: preserve ? article.image : absoluteUrl(article.image),
      width: 1200,
      height: 630,
    },
    datePublished: publishedISO || undefined,
    dateModified: modifiedISO,
    author: editorialDeskStructuredData(),
    publisher: {
      "@type": "Organization",
      "@id": "https://www.chroniqnow.com/#organization",
      name: "Chroniq Now",
      url: "https://www.chroniqnow.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.chroniqnow.com/images/chroniq-now-logo.webp",
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${articleUrl}#webpage`,
    },
    articleSection: preserve ? capitalize(category) : categoryLabel(section),
    ...(!preserve && !legacyLayout && article.contentLabel ? { genre: article.contentLabel } : {}),
    ...(!preserve && article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${articleUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.chroniqnow.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: preserve ? capitalize(category) : categoryLabel(section),
        item: `https://www.chroniqnow.com/${preserve ? category : section}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  /* ── FAQ schema (longform articles only) ─────────────────────────────── */
  const longformData = article as unknown as LongFormArticleData;
  const spotlightData = article as unknown as SpotlightArticleData;
  const featureData = article as unknown as FeatureArticleData;
  const caseFileData = article as unknown as CaseFileArticleData;
  const newspaperData = article as unknown as NewspaperArticleData;
  const editorialData = article as unknown as EditorialArticleData;
  const standardExtras = article as unknown as {
    sections?: { heading?: string; content?: string[] }[];
    sources?: { title: string; url?: string; publisher?: string }[];
  };
  const faqJsonLd =
    longformData.articleType === "longform" && longformData.faq?.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: longformData.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(newsArticleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <Navbar />
      {article.dateModified && (article.date === "" || article.date.slice(0,10) <= "2026-12-15") && <ArchiveNotice undated={!article.date} verified={article.independentlyChecked} modified={article.dateModified} />}
      {!preserve && !legacyLayout && editorialData.articleType !== "editorial" && (
        <EditorialContext article={article.date.slice(0,10) <= "2026-12-15" ? {...article, dateModified: undefined} : article} />
      )}

      {/* ── EDITORIAL layout (series argument piece with source chips) ──── */}
      {editorialData.articleType === "editorial" ? (
        <EditorialArticlePage
          article={editorialData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          latestArticles={latestArticles}
          moreArticles={moreArticles}
        />
      ) : /* ── CASE FILE layout (legal / document-driven explainer) ───────── */
      caseFileData.articleType === "casefile" ? (
        <CaseFileArticlePage
          article={caseFileData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          latestArticles={latestArticles}
          moreArticles={moreArticles}
        />
      ) : /* ── NEWSPAPER layout (masthead / drop cap / numbered chapters) ── */
      newspaperData.articleType === "newspaper" ? (
        <NewspaperArticlePage
          article={newspaperData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          moreArticles={moreArticles}
        />
      ) : /* ── FEATURE layout (magazine / profile design) ─────────────── */
      featureData.articleType === "feature" ? (
        <FeatureStoryPage
          article={featureData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          latestArticles={latestArticles}
          moreArticles={moreArticles}
        />
      ) : /* ── SPOTLIGHT layout ─────────────────────────────────────────── */
      spotlightData.articleType === "spotlight" ? (
        <SpotlightArticlePage
          article={spotlightData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          latestArticles={latestArticles}
          moreArticles={moreArticles}
        />
      ) : /* ── LONGFORM layout ───────────────────────────────────────────── */
      longformData.articleType === "longform" ? (
        <LongFormArticlePage
          article={longformData}
          displayDate={displayDate}
          publishedISO={publishedISO}
          latestArticles={latestArticles}
          moreArticles={moreArticles}
        />
      ) : (
        /* ── STANDARD layout (unchanged) ─────────────────────────────── */
        <main className="w-full px-2 pt-4 pb-6 sm:px-20 sm:pt-4 sm:pb-6">
          <div className="flex flex-col mb-8 gap-2 sm:pt-3">
            <nav
              aria-label="Breadcrumb"
              className="text-sm font-bold text-gray-500 mb-4 lg:mb-0 lg:mr-4"
            >
              <ol className="flex items-center flex-wrap gap-1">
                <li>
                  <Link title="Home" href="/" className="text-red-600 hover:underline">
                    HOME
                  </Link>
                </li>
                <li aria-hidden="true" className="mx-1">»</li>
                <li>
                  <Link
                    title={`${category} news`}
                    href={`/${displaySection}/`}
                    className="text-red-600 hover:underline"
                  >
                    {legacyLayout ? category.replace(/-/g, " ").toUpperCase() : displaySectionLabel.toUpperCase()}
                  </Link>
                </li>
                <li aria-hidden="true" className="mx-1">»</li>
                <li className="text-gray-900 line-clamp-1">{article.title}</li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Link title="go to author page" href={EDITORIAL_DESK_URL}>
                <span className="font-medium text-sm text-gray-600">
                  {article.author}
                </span>
              </Link>
              {displayDate && (
                <time dateTime={publishedISO} className="text-sm text-gray-400">
                  {displayDate}
                </time>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row w-full">
            <article className="w-full lg:w-2/3 lg:pr-8 mb-6 lg:mb-0">
              <h1 className="text-3xl sm:text-4xl font-bold mb-6">
                {article.title}
              </h1>

              <div className="w-full mb-6 overflow-hidden shadow-md">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <p className="text-lg leading-relaxed mb-6 font-bold">
                {article.shortdescription}
              </p>
              {article.description && (
                <p className="text-base leading-relaxed mb-4 whitespace-pre-line">
                  {article.description}
                </p>
              )}
              {standardExtras.sections?.map((section, i) => (
                <section key={section.heading ?? i} className="mb-6">
                  {section.heading && (
                    <h2 className="text-2xl font-bold mb-3">{section.heading}</h2>
                  )}
                  {section.content?.map((para, j) => (
                    <p key={j} className="text-base leading-relaxed mb-4">
                      <StandardInlineText text={para} />
                    </p>
                  ))}
                </section>
              ))}
              {standardExtras.sources && standardExtras.sources.length > 0 && (
                <section aria-label="Sources" className="mt-8 border-t pt-4">
                  <h2 className="text-xl font-semibold mb-3">Sources</h2>
                  <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed">
                    {standardExtras.sources.map((source) => (
                      <li key={source.title}>
                        {source.url ? (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-700 underline underline-offset-2"
                          >
                            {source.title}
                          </a>
                        ) : (
                          source.title
                        )}
                        {source.publisher && (
                          <span className="text-gray-500"> — {source.publisher}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </article>

            <aside className="w-full lg:w-1/3 lg:sticky lg:top-6 self-start">
              <h2 className="text-xl font-semibold mb-4 border-b pb-2">
                Latest News
              </h2>
              <ul className="space-y-4">
                {latestArticles.slice(0, 5).map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/${item.category}/${item.slug}/`}
                      className="flex items-center shadow-sm hover:bg-gray-50 transition"
                    >
                      <div className="w-20 h-20 flex-shrink-0 mr-3 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={80}
                          height={80}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <span className="text-sm font-bold leading-snug">
                        {(!legacyLayout || item.contentLabel !== "Editorial notice") && <ArticleLabel article={item} />}
                        {item.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {moreArticles.length > 0 && (
            <section className="mt-12 w-full pb-3">
              <h2 className="text-2xl font-semibold mb-6">
                More in {displaySectionLabel}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {moreArticles.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/${item.category}/${item.slug}/`}
                      className="block shadow-sm hover:bg-gray-50 transition h-full"
                    >
                      <div className="w-full h-48 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={400}
                          height={250}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="p-4">
                        {(!legacyLayout || item.contentLabel !== "Editorial notice") && <ArticleLabel article={item} />}
                        <h3 className="text-lg font-bold leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      )}

      <Footer />
    </>
  );
}
