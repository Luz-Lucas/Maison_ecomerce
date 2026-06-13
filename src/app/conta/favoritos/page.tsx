"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/wishlist-store";
import { getProductsByIds } from "@/lib/data";

export default function FavoritesPage() {
  const { productIds, clearWishlist } = useWishlistStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="min-h-[40vh]" />;
  }

  const products = getProductsByIds(productIds);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl">Favoritos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length}{" "}
            {products.length === 1 ? "peça salva" : "peças salvas"}
          </p>
        </div>
        {products.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clearWishlist}>
            Limpar
          </Button>
        )}
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Sua wishlist está vazia"
          description="Salve as peças que despertam seu desejo e encontre-as reunidas aqui."
        >
          <Button asChild>
            <Link href="/produtos">Descobrir peças</Link>
          </Button>
        </EmptyState>
      ) : (
        <div className="mt-8">
          <ProductGrid products={products} />
        </div>
      )}
    </div>
  );
}
