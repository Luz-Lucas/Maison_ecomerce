"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SecurityBadges } from "@/components/checkout/security-badges";
import { mockAddresses } from "@/lib/data";
import { formatPriceCents } from "@/lib/utils";
import { getShippingOptions } from "@/lib/shipping";

interface DeliveryStepProps {
  subtotal: number;
  addressId: string;
  shippingId: string;
  onChangeAddress: (id: string) => void;
  onChangeShipping: (id: string) => void;
  onContinue: () => void;
}

export function DeliveryStep({
  subtotal,
  addressId,
  shippingId,
  onChangeAddress,
  onChangeShipping,
  onContinue,
}: DeliveryStepProps) {
  const [showNewAddress, setShowNewAddress] = useState(false);
  const options = getShippingOptions(subtotal);

  return (
    <div>
      <h2 className="font-serif text-2xl">Endereço de entrega</h2>

      <RadioGroup
        value={addressId}
        onValueChange={(v) => {
          onChangeAddress(v);
          setShowNewAddress(false);
        }}
        className="mt-6 space-y-3"
      >
        {mockAddresses.map((address) => (
          <Label
            key={address.id}
            htmlFor={`addr-${address.id}`}
            className="flex cursor-pointer items-start gap-3 rounded-sm border border-border p-4 font-normal has-[:checked]:border-foreground"
          >
            <RadioGroupItem
              value={address.id}
              id={`addr-${address.id}`}
              className="mt-0.5"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{address.label}</span>
                {address.isDefault && (
                  <Badge variant="secondary" className="text-[10px]">
                    Padrão
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {address.recipient} · {address.street}, {address.number}
                {address.complement ? ` — ${address.complement}` : ""}
              </p>
              <p className="text-sm text-muted-foreground">
                {address.neighborhood}, {address.city}/{address.state} ·{" "}
                {address.zipCode}
              </p>
            </div>
          </Label>
        ))}
      </RadioGroup>

      <button
        type="button"
        onClick={() => setShowNewAddress((v) => !v)}
        className="mt-3 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Plus className="h-4 w-4" /> Adicionar novo endereço
      </button>

      {showNewAddress && (
        <div className="mt-4 grid grid-cols-2 gap-4 rounded-sm border border-border p-4 animate-fade-in">
          <Field label="Nome completo" className="col-span-2" />
          <Field label="CEP" />
          <Field label="Número" />
          <Field label="Rua" className="col-span-2" />
          <Field label="Complemento" className="col-span-2" />
          <Field label="Bairro" />
          <Field label="Cidade" />
        </div>
      )}

      <h2 className="mt-10 font-serif text-2xl">Forma de envio</h2>
      <RadioGroup
        value={shippingId}
        onValueChange={onChangeShipping}
        className="mt-6 space-y-3"
      >
        {options.map((option) => (
          <Label
            key={option.id}
            htmlFor={`ship-${option.id}`}
            className="flex cursor-pointer items-center justify-between gap-3 rounded-sm border border-border p-4 font-normal has-[:checked]:border-foreground"
          >
            <span className="flex items-center gap-3">
              <RadioGroupItem value={option.id} id={`ship-${option.id}`} />
              <span>
                <span className="block text-sm font-medium">{option.label}</span>
                <span className="block text-xs text-muted-foreground">
                  {option.eta}
                </span>
              </span>
            </span>
            <span className="text-sm font-medium">
              {option.price === 0 ? "Grátis" : formatPriceCents(option.price)}
            </span>
          </Label>
        ))}
      </RadioGroup>

      <Button size="lg" className="mt-8 w-full" onClick={onContinue}>
        Continuar para pagamento
      </Button>

      <SecurityBadges />
    </div>
  );
}

function Field({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <Input className="mt-1.5 h-10" />
    </div>
  );
}
