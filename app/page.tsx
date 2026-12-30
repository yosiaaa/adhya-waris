import ArticleNews from "@/components/home/article-news";
import CoreValue from "@/components/home/core-value";
import CTAOffering from "@/components/home/cta-offering";
import Hero from "@/components/home/hero";
import ShowcaseProductSelection from "@/components/home/showcase-product-selection";

export default function Home() {
  return (
    <>
      <Hero />
      <ShowcaseProductSelection />
      <CoreValue />
      <ArticleNews />
      <CTAOffering />
    </>
  );
}
