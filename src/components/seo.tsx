import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_OG_IMAGE, getCanonicalUrl } from "@/lib/site";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

/**
 * Centralized per-page SEO tags: title, meta description, canonical link,
 * and Open Graph / Twitter card metadata. Use on every routed page so
 * search engines and social previews always see accurate, page-specific
 * information instead of one generic fallback.
 */
export function Seo({ title, description, path, type = "website", noIndex = false }: SeoProps) {
  const url = getCanonicalUrl(path);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:image" content={SITE_OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SITE_OG_IMAGE} />
    </Helmet>
  );
}
