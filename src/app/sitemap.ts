import type { MetadataRoute } from "next";
import { env } from "@/config/env";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/curriculum", "/blog", "/feedback", "/aboutUs"].map((path) => ({
    url: `${env.SITE_URL}${path}`,
  }));
}
