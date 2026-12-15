import Link from "next/link";
import PublisherPage, { publisherPageMetadata } from "@/components/PublisherPage";
import { publisher } from "@/lib/publisher";

export const dynamic = "force-static";
const title = "Editorial policy";
const description = "Chroniq Now's standards for accuracy, attribution, clear article labels, editorial accountability, corrections and original reporting.";
export const metadata = publisherPageMetadata("editorial-policy", title, description);

const labels = [
  { label: "News", meaning: "Reporting of events and facts supported by identified evidence. Headlines should describe what the evidence establishes and attribute allegations." },
  { label: "Analysis", meaning: "Interpretation of documented events, evidence or data. The writer's reasoning and the limits of the evidence should be clear." },
  { label: "Opinion", meaning: "A stated viewpoint or argument. Factual claims still require checking, and relevant interests or relationships should be disclosed." },
  { label: "Investigation", meaning: "Original reporting that examines a public-interest question using documents, data, interviews or other independently assessed evidence. A summary of another publisher's investigation does not qualify as Chroniq Now's own investigation." },
];

export default function EditorialPolicyPage() {
  return (
    <PublisherPage slug="editorial-policy" title={title} description={description} kicker="Editorial standards">
      <p className="text-sm leading-relaxed">We prioritize Puerto Rico coverage. We set no daily quota by section. Each story should identify what it adds through reporting, analysis of records, local knowledge or comparison of primary sources.</p>
      <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Accuracy and accountable decisions</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">These standards guide new work and the review of existing articles. They do not certify that every article in the archive has completed a full editorial review. Publication decisions should be made on the evidence available for the specific story.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">An editor should check the central claim, source links, quotation accuracy, dates and the distinction between an allegation and an established finding. Headlines and descriptions should reflect the evidence without sensational claims or unsupported implications about a person's motives.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">Chroniq Now uses the organizational byline <Link href="/our-team/chroniq-now-desk/" className="font-medium text-red-800 underline">Chroniq Now Editorial Desk</Link> for articles published under its editorial responsibility. A named byline should be introduced only when the contributor’s identity and authorship can be substantiated and should link to an author profile. Do not assign personal bylines at random. Experience, qualifications, expert review and professional affiliations should be published only when verified.</p>
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">How article labels work</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">The article type should be visible near the headline and should match the nature of the work. Changing a label does not resolve unsupported factual claims.</p>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">{labels.map((item) => <div key={item.label} className="rounded-xl border border-neutral-200 bg-neutral-50 p-4"><dt className="font-bold text-red-800">{item.label}</dt><dd className="mt-2 text-sm leading-relaxed text-neutral-700">{item.meaning}</dd></div>)}</dl>
        <p className="mt-5 leading-relaxed text-neutral-700">Paid or sponsored material requires a separate prominent disclosure under our <Link href="/advertising-and-sponsored-content-policy/" className="font-medium text-red-800 underline">advertising and sponsored content policy</Link>.</p>
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Sources, allegations and replies</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">Reporting should provide specific attribution and direct links to supporting material. Where a story depends on another publisher's work, credit that work and make Chroniq Now's contribution clear. Claims about wrongdoing require a proportionate review of documents, corroboration and any relevant response.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">Give a person or organization a fair opportunity to respond to material allegations before publication. State whether outreach occurred and what response was received. Do not imply that an interview, document review or request for comment occurred unless it did. Editors should seek appropriate additional review when a story raises significant legal or reputational concerns.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">See the <Link href="/source-methodology/" className="font-medium text-red-800 underline">source methodology</Link> and <Link href="/right-of-reply-policy/" className="font-medium text-red-800 underline">right-of-reply policy</Link>.</p>
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Unresolved claims and corrections</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">If material claims cannot be supported, remove or narrow those claims, or hold the article for review. Content awaiting review should be removed from prominent news placement. A review notice should explain the uncertainty without repeating an unsupported allegation as fact.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">Substantive factual corrections should be explained in a dated note. Retain the original publication date and distinguish it from a genuine update. A page should not receive a new publication date simply to appear fresh. Overlapping articles should be consolidated where they do not provide distinct, supported information.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">To report an error, email <a href={`mailto:${publisher.correctionsEmail}`} className="break-words font-medium text-red-800 underline">{publisher.correctionsEmail}</a> with the URL and evidence. Read our <Link href="/correction-policy/" className="font-medium text-red-800 underline">correction policy</Link>.</p>
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Original work and automated tools</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">Editorial work should add useful, identifiable value through documents, interviews, local context, original data work or carefully reasoned analysis. Volume and keyword coverage are not substitutes for a useful contribution.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">If automated tools assist an article, a responsible editor must check its claims, sources and quotations. Tools must not be used to invent interviews, credentials, witnesses, documents or facts. Any material use that affects how readers should understand the work should be disclosed.</p>
      </section>
      <section className="rounded-2xl border border-neutral-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Independence</h2>
        <p className="mt-4 leading-relaxed text-neutral-700">Our loyalty is to you, our reader. Period. We are a self-funded collective, which means we don&apos;t answer to advertisers, corporate interests, or political parties. Our reporting is never for sale. Our writers don&apos;t take freebies, and they aren&apos;t allowed to cover subjects where they have a personal or financial conflict of interest.</p>
        <p className="mt-4 leading-relaxed text-neutral-700">See our <Link href="/ownership-and-funding/" className="font-medium text-red-800 underline">ownership and funding page</Link>. Send editorial questions or conflict-of-interest concerns to <a href={`mailto:${publisher.contactEmail}`} className="break-words font-medium text-red-800 underline">{publisher.contactEmail}</a>.</p>
      </section>
    </PublisherPage>
  );
}
