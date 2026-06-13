import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OrderSuccess({ orderNumber }: { orderNumber: string }) {
  return (
    <div className="flex flex-col items-center py-16 text-center md:py-24">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-dark text-primary-foreground dark:bg-gold dark:text-gold-foreground">
        <Check className="h-7 w-7" />
      </span>
      <h1 className="mt-8 font-serif text-3xl md:text-4xl">Pedido confirmado</h1>
      <p className="mt-3 text-sm uppercase tracking-luxe text-muted-foreground">
        Pedido {orderNumber}
      </p>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
        Enviamos a confirmação para o seu e-mail. Cada peça passa por uma última
        verificação de autenticidade antes do envio — você receberá o código de
        rastreamento em breve.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/conta/pedidos">Acompanhar pedido</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Voltar à loja</Link>
        </Button>
      </div>
    </div>
  );
}
