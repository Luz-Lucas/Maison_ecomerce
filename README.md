# MAISON — Marketplace de Luxo

Um e-commerce premium construído com **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS** e **shadcn/ui**. Estética editorial e minimalista inspirada em FARFETCH e NET-A-PORTER, com a usabilidade de marketplace do Mercado Livre.

## Stack

- **Next.js 15** · App Router, Server Components, `generateStaticParams`, `generateMetadata`
- **TypeScript** estrito
- **Tailwind CSS** + tokens de tema (light/dark) · `tailwindcss-animate`
- **shadcn/ui** (Radix UI) — primitivos em `src/components/ui`
- **Zustand** (persist) — carrinho e wishlist
- **Framer Motion** — microinterações sutis
- **Lucide Icons**
- **next-themes** — dark mode

## Rodando

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Estrutura

```
src/
├── app/                       # rotas (App Router)
│   ├── page.tsx               # Home
│   ├── produtos/              # Listagem + filtros (loading.tsx)
│   ├── produto/[slug]/        # Detalhe do produto (SSG, loading.tsx)
│   ├── carrinho/              # Sacola
│   ├── checkout/              # Fluxo de checkout (entrega → pagamento → revisão)
│   ├── entrar/                # Login / cadastro
│   ├── conta/                 # Área do usuário (perfil, pedidos, favoritos, endereços, pagamentos)
│   ├── not-found.tsx          # 404 editorial
│   ├── layout.tsx             # Header + Footer + ThemeProvider
│   └── globals.css            # Tokens de tema
├── components/
│   ├── ui/                    # Primitivos shadcn/ui
│   ├── layout/                # Header, mega-menu, busca, mobile-nav, theme-toggle
│   ├── home/                  # Seções da home (hero, vitrines, carrosséis)
│   ├── listing/               # Filtros, ordenação, chips
│   ├── product/               # Card, grid, galeria, info, reviews, seller, etc.
│   ├── cart/                  # Itens, resumo, sugestões, empty state
│   ├── checkout/              # Stepper e etapas
│   ├── account/               # Nav, pedidos, gerenciadores
│   └── shared/                # Breadcrumbs, newsletter, empty-state, star-rating
├── lib/
│   ├── types.ts               # Tipos do domínio
│   ├── utils.ts               # cn, formatação de preço/data
│   ├── shipping.ts            # Regras de frete e cupom
│   └── data/                  # Dados mockados (32 produtos, reviews, marcas, sellers, usuário)
└── store/                     # Zustand (cart, wishlist)
```

## Funcionalidades

- Busca com autocomplete · filtros laterais avançados (categoria, marca, preço, condição, material, cor, disponibilidade) sincronizados com a URL · ordenação
- Wishlist e carrinho persistentes (localStorage) · cupons (`MAISON10`, `BEMVINDO`)
- Página de produto: galeria, variações, cálculo de frete, especificações, avaliações, vendedor, "combina com" e relacionados
- Checkout em 3 etapas com selos de segurança e confirmação de pedido
- Área do usuário completa com pedidos mockados e timeline de status
- Dark mode sofisticado · responsividade completa · SEO básico (metadata por rota)

## Conteúdo mockado

Catálogo fictício de luxo: relógios suíços, joias, bolsas italianas, perfumes de nicho, óculos, sapatos designer, decoração assinada e artigos de viagem. Imagens via Unsplash (configurado em `next.config.ts`).
