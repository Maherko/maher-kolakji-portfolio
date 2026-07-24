import { ArrowRight, Braces, DatabaseZap, Gauge, Languages, Radio, ShieldCheck, TestTube2, WifiOff } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createMetadata } from "@/lib/metadata";
import { configuredLinks, localize, validatedProfile, validatedProjects } from "@/lib/content";
import type { Locale } from "@/content/schemas";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const title = locale === "ar" ? "ماهر كولكجي — مطوّر واجهات أمامية" : "Maher Kolakji — Frontend Developer";
  return createMetadata(locale, title, validatedProfile.summary[locale]);
}

const highlights = [
  ["React & TypeScript", Braces], ["Frontend architecture", DatabaseZap], ["Real-time interfaces", Radio],
  ["Offline-first", WifiOff], ["Arabic & RTL", Languages], ["Performance", Gauge], ["Testing", TestTube2], ["Accessibility", ShieldCheck],
] as const;

const principles = {
  en: [
    ["Own state deliberately", "Server, global UI, URL, offline, and form state each need a clear owner."],
    ["Design every state", "Loading, empty, error, offline, conflict, and unauthorized states are part of the feature."],
    ["Build access in", "Keyboard behavior, focus, semantics, contrast, and announcements belong in implementation."],
    ["Treat RTL as architecture", "Arabic affects composition, order, icons, typography, mixed content, and testing—not only direction."],
    ["Measure performance", "Optimization starts with a bottleneck and an observable target, not a generic claim."],
  ],
  ar: [
    ["ملكية واضحة للحالة", "تحتاج حالة الخادم والواجهة العامة والرابط والعمل دون اتصال والنماذج إلى مالك واضح لكل منها."],
    ["تصميم كل الحالات", "التحميل والفراغ والخطأ وانقطاع الاتصال والتعارض وعدم التخويل أجزاء من الميزة نفسها."],
    ["سهولة الوصول من البداية", "تنتمي لوحة المفاتيح والتركيز والدلالات والتباين والإعلانات إلى التنفيذ الأساسي."],
    ["RTL قرار معماري", "تؤثر العربية في التكوين والترتيب والأيقونات والخط والمحتوى المختلط والاختبار، لا في الاتجاه وحده."],
    ["أداء قابل للقياس", "يبدأ التحسين من عنق زجاجة وهدف يمكن ملاحظته، لا من ادعاء عام."],
  ],
};

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const socials = configuredLinks({ github: validatedProfile.github, linkedin: validatedProfile.linkedin });
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-surface absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.2fr_.8fr] lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-accent">{t("home.eyebrow")}</p>
            <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold tracking-[-.045em] sm:text-7xl lg:text-8xl">{validatedProfile.name}</h1>
            <p className="mt-6 max-w-3xl text-balance text-2xl font-medium leading-tight sm:text-3xl">{t("home.hero")}</p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">{t("home.intro")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><Link href="/projects">{t("actions.viewProjects")}<ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></Link></Button>
              <Button asChild variant="outline"><Link href="/contact">{t("actions.contact")}</Link></Button>
              {socials.map(({ key, href }) => <Button key={key} asChild variant="ghost"><a href={href} target="_blank" rel="noreferrer">{key === "github" ? "GitHub" : "LinkedIn"}<span className="sr-only"> ({locale === "ar" ? "يفتح في تبويب جديد" : "opens in a new tab"})</span></a></Button>)}
            </div>
          </Reveal>
          <Reveal className="lg:justify-self-end">
            <div className="relative rounded-3xl border border-line bg-paper p-6 shadow-card sm:p-8">
              <div className="absolute -start-3 top-10 h-16 w-1 rounded-full bg-accent" aria-hidden />
              <p className="font-mono text-xs text-ink/50">profile.ts</p>
              <dl className="mt-6 space-y-5">
                <div><dt className="text-xs uppercase tracking-wider text-ink/45">role</dt><dd className="mt-1 font-semibold">{localize(validatedProfile.title, locale)}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-ink/45">location</dt><dd className="mt-1 font-semibold">{localize(validatedProfile.location, locale)}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-ink/45">availability</dt><dd className="mt-1 flex items-center gap-2 font-semibold"><i className="size-2 rounded-full bg-accent" aria-hidden />{localize(validatedProfile.availability, locale)}</dd></div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal><SectionHeading title={t("home.highlights")} /></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {highlights.map(([label, Icon]) => <Reveal key={label}><div className="h-full rounded-2xl border border-line p-5"><Icon className="mb-5 size-5 text-accent" aria-hidden /><p className="text-sm font-semibold" dir="ltr">{label}</p></div></Reveal>)}
        </div>
      </section>

      <section className="border-y border-line bg-muted/35">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <Reveal><SectionHeading title={t("home.featured")} description={t("home.featuredIntro")} /></Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">{validatedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal><SectionHeading title={t("home.principles")} description={t("home.principlesIntro")} /></Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
          {(principles[locale] ?? principles.en).map(([title, copy], index) => <div key={title} className="bg-paper p-7 sm:p-9"><span className="font-mono text-xs text-accent">0{index + 1}</span><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-ink/65">{copy}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Reveal className="overflow-hidden rounded-[2rem] bg-ink p-8 text-paper sm:p-14">
          <Badge className="border-paper/20 bg-paper/10 text-paper">{localize(validatedProfile.availability, locale)}</Badge>
          <h2 className="mt-6 max-w-3xl text-balance text-3xl font-bold sm:text-5xl">{t("home.cta")}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-paper/70">{t("home.ctaText")}</p>
          <Button asChild className="mt-8 bg-paper text-ink hover:bg-paper/90"><Link href="/contact">{t("actions.contact")}<ArrowRight className="size-4 rtl:rotate-180" aria-hidden /></Link></Button>
        </Reveal>
      </section>
    </>
  );
}
