"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brands } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/home/section-heading";

export function BrandCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  }

  return (
    <section className="border-y border-border bg-background">
      <div className="container py-20 md:py-24">
        <SectionHeading eyebrow="Maisons parceiras" title="Marcas da casa" />

        <div className="relative">
          <div className="pointer-events-none absolute -top-14 right-0 hidden gap-2 md:flex">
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
            className="scrollbar-none -mx-6 flex snap-x gap-4 overflow-x-auto px-6 pb-2"
          >
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/produtos?marcas=${brand.slug}`}
                className="group flex min-w-[260px] snap-start flex-col justify-between rounded-sm border border-border p-8 transition-colors hover:bg-secondary"
              >
                <div>
                  {brand.exclusive && (
                    <span className="text-[10px] uppercase tracking-luxe text-gold-dark dark:text-gold">
                      Exclusiva
                    </span>
                  )}
                  <p className="mt-3 font-serif text-2xl">{brand.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                    {brand.country}
                  </p>
                </div>
                <p className="mt-6 text-sm text-muted-foreground">
                  {brand.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
