import { newestFirst } from "@/lib/articleDates";
import { articlePath } from "@/lib/categories";
import { isPublicListingEligible } from "@/lib/editorial";
import PuertoRicoHero from "./PuertoRicoHero";
import Navbar from "./Navbar";
import HomeSection1 from "./HomeSection1";
import HomeSections, { CategoryData } from "./HomeSections";
import FiveCardsSection from "@/components/FiveCardsSection";
import ThreeColSection from "@/components/ThreeColSection";
import Footer from "@/components/Footer";

import { getLatestArticles, getArticlesBySection } from "@/lib/readAlljsonfiles";

export default function HomePage() {
  const puertoRico = getArticlesBySection("puerto-rico")
    .filter(isPublicListingEligible)
    .sort(newestFirst)
    .slice(0, 5);
  const featuredPaths = new Set(puertoRico.map(articlePath));
  const latestArticles = getLatestArticles(20 + featuredPaths.size)
    .filter(item => !featuredPaths.has(articlePath(item)))
    .slice(0, 20);

  const businessSection: CategoryData = {
    category: "business",
    articles: getArticlesBySection("business").filter(a => !a.excludeFromHomepage),
  };
  const politicsSection: CategoryData = {
    category: "politics",
    articles: getArticlesBySection("politics").filter(a => !a.excludeFromHomepage),
  };
  const worldSection: CategoryData = {
    category: "world",
    articles: getArticlesBySection("world").filter(a => !a.excludeFromHomepage),
  };
  const healthSection: CategoryData = {
    category: "health",
    articles: getArticlesBySection("health").filter(a => !a.excludeFromHomepage),
  };
  const sportsSection: CategoryData = {
    category: "sports",
    articles: getArticlesBySection("sports").filter(a => !a.excludeFromHomepage),
  };
  const scienceSection: CategoryData = {
    category: "science",
    articles: getArticlesBySection("science").filter(a => !a.excludeFromHomepage),
  };
  const technologySection: CategoryData = {
    category: "technology",
    articles: getArticlesBySection("technology").filter(a => !a.excludeFromHomepage),
  };

  if (!puertoRico.length && ![businessSection, politicsSection, worldSection, healthSection, sportsSection, scienceSection, technologySection].some(s => s.articles.length)) {
    return <><Navbar /><main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="text-4xl font-bold">Archive review</h1>
      <p className="my-6 text-lg">We are checking publication dates, bylines and sources. Stories will return to the front page as they clear review.</p>
      <a className="underline" href="/editorial-policy/">Editorial standards</a> · <a className="underline" href="/correction-policy/">Corrections</a> · <a className="underline" href="/contact/">Contact the desk</a>
    </main><Footer /></>;
  }

  return (
    <>
      <Navbar />

      <main className="px-4 pb-5 pt-4 sm:px-8 md:px-12 lg:px-20 sm:pb-20 sm:pt-6 space-y-8">
        <PuertoRicoHero articles={puertoRico} />
        {businessSection.articles.length < 3 ? <HomeSections data={businessSection} /> : <HomeSection1
          categoryData={businessSection}
          latestArticles={latestArticles}
        />}
        <HomeSections data={politicsSection} />
        <FiveCardsSection data={worldSection} />
        <HomeSections data={healthSection} />
        <FiveCardsSection data={sportsSection} />
        
        <ThreeColSection
          data={[scienceSection, technologySection, businessSection].filter(s => s.articles.length)}
        />
      </main>

      <Footer />
    </>
  );
}
