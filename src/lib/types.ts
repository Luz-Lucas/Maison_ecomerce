export type CategorySlug =
  | "relogios"
  | "joias"
  | "bolsas"
  | "perfumes"
  | "oculos"
  | "sapatos"
  | "decoracao"
  | "viagem";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface Brand {
  slug: string;
  name: string;
  country: string;
  description: string;
  exclusive: boolean;
}

export interface ProductVariant {
  type: string; // ex: "Cor", "Tamanho", "Material"
  options: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Seller {
  id: string;
  name: string;
  location: string;
  rating: number; // 0-5
  salesCount: number;
  responseTime: string;
  memberSince: string;
  verified: boolean;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number; // 1-5
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export type ProductCondition = "novo" | "seminovo" | "vintage";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  specs: ProductSpec[];
  images: string[];
  variants: ProductVariant[];
  condition: ProductCondition;
  material: string;
  color: string;
  inStock: boolean;
  stockCount: number;
  isNew: boolean;
  isMostWanted: boolean;
  limitedEdition: boolean;
  authenticityGuaranteed: boolean;
  freeShipping: boolean;
  sellerId: string;
  rating: number;
  reviewCount: number;
  relatedIds: string[];
  pairsWithIds: string[];
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedVariants: Record<string, string>;
}

export interface Address {
  id: string;
  label: string;
  recipient: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  brand: string;
  last4: string;
  holder: string;
  expiry: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "confirmado"
  | "preparando"
  | "enviado"
  | "entregue"
  | "cancelado";

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  trackingCode?: string;
  estimatedDelivery: string;
  addressId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  memberSince: string;
}

export type SortOption =
  | "relevancia"
  | "novidades"
  | "preco-asc"
  | "preco-desc"
  | "exclusividade";

export interface ProductFilters {
  category?: CategorySlug;
  brands: string[];
  priceRange: [number, number];
  conditions: ProductCondition[];
  materials: string[];
  colors: string[];
  inStockOnly: boolean;
  search?: string;
}
