import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/schemas";
import { createMetadata } from "@/lib/metadata";
import { ProjectFilters } from "@/components/project-filters";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return createMetadata(locale, locale === "ar" ? "المشاريع" : "Projects", locale === "ar" ? "دراسات حالة تقنية في React وTypeScript والواجهات الموثوقة." : "React and TypeScript case studies for reliable, stateful interfaces.", "/projects");
}

export default async function ProjectsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ q?: string; tech?: string; focus?: string }>;
}) {
  const { locale } = await params;
  const filters = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("projects");
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
      <header className="max-w-3xl"><p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-accent">03 case studies</p><h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">{t("title")}</h1><p className="mt-6 text-xl leading-8 text-ink/65">{t("intro")}</p></header>
      <div className="mt-12"><ProjectFilters query={filters.q ?? ""} technology={filters.tech ?? ""} focus={filters.focus ?? ""} /></div>
    </div>
  );
}
