import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { direction } from "@/lib/i18n";
import type { Locale } from "@/content/schemas";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { validatedProfile } from "@/lib/content";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = direction(locale as Locale);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: validatedProfile.name,
    jobTitle: validatedProfile.title[locale as Locale],
    address: { "@type": "PostalAddress", addressLocality: "Damascus", addressCountry: "SY" },
    ...(validatedProfile.github || validatedProfile.linkedin
      ? { sameAs: [validatedProfile.github, validatedProfile.linkedin].filter(Boolean) }
      : {}),
  };
  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body id="top" className={locale === "ar" ? "font-arabic" : "font-sans"}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <a href="#main-content" className="fixed start-4 top-3 z-[100] -translate-y-20 rounded-lg bg-ink px-4 py-2 font-semibold text-paper focus:translate-y-0">
              {locale === "ar" ? "تخطّي إلى المحتوى" : "Skip to content"}
            </a>
            <SiteHeader />
            <main id="main-content" tabIndex={-1}>{children}</main>
            <SiteFooter />
          </Providers>
        </NextIntlClientProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
