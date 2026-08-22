import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/engineer", "/auth"] },
    ],
    sitemap: "https://phdautomations.com/sitemap.xml",
  };
}
