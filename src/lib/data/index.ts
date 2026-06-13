import type {
  Product,
  ProductFilters,
  Review,
  SortOption,
} from "@/lib/types";
import { products } from "./products";
import { reviews } from "./reviews";

export { categories, getCategory } from "./categories";
export { brands, getBrand } from "./brands";
export { sellers, getSeller } from "./sellers";
export {
  mockUser,
  mockAddresses,
  mockPaymentMethods,
  mockOrders,
} from "./user-data";
export { products } from "./products";
export { reviews } from "./reviews";
export { img, IMAGE_POOL } from "./images";

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function getMostWanted(limit = 8): Product[] {
  return products.filter((p) => p.isMostWanted).slice(0, limit);
}

export function getNewArrivals(limit = 8): Product[] {
  return products
    .filter((p) => p.isNew)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, limit);
}

export function getLimitedEditions(limit = 4): Product[] {
  return products.filter((p) => p.limitedEdition).slice(0, limit);
}

export function getReviewsForProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function searchProducts(query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.includes(q) ||
        p.material.toLowerCase().includes(q)
    )
    .slice(0, limit);
}

export function getPriceBounds(): [number, number] {
  const prices = products.map((p) => p.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export function getAvailableMaterials(): string[] {
  return Array.from(new Set(products.map((p) => p.material))).sort();
}

export function getAvailableColors(): string[] {
  return Array.from(new Set(products.map((p) => p.color))).sort();
}

export function filterProducts(filters: Partial<ProductFilters>): Product[] {
  return products.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.brands?.length && !filters.brands.includes(p.brandSlug))
      return false;
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      if (p.price < min || p.price > max) return false;
    }
    if (filters.conditions?.length && !filters.conditions.includes(p.condition))
      return false;
    if (filters.materials?.length && !filters.materials.includes(p.material))
      return false;
    if (filters.colors?.length && !filters.colors.includes(p.color))
      return false;
    if (filters.inStockOnly && !p.inStock) return false;
    if (filters.search) {
      const q = filters.search.trim().toLowerCase();
      const haystack =
        `${p.name} ${p.brand} ${p.category} ${p.material} ${p.color}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortProducts(list: Product[], sort: SortOption): Product[] {
  const sorted = [...list];
  switch (sort) {
    case "novidades":
      return sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    case "preco-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "preco-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "exclusividade":
      return sorted.sort(
        (a, b) =>
          Number(b.limitedEdition) - Number(a.limitedEdition) ||
          b.price - a.price
      );
    case "relevancia":
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.isMostWanted) - Number(a.isMostWanted) ||
          b.rating - a.rating
      );
  }
}
