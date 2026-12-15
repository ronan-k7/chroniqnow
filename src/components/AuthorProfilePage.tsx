import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleLabel from "@/components/ArticleLabel";
import { getAuthorBySlug, getAuthorProfile } from "@/lib/authors";
import { publisher } from "@/lib/publisher";
import { getAllArticles } from "@/lib/readAlljsonfiles";
import { newestFirst } from "@/lib/articleDates";
import { isPublicArchiveEligible } from "@/lib/editorial";
import { categoryLabel, articleSection } from "@/lib/categories";
import { notFound } from "next/navigation";

export function authorProfileMetadata(slug: string): Metadata {
  const author = getAuthorBySlug(slug);
  if (!author) return { title: "Author not found | Chroniq Now", robots: { index: false } };
  const title = `${author.name} | Chroniq Now`;
  return {
    title,
    description: author.summary,
    alternates: { canonical: author.url },
    openGraph: { title, description: author.summary, url: author.url, type: author.type === "Person" ? "profile" : "website" },
    twitter: { card: "summary_large_image", title, description: author.summary },
  };
}

export default function AuthorProfilePage({ slug }: { slug: string }) {
  const author = getAuthorBySlug(slug);
  if (!author) notFound();
  const articles = getAllArticles()
    .filter((article) => getAuthorProfile(article.author)?.slug === author.slug && isPublicArchiveEligible(article))
    .sort(newestFirst);
  const sections = [...new Set(articles.map((article) => articleSection(article)))];
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": author.url,
    url: author.url,
    name: `${author.name} | Chroniq Now`,
    description: author.summary,
    inLanguage: "en",
    mainEntity: {
      "@type": author.type,
      "@id": `${author.url}#author`,
      name: author.name,
      url: author.url,
      description: author.biography ?? author.summary,
      ...(author.image ? { image: new URL(author.image, publisher.siteUrl).href } : {}),
      ...(author.professionalProfiles.length ? { sameAs: author.professionalProfiles.map((profile) => profile.url) } : {}),
    },
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <header className="px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-600">
            <Link href="/" className="hover:underline">Home</Link><span className="mx-2" aria-hidden="true">/</span><Link href="/our-team/" className="hover:underline">Our team</Link><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{author.name}</span>
          </nav>
          <div className="flex items-start gap-4 sm:gap-6">
            {author.image ? <Image src={author.image} alt={author.name} width={192} height={192} priority className="h-24 w-24 shrink-0 rounded-2xl border border-neutral-200 object-cover sm:h-32 sm:w-32" /> : null}
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-800">{author.type === "Organization" ? "Newsroom byline" : "Byline profile"}</p>
              <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{author.name}</h1>
              <p className="mt-3 text-sm">See our <a className="underline" href="/our-team/">December 15, 2026 authorship notice</a> for details of the archive review.</p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">{author.summary}</p>
            </div>
          </div>
        </div>
      </header>
      <main className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-6xl space-y-10">
          <section aria-labelledby="background" className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-8">
            <h2 id="background" className="text-xl font-bold sm:text-2xl">Background and accountability</h2>
            {author.type === "Person" ? (
              <>
                <p className="mt-4 leading-relaxed text-neutral-700">{author.biography ?? "A verified biography, relevant qualifications and professional profile links have not yet been published for this byline. The article archive below records work credited on this website; it does not establish professional or subject-matter credentials."}</p>
                {author.qualifications.length > 0 ? <ul className="mt-4 list-disc space-y-2 pl-6">{author.qualifications.map((qualification) => <li key={qualification}>{qualification}</li>)}</ul> : null}
                {author.professionalProfiles.length > 0 ? <div className="mt-4 flex flex-wrap gap-4">{author.professionalProfiles.map((profile) => <a key={profile.url} href={profile.url} target="_blank" rel="noopener noreferrer" className="font-medium text-red-800 underline">{profile.label}</a>)}</div> : null}
                {author.previousWork.length > 0 ? <div className="mt-4"><h3 className="font-semibold">Previous published work</h3><ul className="mt-2 list-disc space-y-2 pl-6">{author.previousWork.map((work) => <li key={work.url}><a href={work.url} target="_blank" rel="noopener noreferrer" className="text-red-800 underline">{work.label}</a></li>)}</ul></div> : null}
              </>
            ) : <p className="mt-4 leading-relaxed text-neutral-700">The publication is responsible for articles carrying this organizational byline. Earlier individual bylines that could not be substantiated from the available publication records have been consolidated here. This does not establish the identity of the original writer, imply specialist credentials, or certify that every article has completed editorial review.</p>}
            {sections.length > 0 ? <p className="mt-4 text-sm leading-relaxed text-neutral-700"><strong>Sections represented in this archive:</strong> {sections.map((section) => categoryLabel(section)).join(", ")}.</p> : null}
            <p className="mt-4 leading-relaxed text-neutral-700">For questions about an article, email <a href={`mailto:${publisher.contactEmail}`} className="break-words font-medium text-red-800 underline">{publisher.contactEmail}</a> and include its title and URL. Send factual corrections to <a href={`mailto:${publisher.correctionsEmail}`} className="break-words font-medium text-red-800 underline">{publisher.correctionsEmail}</a>.</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm"><Link href="/editorial-policy/" className="font-medium text-red-800 underline">Editorial standards</Link><Link href="/source-methodology/" className="font-medium text-red-800 underline">Source methodology</Link><Link href="/right-of-reply-policy/" className="font-medium text-red-800 underline">Right of reply</Link></div>
          </section>
          <section aria-labelledby="article-archive">
            <h2 id="article-archive" className="text-2xl font-bold tracking-tight sm:text-3xl">Published work</h2>
            <p className="mt-2 text-neutral-600">Articles credited to {author.name}, with the most recent publication dates first.</p>
            {articles.length === 0 ? <p className="mt-6 rounded-xl border border-neutral-200 p-5 text-neutral-700">No articles are currently available in this public archive.</p> : <div className="mt-6 grid gap-5 md:grid-cols-2">{articles.map((article) => (
              <article key={`${article.category}/${article.slug}`} className="rounded-2xl border border-neutral-200 p-5 sm:p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-800">{categoryLabel(articleSection(article))}</p>
                <ArticleLabel article={article} />
                <h3 className="mt-3 text-xl font-semibold leading-snug"><Link href={`/${article.category}/${article.slug}/`} className="hover:underline">{article.title}</Link></h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">{article.shortdescription}</p>
                <p className="mt-4 text-xs text-neutral-500">{article.date ? `Published ${article.date}` : "Archive · publication date unconfirmed"}</p>
              </article>
            ))}</div>}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
