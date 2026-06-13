"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { cn, formatPrice, formatInstallments } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist-store";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { toggleItem, isInWishlist } = useWishlistStore();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group relative">
      <Link
        href={`/produto/${product.slug}`}
        className="block overflow-hidden rounded-sm bg-secondary"
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.limitedEdition && (
              <Badge variant="outline" className="border-gold/40 bg-background/80 text-[10px] uppercase tracking-widest text-gold-dark backdrop-blur-sm dark:text-gold">
                Edição limitada
              </Badge>
            )}
            {product.isNew && (
              <Badge variant="outline" className="border-border bg-background/80 text-[10px] uppercase tracking-widest backdrop-blur-sm">
                Novo
              </Badge>
            )}
          </div>
        </div>
      </Link>

      <button
        type="button"
        aria-label={wishlisted ? "Remover da wishlist" : "Adicionar à wishlist"}
        onClick={() => toggleItem(product.id)}
        className={cn(
          "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all duration-300",
          "opacity-0 group-hover:opacity-100 focus-visible:opacity-100",
          wishlisted && "opacity-100"
        )}
      >
        <Heart
          className={cn(
            "h-4 w-4 transition-colors",
            wishlisted ? "fill-gold-dark text-gold-dark dark:fill-gold dark:text-gold" : "text-foreground"
          )}
        />
      </button>

      <div className="mt-4 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          {product.brand}
        </p>
        <Link href={`/produto/${product.slug}`}>
          <h3 className="font-serif text-base leading-snug transition-colors hover:text-muted-foreground">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          {formatInstallments(product.price)}
        </p>
      </div>
    </div>
  );
}
