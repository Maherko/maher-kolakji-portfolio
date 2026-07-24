import type { MetadataRoute } from "next";
import { validatedProfile } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", validatedProfile.siteUrl).toString() };
}
