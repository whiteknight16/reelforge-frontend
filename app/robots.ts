import type { MetadataRoute } from "next";
import { SITE, IS_PUBLIC_HOST } from "@/lib/site";

/**
 * Served at /robots.txt. Until a real domain is configured we disallow
 * everything — a preview deployment getting indexed ahead of the real one is a
 * genuinely annoying thing to undo.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: IS_PUBLIC_HOST
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
