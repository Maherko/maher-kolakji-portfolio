import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/schemas";
import { getProject, localize, validatedProjects } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectPreview } from "@/components/project-preview";
import { ArchitectureDiagram } from "@/components/architecture-diagram";

export function generateStaticParams() {
  return validatedProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return createMetadata(locale, `${project.name} — ${locale === "ar" ? "دراسة حالة" : "Case Study"}`, localize(project.problem, locale), `/projects/${slug}`);
}

export default async function CaseStudy({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  const t = await getTranslations();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: localize(project.problem, locale),
    creator: { "@type": "Person", name: "Maher Kolakji" },
  };
  return (
    <article>
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/60 hover:text-accent"><ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />{t("actions.back")}</Link>
            <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[.2em] text-accent">{localize(project.status, locale)}</p>
            <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">{project.name}</h1>
            <p className="mt-6 text-xl font-semibold leading-8">{localize(project.problem, locale)}</p>
            <p className="mt-4 leading-7 text-ink/65">{localize(project.focus, locale)}</p>
            <div className="mt-7 flex flex-wrap gap-2">{project.technologies.map((item) => <Badge key={item} dir="ltr">{item}</Badge>)}</div>
            {(project.repository || project.demo) && <div className="mt-8 flex flex-wrap gap-3">{project.demo && <Button asChild><a href={project.demo} target="_blank" rel="noreferrer">{t("case.demo")}<ExternalLink className="size-4" /></a></Button>}{project.repository && <Button asChild variant="outline"><a href={project.repository} target="_blank" rel="noreferrer">{t("case.repo")}<ExternalLink className="size-4" /></a></Button>}</div>}
          </div>
          <ProjectPreview type={project.preview} label={t("projects.interfacePreview")} className="lg:scale-105" />
        </div>
      </header>
      <div className="mx-auto max-w-5xl space-y-20 px-5 py-20 lg:px-8">
        <CaseSection title={t("case.overview")}><p className="text-lg leading-8 text-ink/70">{localize(project.purpose, locale)}</p><h3>{t("case.target")}</h3><p>{localize(project.targetUser, locale)}</p><h3>{t("case.objectives")}</h3><List items={project.objectives.map((x) => localize(x, locale))} /><h3>{t("case.features")}</h3><List items={project.features.map((x) => localize(x, locale))} /></CaseSection>
        <CaseSection title={t("case.challenge")}><p>{localize(project.challenge, locale)}</p></CaseSection>
        <CaseSection title={t("case.architecture")}><p>{localize(project.architecture, locale)}</p><h3>{t("case.diagram")}</h3><ArchitectureDiagram source={project.diagram} description={localize(project.diagramText, locale)} /><h3>{t("case.ownership")}</h3><div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full text-start text-sm"><thead className="bg-muted"><tr><th className="p-4 text-start">{t("case.concern")}</th><th className="p-4 text-start">{t("case.owner")}</th></tr></thead><tbody>{project.ownership.map((row) => <tr key={row.owner} className="border-t border-line"><td className="p-4">{localize(row.concern, locale)}</td><td className="p-4 font-mono text-xs" dir="ltr">{row.owner}</td></tr>)}</tbody></table></div></CaseSection>
        <CaseSection title={t("case.states")}><div className="overflow-x-auto rounded-2xl border border-line"><table className="w-full text-start text-sm"><thead className="bg-muted"><tr><th className="p-4 text-start">{t("case.state")}</th><th className="p-4 text-start">{t("case.handling")}</th></tr></thead><tbody>{project.states.map((row) => <tr key={row.state.en} className="border-t border-line align-top"><th className="p-4 text-start font-semibold">{localize(row.state, locale)}</th><td className="p-4 leading-6 text-ink/70">{localize(row.handling, locale)}</td></tr>)}</tbody></table></div></CaseSection>
        <div className="grid gap-12 md:grid-cols-2"><CaseSection title={t("case.accessibility")}><List items={project.accessibility.map((x) => localize(x, locale))} /></CaseSection><CaseSection title={t("case.performance")}><List items={project.performance.map((x) => localize(x, locale))} /></CaseSection></div>
        <CaseSection title={t("case.testing")}><List items={project.testing.map((x) => localize(x, locale))} /></CaseSection>
        <CaseSection title={t("case.lessons")}><blockquote className="border-s-4 border-accent ps-6 text-xl leading-9">{localize(project.lessons, locale)}</blockquote></CaseSection>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </article>
  );
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="prose-copy"><h2 className="mb-7 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2><div className="space-y-5 text-ink/70 [&_h3]:pt-5 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink">{children}</div></section>;
}
function List({ items }: { items: string[] }) {
  return <ul className="grid gap-3">{items.map((item) => <li key={item} className="flex gap-3"><span className="mt-[.7em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden /><span>{item}</span></li>)}</ul>;
}
