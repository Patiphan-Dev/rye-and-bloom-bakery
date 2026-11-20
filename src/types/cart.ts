export interface CartItemVariantSelection {
  groupId: string;
  groupName: string;
  optionId: string;
  optionLabel: string;
  priceDelta: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  selections: CartItemVariantSelection[];
}

export type CouponDiscountType = "percent" | "fixed" | "free-shipping";

export interface Coupon {
  code: string;
  /** Short line shown when the coupon is applied. */
  description: string;
  /** Full human-readable conditions, shown on the promotions page. */
  conditions: string;
  discountType: CouponDiscountType;
  /** Percent (0-100) for "percent", baht for "fixed" and the max shipping waived for "free-shipping". */
  discountValue: number;
  /** Minimum spend, counted only on eligible items when eligibleCategoryIds is set. */
  minimumSpend: number;
  maxDiscount?: number;
  eligibleCategoryIds?: string[];
  validUntil: string;
}
