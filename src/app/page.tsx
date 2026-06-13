import { Hero } from "@/components/home/hero";
import { TrustBlock } from "@/components/home/trust-block";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { MostWanted } from "@/components/home/most-wanted";
import { LimitedSpotlight } from "@/components/home/limited-spotlight";
import { NewArrivals } from "@/components/home/new-arrivals";
import { BrandCarousel } from "@/components/home/brand-carousel";
import { EditorialCuration } from "@/components/home/editorial-curation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBlock />
      <CategoryShowcase />
      <MostWanted />
      <LimitedSpotlight />
      <NewArrivals />
      <BrandCarousel />
      <EditorialCuration />
    </>
  );
}
