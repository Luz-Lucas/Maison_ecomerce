"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { ThemeToggle } from "@/components/layout/theme-toggle";

function CountBubble({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-dark px-1 text-[10px] font-medium text-primary-foreground dark:bg-gold dark:text-gold-foreground">
      {count > 9 ? "9+" : count}
    </span>
  );
}

export function HeaderActions() {
  const cartCount = useCartStore((s) => s.totalItems());
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <div className="flex items-center gap-0.5">
      <ThemeToggle />
      <Link
        href="/conta/favoritos"
        aria-label="Favoritos"
        className="relative flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-accent"
      >
        <Heart className="h-[18px] w-[18px]" />
        {mounted && <CountBubble count={wishlistCount} />}
      </Link>
      <Link
        href="/conta"
        aria-label="Minha conta"
        className="flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-accent"
      >
        <User className="h-[18px] w-[18px]" />
      </Link>
      <Link
        href="/carrinho"
        aria-label="Sacola de compras"
        className="relative flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-accent"
      >
        <ShoppingBag className="h-[18px] w-[18px]" />
        {mounted && <CountBubble count={cartCount} />}
      </Link>
    </div>
  );
}
