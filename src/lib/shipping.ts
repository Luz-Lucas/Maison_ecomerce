export const FREE_SHIPPING_THRESHOLD = 1000;
export const COUPON_DISCOUNT_RATE = 0.1;

export interface ShippingOption {
  id: string;
  label: string;
  eta: string;
  price: number;
}

export function getShippingOptions(subtotal: number): ShippingOption[] {
  return [
    {
      id: "padrao",
      label: "Padrão",
      eta: "5–8 dias úteis",
      price: subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 120,
    },
    {
      id: "expresso",
      label: "Expresso",
      eta: "2–3 dias úteis",
      price: 240,
    },
    {
      id: "white-glove",
      label: "White-Glove",
      eta: "Entrega agendada com especialista",
      price: 480,
    },
  ];
}

export function getCouponDiscount(subtotal: number, coupon: string | null) {
  if (!coupon) return 0;
  return Math.round(subtotal * COUPON_DISCOUNT_RATE);
}

export function maskCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}
