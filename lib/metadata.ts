import type { Metadata } from "next";
import type { Locale } from "@/content/schemas";
import { validatedProfile } from "./content";
import { localizedPath } from "./i18n";

export function createMetadata(
  locale: Locale,
  title: string,
  description: string,
  path = "",
): Metadata {
  const canonical = new URL(localizedPath(locale, path), validatedProfile.siteUrl);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: new URL(localizedPath("en", path), validatedProfile.siteUrl),
        ar: new URL(localizedPath("ar", path), validatedProfile.siteUrl),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: validatedProfile.name,
      locale: locale === "ar" ? "ar_SY" : "en_US",
      type: "website",
    },
    twitter: { card: "summary", title, description },
  };
}
