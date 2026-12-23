import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Per request: the address comes from run-time settings.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", siteUrl()).href,
  };
}
