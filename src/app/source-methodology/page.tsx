import Link from "next/link";
import PublisherPage, { publisherPageMetadata } from "@/components/PublisherPage";
import { publisher } from "@/lib/publisher";

export const dynamic = "force-static";
const title = "Our source methodology";
const description = "The sourcing and verification standards for Chroniq Now articles: primary records, clear attribution, evidence limits, expert review and a fair opportunity to respond.";
export const metadata = publisherPageMetadata("source-methodology", title, description);

const sections = [
  {
    title: "Start with a traceable source",
    paragraphs: [
      "An article should identify the records, interviews, datasets or published reporting on which its central claims depend. Primary sources include court filings, agency releases, research papers, company disclosures and direct interviews. A link to a homepage or a search result does not replace a link to the specific source.",
      "The reporter or editor should inspect the source itself, record its date and distinguish an original document from someone else's description of it. Where access is restricted or a document has not been examined, the article must state that limitation and avoid claiming independent verification.",
    ],
  },
  {
    title: "Attribute secondary reporting and explain the contribution",
    paragraphs: [
      "When information comes from another publication, identify that publication and link to its report. A summary of another outlet's reporting must not be described as an exclusive, an interview conducted by Chroniq Now or an original investigation.",
      "Editors should ask what the article contributes for the reader: checked documents, relevant local context, a transparent calculation, a comparison of records or a clearly explained uncertainty. Rephrasing a source or adding length alone does not provide that contribution.",
    ],
  },
  {
    title: "Check documents, quotations and data",
    paragraphs: [
      "Confirm the issuing body, date, version and relevant passage of a document. A court filing may contain a party's allegation; it is not a judicial finding. A company statement is evidence of the company's position, not independent proof of every claim in that statement.",
      "Quotation marks are reserved for words checked against an identifiable recording, transcript, document or published source. Summaries and paraphrases should be written without quotation marks. Calculations should retain units, denominators, dates and a reproducible explanation, including revisions or missing observations where relevant.",
    ],
  },
  {
    title: "Health and science coverage",
    paragraphs: [
      "Coverage should identify the original study or public-health source and distinguish a preprint, observational study, controlled trial, regulatory decision and expert opinion. Articles should describe material limitations, study population, funding and conflicts when relevant to the claim.",
      "Do not describe an article as medically reviewed unless a named, appropriately qualified reviewer has reviewed it and their role is stated. Credentials and specialist experience must be checked before being presented as evidence of expertise. Health reporting should not turn preliminary findings into personal treatment advice.",
    ],
  },
  {
    title: "Sensitive allegations and anonymous sources",
    paragraphs: [
      "Before publication, an editor should assess the evidence for each material allegation, its public-interest relevance and the likely harm of an error. Record the source's access to the information and any relevant interest in the story. Unnamed sources require an editorial reason for anonymity and corroboration appropriate to the seriousness of the claim.",
      "Give affected people or organizations the substance of the allegations and a reasonable opportunity to respond. Record the request and deadline, reflect any relevant response fairly, and say that no response was received only when a request was actually made. Do not invent outreach, interviews or quotations.",
    ],
  },
  {
    title: "Make the evidence limits visible",
    paragraphs: [
      "An article should distinguish facts established by the cited material, disputed claims, the writer's interpretation and questions that remain unanswered. An Analysis, Opinion or Investigation label does not make an unsupported factual allegation acceptable.",
      "If an essential claim cannot be supported, the editor should remove that claim, narrow the article to what can be established, or hold the article for review. Pages with unresolved editorial concerns should not be promoted as current straight news. Corrections should explain material changes and preserve the original publication date.",
    ],
  },
];

export default function SourceMethodologyPage() {
  return (
    <PublisherPage slug="source-methodology" title={title} description={description} kicker="Sourcing and verification">
      <p className="text-sm leading-relaxed">A source link lets readers inspect a reference. Reviewers must also match claims and quotations to the underlying evidence and check when the article first appeared.</p>
      <p className="max-w-4xl leading-relaxed text-neutral-700">These are the standards expected of new and revised articles. They are not a claim that every item in the archive has completed the same review. Article-specific sourcing and any review notices remain relevant.</p>
      {sections.map((section) => <section key={section.title} className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8"><h2 className="text-xl font-bold sm:text-2xl">{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 leading-relaxed text-neutral-700">{paragraph}</p>)}</section>)}
      <section className="rounded-2xl border border-red-100 bg-red-50 p-5 sm:p-8">
        <h2 className="text-xl font-bold">Raise a sourcing concern</h2>
        <p className="mt-3 leading-relaxed text-neutral-700">Email <a href={`mailto:${publisher.correctionsEmail}`} className="break-words font-medium text-red-800 underline">{publisher.correctionsEmail}</a> with the article URL, the statement in question and supporting documents or links. Read the <Link href="/correction-policy/" className="font-medium text-red-800 underline">correction policy</Link> and <Link href="/right-of-reply-policy/" className="font-medium text-red-800 underline">right-of-reply policy</Link> for further details.</p>
      </section>
    </PublisherPage>
  );
}
