import type { Product, ProductVariantGroup, StockStatus } from "@/types/product";
import { resolveMedia, unsplashUrl } from "@/lib/media/resolve-media";
import { isoDaysBeforeMockToday } from "./mock-clock";

/** A product photo: an Unsplash id, optionally overridden by a generated /media/<mediaId>.webp. */
export interface SeedImage {
  unsplashId: string;
  mediaId?: string;
}

export interface ProductSeed {
  slug: string;
  name: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  allergens: string[];
  leadTimeDays?: number;
  storageInstructions: string;
  shelfLifeDays: number;
  weightGrams: number;
  price: number;
  compareAtPrice?: number;
  images: SeedImage[];
  stockQuantity: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  isSeasonal?: boolean;
  rating: number;
  reviewCount: number;
  variantGroups?: ProductVariantGroup[];
  daysAgoCreated: number;
}

const LOW_STOCK_THRESHOLD = 5;

function resolveStockStatus(quantity: number): StockStatus {
  if (quantity <= 0) return "out-of-stock";
  if (quantity <= LOW_STOCK_THRESHOLD) return "low-stock";
  return "in-stock";
}

function resolveSeedImageUrl(image: SeedImage): string {
  const fallbackUrl = unsplashUrl(image.unsplashId);
  return image.mediaId ? resolveMedia(image.mediaId, fallbackUrl) : fallbackUrl;
}

export function buildProduct(seed: ProductSeed, index: number): Product {
  const id = `prod-${String(index + 1).padStart(3, "0")}`;
  const sku = `RB-${seed.categoryId.replace("cat-", "").toUpperCase().slice(0, 3)}-${String(index + 1).padStart(3, "0")}`;

  return {
    id,
    slug: seed.slug,
    name: seed.name,
    categoryId: seed.categoryId,
    shortDescription: seed.shortDescription,
    description: seed.description,
    ingredients: seed.ingredients,
    allergens: seed.allergens,
    leadTimeDays: seed.leadTimeDays ?? 0,
    storageInstructions: seed.storageInstructions,
    shelfLifeDays: seed.shelfLifeDays,
    weightGrams: seed.weightGrams,
    sku,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    images: seed.images.map((image, imageIndex) => ({
      id: `${id}-img-${imageIndex + 1}`,
      url: resolveSeedImageUrl(image),
      alt: `${seed.name} รูปที่ ${imageIndex + 1}`,
    })),
    stockStatus: resolveStockStatus(seed.stockQuantity),
    stockQuantity: seed.stockQuantity,
    isBestSeller: seed.isBestSeller ?? false,
    isNew: seed.isNew ?? false,
    isSeasonal: seed.isSeasonal ?? false,
    rating: seed.rating,
    reviewCount: seed.reviewCount,
    variantGroups: seed.variantGroups ?? [],
    relatedProductIds: [],
    createdAt: isoDaysBeforeMockToday(seed.daysAgoCreated),
  };
}

/** Whole-cake sizes as Thai bakeries sell them: 1 pound ≈ 6-inch, 2 pounds ≈ 8-inch. */
export function cakeSizeVariantGroup(twoPoundPriceDelta: number): ProductVariantGroup {
  return {
    id: "size",
    name: "ขนาด",
    options: [
      { id: "size-1lb", label: "1 ปอนด์ (6 นิ้ว, 6-8 ที่)", priceDelta: 0 },
      { id: "size-2lb", label: "2 ปอนด์ (8 นิ้ว, 12-15 ที่)", priceDelta: twoPoundPriceDelta },
    ],
  };
}

export const flavorVariantGroup = (flavors: string[]): ProductVariantGroup => ({
  id: "flavor",
  name: "รสชาติ",
  options: flavors.map((flavor, i) => ({
    id: `flavor-${i}`,
    label: flavor,
    priceDelta: 0,
  })),
});
