import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Sections are anchors on one public page, not separate indexable URLs.
  return [{ url: `${SITE_URL}/` }];
}
