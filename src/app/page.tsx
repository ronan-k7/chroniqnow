import HomaPage from "@/components/HomaPage";
import { Metadata } from "next";
import { EDITORIAL_DESK_NAME, EDITORIAL_DESK_URL } from "@/lib/authors";

export const metadata: Metadata = {
  title: "Chroniq Now: News, Context & Analysis",
  description:
    "Read news and analysis on business and the economy, U.S. politics, world affairs, health, science, sports, technology and Puerto Rico.",
  authors: [{ name: EDITORIAL_DESK_NAME, url: EDITORIAL_DESK_URL }],
  metadataBase: new URL("https://www.chroniqnow.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Chroniq Now: News, Context & Analysis",
    description:
      "Read news and analysis on business and the economy, U.S. politics, world affairs, health, science, sports, technology and Puerto Rico.",
    url: "https://www.chroniqnow.com/",
    siteName: "Chroniq Now",
    images: [
      {
        url: "/images/chroniq-now-logo.webp",
        width: 512,
        height: 512,
        alt: "Chroniq Now Logo",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chroniq Now: News, Context & Analysis",
    description:
      "Read news and analysis on business and the economy, U.S. politics, world affairs, health, science, sports, technology and Puerto Rico.",
    site: "@ChroniqNow",
    images: ["/images/chroniq-now-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/images/chroniq-now-logo.webp",
    shortcut: "/images/chroniq-now-logo.webp",
    apple: "/images/chroniq-now-logo.webp",
  },
};

export default function Home() {
  const siteTitle = "Chroniq Now: News, Context & Analysis";
  const siteUrl = "https://www.chroniqnow.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Chroniq Now",
        url: siteUrl,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: siteTitle,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        description: metadata.description,
        breadcrumb: { "@id": `${siteUrl}/#breadcrumb` },
        inLanguage: "en-US",
        isAccessibleForFree: "True",
      },
      {
        "@type": "NewsMediaOrganization",
        "@id": `${siteUrl}/#organization`,
        name: "Chroniq Now",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/chroniq-now-logo.webp`,
          width: 512,
          height: 512,
        },
        sameAs: [
          "https://x.com/ChroniqNow",
          "https://www.instagram.com/chroniq.now/",
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
        ],
      },
    ],
  };

  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HomaPage />
    </>
  );
}


