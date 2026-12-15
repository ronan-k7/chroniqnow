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

export function ArchiveHold({ path, withdrawn = false }: { path: string; withdrawn?: boolean }) {
  const schema = { "@context": "https://schema.org", "@type": "WebPage",
    url: "https://www.chroniqnow.com" + path, dateModified: "2026-12-15" };
  return <>
    <Navbar />
    <main className="max-w-4xl mx-auto px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
      <h1 className="text-4xl font-bold mb-5">{withdrawn ? "Report withdrawn" : "Article under review"}</h1>
      <p>{withdrawn ? "We withdrew this report because it misstated Robert F. Kennedy Jr.’s role and the timing of a preventive services meeting. We could not substantiate the quotations." : "We have withheld this article pending checks of its publication records and supporting evidence."}</p>
      <a className="underline" href="/">Return to Chroniq Now</a>
    </main>
    <Footer />
  </>;
}
