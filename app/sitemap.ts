import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sokwe-b.com").replace(/\/$/, "");

const paths = [
  "",
  "/explore-courses",
  "/careers",
  "/for-businesses",
  "/career-guidance",
  "/ai-coaching",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
      });
    }
  }

  return entries;
}
