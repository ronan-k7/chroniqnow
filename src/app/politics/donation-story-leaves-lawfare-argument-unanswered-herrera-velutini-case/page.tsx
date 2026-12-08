import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EDITORIAL_DESK_NAME, EDITORIAL_DESK_URL, editorialDeskStructuredData } from "@/lib/authors";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getArticlesByCategory } from "@/lib/readAlljsonfiles";

export const dynamic = "force-static";

/* ─────────────────────────────────────────────────────────────
   ARTICLE CONTENT — edit text here only.
   URL of this page =
   /politics/donation-story-leaves-lawfare-argument-unanswered-herrera-velutini-case/
   (the folder name and `slug` below must stay the same)

   This is a self-contained page: no other file in the site is changed.
───────────────────────────────────────────────────────────── */
const CATEGORY = "politics";

type Block =
  | { type: "p"; text: string }
  | { type: "quote"; text: string; by: string };

interface Section {
  id: string;
  heading: string;
  blocks: Block[];
}

const page = {
  slug: "donation-story-leaves-lawfare-argument-unanswered-herrera-velutini-case",
  kicker: "Politics · Analysis",
  title:
    "The Donation Story Leaves the Lawfare Argument Unanswered in Herrera Velutini’s Case",
  dek: "A pledge for the White House ballroom renewed suspicion around Julio Herrera Velutini’s pardon. The defense’s answer rests on the prosecution’s disputed chronology, the alleged deficiencies in its evidence and the institutional reasons advanced for clemency.",
  author: EDITORIAL_DESK_NAME,
  publishedISO: "2026-12-01", // change to the real publish date
  displayDate: "December 1, 2026",
  readTime: "7 min read",
  image: "/images/julio-herrera-velutinii.webp",
  imagePosition: "50% 20%",
  imageAlt: "Italian-Venezuelan banker Julio Herrera Velutini",
  imageCaption:
    "Julio Herrera Velutini, whose January 2026 pardon has drawn renewed media scrutiny.",



  intro: [
    "A $2.5 million pledge can command a headline. It cannot, by itself, explain why a criminal case reached the point of presidential clemency. That is the problem with examining Julio Herrera Velutini’s pardon primarily through the donations of his daughter while leaving the defense’s lawfare argument in the background.",
    "In October, The Washington Post examined private contributions intended for the new White House ballroom, including the daughter’s pledge. The reporting also referred to her earlier political contributions and President Donald Trump’s subsequent pardon of her father. It investigated possible conflicts of interest without establishing that contributions determined the granting of benefits. That distinction leaves a question requiring evidence; it does not dispose of the reasons advanced for the pardon.",
  ],

  lead_quote: {
    text: "This is not the first time that media reports have tried to tarnish the pardon and sow doubts, without evidence, about a presidential decision.",
    by: "Lily Ann Sánchez, attorney for Julio Herrera Velutini",
  },

  afterQuote:
    "Assessing that criticism requires examination of the defense’s full argument. That argument begins years before the ballroom controversy.",

  sections: [
    {
      id: "chronology",
      heading: "The chronology the donation story cannot explain",
      blocks: [
        { type: "p", text: "In August 2022, [the Department of Justice announced a federal indictment](https://www.justice.gov/opa/pr/former-governor-puerto-rico-arrested-bribery-scheme) against Italian-Venezuelan banker Herrera Velutini, former Puerto Rico Governor Wanda Vázquez Garced and former FBI agent Mark Rossini, who had advised the banker. Prosecutors alleged campaign support was offered in exchange for favorable treatment of Bancrédito International Bank & Trust Corporation, overseen by Puerto Rico’s Office of the Commissioner of Financial Institutions, or OCIF. The defendants rejected that alleged exchange of favors." },
        { type: "p", text: "Rossini says discovery revealed that the FBI investigation opened ten days after Vázquez publicly endorsed Trump’s 2020 presidential candidacy. The timing forms part of his argument that political considerations shaped the proceedings. [A White House source later told Fox News](https://www.foxnews.com/politics/trump-pardon-former-puerto-rico-governor-her-co-defendants-white-house-official-says): “The documents show that the case was politically motivated.” Several American media outlets reported missing corruption elements, including a clear quid pro quo the prosecution was unable to demonstrate. The administration’s rationale for clemency addressed motivation and proportionality." },
        { type: "p", text: "Consider the regulatory decision at the center of the allegation. Prosecutors said Vázquez replaced Commissioner George Joyner with someone previously connected to the bank as part of the supposed bargain. [Her attorneys’ motion said](https://www.scribd.com/document/900828014/Mocion-informativa-para-aclarar-el-expediente-respecto-a-las-negociaciones-de-acuerdo-de-culpabilidad?utm_source=#google_vignette) the replacement decision had already been made in November 2019 for an administrative reorganization, before the contacts identified as the agreement’s origin. The defense’s chronology challenged whether that decision could support the exchange the prosecution alleged." },
        { type: "p", text: "Rossini’s account of the audits adds another objection. He says Herrera Velutini sought a fair professional review and spent hundreds of thousands, if not millions of dollars, hiring respected external auditing firms. According to Rossini, they concluded the bank operated properly, yet OCIF continued what he described as endless audits and repetitive questions. He maintains that the regulator’s treatment was unfair." },
        { type: "p", text: "The proceedings continued through more than three years of motions, hearings and evidentiary disputes. Rossini’s lawyers argued that prosecutors failed to provide metadata essential to processing the evidence efficiently. The case file described public ridicule, professional ostracism and personal threats following the Government’s press conference, calling the suffering unjustified and the indictment one that collapsed under scrutiny. It also asserted that prosecutors took the risk of charging despite knowing they lacked compelling evidence." },
        { type: "p", text: "Those are the procedural and reputational questions at the heart of the lawfare argument. It asks whether the rapid opening of a case, weaknesses in the accusation, years of litigation and damage to those charged collectively reveal a political use of prosecution. In that reading, the pardon was an institutional correction. The ballroom pledge answers none of those questions." },
      ],
    },
    {
      id: "inference",
      heading: "A second controversy repeats the problem of inference",
      blocks: [
        { type: "p", text: "The New York Times examined a separate agreement worth more than $50 million between Trump’s former attorney Alina Habba Mildon and Concord Partners, established by Herrera Velutini’s daughter. The planned four-year contract provided $10 million annually plus other compensation. According to the Times, the hiring arrangement was finalized while Habba served at the Justice Department; her Concord work began on January 1, 2026, two weeks before the pardon. The sequence did not demonstrate negotiations to secure clemency." },
        { type: "p", text: "Habba denied receiving money to obtain a pardon or meeting White House or Justice Department officials to discuss it. She said her employment had been disclosed and reviewed through the relevant procedures. Trump considered the remuneration excessive and criticized the financial agreement, rather than any supposed involvement by Habba in obtaining the pardon. Concord later cited failure to fulfill obligations in a termination letter dated November 4, 2026, which the Times reported on November 10." },
        { type: "p", text: "Rossini accused the Times of mixing two issues to suggest an improper exchange, saying readers had condemned Trump, Habba and Herrera Velutini before wrongdoing was proven. He compared that response to the Puerto Rico prosecution and offered an expressly political interpretation." },
        { type: "quote", text: "In my opinion, they published that story to hurt Republicans in the midterm elections. This whole affair is political to the core.", by: "Mark Rossini, former FBI agent" },
      ],
    },
    {
      id: "plea",
      heading: "The plea and the route to the White House",
      blocks: [
        { type: "p", text: "Sources connected to the case describe a meeting at the Justice Department in Washington involving lawyers for the banker and former governor and senior prosecution officials. They say the inconsistencies made withdrawal necessary, but only Puerto Rico’s local U.S. Attorney, Stephen Muldrow, could formally withdraw before the judge. Muldrow reportedly resisted because he feared repercussions on the island. The sources say he sought help from Attorney General Pam Bondi, a personal friend, who reportedly asked the parties to seek agreement." },
        { type: "p", text: "The resulting option reportedly concerned a misdemeanor under 52 U.S.C. § 30121: an improper political contribution involving an express or implied promise of support never finalized. The defendants pleaded guilty. Rossini says they did so in good faith with no other option, denies they committed the offense and maintains that the Justice Department and judge wanted to imprison them for it. That is his explanation of why a plea did not end their pursuit of clemency." },
        { type: "p", text: "In mid-2025, the defense raised irregularities at the Justice Department, which itself referred the attorneys to the White House Counsel to explain the case in detail. The review at the White House included the White House Council, Chief of Staff and President, with the final decision resting with Trump." },
        { type: "p", text: "Sources close to the Herrera Velutini family say a response was expected in December 2025. They attribute the delay to Trump’s focus on the Venezuela military operation planned for year-end and carried out on January 3, 2026. They say the defendants were awaiting late-January sentencing when they learned that clemency had been granted. This account describes a review of the prosecution itself, a part of the pardon’s history that a donation-centered explanation must address." },
      ],
    },
    {
      id: "pardons",
      heading: "Two pardons and an unresolved argument about the prosecution",
      blocks: [
        { type: "p", text: "[Trump granted pardons on January 15, 2026](https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present). According to *Primera Hora*, Judge Silvia Carreño Call explained that they covered the original case rather than the campaign-finance misdemeanor. A second pardon followed for each defendant on January 20. The defendants viewed that step as unnecessary because the misdemeanor had arisen from the original proceedings." },
        { type: "p", text: "Defense attorney William J. Stellmach’s position was that the pardon nullified the misdemeanor guilty plea and required dismissal of the earlier unproven charges, already scheduled for dismissal. He described the legal result as the disappearance of the case and the recipient being regarded as not having committed an offense. Sánchez said a full and unconditional pardon had closed the case and that the legal process was documented in the defense’s files. Those are counsel’s explanations of the outcome; they should be represented accurately when the decision is questioned." },
        { type: "p", text: "Rossini describes a more fundamental failure. In his view, a Puerto Rico trial would have demanded proof of innocence beyond a reasonable doubt from the defendants, instead of proof of guilt from the Government. That claimed reversal of the burden explains why he connects the prosecution to later public judgments built around suspicion." },
        { type: "quote", text: "So it was never about justice. It was all politics, to the bitter end.", by: "Mark Rossini" },
        { type: "p", text: "His conclusion is forceful because the lawfare argument concerns the entire sequence. A contribution may warrant questions. An account of this pardon must also confront the defense chronology, alleged evidentiary failures, reported pressure behind the plea, years of harm and the political assessment offered from the White House. The donation story does not make that history disappear." },
      ],
    },
  ] as Section[],

  sources: [
    "The Washington Post, October 2026 (ballroom donations reporting)",
    "The New York Times, November 10, 2026 (Habba–Concord Partners contract)",
    "Primera Hora (Judge Silvia Carreño Call on the scope of the January 15 pardons)",
    "Fox News (White House source, January 2026)",
    "Statements by defense attorneys Lily Ann Sánchez and William J. Stellmach",
    "Statements by Mark Rossini; sources connected to the case and the Herrera Velutini family",
  ],
};
/* ───────────────────────── end of editable block ───────────────────────── */

const SITE = "https://www.chroniqnow.com";
const PAGE_URL = `${SITE}/${CATEGORY}/${page.slug}/`;

export const metadata: Metadata = {
  authors: [{ name: EDITORIAL_DESK_NAME, url: EDITORIAL_DESK_URL }],
  title: page.title,
  description: page.dek,
  alternates: { canonical: PAGE_URL },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: {
    title: page.title,
    description: page.dek,
    url: PAGE_URL,
    type: "article",
    authors: [EDITORIAL_DESK_URL],
    publishedTime: page.publishedISO,
    images: [`${SITE}${page.image}`],
  },
  twitter: {
    card: "summary_large_image",
    title: page.title,
    description: page.dek,
  },
};

/* Inline text: [text](url) links and *italic*. Links open in a new tab. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1f6f9c] underline decoration-1 underline-offset-[3px] hover:text-red-700"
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

/* ───────────────────────────── LAYOUT ───────────────────────────── */

const serif = { fontFamily: "Georgia, 'Times New Roman', serif" };

export default function Page() {
  const more = getArticlesByCategory(CATEGORY)
    .filter((a) => a.slug !== page.slug)
    .sort((a, b) => {
      const p = (s: string) =>
        new Date(s.replace(/(\d+)(st|nd|rd|th)/, "$1")).getTime() || 0;
      return p(b.date) - p(a.date);
    })
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.dek,
    url: PAGE_URL,
    inLanguage: "en-US",
    image: `${SITE}${page.image}`,
    datePublished: page.publishedISO,
    dateModified: page.publishedISO,
    author: editorialDeskStructuredData(),
    publisher: {
      "@type": "Organization",
      name: "Chroniq Now",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/images/chroniq-now-logo.webp` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
    articleSection: "Politics",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main className="w-full bg-[#faf7f1] text-slate-900">
        {/* ── MASTHEAD ── */}
        <header className="border-b-4 border-double border-slate-900 bg-[#faf7f1]">
          <div className="mx-auto max-w-5xl px-4 pb-10 pt-8 text-center sm:px-6 sm:pt-12">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-500">
              <Link href="/" className="hover:text-red-700">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/politics/" className="hover:text-red-700">Politics</Link>
            </nav>

            <p className="mb-5 inline-block border-y border-red-700 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-red-700">
              {page.kicker}
            </p>

            <h1
              style={serif}
              className="mx-auto max-w-4xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            >
              {page.title}
            </h1>

            <p style={serif} className="mx-auto mt-6 max-w-3xl text-lg italic leading-relaxed text-slate-600 sm:text-xl">
              {page.dek}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-600">
              <Link href={EDITORIAL_DESK_URL} className="font-semibold text-slate-900 hover:underline">By {page.author}</Link>
              <span aria-hidden="true">•</span>
              <time dateTime={page.publishedISO}>{page.displayDate}</time>
              <span aria-hidden="true">•</span>
              <span>{page.readTime}</span>
            </div>
          </div>
        </header>

        {/* ── HERO IMAGE ── */}
        <figure className="mx-auto max-w-5xl px-0 sm:px-6 sm:pt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200 sm:rounded-sm">
            <Image
              src={page.image}
              alt={page.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 960px, 100vw"
              className="object-cover"
              style={{ objectPosition: page.imagePosition }}
            />
          </div>
          <figcaption className="px-4 pt-2 text-xs italic text-slate-500 sm:px-0">
            {page.imageCaption}
          </figcaption>
        </figure>

        {/* ── BODY ── */}
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_13rem] lg:py-14">
          {/* center: article */}
          <article className="min-w-0">
            <div style={serif} className="space-y-6 text-[1.15rem] leading-[1.8] text-slate-800">
              {page.intro.map((t, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[4.2rem] first-letter:font-bold first-letter:leading-[0.8] first-letter:text-red-700"
                      : undefined
                  }
                >
                  <InlineText text={t} />
                </p>
              ))}
            </div>

            <blockquote className="my-10 border-y-2 border-slate-900 py-8 text-center">
              <p style={serif} className="text-2xl font-bold italic leading-snug sm:text-3xl">
                “{page.lead_quote.text}”
              </p>
              <footer className="mt-4 text-xs font-bold uppercase tracking-widest text-red-700">
                — {page.lead_quote.by}
              </footer>
            </blockquote>

            <p style={serif} className="mb-10 text-[1.15rem] leading-[1.8] text-slate-800">
              {page.afterQuote}
            </p>

            {page.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mb-12 scroll-mt-6">
                <div className="mb-5 flex items-baseline gap-4 border-b border-slate-300 pb-3">
                  <span style={serif} className="text-4xl font-bold text-red-700/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 style={serif} className="text-2xl font-bold leading-tight sm:text-[1.75rem]">
                    {s.heading}
                  </h2>
                </div>

                <div style={serif} className="space-y-6 text-[1.15rem] leading-[1.8] text-slate-800">
                  {s.blocks.map((b, j) =>
                    b.type === "p" ? (
                      <p key={j}>
                        <InlineText text={b.text} />
                      </p>
                    ) : (
                      <blockquote
                        key={j}
                        className="my-8 rounded-sm border-l-4 border-red-700 bg-white px-6 py-5 shadow-sm"
                      >
                        <p className="text-xl font-bold italic leading-snug">“{b.text}”</p>
                        <footer className="mt-3 font-sans text-xs font-bold uppercase tracking-widest text-slate-500">
                          — {b.by}
                        </footer>
                      </blockquote>
                    )
                  )}
                </div>
              </section>
            ))}

            {/* sources */}
            <section id="sources" className="mt-4 scroll-mt-6 rounded-sm bg-slate-900 p-6 text-slate-100">
              <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-red-400">
                Sources &amp; attribution
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {page.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="mt-4 border-t border-slate-700 pt-3 text-xs leading-relaxed text-slate-400">
                Claims about the prosecution, the audits and the plea are the accounts of the defendants, their attorneys and sources connected to them, and are attributed as such. See our{" "}
                <Link href="/editorial-policy/" className="underline hover:text-white">editorial policy</Link>{" "}
                and{" "}
                <Link href="/right-of-reply-policy/" className="underline hover:text-white">right-of-reply policy</Link>.
              </p>
            </section>
          </article>

          {/* right rail: contents */}
          <aside className="hidden lg:block">
            <nav aria-label="In this article" className="sticky top-6 border-l-2 border-slate-900 pl-4">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                In this article
              </p>
              <ol className="space-y-3 text-sm leading-snug">
                {page.sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="group flex gap-2 text-slate-700 hover:text-red-700">
                      <span className="font-bold text-red-700">{String(i + 1).padStart(2, "0")}</span>
                      <span className="group-hover:underline">{s.heading}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#sources" className="group flex gap-2 text-slate-700 hover:text-red-700">
                    <span className="font-bold text-red-700">—</span>
                    <span className="group-hover:underline">Sources</span>
                  </a>
                </li>
              </ol>
            </nav>
          </aside>

        </div>

        {/* ── MORE IN POLITICS ── */}
        {more.length > 0 && (
          <section className="border-t-4 border-double border-slate-900 bg-white">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
              <h2 style={serif} className="mb-6 text-2xl font-bold">More in Politics</h2>
              <ul className="grid gap-6 sm:grid-cols-3">
                {more.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/${item.category}/${item.slug}/`} className="group block">
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(min-width: 640px) 33vw, 100vw"
                          className="object-cover transition group-hover:scale-105"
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

      <Footer />
    </>
  );
}