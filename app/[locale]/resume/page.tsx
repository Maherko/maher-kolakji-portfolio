import { Download } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/schemas";
import { education, experience } from "@/content/education";
import { skillGroups } from "@/content/skills";
import { configuredLinks, localize, validatedProfile, validatedProjects } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { PrintButton } from "@/components/print-button";
import { Button } from "@/components/ui/button";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return createMetadata(locale, locale === "ar" ? "السيرة الذاتية" : "Resume", validatedProfile.summary[locale], "/resume");
}

export default async function Resume({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params; setRequestLocale(locale); const t = await getTranslations("resume"); const actions = await getTranslations("actions");
  const contacts = configuredLinks({ phone: validatedProfile.phone ? `tel:${validatedProfile.phone.replace(/\s/g, "")}` : "", email: validatedProfile.email ? `mailto:${validatedProfile.email}` : "", github: validatedProfile.github, linkedin: validatedProfile.linkedin });
  return <div className="px-5 py-12 sm:py-20">
    <div className="no-print mx-auto mb-6 flex max-w-5xl justify-end gap-3"><PrintButton />{validatedProfile.resumePdf && <Button asChild variant="outline"><a href={validatedProfile.resumePdf} download><Download className="size-4" aria-hidden />{actions("download")}</a></Button>}</div>
    <article className="resume-sheet mx-auto max-w-5xl rounded-3xl border border-line bg-paper p-7 shadow-card sm:p-12">
      <header className="border-b border-line pb-8"><p className="font-mono text-xs uppercase tracking-[.18em] text-accent">{t("title")}</p><h1 className="mt-3 text-4xl font-bold sm:text-6xl">{validatedProfile.name}</h1><p className="mt-3 text-xl font-semibold">{localize(validatedProfile.title, locale)}</p><p className="mt-2 text-sm text-ink/60">{localize(validatedProfile.location, locale)} · {localize(validatedProfile.availability, locale)}</p>{contacts.length > 0 && <div className="mt-4 flex flex-wrap gap-4 text-sm">{contacts.map(({ key, href }) => <a key={key} href={href} className="underline">{key === "email" ? validatedProfile.email : key === "phone" ? validatedProfile.phone : key}</a>)}</div>}</header>
      <ResumeSection title={t("summary")}><p>{localize(validatedProfile.summary, locale)}</p></ResumeSection>
      <ResumeSection title={t("skills")}><div className="grid gap-4 sm:grid-cols-2">{skillGroups.map((group) => <div key={group.label.en}><h3 className="font-bold">{localize(group.label, locale)}</h3><p className="mt-1 text-sm text-ink/65" dir="ltr">{group.items.join(" · ")}</p></div>)}</div></ResumeSection>
      <ResumeSection title={t("education")}>{education.map((item) => <div key={item.qualification.en}><h3 className="font-bold">{localize(item.qualification, locale)}</h3>{item.institution[locale] && <p>{item.institution[locale]}</p>}{item.dates && <p className="text-sm text-ink/60">{item.dates}</p>}</div>)}</ResumeSection>
      {experience.length > 0 && <ResumeSection title={t("experience")}><div className="grid gap-6">{experience.map((item) => <div key={`${item.organization}-${item.role.en}`}><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="font-bold">{localize(item.role, locale)}</h3><p className="font-mono text-xs text-ink/60" dir="ltr">{item.dates}</p></div><p className="font-semibold">{item.organization}</p><p className="mt-1 text-sm">{localize(item.summary, locale)}</p></div>)}</div></ResumeSection>}
      <ResumeSection title={t("projects")}><div className="grid gap-5">{validatedProjects.map((project) => <div key={project.slug}><h3 className="font-bold">{project.name}</h3><p className="mt-1 text-sm leading-6 text-ink/65">{localize(project.focus, locale)}</p><p className="mt-1 font-mono text-xs" dir="ltr">{project.technologies.join(" · ")}</p></div>)}</div></ResumeSection>
    </article>
  </div>;
}
function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) { return <section className="border-b border-line py-8 last:border-0"><h2 className="mb-5 text-xl font-bold">{title}</h2><div className="leading-7 text-ink/75">{children}</div></section>; }
