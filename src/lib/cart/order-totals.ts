import type { CartItem, Coupon } from "@/types/cart";
import { calculateCouponDiscount, calculateShippingWaiver } from "./coupon-rules";

export interface OrderTotals {
  subtotal: number;
  /** null = not known yet (cart page, before a delivery zone is chosen). */
  shippingFee: number | null;
  discount: number;
  total: number;
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateOrderTotals(items: CartItem[], coupon: Coupon | null, baseShippingFee: number | null): OrderTotals {
  const subtotal = calculateSubtotal(items);
  const goodsDiscount = calculateCouponDiscount(items, coupon);
  const shippingWaiver = baseShippingFee === null ? 0 : calculateShippingWaiver(items, coupon, baseShippingFee);
  const shippingFee = baseShippingFee === null ? null : baseShippingFee - shippingWaiver;
  const total = Math.max(0, subtotal - goodsDiscount + (shippingFee ?? 0));

  return { subtotal, shippingFee, discount: goodsDiscount, total };
}
