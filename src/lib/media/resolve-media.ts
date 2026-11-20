import { AVAILABLE_MEDIA_IDS } from "./manifest.generated";

const UNSPLASH_BASE_URL = "https://images.unsplash.com";

const availableIds = new Set(AVAILABLE_MEDIA_IDS);

/** Builds a sized Unsplash CDN URL from a photo id such as "photo-1509440159596-0249088772ff". */
export function unsplashUrl(photoId: string, width = 1200): string {
  return `${UNSPLASH_BASE_URL}/${photoId}?w=${width}&q=80`;
}

/**
 * Returns /media/<mediaId>.webp when that file exists in public/media at build
 * time, otherwise the given fallback URL. See docs/MEDIA-PROMPTS.md for ids.
 */
export function resolveMedia(mediaId: string, fallbackUrl: string): string {
  return availableIds.has(mediaId) ? `/media/${mediaId}.webp` : fallbackUrl;
}
