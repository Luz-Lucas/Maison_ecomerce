import { ProductGrid } from "@/components/product/product-grid";
import type { Product } from "@/lib/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="border-t border-border py-14">
      <h2 className="mb-8 font-serif text-2xl md:text-3xl">
        Você também pode gostar
      </h2>
      <ProductGrid products={products} />
    </section>
  );
}
