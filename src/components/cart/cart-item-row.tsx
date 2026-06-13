"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { getProduct } from "@/lib/data";
import { formatPriceCents } from "@/lib/utils";
import type { CartItem } from "@/lib/types";

export function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCartStore();
  const product = getProduct(item.productId);
  if (!product) return null;

  const maxQty = Math.max(1, product.stockCount);
  const lineTotal = product.price * item.quantity;
  const variantText = Object.entries(item.selectedVariants)
    .map(([key, value]) => `${key}: ${value}`)
    .join(" · ");

  return (
    <div className="flex gap-4 py-6">
      <Link
        href={`/produto/${product.slug}`}
        className="relative h-32 w-24 shrink-0 overflow-hidden rounded-sm bg-secondary"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              {product.brand}
            </p>
            <Link
              href={`/produto/${product.slug}`}
              className="font-serif text-base transition-colors hover:text-muted-foreground"
            >
              {product.name}
            </Link>
            {variantText && (
              <p className="mt-1 text-xs text-muted-foreground">{variantText}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Remover item"
            onClick={() => removeItem(item.productId)}
            className="text-muted-foreground transition-colors hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <div className="flex items-center rounded-sm border border-border">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-sm">{item.quantity}</span>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              disabled={item.quantity >= maxQty}
              className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-sm font-medium">{formatPriceCents(lineTotal)}</p>
        </div>
      </div>
    </div>
  );
}
