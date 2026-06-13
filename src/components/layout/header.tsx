import Link from "next/link";
import { MegaMenu } from "@/components/layout/mega-menu";
import { SearchBar } from "@/components/layout/search-bar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { HeaderActions } from "@/components/layout/header-actions";
import { categories } from "@/lib/data/categories";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Microbarra de confiança */}
      <div className="bg-primary text-primary-foreground">
        <p className="container py-2 text-center text-[10px] uppercase tracking-luxe sm:text-[11px]">
          Autenticidade garantida em todas as peças · Entrega assegurada
        </p>
      </div>

      {/* Linha principal */}
      <div className="container flex h-20 items-center gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <MobileNav />
        </div>

        <Link
          href="/"
          className="font-serif text-2xl tracking-[0.3em] lg:text-[26px]"
          aria-label="MAISON — página inicial"
        >
          MAISON
        </Link>

        <div className="mx-auto hidden w-full max-w-xl lg:block">
          <SearchBar />
        </div>

        <div className="ml-auto">
          <HeaderActions />
        </div>
      </div>

      {/* Navegação desktop */}
      <nav className="relative hidden border-t border-border lg:block">
        <div className="container flex h-12 items-center gap-7">
          <MegaMenu />
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.slug}
              href={`/produtos?categoria=${category.slug}`}
              className="text-[12px] uppercase tracking-luxe text-foreground/80 transition-colors hover:text-foreground"
            >
              {category.name}
            </Link>
          ))}
          <Link
            href="/produtos?ordenar=novidades"
            className="text-[12px] uppercase tracking-luxe text-foreground/80 transition-colors hover:text-foreground"
          >
            Novidades
          </Link>
          <Link
            href="/produtos"
            className="ml-auto text-[12px] uppercase tracking-luxe text-gold-dark transition-colors hover:text-foreground dark:text-gold"
          >
            Toda a coleção
          </Link>
        </div>
      </nav>

      {/* Busca mobile */}
      <div className="container py-3 lg:hidden">
        <SearchBar />
      </div>
    </header>
  );
}
