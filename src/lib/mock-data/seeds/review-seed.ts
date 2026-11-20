export interface ReviewSeed {
  customerName: string;
  rating: number;
  daysAgo: number;
  helpfulCount: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

/** Compact constructor so review data files read like a list of real comments. */
export function review(
  customerName: string,
  rating: number,
  daysAgo: number,
  helpfulCount: number,
  title: string,
  comment: string,
  verifiedPurchase = true,
): ReviewSeed {
  return { customerName, rating, daysAgo, helpfulCount, title, comment, verifiedPurchase };
}
