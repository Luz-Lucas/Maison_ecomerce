"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SecurityBadges } from "@/components/checkout/security-badges";
import { mockAddresses, getProduct } from "@/lib/data";
import { formatPriceCents } from "@/lib/utils";
import { getShippingOptions } from "@/lib/shipping";
import type { CartItem } from "@/lib/types";
import type { CheckoutStep } from "@/components/checkout/stepper";
import type { PaymentMethodType } from "@/components/checkout/payment-step";

interface ReviewStepProps {
  items: CartItem[];
  subtotal: number;
  addressId: string;
  shippingId: string;
  paymentMethod: PaymentMethodType;
  onBack: () => void;
  onEdit: (step: CheckoutStep) => void;
  onConfirm: () => void;
}

const paymentLabels: Record<PaymentMethodType, string> = {
  cartao: "Cartão de crédito",
  pix: "Pix",
  boleto: "Boleto bancário",
};

export function ReviewStep({
  items,
  subtotal,
  addressId,
  shippingId,
  paymentMethod,
  onBack,
  onEdit,
  onConfirm,
}: ReviewStepProps) {
  const [accepted, setAccepted] = useState(false);
  const [processing, setProcessing] = useState(false);

  const address = mockAddresses.find((a) => a.id === addressId);
  const shipping = getShippingOptions(subtotal).find((o) => o.id === shippingId);

  function handleConfirm() {
    setProcessing(true);
    setTimeout(() => {
      onConfirm();
    }, 1200);
  }

  return (
    <div>
      <h2 className="font-serif text-2xl">Revisão do pedido</h2>

      <div className="mt-6 space-y-4">
        <ReviewBlock title="Entrega" onEdit={() => onEdit("entrega")}>
          {address && (
            <>
              <p>{address.recipient}</p>
              <p>
                {address.street}, {address.number}
                {address.complement ? ` — ${address.complement}` : ""}
              </p>
              <p>
                {address.neighborhood}, {address.city}/{address.state} ·{" "}
                {address.zipCode}
              </p>
            </>
          )}
        </ReviewBlock>

        <ReviewBlock title="Envio" onEdit={() => onEdit("entrega")}>
          {shipping && (
            <p>
              {shipping.label} · {shipping.eta} —{" "}
              {shipping.price === 0 ? "Grátis" : formatPriceCents(shipping.price)}
            </p>
          )}
        </ReviewBlock>

        <ReviewBlock title="Pagamento" onEdit={() => onEdit("pagamento")}>
          <p>{paymentLabels[paymentMethod]}</p>
        </ReviewBlock>
      </div>

      <Separator className="my-6" />

      <ul className="space-y-4">
        {items.map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          return (
            <li key={item.productId} className="flex items-center gap-4">
              <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-serif text-sm">{product.name}</p>
                <p className="text-xs text-muted-foreground">
                  Qtd: {item.quantity}
                </p>
              </div>
              <p className="text-sm font-medium">
                {formatPriceCents(product.price * item.quantity)}
              </p>
            </li>
          );
        })}
      </ul>

      <Label className="mt-8 flex cursor-pointer items-center gap-2.5 font-normal">
        <Checkbox
          checked={accepted}
          onCheckedChange={(v) => setAccepted(Boolean(v))}
        />
        <span className="text-sm text-muted-foreground">
          Li e aceito os termos de compra e a política de devolução.
        </span>
      </Label>

      <div className="mt-6 flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack} disabled={processing}>
          Voltar
        </Button>
        <Button
          variant="gold"
          size="lg"
          className="flex-1"
          disabled={!accepted || processing}
          onClick={handleConfirm}
        >
          {processing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Processando...
            </>
          ) : (
            "Confirmar pedido"
          )}
        </Button>
      </div>

      <SecurityBadges />
    </div>
  );
}

function ReviewBlock({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-sm border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
          {title}
        </p>
        <button
          type="button"
          onClick={onEdit}
          className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Alterar
        </button>
      </div>
      <div className="mt-2 space-y-0.5 text-sm">{children}</div>
    </div>
  );
}
