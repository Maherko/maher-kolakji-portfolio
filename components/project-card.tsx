"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import type { Project, Locale } from "@/content/schemas";
import { Link } from "@/i18n/navigation";
import { localize } from "@/lib/content";
import { Badge } from "./ui/badge";
import { ProjectPreview } from "./project-preview";

export function ProjectCard({ project }: { project: Project }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("projects");
  const actions = useTranslations("actions");
  const reduce = useReducedMotion();
  return (
    <motion.article whileHover={reduce ? undefined : { y: -5 }} className="group flex h-full flex-col rounded-3xl border border-line bg-paper p-4 shadow-card transition-shadow hover:shadow-xl">
      <ProjectPreview type={project.preview} label={t("interfacePreview")} />
      <div className="flex flex-1 flex-col p-3 pt-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div><p className="font-mono text-xs text-accent">{localize(project.status, locale)}</p><h3 className="mt-1 text-2xl font-bold">{project.name}</h3></div>
          <ArrowUpRight className="size-5 text-ink/40 transition group-hover:text-accent rtl:-scale-x-100" aria-hidden />
        </div>
        <p className="text-sm font-semibold">{localize(project.problem, locale)}</p>
        <p className="mt-2 text-sm leading-6 text-ink/60">{localize(project.focus, locale)}</p>
        <div className="mt-5 flex flex-wrap gap-2">{project.technologies.slice(0, 5).map((tag) => <Badge key={tag} dir="ltr">{tag}</Badge>)}</div>
        <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {actions("viewCaseStudy")} <span aria-hidden className="ms-2 rtl:-scale-x-100">→</span>
        </Link>
      </div>
    </motion.article>
  );
}
