import { ShieldCheck, Truck, RotateCcw, Lock } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Autenticidade garantida",
    text: "Cada peça é verificada por especialistas.",
  },
  {
    icon: Truck,
    title: "Entrega segura",
    text: "Envio rastreado e assegurado.",
  },
  {
    icon: RotateCcw,
    title: "Devolução facilitada",
    text: "Até 30 dias para trocar ou devolver.",
  },
  {
    icon: Lock,
    title: "Pagamento protegido",
    text: "Criptografia de ponta a ponta.",
  },
];

export function TrustBlock() {
  return (
    <section className="border-y border-border">
      <div className="container grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex items-start gap-4 px-2 py-6 lg:justify-center lg:px-6"
          >
            <Icon
              className="h-6 w-6 shrink-0 text-gold-dark dark:text-gold"
              strokeWidth={1.5}
            />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
