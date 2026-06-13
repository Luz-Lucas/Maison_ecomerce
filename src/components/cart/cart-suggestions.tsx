import { ProductGrid } from "@/components/product/product-grid";
import { getProductsByIds, getProduct } from "@/lib/data";
import type { CartItem } from "@/lib/types";

export function CartSuggestions({ items }: { items: CartItem[] }) {
  const inCart = new Set(items.map((i) => i.productId));
  const suggestionIds = new Set<string>();

  for (const item of items) {
    const product = getProduct(item.productId);
    product?.pairsWithIds.forEach((id) => {
      if (!inCart.has(id)) suggestionIds.add(id);
    });
  }

  const suggestions = getProductsByIds([...suggestionIds]).slice(0, 4);
  if (!suggestions.length) return null;

  return (
    <section className="mt-20 border-t border-border pt-14">
      <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
        Curadoria
      </p>
      <h2 className="mt-2 font-serif text-2xl md:text-3xl">
        Complete sua seleção
      </h2>
      <div className="mt-8">
        <ProductGrid products={suggestions} />
      </div>
    </section>
  );
}
