import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/lang";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await siteUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/api", "/auth"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
