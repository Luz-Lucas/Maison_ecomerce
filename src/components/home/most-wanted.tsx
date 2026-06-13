import { getMostWanted } from "@/lib/data";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionReveal } from "@/components/home/section-reveal";
import { ProductRail } from "@/components/home/product-rail";

export function MostWanted() {
  const products = getMostWanted(8);

  return (
    <section className="container py-20 md:py-24">
      <SectionReveal>
        <SectionHeading
          eyebrow="Desejo"
          title="Os mais desejados"
          linkHref="/produtos"
          linkLabel="Ver todos"
        />
        <ProductRail products={products} />
      </SectionReveal>
    </section>
  );
}
