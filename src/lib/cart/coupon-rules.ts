import type { CartItem, Coupon } from "@/types/cart";
import { getProductById } from "@/lib/mock-data/products";
import { MOCK_TODAY_ISO } from "@/lib/mock-data/mock-clock";
import { formatCurrency } from "@/lib/utils/format";

export interface CouponCheckResult {
  success: boolean;
  message: string;
}

function lineTotal(item: CartItem): number {
  return item.unitPrice * item.quantity;
}

function isItemEligible(item: CartItem, coupon: Coupon): boolean {
  if (!coupon.eligibleCategoryIds) return true;
  const categoryId = getProductById(item.productId)?.categoryId;
  return categoryId !== undefined && coupon.eligibleCategoryIds.includes(categoryId);
}

/** Subtotal of the items the coupon applies to (all items when it has no category limit). */
export function getEligibleSubtotal(items: CartItem[], coupon: Coupon): number {
  return items.filter((item) => isItemEligible(item, coupon)).reduce((sum, item) => sum + lineTotal(item), 0);
}

function isExpired(coupon: Coupon): boolean {
  return new Date(coupon.validUntil) < new Date(MOCK_TODAY_ISO);
}

export function checkCouponEligibility(items: CartItem[], coupon: Coupon): CouponCheckResult {
  if (isExpired(coupon)) {
    return { success: false, message: `คูปอง ${coupon.code} หมดอายุแล้ว` };
  }

  const eligibleSubtotal = getEligibleSubtotal(items, coupon);
  if (coupon.eligibleCategoryIds && eligibleSubtotal === 0) {
    return { success: false, message: `ในตะกร้ายังไม่มีสินค้าที่ร่วมรายการคูปอง ${coupon.code}` };
  }
  if (eligibleSubtotal < coupon.minimumSpend) {
    const scope = coupon.eligibleCategoryIds ? "ยอดสินค้าที่ร่วมรายการ" : "ยอดสั่งซื้อ";
    return {
      success: false,
      message: `${scope}ต้องถึง ${formatCurrency(coupon.minimumSpend)} จึงจะใช้คูปองนี้ได้`,
    };
  }

  return { success: true, message: `ใช้คูปอง ${coupon.code} แล้ว: ${coupon.description}` };
}

/** Discount on goods (never on shipping). Returns 0 when the cart no longer qualifies. */
export function calculateCouponDiscount(items: CartItem[], coupon: Coupon | null): number {
  if (!coupon || coupon.discountType === "free-shipping") return 0;
  if (!checkCouponEligibility(items, coupon).success) return 0;

  const eligibleSubtotal = getEligibleSubtotal(items, coupon);
  const rawDiscount =
    coupon.discountType === "percent"
      ? Math.round((eligibleSubtotal * coupon.discountValue) / 100)
      : coupon.discountValue;
  const cappedDiscount = coupon.maxDiscount ? Math.min(rawDiscount, coupon.maxDiscount) : rawDiscount;
  return Math.min(cappedDiscount, eligibleSubtotal);
}

/** Portion of the shipping fee a free-shipping coupon pays for. */
export function calculateShippingWaiver(items: CartItem[], coupon: Coupon | null, shippingFee: number): number {
  if (!coupon || coupon.discountType !== "free-shipping") return 0;
  if (!checkCouponEligibility(items, coupon).success) return 0;
  return Math.min(shippingFee, coupon.discountValue);
}
