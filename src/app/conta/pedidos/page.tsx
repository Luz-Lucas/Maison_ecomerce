import Link from "next/link";
import { Package } from "lucide-react";
import { OrderCard } from "@/components/account/order-card";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { mockOrders } from "@/lib/data";

export default function OrdersPage() {
  return (
    <div>
      <h2 className="font-serif text-2xl">Meus pedidos</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Acompanhe o status e os detalhes de cada compra.
      </p>

      {mockOrders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Você ainda não fez pedidos"
          description="Quando concluir uma compra, ela aparecerá aqui."
        >
          <Button asChild>
            <Link href="/produtos">Explorar a coleção</Link>
          </Button>
        </EmptyState>
      ) : (
        <div className="mt-8 space-y-5">
          {mockOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
