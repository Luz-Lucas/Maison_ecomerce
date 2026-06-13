# MAISON — Spec de design e contratos (leia antes de escrever qualquer arquivo)

Marketplace de luxo em Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui.
Idioma de TODA a interface: **português (pt-BR)**. Nome da marca: **MAISON**.

## Direção visual (obrigatória)

- Minimalista, editorial, sofisticado. MUITO espaço em branco. Nada de visual "varejo popular": sem amarelo vibrante, sem vermelho promocional, sem banners berrantes, sem excesso de badges.
- Títulos: `font-serif` (Playfair Display). Interface/textos: `font-sans` (Inter) — padrão do body.
- Labels/eyebrows: `text-[11px] uppercase tracking-luxe text-muted-foreground` (tracking-luxe = 0.2em, custom).
- Cores via tokens shadcn (`bg-background`, `text-foreground`, `bg-secondary`, `text-muted-foreground`, `border-border`, etc). Acento dourado fosco: `text-gold-dark dark:text-gold`, `bg-champagne`, `bg-sand`. Use dourado com MUITA parcimônia (selos, detalhes, hover).
- Cantos discretos: `rounded-sm`. Sombras quase ausentes. Separadores finos (`border-border`).
- Botão CTA principal: `<Button size="lg">` (uppercase tracking-luxe) ou `variant="gold"` no máximo 1 por tela.
- Imagens grandes, proporção 3/4 para produto (`aspect-[3/4]`), `object-cover`, com `next/image` (`fill` + `sizes`).
- Microinterações: transições CSS suaves (300-700ms ease-out) e, com moderação, framer-motion (`motion.div` com `initial/whileInView` fade-up, `viewport={{ once: true }}`). framer-motion SÓ em componentes `"use client"`.
- Dark mode já configurado via `next-themes` (class). Use sempre tokens — nunca cores fixas tipo `bg-white`/`text-black`.
- Animações utilitárias prontas: `animate-fade-up`, `animate-fade-in`.

## Stack já instalada

next 15.3.3, react 19, tailwind 3.4 (+tailwindcss-animate), framer-motion, zustand (persist), lucide-react, next-themes, Radix primitives.

## Next.js 15 — gotchas obrigatórios

- Em páginas server: `params` e `searchParams` são **Promises**. Ex.: `async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; ... }`.
- Qualquer componente com hooks/zustand/framer-motion/event handlers precisa de `"use client"`.
- Stores zustand usam persist/localStorage → em componentes que exibem contagens (carrinho/wishlist), proteja contra hydration mismatch: renderize a contagem só após `useEffect` setar `mounted`.
- `generateMetadata` para SEO nas páginas principais.

## Contratos existentes (NÃO recriar, apenas importar)

### Tipos — `@/lib/types`
`Product`, `Category`, `Brand`, `Seller`, `Review`, `CartItem`, `Address`, `PaymentMethod`, `Order`, `OrderStatus`, `User`, `SortOption`, `ProductFilters`, `ProductCondition`, `CategorySlug`.
Leia `src/lib/types.ts` na íntegra antes de codar.

### Dados — `@/lib/data`
`products`, `reviews`, `categories`, `brands`, `sellers`, `mockUser`, `mockAddresses`, `mockPaymentMethods`, `mockOrders`, `getProduct(id)`, `getProductBySlug(slug)`, `getProductsByIds(ids)`, `getMostWanted(limit?)`, `getNewArrivals(limit?)`, `getLimitedEditions(limit?)`, `getReviewsForProduct(productId)`, `searchProducts(query, limit?)`, `getPriceBounds()`, `getAvailableMaterials()`, `getAvailableColors()`, `filterProducts(partialFilters)`, `sortProducts(list, sort)`, `getCategory(slug)`, `getBrand(slug)`, `getSeller(id)`, `img(id, w?)`, `IMAGE_POOL`.

### Utils — `@/lib/utils`
`cn()`, `formatPrice(n)` (R$ sem centavos), `formatPriceCents(n)`, `formatInstallments(n)` ("10x de R$ X sem juros"), `formatDate(iso)`, `slugify(s)`.

### Stores
- `useCartStore` de `@/store/cart-store`: `{ items: CartItem[], couponCode, addItem(productId, quantity?, selectedVariants?), removeItem(id), updateQuantity(id, qty), applyCoupon(code): boolean, removeCoupon(), clearCart(), totalItems() }`. Cupons válidos: `MAISON10` (10%), `BEMVINDO` (10%).
- `useWishlistStore` de `@/store/wishlist-store`: `{ productIds: string[], toggleItem(id), isInWishlist(id), clearWishlist() }`.

### UI primitives — `@/components/ui/*`
button (variants: default, gold, destructive, outline, secondary, ghost, link; sizes: default, sm, lg, icon), badge (default, secondary, gold, destructive, outline), input, label, textarea, separator, skeleton, dialog, sheet, select, checkbox, slider (range, 2 thumbs), tabs, radio-group, accordion, dropdown-menu, avatar. APIs idênticas ao shadcn/ui padrão.

### Componentes compartilhados
- `@/components/product/product-card` → `ProductCard({ product, priority? })` — JÁ EXISTE, use como referência de estilo.
- `@/components/shared/breadcrumbs` → `Breadcrumbs({ items }: { items: { label: string; href?: string }[] })` — dono: agente LISTAGEM.
- `@/components/product/product-grid` → `ProductGrid({ products }: { products: Product[] })` — grid responsivo (2 cols mobile → 3/4 desktop, `gap-x-6 gap-y-12`) de ProductCard — dono: agente LISTAGEM.
- `@/components/theme-provider`, `@/app/layout.tsx` — JÁ EXISTEM. O layout importa `Header` de `@/components/layout/header` e `Footer` de `@/components/layout/footer` (exports nomeados).

## Rotas do app

- `/` home · `/produtos` listagem (searchParams: `categoria`, `busca`, `ordenar`, `marcas`, `condicao`, `material`, `cor`, `precoMin`, `precoMax`, `disponiveis`) · `/produto/[slug]` · `/carrinho` · `/checkout` · `/entrar` (login/cadastro) · `/conta` (+ `/conta/pedidos`, `/conta/favoritos`, `/conta/enderecos`, `/conta/pagamentos`).
- Links de categoria SEMPRE: `/produtos?categoria=<slug>`.

## Regras de colisão

Crie SOMENTE os arquivos atribuídos a você no prompt. Nunca edite arquivos de outros agentes ou os fundacionais (layout, globals, ui/*, lib/*, store/*) — exceto o agente de DADOS, que cria `src/lib/data/products.ts` e `src/lib/data/reviews.ts`.

## Frete e checkout (convenções)

- Frete grátis acima de R$ 1.000 (a maioria dos produtos). Senão R$ 120 (padrão) — cálculo mockado por CEP com 2-3 opções (Padrão 5-8 dias / Expresso 2-3 dias R$ 240 / Retirada White-Glove).
- Desconto de cupom: 10% sobre subtotal.
- Selos de confiança (usar lucide): ShieldCheck "Autenticidade garantida", Truck "Entrega segura e rastreada", RotateCcw "Devolução em até 30 dias", Lock "Pagamento criptografado".
