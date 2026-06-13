import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/types";

const config: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "gold" | "outline" | "destructive" }
> = {
  confirmado: { label: "Confirmado", variant: "outline" },
  preparando: { label: "Preparando", variant: "outline" },
  enviado: { label: "Enviado", variant: "gold" },
  entregue: { label: "Entregue", variant: "secondary" },
  cancelado: { label: "Cancelado", variant: "destructive" },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, variant } = config[status];
  return (
    <Badge variant={variant} className="text-[10px] uppercase tracking-[0.1em]">
      {label}
    </Badge>
  );
}
