"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/store/cart-store";
import { formatPriceCents } from "@/lib/utils";
import {
  getShippingOptions,
  getCouponDiscount,
  maskCep,
} from "@/lib/shipping";

export function OrderSummary({ subtotal }: { subtotal: number }) {
  const router = useRouter();
  const { couponCode, applyCoupon, removeCoupon } = useCartStore();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState(false);
  const [cep, setCep] = useState("");
  const [shippingCalculated, setShippingCalculated] = useState(false);
  const [shippingId, setShippingId] = useState("padrao");

  const options = getShippingOptions(subtotal);
  const selectedShipping = options.find((o) => o.id === shippingId);
  const shippingCost =
    shippingCalculated && selectedShipping ? selectedShipping.price : 0;
  const discount = getCouponDiscount(subtotal, couponCode);
  const total = subtotal - discount + shippingCost;

  const cepReady = cep.replace(/\D/g, "").length === 8;

  function handleApplyCoupon() {
    const ok = applyCoupon(couponInput);
    setCouponError(!ok);
    if (ok) setCouponInput("");
  }

  return (
    <div className="rounded-sm border border-border p-6 lg:sticky lg:top-28">
      <h2 className="font-serif text-xl">Resumo</h2>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPriceCents(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex items-center justify-between text-gold-dark dark:text-gold">
            <span className="flex items-center gap-1.5">
              Cupom {couponCode} (−10%)
              <button
                type="button"
                aria-label="Remover cupom"
                onClick={removeCoupon}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
            <span>−{formatPriceCents(discount)}</span>
          </div>
        )}
        {shippingCalculated && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Frete</span>
            <span>
              {shippingCost === 0 ? "Grátis" : formatPriceCents(shippingCost)}
            </span>
          </div>
        )}
      </div>

      {/* Cupom */}
      {!couponCode && (
        <div className="mt-5">
          <div className="flex gap-2">
            <Input
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value);
                setCouponError(false);
              }}
              placeholder="Cupom de desconto"
              className="h-10"
            />
            <Button variant="outline" className="h-10" onClick={handleApplyCoupon}>
              Aplicar
            </Button>
          </div>
          {couponError && (
            <p className="mt-2 text-xs text-destructive">Cupom inválido.</p>
          )}
        </div>
      )}

      {/* Frete */}
      <div className="mt-5">
        <div className="flex gap-2">
          <Input
            inputMode="numeric"
            value={cep}
            onChange={(e) => {
              setCep(maskCep(e.target.value));
              setShippingCalculated(false);
            }}
            placeholder="CEP de entrega"
            className="h-10"
          />
          <Button
            variant="outline"
            className="h-10"
            disabled={!cepReady}
            onClick={() => setShippingCalculated(true)}
          >
            Calcular
          </Button>
        </div>

        {shippingCalculated && (
          <RadioGroup
            value={shippingId}
            onValueChange={setShippingId}
            className="mt-4 space-y-1"
          >
            {options.slice(0, 2).map((option) => (
              <Label
                key={option.id}
                htmlFor={`ship-${option.id}`}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-sm border border-border p-3 font-normal"
              >
                <span className="flex items-center gap-3">
                  <RadioGroupItem value={option.id} id={`ship-${option.id}`} />
                  <span>
                    <span className="block text-sm">{option.label}</span>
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
        )}
      </div>

      <Separator className="my-5" />

      <div className="flex items-baseline justify-between">
        <span className="text-sm">Total</span>
        <span className="text-2xl font-medium">{formatPriceCents(total)}</span>
      </div>

      <Button
        size="lg"
        className="mt-6 w-full"
        onClick={() => router.push("/checkout")}
      >
        Finalizar compra
      </Button>

      <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1">
          <Lock className="h-3 w-3" /> Pagamento seguro
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck className="h-3 w-3" /> Autenticidade garantida
        </span>
      </div>

      <Button
        asChild
        variant="ghost"
        className="mt-2 w-full text-xs text-muted-foreground"
      >
        <Link href="/produtos">Continuar comprando</Link>
      </Button>
    </div>
  );
}
