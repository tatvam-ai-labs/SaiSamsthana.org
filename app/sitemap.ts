import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// Per request: the address comes from run-time settings.
export const dynamic = "force-dynamic";

const PATHS = [
  "/",
  "/about-us",
  "/pujya-sri-gurumurthy-guruji",
  "/developmental-plan",
  "/become-volunteer",
  "/donate",
  "/refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return PATHS.map((path) => ({ url: new URL(path, base).href }));
}
