/**
 * Fixed "today" for all mock data (review ages, promotion validity, order history).
 * Keeping it in one place makes the static export deterministic and lets the
 * whole dataset be rolled forward by editing a single constant.
 */
export const MOCK_TODAY_ISO = "2026-11-20T00:00:00.000Z";

export function isoDaysBeforeMockToday(daysAgo: number): string {
  const date = new Date(MOCK_TODAY_ISO);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString();
}
