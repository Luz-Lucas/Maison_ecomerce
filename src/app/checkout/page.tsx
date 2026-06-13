"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Stepper, type CheckoutStep } from "@/components/checkout/stepper";
import { DeliveryStep } from "@/components/checkout/delivery-step";
import {
  PaymentStep,
  type PaymentMethodType,
} from "@/components/checkout/payment-step";
import { ReviewStep } from "@/components/checkout/review-step";
import { OrderSuccess } from "@/components/checkout/order-success";
import { CheckoutSummary } from "@/components/checkout/checkout-summary";
import { useCartStore } from "@/store/cart-store";
import { getProduct, mockAddresses } from "@/lib/data";
import { getCouponDiscount, getShippingOptions } from "@/lib/shipping";

function buildOrderNumber(productIds: string[]): string {
  const seed = productIds
    .join("")
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const digits = String(10000 + (seed % 90000));
  return `MAI-2026-${digits}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, couponCode, clearCart } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<CheckoutStep>("entrega");
  const [addressId, setAddressId] = useState(
    mockAddresses.find((a) => a.isDefault)?.id ?? mockAddresses[0].id
  );
  const [shippingId, setShippingId] = useState("padrao");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("cartao");
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => setMounted(true), []);

  const subtotal = useMemo(
    () =>
      items.reduce((sum, item) => {
        const product = getProduct(item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [items]
  );

  useEffect(() => {
    if (mounted && items.length === 0 && step !== "sucesso") {
      router.replace("/carrinho");
    }
  }, [mounted, items.length, step, router]);

  if (!mounted) {
    return <div className="container min-h-[60vh] py-12" />;
  }

  if (step === "sucesso") {
    return (
      <div className="container">
        <OrderSuccess orderNumber={orderNumber} />
      </div>
    );
  }

  if (items.length === 0) {
    return <div className="container min-h-[60vh] py-12" />;
  }

  const shipping = getShippingOptions(subtotal).find((o) => o.id === shippingId);
  const discount = getCouponDiscount(subtotal, couponCode);
  const total = subtotal - discount + (shipping?.price ?? 0);

  function confirmOrder() {
    setOrderNumber(buildOrderNumber(items.map((i) => i.productId)));
    clearCart();
    setStep("sucesso");
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="container py-10 md:py-14">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-serif text-3xl md:text-4xl">Checkout</h1>
          <Link
            href="/carrinho"
            className="text-xs uppercase tracking-luxe text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Voltar à sacola
          </Link>
        </div>
        <div className="max-w-xl">
          <Stepper current={step} onStepClick={setStep} />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          {step === "entrega" && (
            <DeliveryStep
              subtotal={subtotal}
              addressId={addressId}
              shippingId={shippingId}
              onChangeAddress={setAddressId}
              onChangeShipping={setShippingId}
              onContinue={() => setStep("pagamento")}
            />
          )}
          {step === "pagamento" && (
            <PaymentStep
              total={total}
              method={paymentMethod}
              onChangeMethod={setPaymentMethod}
              onBack={() => setStep("entrega")}
              onContinue={() => setStep("revisao")}
            />
          )}
          {step === "revisao" && (
            <ReviewStep
              items={items}
              subtotal={subtotal}
              addressId={addressId}
              shippingId={shippingId}
              paymentMethod={paymentMethod}
              onBack={() => setStep("pagamento")}
              onEdit={setStep}
              onConfirm={confirmOrder}
            />
          )}
        </div>

        <CheckoutSummary
          items={items}
          subtotal={subtotal}
          shippingId={shippingId}
          couponCode={couponCode}
        />
      </div>
    </div>
  );
}
