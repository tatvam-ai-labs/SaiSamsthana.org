import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { readSiteUrl } from "@/lib/settings.mjs";

const PATHS = [
  "/",
  "/about-us",
  "/pujya-sri-gurumurthy-guruji",
  "/developmental-plan",
  "/donate",
  "/become-volunteer",
  "/refund-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // read the address per request, not at build
  const { url } = readSiteUrl();
  return url ? PATHS.map((path) => ({ url: new URL(path, url).href })) : [];
}
