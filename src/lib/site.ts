export const SITE_NAME = "Devanta";
export const SITE_TAGLINE = "Custom Web Development Studio";
export const SITE_DESCRIPTION =
  "Devanta builds fast, custom websites from scratch for businesses — no bloated templates, honest pricing, realistic timelines.";

/**
 * Best-known absolute origin for the site, used for canonical links and
 * Open Graph / Twitter card URLs. Falls back to the current browser origin
 * so it stays correct in any environment (dev preview or a custom domain
 * after publishing) without hardcoding a domain that may not be owned yet.
 */
export function getSiteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "";
}

export function getCanonicalUrl(path: string): string {
  const origin = getSiteOrigin();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalizedPath}`;
}

export const SITE_OG_IMAGE = "/og-image.jpg";
