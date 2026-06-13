"use client";

import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { OrderSummary } from "@/components/cart/order-summary";
import { CartSuggestions } from "@/components/cart/cart-suggestions";
import { EmptyCart } from "@/components/cart/empty-cart";
import { useCartStore } from "@/store/cart-store";
import { getProduct } from "@/lib/data";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="container min-h-[50vh] py-12" />;
  }

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (items.length === 0) {
    return (
      <div className="container py-12">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="container py-10 md:py-14">
      <div className="flex items-baseline gap-3">
        <h1 className="font-serif text-4xl">Sacola</h1>
        <span className="text-sm text-muted-foreground">
          {totalItems} {totalItems === 1 ? "item" : "itens"}
        </span>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <div>
          <div className="divide-y divide-border border-t border-border">
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </div>
        </div>

        <OrderSummary subtotal={subtotal} />
      </div>

      <CartSuggestions items={items} />
    </div>
  );
}
