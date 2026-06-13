import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  ShieldCheck,
  Lock,
  Truck,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Newsletter } from "@/components/shared/newsletter";
import { categories } from "@/lib/data/categories";

const institucional = [
  { label: "Sobre a Maison", href: "#" },
  { label: "Nossa curadoria", href: "#" },
  { label: "Marcas", href: "/produtos" },
  { label: "Trabalhe conosco", href: "#" },
];

const atendimento = [
  { label: "Central de ajuda", href: "#" },
  { label: "Trocas e devoluções", href: "#" },
  { label: "Entregas", href: "#" },
  { label: "Contato", href: "#" },
];

export function Footer() {
  return (
    <footer>
      <Newsletter />

      <div className="border-t border-border bg-background">
        <div className="container py-16">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            <div className="col-span-2 md:col-span-1">
              <p className="font-serif text-xl tracking-[0.3em]">MAISON</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Um marketplace de luxo dedicado à curadoria de peças
                autênticas e atemporais.
              </p>
              <div className="mt-6 flex gap-2">
                {[Instagram, Facebook, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Rede social"
                    className="flex h-9 w-9 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <FooterColumn title="Institucional" links={institucional} />
            <FooterColumn title="Atendimento" links={atendimento} />
            <FooterColumn
              title="Categorias"
              links={categories.map((c) => ({
                label: c.name,
                href: `/produtos?categoria=${c.slug}`,
              }))}
            />

            <div>
              <p className="mb-4 text-[11px] uppercase tracking-luxe text-muted-foreground">
                Garantias
              </p>
              <ul className="space-y-3 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0" /> Autenticidade
                  garantida
                </li>
                <li className="flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0" /> Pagamento seguro
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="h-4 w-4 shrink-0" /> Entrega rastreada
                </li>
              </ul>
            </div>
          </div>

          <Separator className="my-10" />

          <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground md:flex-row">
            <p>© 2026 MAISON. Todos os direitos reservados.</p>
            <p className="tracking-wide">Visa · Mastercard · Amex · Pix</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-4 text-[11px] uppercase tracking-luxe text-muted-foreground">
        {title}
      </p>
      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
