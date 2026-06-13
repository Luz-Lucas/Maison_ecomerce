import { getNewArrivals } from "@/lib/data";
import { SectionHeading } from "@/components/home/section-heading";
import { SectionReveal } from "@/components/home/section-reveal";
import { ProductRail } from "@/components/home/product-rail";

export function NewArrivals() {
  const products = getNewArrivals(8);

  return (
    <section className="bg-secondary/40">
      <div className="container py-20 md:py-24">
        <SectionReveal>
          <SectionHeading
            eyebrow="Recém-chegados"
            title="Novidades"
            linkHref="/produtos?ordenar=novidades"
            linkLabel="Ver todas"
          />
          <ProductRail products={products} />
        </SectionReveal>
      </div>
    </section>
  );
}
