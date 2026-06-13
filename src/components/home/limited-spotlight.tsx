import Image from "next/image";
import Link from "next/link";
import { getLimitedEditions } from "@/lib/data";
import { formatPrice, formatInstallments } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function LimitedSpotlight() {
  const [product] = getLimitedEditions(1);
  if (!product) return null;

  return (
    <section className="container py-20 md:py-24">
      <div className="grid overflow-hidden rounded-sm border border-border lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-secondary px-8 py-12 md:px-14 md:py-20">
          <Badge
            variant="outline"
            className="w-fit border-gold/50 text-[10px] uppercase tracking-luxe text-gold-dark dark:text-gold"
          >
            Edição limitada
          </Badge>
          <p className="mt-6 text-[11px] uppercase tracking-luxe text-muted-foreground">
            {product.brand}
          </p>
          <h2 className="mt-3 max-w-md text-balance font-serif text-3xl md:text-4xl">
            {product.name}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-6">
            <p className="text-xl font-medium">{formatPrice(product.price)}</p>
            <p className="text-xs text-muted-foreground">
              {formatInstallments(product.price)}
            </p>
          </div>
          <Button asChild variant="outline" size="lg" className="mt-8 w-fit">
            <Link href={`/produto/${product.slug}`}>Conhecer a peça</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
