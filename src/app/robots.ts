import type { MetadataRoute } from "next";
import { env } from "@/config/env";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/auth/", "/practice/", "/profile", "/score/"],
    },
    sitemap: `${env.SITE_URL}/sitemap.xml`,
  };
}
