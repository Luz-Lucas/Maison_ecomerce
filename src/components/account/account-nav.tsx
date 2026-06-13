"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/conta", label: "Perfil", icon: User },
  { href: "/conta/pedidos", label: "Pedidos", icon: Package },
  { href: "/conta/favoritos", label: "Favoritos", icon: Heart },
  { href: "/conta/enderecos", label: "Endereços", icon: MapPin },
  { href: "/conta/pagamentos", label: "Pagamentos", icon: CreditCard },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav className="scrollbar-none -mx-6 flex gap-1 overflow-x-auto px-6 lg:mx-0 lg:flex-col lg:gap-0.5 lg:px-0">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex shrink-0 items-center gap-3 whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors lg:border-b-0 lg:border-l-2 lg:px-4",
              active
                ? "border-foreground font-medium text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
      <Link
        href="/entrar"
        className="flex shrink-0 items-center gap-3 whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground lg:border-b-0 lg:border-l-2 lg:px-4"
      >
        <LogOut className="h-4 w-4" />
        Sair
      </Link>
    </nav>
  );
}
