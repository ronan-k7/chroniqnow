import Link from "next/link";
import Image from "next/image";
import PublisherPage, { publisherPageMetadata } from "@/components/PublisherPage";
import { authors } from "@/lib/authors";
import { publisher } from "@/lib/publisher";

export const dynamic = "force-static";

const title = "Our editorial desk";
const description = "Learn about the Chroniq Now Editorial Desk, its published work and how to contact the publication about authorship or corrections.";
export const metadata = publisherPageMetadata("our-team", title, description);

export default function OurTeamPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Chroniq Now byline directory",
    url: `${publisher.siteUrl}/our-team/`,
    itemListElement: authors.map((author, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@type": author.type, "@id": `${author.url}#author`, name: author.name, url: author.url },
    })),
  };

  return (
    <PublisherPage slug="our-team" title={title} description={description} kicker="Authors and accountability">
      <p className="text-sm leading-relaxed">The December 15, 2026 archive notices distinguish byline changes from verification of the reporting.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-7">
        <h2 className="text-xl font-bold">About our editorial byline</h2>
        <p className="mt-3 max-w-4xl leading-relaxed text-neutral-700">Chroniq Now uses a single organizational byline across its news and analysis categories. Former individual bylines that could not be substantiated from the available publication records have been consolidated under Chroniq Now Editorial Desk. This change identifies editorial responsibility; it does not establish the original writer’s identity or certify that an article has been independently verified.</p>
        <p className="mt-3 leading-relaxed text-neutral-700">Questions about authorship or an article can be sent to <a href={`mailto:${publisher.contactEmail}`} className="break-words font-medium text-red-800 underline">{publisher.contactEmail}</a>. For factual corrections, use <a href={`mailto:${publisher.correctionsEmail}`} className="break-words font-medium text-red-800 underline">{publisher.correctionsEmail}</a> and include the article URL.</p>
      </section>
      <section aria-label="Editorial desk profile" className="grid gap-5">
        {authors.map((author) => (
          <article key={author.slug} className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              {author.image ? <Image src={author.image} alt={author.name} width={128} height={128} className="h-20 w-20 shrink-0 rounded-xl border border-neutral-200 object-cover sm:h-24 sm:w-24" /> : null}
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-800">{author.type === "Organization" ? "Newsroom byline" : "Contributor byline"}</p>
                <h2 className="mt-2 text-xl font-bold sm:text-2xl"><Link href={`/our-team/${author.slug}/`} className="hover:underline">{author.name}</Link></h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">{author.summary}</p>
                <Link href={`/our-team/${author.slug}/`} className="mt-4 inline-flex rounded-lg bg-red-800 px-4 py-2 text-sm font-semibold text-white hover:bg-red-900">View profile and articles <span className="ml-2" aria-hidden="true">→</span></Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-7">
        <h2 className="text-xl font-bold">Editorial standards</h2>
        <p className="mt-3 leading-relaxed text-neutral-700">Read our <Link href="/editorial-policy/" className="font-medium text-red-800 underline">editorial policy</Link>, <Link href="/source-methodology/" className="font-medium text-red-800 underline">source methodology</Link>, and <Link href="/correction-policy/" className="font-medium text-red-800 underline">correction policy</Link> for the standards used to assess articles and handle reader concerns.</p>
      </section>
    </PublisherPage>
  );
}
