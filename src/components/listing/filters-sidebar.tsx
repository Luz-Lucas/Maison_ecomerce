"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";
import {
  categories,
  brands,
  getPriceBounds,
  getAvailableMaterials,
  getAvailableColors,
} from "@/lib/data";
import type { ProductCondition } from "@/lib/types";

const conditions: { value: ProductCondition; label: string }[] = [
  { value: "novo", label: "Novo" },
  { value: "seminovo", label: "Seminovo" },
  { value: "vintage", label: "Vintage" },
];

const [MIN_PRICE, MAX_PRICE] = getPriceBounds();

export function FiltersSidebar({ onApply }: { onApply?: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const materials = getAvailableMaterials();
  const colors = getAvailableColors();

  const parseList = (key: string) =>
    searchParams.get(key)?.split(",").filter(Boolean) ?? [];

  const activeCategory = searchParams.get("categoria") ?? "";
  const activeBrands = parseList("marcas");
  const activeConditions = parseList("condicao");
  const activeMaterials = parseList("material");
  const activeColors = parseList("cor");
  const inStockOnly = searchParams.get("disponiveis") === "1";

  const currentMin = Number(searchParams.get("precoMin")) || MIN_PRICE;
  const currentMax = Number(searchParams.get("precoMax")) || MAX_PRICE;
  const [priceRange, setPriceRange] = useState<[number, number]>([
    currentMin,
    currentMax,
  ]);

  useEffect(() => {
    setPriceRange([currentMin, currentMax]);
  }, [currentMin, currentMax]);

  const pushParams = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString());
      mutate(params);
      router.push(`/produtos?${params.toString()}`, { scroll: false });
      onApply?.();
    },
    [router, searchParams, onApply]
  );

  const toggleInList = (key: string, value: string, active: string[]) => {
    pushParams((params) => {
      const next = active.includes(value)
        ? active.filter((v) => v !== value)
        : [...active, value];
      if (next.length) params.set(key, next.join(","));
      else params.delete(key);
    });
  };

  const setCategory = (slug: string) => {
    pushParams((params) => {
      if (activeCategory === slug) params.delete("categoria");
      else params.set("categoria", slug);
    });
  };

  const commitPrice = (range: number[]) => {
    pushParams((params) => {
      if (range[0] > MIN_PRICE) params.set("precoMin", String(range[0]));
      else params.delete("precoMin");
      if (range[1] < MAX_PRICE) params.set("precoMax", String(range[1]));
      else params.delete("precoMax");
    });
  };

  const toggleInStock = () => {
    pushParams((params) => {
      if (inStockOnly) params.delete("disponiveis");
      else params.set("disponiveis", "1");
    });
  };

  const hasActiveFilters =
    activeCategory ||
    activeBrands.length ||
    activeConditions.length ||
    activeMaterials.length ||
    activeColors.length ||
    inStockOnly ||
    searchParams.has("precoMin") ||
    searchParams.has("precoMax");

  const clearAll = () => {
    pushParams((params) => {
      [
        "categoria",
        "marcas",
        "condicao",
        "material",
        "cor",
        "disponiveis",
        "precoMin",
        "precoMax",
      ].forEach((k) => params.delete(k));
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
          Filtrar
        </p>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            className="h-auto px-2 py-1 text-xs"
            onClick={clearAll}
          >
            Limpar
          </Button>
        )}
      </div>

      <Accordion
        type="multiple"
        defaultValue={["categoria", "marca", "preco", "condicao"]}
        className="mt-2"
      >
        <AccordionItem value="categoria">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Categoria
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    onClick={() => setCategory(c.slug)}
                    className={`text-sm transition-colors hover:text-foreground ${
                      activeCategory === c.slug
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="marca">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Marca
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-3">
              {brands.map((b) => (
                <li key={b.slug} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`brand-${b.slug}`}
                    checked={activeBrands.includes(b.slug)}
                    onCheckedChange={() =>
                      toggleInList("marcas", b.slug, activeBrands)
                    }
                  />
                  <Label
                    htmlFor={`brand-${b.slug}`}
                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                  >
                    {b.name}
                  </Label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="preco">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Preço
          </AccordionTrigger>
          <AccordionContent>
            <div className="px-1 pt-2">
              <Slider
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={500}
                value={priceRange}
                onValueChange={(v) => setPriceRange([v[0], v[1]])}
                onValueCommit={commitPrice}
              />
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{formatPrice(priceRange[0])}</span>
                <span>{formatPrice(priceRange[1])}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="condicao">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Condição
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-3">
              {conditions.map((c) => (
                <li key={c.value} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`cond-${c.value}`}
                    checked={activeConditions.includes(c.value)}
                    onCheckedChange={() =>
                      toggleInList("condicao", c.value, activeConditions)
                    }
                  />
                  <Label
                    htmlFor={`cond-${c.value}`}
                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                  >
                    {c.label}
                  </Label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="material">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Material
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-3">
              {materials.map((m) => (
                <li key={m} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`mat-${m}`}
                    checked={activeMaterials.includes(m)}
                    onCheckedChange={() =>
                      toggleInList("material", m, activeMaterials)
                    }
                  />
                  <Label
                    htmlFor={`mat-${m}`}
                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                  >
                    {m}
                  </Label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="cor">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Cor
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-3">
              {colors.map((color) => (
                <li key={color} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`color-${color}`}
                    checked={activeColors.includes(color)}
                    onCheckedChange={() =>
                      toggleInList("cor", color, activeColors)
                    }
                  />
                  <Label
                    htmlFor={`color-${color}`}
                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                  >
                    {color}
                  </Label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="disponibilidade">
          <AccordionTrigger className="text-xs uppercase tracking-[0.12em]">
            Disponibilidade
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center gap-2.5">
              <Checkbox
                id="in-stock"
                checked={inStockOnly}
                onCheckedChange={toggleInStock}
              />
              <Label
                htmlFor="in-stock"
                className="cursor-pointer text-sm font-normal text-muted-foreground"
              >
                Somente disponíveis
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
