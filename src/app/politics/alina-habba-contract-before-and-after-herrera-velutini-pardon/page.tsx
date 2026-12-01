import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LongFormArticlePage, {
  type LongFormArticleData,
} from "@/components/LongFormArticlePage";
import {
  getLatestArticles,
  getArticlesByCategory,
} from "@/lib/readAlljsonfiles";

export const dynamic = "force-static";

/* ─────────────────────────────────────────────────────────────
   ARTICLE CONTENT — edit text here only.
   URL of this page = /politics/alina-habba-contract-before-and-after-herrera-velutini-pardon/
   (the folder name and `slug` below must stay the same)
───────────────────────────────────────────────────────────── */
const CATEGORY = "politics";

const page = {
  slug: "alina-habba-contract-before-and-after-herrera-velutini-pardon",
  title: "Alina Habba’s Contract Before and After Herrera Velutini’s Pardon",
  seoTitle: "Alina Habba’s Concord Partners Contract and the Herrera Velutini Pardon",
  dek: "Alina Habba began work for a company established by the banker’s daughter two weeks before the pardon. The New York Times traced the employment arrangement, and Habba denied receiving money to secure clemency.",
  author: "Jennifer Albright", // change to the real author name
  publishedISO: "2026-12-01", // change to the real publish date
  displayDate: "December 01, 2026",
  // Photo already on the site. To use another one, save it in /public/images/
  image: "/images/vanity-of-alina-habba-mildon-herrera-velutini-one.webp",

  glance: [
    {
      label: "Subject",
      value:
        "Alina Habba’s contract with Concord Partners and the timing of Julio Herrera Velutini’s pardon",
    },
    {
      label: "Company",
      value: "Concord Partners, established by the daughter of banker Julio Herrera Velutini",
    },
    {
      label: "Contract",
      value:
        "More than $50 million over four years, including $10 million in annual remuneration plus other compensation",
    },
    { label: "Start date", value: "January 1, 2026" },
    { label: "Pardon", value: "January 15, 2026, two weeks after Habba began work" },
    {
      label: "Habba’s position",
      value: "She categorically denied receiving money to secure a pardon",
    },
    {
      label: "Not established",
      value: "That there had been a negotiation to obtain clemency",
    },
    {
      label: "Termination",
      value: "Letter dated November 4, 2026, reported by the Times on November 10",
    },
  ],

  paragraphs: [
    "On January 1, 2026, Alina Habba Mildon began working for Concord Partners, a company established by the daughter of banker Julio Herrera Velutini. The New York Times reported that the hiring arrangement had already been finalized while Habba, a former attorney for President Donald Trump, was still serving at the Department of Justice.",
    "The professional services contract was valued at more than $50 million and was intended to last four years. It provided for annual remuneration of $10 million in addition to other compensation.",
    "On January 15, two weeks after Habba began work, Trump granted a presidential pardon to Herrera Velutini. Former Puerto Rico Governor Wanda Vázquez Garced and former FBI agent Mark Rossini, the banker’s former adviser, also received pardons.",
    "The Times drew a connection between the contract and the pardon. The timing it presented did not establish that there had been a negotiation to obtain clemency. Habba categorically denied receiving money to secure a pardon. She said she had never met with White House or Justice Department officials to discuss the matter and that her employment relationship had been disclosed and reviewed under the relevant procedures.",
    "Trump himself publicly questioned the contract. His objection concerned the agreed remuneration, which he considered excessive. Days later, Concord Partners notified Habba in a letter dated November 4, 2026, that it was terminating the agreement for failure to fulfill her obligations, the Times reported on November 10.",
  ],

  // Columns: point | status | basis. Statuses starting with ✓ show green,
  // ⚠ amber, ✗ red, ? blue; anything else is grey.
  evidence: {
    headers: ["Point", "Status", "Basis in the reporting"],
    rows: [
      [
        "Habba began working for Concord Partners on January 1, 2026",
        "Reported",
        "New York Times reporting",
      ],
      [
        "The hiring arrangement was finalized while she was still at the Department of Justice",
        "Reported",
        "New York Times reporting",
      ],
      [
        "The contract was valued at more than $50 million over four years, with $10 million in annual remuneration",
        "Reported",
        "New York Times reporting",
      ],
      [
        "Herrera Velutini was pardoned on January 15, 2026",
        "✓ Confirmed",
        "Department of Justice list of presidential clemency grants",
      ],
      [
        "The contract was part of a negotiation to obtain clemency",
        "✗ Not established",
        "The timing presented by the Times did not show a negotiation",
      ],
      [
        "Habba received money to secure a pardon",
        "⚠ Denied by Habba",
        "She says she never met White House or Justice Department officials to discuss it",
      ],
      [
        "Trump’s public criticism of the contract",
        "Limited to the pay",
        "He questioned the agreed remuneration, which he considered excessive",
      ],
      [
        "Concord Partners terminated the agreement",
        "Reported",
        "Letter dated November 4, 2026; reported by the Times on November 10",
      ],
    ],
  },

  faq: [
    {
      question: "When did Alina Habba begin working for Concord Partners?",
      answer:
        "On January 1, 2026, two weeks before President Trump pardoned Julio Herrera Velutini on January 15.",
    },
    {
      question: "How much was the Concord Partners contract worth?",
      answer:
        "The New York Times reported a professional services contract valued at more than $50 million over four years, with $10 million in annual remuneration plus other compensation.",
    },
    {
      question: "Did the reporting show that Habba was paid for a pardon?",
      answer:
        "No. The timing presented by the Times did not establish that there had been a negotiation to obtain clemency. Habba categorically denied receiving money to secure a pardon.",
    },
    {
      question: "What happened to the contract?",
      answer:
        "Concord Partners notified Habba in a letter dated November 4, 2026, that it was terminating the agreement for failure to fulfill her obligations, the Times reported on November 10.",
    },
  ],

  // Shown as the "Related Coverage" list at the end of the article.
  links: [
    {
      text: "The New York Times: the Habba contract and the pardon (November 10, 2026)",
      url: "https://www.nytimes.com/2026/11/10/us/politics/alina-habba-fired-pardon.html",
    },
    {
      text: "U.S. Department of Justice: official list of presidential clemency grants",
      url: "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present",
    },
  ],
};
/* ───────────────────────── end of editable block ───────────────────────── */

const SITE = "https://www.chroniqnow.com";
const PAGE_URL = `${SITE}/${CATEGORY}/${page.slug}/`;

export const metadata: Metadata = {
  title: page.title,
  description: page.dek,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: page.title,
    description: page.dek,
    url: PAGE_URL,
    type: "article",
    publishedTime: page.publishedISO,
    images: [`${SITE}${page.image}`],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.dek,
  },
};

function toTime(value: string) {
  const t = new Date(value.replace(/(\d+)(st|nd|rd|th)/, "$1")).getTime();
  return isNaN(t) ? 0 : t;
}

export default function HabbaContractPage() {
  const latestArticles = getLatestArticles(10).filter(
    (item) => item.slug !== page.slug
  );
  const moreArticles = getArticlesByCategory(CATEGORY)
    .filter((item) => item.slug !== page.slug)
    .sort((a, b) => toTime(b.date) - toTime(a.date))
    .slice(0, 4);

  const article: LongFormArticleData = {
    category: CATEGORY,
    slug: page.slug,
    title: page.title,
    shortdescription: page.dek,
    dek: page.dek,
    seoTitle: page.seoTitle,
    image: page.image,
    author: page.author,
    date: page.displayDate,
    articleType: "longform",
    glance: page.glance,
    sections: [{ content: page.paragraphs }],
    evidenceTable: page.evidence,
    faq: page.faq,
    internalLinks: page.links,
  };

  const newsArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${PAGE_URL}#article`,
    headline: page.title,
    description: page.dek,
    url: PAGE_URL,
    inLanguage: "en-US",
    image: {
      "@type": "ImageObject",
      url: `${SITE}${page.image}`,
      width: 1200,
      height: 630,
    },
    datePublished: page.publishedISO,
    dateModified: page.publishedISO,
    author: { "@type": "Person", name: page.author, url: `${SITE}/our-team` },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Chroniq Now",
      url: SITE,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/images/chroniq-now-logo.webp`,
        width: 512,
        height: 512,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${PAGE_URL}#webpage` },
    articleSection: "Politics",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Politics", item: `${SITE}/${CATEGORY}/` },
      { "@type": "ListItem", position: 3, name: page.title, item: PAGE_URL },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {[newsArticleJsonLd, breadcrumbJsonLd, faqJsonLd].map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      <Navbar />
      <LongFormArticlePage
        article={article}
        displayDate={page.displayDate}
        publishedISO={page.publishedISO}
        latestArticles={latestArticles}
        moreArticles={moreArticles}
      />
      <Footer />
    </>
  );
}