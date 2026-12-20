import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/blog?tag=", "/blog?search=", "/blog?category=", "/blog?page="],
    },
    sitemap: "https://joetech360.ng/sitemap.xml",
  };
}
