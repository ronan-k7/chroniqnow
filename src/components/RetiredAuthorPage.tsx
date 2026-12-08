import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EDITORIAL_DESK_NAME, EDITORIAL_DESK_PATH, EDITORIAL_DESK_URL } from "@/lib/authors";

/** Static-export fallback when the hosting platform does not issue a 301. */
export const retiredAuthorMetadata: Metadata = {
  title: "Retired author profile",
  description: "This former byline profile has been retired. Visit the Chroniq Now Editorial Desk for the current publication byline and article archive.",
  alternates: { canonical: EDITORIAL_DESK_URL },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function RetiredAuthorPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold sm:text-4xl">This author profile has been retired</h1>
        <p className="mt-5 leading-relaxed text-neutral-700">Chroniq Now now uses a single organizational byline. Visit the editorial desk for the current byline, published work and editorial contact details.</p>
        <Link href={EDITORIAL_DESK_PATH} className="mt-6 inline-flex rounded-lg bg-red-800 px-5 py-3 font-semibold text-white hover:bg-red-900">View {EDITORIAL_DESK_NAME}</Link>
      </main>
      <Footer />
    </div>
  );
}
