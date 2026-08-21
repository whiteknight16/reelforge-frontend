import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Served at /sitemap.xml. One page for now; add entries as routes appear. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
