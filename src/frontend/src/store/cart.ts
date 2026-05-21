import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  packType?: "3-pack" | "6-pack";
  selections?: { legendCount: number; nutellaCount: number };
  /** Minimum order quantity enforced per product */
  minQty?: number;
  /** Selected pack variant for products with pack sizes */
  selectedPackVariant?: { id: string; name: string; price: number };
}

export interface MinQtyViolation {
  id: string;
  name: string;
  currentQty: number;
  minQty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  couponCode: string;
  couponDiscount: number;
  couponError: string;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setCouponCode: (code: string) => void;
  setCouponDiscount: (discount: number) => void;
  setCouponError: (error: string) => void;
  getSubtotal: () => number;
  getTotal: () => number;
  getItemCount: () => number;
  validateMinQuantities: () => MinQtyViolation[];
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: "",
      couponDiscount: 0,
      couponError: "",

      addItem: (item) =>
        set((state) => {
          // Enforce minimum quantity on add
          const enforcedQty =
            item.minQty && item.quantity < item.minQty
              ? item.minQty
              : item.quantity;
          const normalizedItem = { ...item, quantity: enforcedQty };
          // Use pack variant price if present
          const effectivePrice = item.selectedPackVariant?.price ?? item.price;
          const itemWithPrice = { ...normalizedItem, price: effectivePrice };
          // Match by productId + selectedPackVariant.id if pack variant exists
          const existing = state.items.find((i) => {
            if (i.productId !== item.productId) return false;
            if (item.selectedPackVariant && i.selectedPackVariant) {
              return i.selectedPackVariant.id === item.selectedPackVariant.id;
            }
            return !item.selectedPackVariant && !i.selectedPackVariant;
          });
          if (existing) {
            const newQty = existing.quantity + enforcedQty;
            return {
              items: state.items.map((i) =>
                i.id === existing.id ? { ...i, quantity: newQty } : i,
              ),
            };
          }
          return { items: [...state.items, itemWithPrice] };
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) =>
                  i.id === id ? { ...i, quantity: qty } : i,
                ),
        })),

      clearCart: () =>
        set({ items: [], couponCode: "", couponDiscount: 0, couponError: "" }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      setCouponCode: (code) => set({ couponCode: code }),
      setCouponDiscount: (discount) => set({ couponDiscount: discount }),
      setCouponError: (error) => set({ couponError: error }),

      getSubtotal: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal();
        return Math.max(0, subtotal - get().couponDiscount);
      },

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      validateMinQuantities: () => {
        const violations: MinQtyViolation[] = [];
        for (const item of get().items) {
          if (item.minQty && item.quantity < item.minQty) {
            violations.push({
              id: item.id,
              name: item.name,
              currentQty: item.quantity,
              minQty: item.minQty,
            });
          }
        }
        return violations;
      },
    }),
    {
      name: "sundays-cart",
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        couponDiscount: state.couponDiscount,
      }),
    },
  ),
);

// Hook to apply coupon via backend — must be used inside a React component
export function useApplyCoupon() {
  const { actor } = useActor(createActor);
  const { setCouponDiscount, setCouponError, setCouponCode, getSubtotal } =
    useCartStore();

  return async (code: string) => {
    if (!actor) {
      setCouponError("Service unavailable. Please try again.");
      return;
    }
    const orderTotal = getSubtotal();
    try {
      const result = await actor.validateCouponCode(
        code,
        orderTotal,
        orderTotal,
        "",
      );
      if (result === null || (Array.isArray(result) && result.length === 0)) {
        setCouponError("Invalid or expired coupon code.");
        setCouponDiscount(0);
      } else {
        const discount = Array.isArray(result)
          ? (result[0] as number)
          : (result as number);
        setCouponCode(code);
        setCouponDiscount(discount);
        setCouponError("");
      }
    } catch {
      setCouponError("Failed to validate coupon. Please try again.");
      setCouponDiscount(0);
    }
  };
}
