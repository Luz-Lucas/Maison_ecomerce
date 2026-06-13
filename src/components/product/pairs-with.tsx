import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function PairsWith({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <section className="border-t border-border py-14">
      <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
        Seleção curada
      </p>
      <h2 className="mt-2 font-serif text-2xl md:text-3xl">Combina com</h2>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/produto/${product.slug}`}
            className="group flex items-center gap-4 rounded-sm border border-border p-3 transition-colors hover:bg-secondary"
          >
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-secondary">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                {product.brand}
              </p>
              <p className="truncate font-serif text-sm">{product.name}</p>
              <p className="mt-1 text-sm font-medium">
                {formatPrice(product.price)}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}
