import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { readSiteUrl } from "@/lib/settings.mjs";

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection(); // read the address per request, not at build
  const { url } = readSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(url && { sitemap: new URL("/sitemap.xml", url).href }),
  };
}
