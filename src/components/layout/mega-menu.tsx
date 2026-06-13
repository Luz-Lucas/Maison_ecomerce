"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { brands } from "@/lib/data/brands";
import { cn } from "@/lib/utils";

const exclusiveBrands = brands.filter((b) => b.exclusive);

export function MegaMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="flex h-full items-center text-[12px] uppercase tracking-luxe text-foreground/80 transition-colors hover:text-foreground"
        aria-expanded={open}
      >
        Categorias
      </button>

      <div
        className={cn(
          "absolute left-0 right-0 top-full border-t border-border bg-background shadow-lg transition-all duration-300",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        <div className="container grid grid-cols-12 gap-8 py-10">
          <div className="col-span-8">
            <p className="mb-6 text-[11px] uppercase tracking-luxe text-muted-foreground">
              Explorar categorias
            </p>
            <div className="grid grid-cols-4 gap-5">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/produtos?categoria=${category.slug}`}
                  className="group/item"
                  onClick={() => setOpen(false)}
                >
                  <div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover/item:scale-105"
                    />
                  </div>
                  <p className="font-serif text-base">{category.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {category.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-4 border-l border-border pl-8">
            <p className="mb-6 text-[11px] uppercase tracking-luxe text-muted-foreground">
              Marcas exclusivas
            </p>
            <ul className="space-y-4">
              {exclusiveBrands.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/produtos?marcas=${brand.slug}`}
                    onClick={() => setOpen(false)}
                    className="group/brand block"
                  >
                    <p className="font-serif text-lg transition-colors group-hover/brand:text-muted-foreground">
                      {brand.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {brand.country}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/produtos"
              onClick={() => setOpen(false)}
              className="mt-8 inline-block text-[11px] uppercase tracking-luxe text-gold-dark transition-colors hover:text-foreground dark:text-gold"
            >
              Ver toda a coleção →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
