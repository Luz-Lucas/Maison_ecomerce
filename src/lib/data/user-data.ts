import type { Address, Order, PaymentMethod, User } from "@/lib/types";

export const mockUser: User = {
  id: "user-1",
  name: "Helena Vasconcelos",
  email: "helena.vasconcelos@email.com",
  phone: "(11) 98765-4321",
  memberSince: "2021-05-14",
};

export const mockAddresses: Address[] = [
  {
    id: "addr-1",
    label: "Casa",
    recipient: "Helena Vasconcelos",
    street: "Rua Oscar Freire",
    number: "1200",
    complement: "Apto 142",
    neighborhood: "Jardins",
    city: "São Paulo",
    state: "SP",
    zipCode: "01426-001",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Trabalho",
    recipient: "Helena Vasconcelos",
    street: "Av. Brigadeiro Faria Lima",
    number: "3477",
    complement: "Torre B, 8º andar",
    neighborhood: "Itaim Bibi",
    city: "São Paulo",
    state: "SP",
    zipCode: "04538-133",
    isDefault: false,
  },
];

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: "pay-1",
    brand: "Visa",
    last4: "4242",
    holder: "HELENA VASCONCELOS",
    expiry: "09/28",
    isDefault: true,
  },
  {
    id: "pay-2",
    brand: "Mastercard",
    last4: "8810",
    holder: "HELENA VASCONCELOS",
    expiry: "03/27",
    isDefault: false,
  },
];

export const mockOrders: Order[] = [
  {
    id: "MAI-2026-08412",
    date: "2026-05-28",
    status: "enviado",
    items: [{ productId: "prod-1", quantity: 1, priceAtPurchase: 68900 }],
    subtotal: 68900,
    shipping: 0,
    discount: 0,
    total: 68900,
    trackingCode: "BR983412675SP",
    estimatedDelivery: "2026-06-16",
    addressId: "addr-1",
  },
  {
    id: "MAI-2026-07931",
    date: "2026-04-15",
    status: "entregue",
    items: [
      { productId: "prod-9", quantity: 1, priceAtPurchase: 2890 },
      { productId: "prod-14", quantity: 1, priceAtPurchase: 1640 },
    ],
    subtotal: 4530,
    shipping: 0,
    discount: 453,
    total: 4077,
    trackingCode: "BR981203748SP",
    estimatedDelivery: "2026-04-24",
    addressId: "addr-1",
  },
  {
    id: "MAI-2026-06458",
    date: "2026-02-02",
    status: "entregue",
    items: [{ productId: "prod-5", quantity: 1, priceAtPurchase: 24500 }],
    subtotal: 24500,
    shipping: 120,
    discount: 0,
    total: 24620,
    trackingCode: "BR977845120SP",
    estimatedDelivery: "2026-02-12",
    addressId: "addr-2",
  },
  {
    id: "MAI-2025-04210",
    date: "2025-11-20",
    status: "cancelado",
    items: [{ productId: "prod-18", quantity: 1, priceAtPurchase: 8900 }],
    subtotal: 8900,
    shipping: 0,
    discount: 0,
    total: 8900,
    estimatedDelivery: "2025-12-01",
    addressId: "addr-1",
  },
];
