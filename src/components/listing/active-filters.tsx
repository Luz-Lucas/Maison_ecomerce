"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { getCategory, getBrand } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

interface Chip {
  label: string;
  remove: (params: URLSearchParams) => void;
}

const conditionLabels: Record<string, string> = {
  novo: "Novo",
  seminovo: "Seminovo",
  vintage: "Vintage",
};

export function ActiveFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const parseList = (key: string) =>
    searchParams.get(key)?.split(",").filter(Boolean) ?? [];

  const chips: Chip[] = [];

  const categoria = searchParams.get("categoria");
  if (categoria) {
    chips.push({
      label: getCategory(categoria)?.name ?? categoria,
      remove: (p) => p.delete("categoria"),
    });
  }

  const busca = searchParams.get("busca");
  if (busca) {
    chips.push({ label: `“${busca}”`, remove: (p) => p.delete("busca") });
  }

  parseList("marcas").forEach((slug) => {
    chips.push({
      label: getBrand(slug)?.name ?? slug,
      remove: (p) => {
        const next = parseList("marcas").filter((v) => v !== slug);
        if (next.length) p.set("marcas", next.join(","));
        else p.delete("marcas");
      },
    });
  });

  parseList("condicao").forEach((value) => {
    chips.push({
      label: conditionLabels[value] ?? value,
      remove: (p) => {
        const next = parseList("condicao").filter((v) => v !== value);
        if (next.length) p.set("condicao", next.join(","));
        else p.delete("condicao");
      },
    });
  });

  ["material", "cor"].forEach((key) => {
    parseList(key).forEach((value) => {
      chips.push({
        label: value,
        remove: (p) => {
          const next = parseList(key).filter((v) => v !== value);
          if (next.length) p.set(key, next.join(","));
          else p.delete(key);
        },
      });
    });
  });

  if (searchParams.has("precoMin") || searchParams.has("precoMax")) {
    const min = Number(searchParams.get("precoMin")) || 0;
    const max = searchParams.get("precoMax");
    chips.push({
      label: `${formatPrice(min)} – ${max ? formatPrice(Number(max)) : "máx"}`,
      remove: (p) => {
        p.delete("precoMin");
        p.delete("precoMax");
      },
    });
  }

  if (searchParams.get("disponiveis") === "1") {
    chips.push({
      label: "Disponíveis",
      remove: (p) => p.delete("disponiveis"),
    });
  }

  if (!chips.length) return null;

  function removeChip(chip: Chip) {
    const params = new URLSearchParams(searchParams.toString());
    chip.remove(params);
    router.push(`/produtos?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip, i) => (
        <button
          key={i}
          type="button"
          onClick={() => removeChip(chip)}
          className="group inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          {chip.label}
          <X className="h-3 w-3" />
        </button>
      ))}
    </div>
  );
}
