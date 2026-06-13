"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/lib/types";

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  addItem: (
    productId: string,
    quantity?: number,
    selectedVariants?: Record<string, string>
  ) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  clearCart: () => void;
  totalItems: () => number;
}

const VALID_COUPONS = ["MAISON10", "BEMVINDO"];

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      addItem: (productId, quantity = 1, selectedVariants = {}) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === productId
                  ? { ...i, quantity: i.quantity + quantity, selectedVariants }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { productId, quantity, selectedVariants }],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId ? { ...i, quantity } : i
                ),
        })),
      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        if (VALID_COUPONS.includes(normalized)) {
          set({ couponCode: normalized });
          return true;
        }
        return false;
      },
      removeCoupon: () => set({ couponCode: null }),
      clearCart: () => set({ items: [], couponCode: null }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "maison-cart" }
  )
);
