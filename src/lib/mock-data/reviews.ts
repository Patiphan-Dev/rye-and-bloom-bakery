import type { Review } from "@/types/review";
import { products } from "./products";
import { isoDaysBeforeMockToday } from "./mock-clock";
import type { ReviewSeed } from "./seeds/review-seed";
import { breadCakeReviewSeeds } from "./seeds/reviews-bread-cake.seeds";
import { sweetsReviewSeeds } from "./seeds/reviews-sweets.seeds";

const reviewSeedsBySlug: Record<string, ReviewSeed[]> = { ...breadCakeReviewSeeds, ...sweetsReviewSeeds };

function buildReview(productId: string, seed: ReviewSeed, index: number): Review {
  return {
    id: `review-${productId}-${index + 1}`,
    productId,
    customerName: seed.customerName,
    rating: seed.rating,
    title: seed.title,
    comment: seed.comment,
    createdAt: isoDaysBeforeMockToday(seed.daysAgo),
    verifiedPurchase: seed.verifiedPurchase,
    helpfulCount: seed.helpfulCount,
  };
}

function byNewestFirst(a: Review, b: Review): number {
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}

export const reviews: Review[] = products
  .flatMap((product) =>
    (reviewSeedsBySlug[product.slug] ?? []).map((seed, index) => buildReview(product.id, seed, index)),
  )
  .sort(byNewestFirst);

export function getReviewsForProduct(productId: string): Review[] {
  return reviews.filter((review) => review.productId === productId);
}

/** Most helpful reviews, at most one per product so the home page shows variety. */
export function getFeaturedReviews(limit = 6): Review[] {
  const sorted = [...reviews].sort((a, b) => b.helpfulCount - a.helpfulCount);
  const seenProductIds = new Set<string>();
  const featured: Review[] = [];

  for (const review of sorted) {
    if (!review.productId || seenProductIds.has(review.productId)) continue;
    seenProductIds.add(review.productId);
    featured.push(review);
    if (featured.length === limit) break;
  }

  return featured;
}
