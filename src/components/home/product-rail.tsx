"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

export function ProductRail({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -top-14 right-0 hidden gap-2 lg:flex">
        <Button
          variant="outline"
          size="icon"
          aria-label="Anterior"
          className="pointer-events-auto h-9 w-9"
          onClick={() => scrollBy(-1)}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Próximo"
          className="pointer-events-auto h-9 w-9"
          onClick={() => scrollBy(1)}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div
        ref={scrollerRef}
        className="scrollbar-none -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:overflow-visible lg:px-0"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[58vw] shrink-0 snap-start sm:w-[40vw] md:w-[30vw] lg:w-auto"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
