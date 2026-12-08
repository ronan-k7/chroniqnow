import { articleTimestamp } from "@/lib/articleDates";
import Navbar from "./Navbar";
import HomeSection1 from "./HomeSection1";
import HomeSections, { CategoryData } from "./HomeSections";
import FiveCardsSection from "@/components/FiveCardsSection";
import ThreeColSection from "@/components/ThreeColSection";
import Footer from "@/components/Footer";

import { getLatestArticles, getArticlesBySection } from "@/lib/readAlljsonfiles";
import type { ArticleWithCategory } from "@/types/homepage";

export default function HomePage() {
  const latestArticles = getLatestArticles(20) as ArticleWithCategory[];

  const latestDate = latestArticles[0]?.date;
  const latestTime = articleTimestamp(latestDate);

  const businessSection: CategoryData = {
    category: "business",
    articles: getArticlesBySection("business"),
  };
  const politicsSection: CategoryData = {
    category: "politics",
    articles: getArticlesBySection("politics"),
  };
  const worldSection: CategoryData = {
    category: "world",
    articles: getArticlesBySection("world"),
  };
  const healthSection: CategoryData = {
    category: "health",
    articles: getArticlesBySection("health"),
  };
  const sportsSection: CategoryData = {
    category: "sports",
    articles: getArticlesBySection("sports"),
  };
const puertoricoSection: CategoryData = {
  category: "puerto-rico",
  label: "Puerto Rico",
  articles: getArticlesBySection("puerto-rico"),
};
  const scienceSection: CategoryData = {
    category: "science",
    articles: getArticlesBySection("science"),
  };
  const technologySection: CategoryData = {
    category: "technology",
    articles: getArticlesBySection("technology"),
  };

  return (
    <>
      <Navbar />

      <div className="px-5 pb-5 pt-5 sm:px-20 sm:pb-20 sm:pt-6 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3 text-sm text-gray-600">
          <p>News and analysis across our eight sections.</p>
          {Number.isFinite(latestTime) && <p>Latest publication: <time dateTime={new Date(latestTime).toISOString()}>{new Date(latestTime).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>}
        </div>
        <HomeSection1
          categoryData={businessSection}
          latestArticles={latestArticles}
        />
        <HomeSections data={politicsSection} />
        <FiveCardsSection data={worldSection} />
        <HomeSections data={healthSection} />
        <FiveCardsSection data={sportsSection} />
        <FiveCardsSection data={puertoricoSection} />
        <ThreeColSection
          data={[scienceSection, technologySection, businessSection]}
        />
      </div>

      <Footer />
    </>
  );
}
