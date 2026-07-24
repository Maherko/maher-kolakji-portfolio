import { Github, Linkedin, Mail, Phone, Settings2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/schemas";
import { configuredLinks, validatedProfile } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return createMetadata(locale, locale === "ar" ? "تواصل" : "Contact", locale === "ar" ? "تواصل مع ماهر كولكجي بشأن فرص تطوير الواجهات." : "Contact Maher Kolakji about frontend development opportunities.", "/contact");
}

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; setRequestLocale(locale); const t = await getTranslations("contact");
  const links = configuredLinks({ phone: validatedProfile.phone ? `tel:${validatedProfile.phone.replace(/\s/g, "")}` : "", email: validatedProfile.email ? `mailto:${validatedProfile.email}` : "", github: validatedProfile.github, linkedin: validatedProfile.linkedin });
  const icons = { phone: Phone, email: Mail, github: Github, linkedin: Linkedin };
  return <div className="mx-auto min-h-[70vh] max-w-5xl px-5 py-16 sm:py-24 lg:px-8">
    <header className="max-w-3xl"><h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{t("title")}</h1><p className="mt-7 text-xl leading-9 text-ink/65">{t("intro")}</p></header>
    {links.length ? <div className="mt-12 grid gap-4 sm:grid-cols-2">{links.map(({ key, href }) => { const Icon = icons[key as keyof typeof icons]; const external = key === "github" || key === "linkedin"; return <a key={key} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="group flex min-h-28 items-center gap-5 rounded-2xl border border-line p-6 transition hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><span className="grid size-11 place-items-center rounded-full bg-muted"><Icon className="size-5" aria-hidden /></span><span className="font-semibold">{t(key)}</span></a>; })}</div> : <div className="mt-12 rounded-3xl border border-dashed border-line bg-muted/40 p-8 sm:p-10"><Settings2 className="size-6 text-accent" aria-hidden /><h2 className="mt-5 text-xl font-bold">{t("fallback")}</h2><p className="mt-3 max-w-2xl leading-7 text-ink/65">{t("fallbackText")}</p></div>}
  </div>;
}
