import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TableOfContents } from "@/components/table-of-contents";
import {
  AboutAuthor,
  ChannelStrategy,
  CompanyOverview,
  CompetitiveLandscape,
  Conclusion,
  CtaSection,
  ExecutiveSummary,
  Footer,
  MarketingSituation,
  MarketingStrategy,
  ProductAnalysis,
  TargetAudience,
} from "@/components/report/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TableOfContents />
        <ExecutiveSummary />
        <CompanyOverview />
        <ProductAnalysis />
        <TargetAudience />
        <CompetitiveLandscape />
        <MarketingSituation />
        <MarketingStrategy />
        <ChannelStrategy />
        <AboutAuthor />
        <Conclusion />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
