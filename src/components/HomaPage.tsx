import Navbar from "./Navbar";
import HomeSection1 from "./HomeSection1";
import HomeSections, { CategoryData } from "./HomeSections";
import FiveCardsSection from "@/components/FiveCardsSection";
import ThreeColSection from "@/components/ThreeColSection";
import Footer from "@/components/Footer";

import { getLatestArticles, getArticlesByCategory } from "@/lib/readAlljsonfiles";
import type { ArticleWithCategory } from "@/types/homepage";

export default function HomePage() {
  const latestArticles = getLatestArticles(20) as ArticleWithCategory[];

  const businessSection: CategoryData = {
    category: "business",
    articles: getArticlesByCategory("business"),
  };
  const politicsSection: CategoryData = {
    category: "politics",
    articles: getArticlesByCategory("politics"),
  };
  const worldSection: CategoryData = {
    category: "world",
    articles: getArticlesByCategory("world"),
  };
  const healthSection: CategoryData = {
    category: "health",
    articles: getArticlesByCategory("health"),
  };
  const sportsSection: CategoryData = {
    category: "sports",
    articles: getArticlesByCategory("sports"),
  };
const puertoricoSection: CategoryData = {
  category: "puerto-rico",
  label: "Puerto Rico",
  articles: getArticlesByCategory("puerto-rico"),
};
  const scienceSection: CategoryData = {
    category: "science",
    articles: getArticlesByCategory("science"),
  };
  const technologySection: CategoryData = {
    category: "technology",
    articles: getArticlesByCategory("technology"),
  };

  return (
    <>
      <Navbar />

      <div className="px-5 pb-5 pt-5 sm:px-20 sm:pb-20 sm:pt-6 space-y-10">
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
