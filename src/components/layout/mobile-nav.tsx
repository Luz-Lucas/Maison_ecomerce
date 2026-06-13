"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Heart, User, Package } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { categories } from "@/lib/data/categories";
import { brands } from "@/lib/data/brands";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Abrir menu" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[88vw] max-w-sm overflow-auto p-0">
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle className="text-xl tracking-[0.3em]">MAISON</SheetTitle>
        </SheetHeader>

        <div className="p-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="categorias">
              <AccordionTrigger className="text-[12px] uppercase tracking-luxe">
                Categorias
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pl-1">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <Link
                        href={`/produtos?categoria=${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="block py-1 font-serif text-base"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="marcas">
              <AccordionTrigger className="text-[12px] uppercase tracking-luxe">
                Marcas
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-3 pl-1">
                  {brands.map((brand) => (
                    <li key={brand.slug}>
                      <Link
                        href={`/produtos?marcas=${brand.slug}`}
                        onClick={() => setOpen(false)}
                        className="block py-1 text-sm"
                      >
                        {brand.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Link
            href="/produtos?ordenar=novidades"
            onClick={() => setOpen(false)}
            className="block border-b border-border py-4 text-[12px] uppercase tracking-luxe"
          >
            Novidades
          </Link>

          <Separator className="my-6" />

          <nav className="space-y-4">
            <Link
              href="/conta"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 text-sm"
            >
              <User className="h-4 w-4" /> Minha conta
            </Link>
            <Link
              href="/conta/pedidos"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 text-sm"
            >
              <Package className="h-4 w-4" /> Meus pedidos
            </Link>
            <Link
              href="/conta/favoritos"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 text-sm"
            >
              <Heart className="h-4 w-4" /> Favoritos
            </Link>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
