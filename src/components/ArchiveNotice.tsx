import type { Metadata } from "next";
import Navbar from "./Navbar";
import Footer from "./Footer";

export function holdMetadata(path: string, withdrawn = false): Metadata {
  return {
    title: withdrawn ? "Report withdrawn" : "Article under review",
    description: "Publication and sourcing notice from the Chroniq Now Editorial Desk.",
    alternates: { canonical: path },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export function ArchiveNotice({ verified, modified, undated }: { verified?: boolean; modified: string; undated?: boolean }) {
  return <aside className="mx-auto my-5 max-w-4xl border-l-4 border-red-800 bg-stone-50 p-5 text-sm leading-relaxed">
    <strong>Authorship notice · December 15, 2026</strong>
    <p>Chroniq Now replaced unsupported individual bylines across its archive with the Editorial Desk credit. The desk takes editorial responsibility. The credit alone does not identify the original writer.</p>
    {undated && <p>The recorded date predates this website. We have removed it until the first publication date can be confirmed.</p>}
    <p>{verified ? "A human reviewer checked the facts and quotations against sources." : "This byline update did not include an independent recheck of every fact and quotation."}</p>
    <p>Page updated <time dateTime={modified}>{modified.slice(0,10)}</time> · <a className="underline" href="/correction-policy/">Report an error</a></p>
  </aside>;
}

export function ArchiveHold({ path, withdrawn = false }: { path: string; withdrawn?: boolean }) {
  const schema = { "@context": "https://schema.org", "@type": "WebPage",
    url: "https://www.chroniqnow.com" + path, dateModified: "2026-12-15" };
  return <>
    <Navbar />
    <main className="max-w-4xl mx-auto px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <h1 className="text-4xl font-bold mb-5">{withdrawn ? "Report withdrawn" : "Article under review"}</h1>
      <p>{withdrawn ? "We withdrew this report because it misstated Robert F. Kennedy Jr.’s role and the timing of a preventive services meeting. We could not substantiate the quotations." : "We have withheld this article pending checks of its publication records and supporting evidence."}</p>
      <ArchiveNotice modified="2026-12-15" />
      <a className="underline" href="/">Return to Chroniq Now</a>
    </main>
    <Footer />
  </>;
}
