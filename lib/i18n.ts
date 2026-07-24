import type { Locale } from "@/content/schemas";

export const locales = ["en", "ar"] as const;
export const defaultLocale: Locale = "en";
export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);
export const direction = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

export function switchLocalePath(pathname: string, locale: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1] ?? "")) parts[1] = locale;
  else parts.splice(1, 0, locale);
  return parts.join("/") || `/${locale}`;
}

export function localizedPath(locale: Locale, path = "") {
  const safePath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${safePath}`;
}
