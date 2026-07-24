import { getTranslations, setRequestLocale } from "next-intl/server";
import { Boxes, Eye, Scale, Waypoints } from "lucide-react";
import type { Locale } from "@/content/schemas";
import { skillGroups } from "@/content/skills";
import { createMetadata } from "@/lib/metadata";
import { localize, validatedProfile } from "@/lib/content";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return createMetadata(locale, locale === "ar" ? "نبذة عني" : "About", validatedProfile.summary[locale], "/about");
}

const values = {
  en: [["Clear ownership", "State and side effects should have an explicit home.", Boxes], ["Visible systems", "Failure and synchronization status should be understandable.", Eye], ["Proportionate choices", "Architecture should fit the problem, not the trend.", Scale], ["Maintainable paths", "A feature should remain changeable after its first release.", Waypoints]],
  ar: [["ملكية واضحة", "يجب أن يكون للحالة والآثار الجانبية مكان صريح.", Boxes], ["أنظمة مفهومة", "ينبغي أن تكون حالات الفشل والمزامنة واضحة.", Eye], ["خيارات متناسبة", "تتبع المعمارية المشكلة، لا الصيحة الرائجة.", Scale], ["مسارات قابلة للصيانة", "يجب أن تبقى الميزة قابلة للتعديل بعد إصدارها الأول.", Waypoints]],
} as const;

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; setRequestLocale(locale); const t = await getTranslations("about");
  return <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
    <header className="max-w-4xl"><h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{t("title")}</h1><p className="mt-7 text-balance text-2xl font-medium leading-10">{t("intro")}</p><p className="mt-6 max-w-3xl leading-8 text-ink/65">{localize(validatedProfile.summary, locale)}</p></header>
    <section className="mt-24 grid gap-10 lg:grid-cols-[.65fr_1.35fr]"><h2 className="text-3xl font-bold">{t("background")}</h2><p className="text-lg leading-9 text-ink/70">{t("backgroundText")}</p></section>
    <section className="mt-24"><h2 className="text-3xl font-bold">{t("values")}</h2><div className="mt-8 grid gap-4 sm:grid-cols-2">{(values[locale] ?? values.en).map(([title, copy, Icon]) => <article key={title} className="rounded-2xl border border-line p-6"><Icon className="size-5 text-accent" aria-hidden /><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-ink/65">{copy}</p></article>)}</div></section>
    <section className="mt-24"><h2 className="text-3xl font-bold">{t("skills")}</h2><div className="mt-8 grid gap-4 lg:grid-cols-2">{skillGroups.map((group) => <article key={group.label.en} className="rounded-2xl border border-line p-6"><h3 className="text-lg font-bold">{localize(group.label, locale)}</h3><div className="mt-4 flex flex-wrap gap-2">{group.items.map((item) => <Badge key={item} dir="ltr">{item}</Badge>)}</div></article>)}</div></section>
    <section className="mt-24 grid gap-10 border-t border-line pt-16 lg:grid-cols-[.65fr_1.35fr]"><h2 className="text-3xl font-bold">{t("learning")}</h2><p className="text-lg leading-9 text-ink/70">{t("learningText")}</p></section>
  </div>;
}
