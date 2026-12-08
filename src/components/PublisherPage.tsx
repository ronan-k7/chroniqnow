import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { publisher, publisherStructuredData } from "@/lib/publisher";

export function publisherPageMetadata(slug: string, title: string, description: string): Metadata {
  const url = `${publisher.siteUrl}/${slug}/`;
  return {
    title: `${title} | Chroniq Now`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Chroniq Now`, description, url, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} | Chroniq Now`, description },
  };
}

export default function PublisherPage({ slug, title, description, kicker, children }: {
  slug: string;
  title: string;
  description: string;
  kicker: string;
  children: ReactNode;
}) {
  const url = `${publisher.siteUrl}/${slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: title,
        description,
        inLanguage: "en",
        publisher: { "@id": `${publisher.siteUrl}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      publisherStructuredData(),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${publisher.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <header className="px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14 lg:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-600">
            <Link href="/" className="hover:underline">Home</Link><span className="mx-2" aria-hidden="true">/</span><span aria-current="page">{title}</span>
          </nav>
          <span className="inline-flex rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold text-red-800">{kicker}</span>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">{description}</p>
        </div>
      </header>
      <main className="px-4 pb-20 sm:px-6 lg:px-8">
        <article className="mx-auto w-full max-w-6xl space-y-6">{children}</article>
      </main>
      <Footer />
    </div>
  );
}
