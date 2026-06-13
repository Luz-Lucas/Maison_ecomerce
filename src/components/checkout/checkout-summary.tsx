"use client";

import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { getProduct } from "@/lib/data";
import { formatPriceCents } from "@/lib/utils";
import { getShippingOptions, getCouponDiscount } from "@/lib/shipping";
import type { CartItem } from "@/lib/types";

interface CheckoutSummaryProps {
  items: CartItem[];
  subtotal: number;
  shippingId: string;
  couponCode: string | null;
}

export function CheckoutSummary({
  items,
  subtotal,
  shippingId,
  couponCode,
}: CheckoutSummaryProps) {
  const shipping = getShippingOptions(subtotal).find((o) => o.id === shippingId);
  const shippingCost = shipping?.price ?? 0;
  const discount = getCouponDiscount(subtotal, couponCode);
  const total = subtotal - discount + shippingCost;

  return (
    <div className="rounded-sm border border-border p-6 lg:sticky lg:top-28">
      <h2 className="font-serif text-lg">Seu pedido</h2>

      <ul className="mt-5 space-y-4">
        {items.map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          return (
            <li key={item.productId} className="flex items-center gap-3">
              <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] text-background">
                  {item.quantity}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-muted-foreground">
                  {product.brand}
                </p>
                <p className="truncate text-sm">{product.name}</p>
              </div>
              <p className="text-sm font-medium">
                {formatPriceCents(product.price * item.quantity)}
              </p>
            </li>
          );
        })}
      </ul>

      <Separator className="my-5" />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPriceCents(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-gold-dark dark:text-gold">
            <span>Cupom {couponCode}</span>
            <span>−{formatPriceCents(discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Frete</span>
          <span>
            {shippingCost === 0 ? "Grátis" : formatPriceCents(shippingCost)}
          </span>
        </div>
      </div>

      <Separator className="my-5" />

      <div className="flex items-baseline justify-between">
        <span className="text-sm">Total</span>
        <span className="text-xl font-medium">{formatPriceCents(total)}</span>
      </div>
    </div>
  );
}
