import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export function EmptyCart() {
  return (
    <EmptyState
      icon={ShoppingBag}
      title="Sua sacola está vazia"
      description="As peças que você adicionar aparecerão aqui, prontas para finalizar a compra."
    >
      <Button asChild size="lg">
        <Link href="/produtos">Explorar a coleção</Link>
      </Button>
    </EmptyState>
  );
}
