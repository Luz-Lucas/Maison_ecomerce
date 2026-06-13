"use client";

import { useState } from "react";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPriceCents } from "@/lib/utils";

function maskCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function ShippingEstimate({ freeShipping }: { freeShipping: boolean }) {
  const [cep, setCep] = useState("");
  const [calculated, setCalculated] = useState(false);

  const ready = cep.replace(/\D/g, "").length === 8;

  return (
    <div className="rounded-sm border border-border p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Truck className="h-4 w-4 text-muted-foreground" />
        Calcular frete e prazo
      </div>
      <div className="mt-3 flex gap-2">
        <Input
          inputMode="numeric"
          value={cep}
          onChange={(e) => {
            setCep(maskCep(e.target.value));
            setCalculated(false);
          }}
          placeholder="00000-000"
          aria-label="Digite seu CEP"
          className="h-10"
        />
        <Button
          variant="outline"
          className="h-10"
          disabled={!ready}
          onClick={() => setCalculated(true)}
        >
          Calcular
        </Button>
      </div>

      {calculated && (
        <ul className="mt-4 space-y-2 text-sm animate-fade-in">
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Padrão · 5–8 dias úteis</span>
            <span className="font-medium">
              {freeShipping ? "Grátis" : formatPriceCents(120)}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">Expresso · 2–3 dias úteis</span>
            <span className="font-medium">{formatPriceCents(240)}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">
              White-Glove · entrega agendada
            </span>
            <span className="font-medium">{formatPriceCents(480)}</span>
          </li>
        </ul>
      )}
    </div>
  );
}
