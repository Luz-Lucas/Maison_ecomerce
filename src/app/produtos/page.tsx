import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ProductGrid } from "@/components/product/product-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { FiltersSidebar } from "@/components/listing/filters-sidebar";
import { SortSelect } from "@/components/listing/sort-select";
import { ActiveFilters } from "@/components/listing/active-filters";
import { MobileFilters } from "@/components/listing/mobile-filters";
import { ClearFiltersButton } from "@/components/listing/clear-filters-button";
import { filterProducts, sortProducts, getCategory } from "@/lib/data";
import type {
  ProductCondition,
  ProductFilters,
  SortOption,
} from "@/lib/types";

type SearchParams = Record<string, string | string[] | undefined>;

function asString(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function buildContext(params: SearchParams) {
  const categoria = asString(params.categoria);
  const busca = asString(params.busca);
  const category = categoria ? getCategory(categoria) : undefined;

  let title = "Todas as peças";
  let eyebrow = "A coleção";
  if (category) {
    title = category.name;
    eyebrow = "Categoria";
  } else if (busca) {
    title = `Resultados para “${busca}”`;
    eyebrow = "Busca";
  }
  return { categoria, busca, category, title, eyebrow };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const { title } = buildContext(params);
  return {
    title,
    description: `Explore ${title.toLowerCase()} na MAISON — peças de luxo autenticadas e selecionadas pela nossa curadoria.`,
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const { categoria, busca, category, title, eyebrow } = buildContext(params);

  const toList = (key: string) =>
    asString(params[key])?.split(",").filter(Boolean) ?? [];

  const filters: Partial<ProductFilters> = {
    category: categoria as ProductFilters["category"],
    search: busca,
    brands: toList("marcas"),
    conditions: toList("condicao") as ProductCondition[],
    materials: toList("material"),
    colors: toList("cor"),
    inStockOnly: asString(params.disponiveis) === "1",
  };

  const precoMin = Number(asString(params.precoMin));
  const precoMax = Number(asString(params.precoMax));
  if (precoMin || precoMax) {
    filters.priceRange = [precoMin || 0, precoMax || Number.MAX_SAFE_INTEGER];
  }

  const sort = (asString(params.ordenar) as SortOption) || "relevancia";
  const results = sortProducts(filterProducts(filters), sort);

  return (
    <div className="container py-8 md:py-12">
      <Suspense fallback={null}>
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Produtos", href: "/produtos" },
            ...(category ? [{ label: category.name }] : []),
          ]}
        />
      </Suspense>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-luxe text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl">{title}</h1>
        {category && (
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            {category.description}
          </p>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[256px_1fr]">
        <aside className="hidden lg:block">
          <Suspense fallback={null}>
            <FiltersSidebar />
          </Suspense>
        </aside>

        <div>
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <p className="text-sm text-muted-foreground">
              {results.length}{" "}
              {results.length === 1 ? "peça" : "peças"}
            </p>
            <div className="flex items-center gap-3">
              <Suspense fallback={null}>
                <MobileFilters />
              </Suspense>
              <Suspense fallback={null}>
                <SortSelect current={sort} />
              </Suspense>
            </div>
          </div>

          <div className="py-5">
            <Suspense fallback={null}>
              <ActiveFilters />
            </Suspense>
          </div>

          {results.length > 0 ? (
            <ProductGrid products={results} priorityCount={4} />
          ) : (
            <EmptyState
              icon={SearchX}
              title="Nenhuma peça encontrada"
              description="Não encontramos itens com esses critérios. Ajuste os filtros ou explore toda a coleção."
            >
              <ClearFiltersButton />
            </EmptyState>
          )}
        </div>
      </div>
    </div>
  );
}
