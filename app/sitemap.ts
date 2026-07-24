import type { MetadataRoute } from "next";
import { validatedProfile, validatedProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/contact", "/resume", ...validatedProjects.map((p) => `/projects/${p.slug}`)];
  return pages.flatMap((path) => ["en", "ar"].map((locale) => ({ url: new URL(`/${locale}${path}`, validatedProfile.siteUrl).toString(), changeFrequency: "monthly" as const, priority: path === "" ? 1 : path.startsWith("/projects/") ? 0.8 : 0.7 })));
}
