"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/lib/data";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

interface SearchBarProps {
  className?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function SearchBar({ className, autoFocus, onNavigate }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = setTimeout(() => {
      const trimmed = query.trim();
      setResults(trimmed ? searchProducts(trimmed, 5) : []);
    }, 250);
    return () => clearTimeout(handle);
  }, [query]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function goToResults() {
    const trimmed = query.trim();
    if (!trimmed) return;
    setOpen(false);
    onNavigate?.();
    router.push(`/produtos?busca=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToResults();
        }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder="Buscar relógios, joias, bolsas..."
          aria-label="Buscar produtos"
          className="h-11 w-full rounded-sm border border-input bg-secondary/40 pl-11 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:bg-background [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Limpar busca"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>

      {open && query.trim() && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-sm border border-border bg-popover shadow-lg animate-fade-in">
          {results.length > 0 ? (
            <>
              <ul className="max-h-[360px] overflow-auto py-2">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/produto/${product.slug}`}
                      onClick={() => {
                        setOpen(false);
                        onNavigate?.();
                      }}
                      className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-accent"
                    >
                      <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm bg-secondary">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                          {product.brand}
                        </p>
                        <p className="truncate text-sm">{product.name}</p>
                      </div>
                      <span className="shrink-0 text-sm font-medium">
                        {formatPrice(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={goToResults}
                className="block w-full border-t border-border px-4 py-3 text-center text-[11px] uppercase tracking-luxe text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                Ver todos os resultados
              </button>
            </>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-muted-foreground">
              Nenhuma peça encontrada para “{query}”.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
