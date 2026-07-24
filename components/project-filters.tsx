"use client";

import { Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { validatedProjects, localize } from "@/lib/content";
import type { Locale } from "@/content/schemas";
import { ProjectCard } from "./project-card";
import { Button } from "./ui/button";

export function ProjectFilters({
  query,
  technology,
  focus,
}: {
  query: string;
  technology: string;
  focus: string;
}) {
  const t = useTranslations("projects");
  const actions = useTranslations("actions");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const technologies = [...new Set(validatedProjects.flatMap((p) => p.technologies))].sort();
  const focuses = [...new Set(validatedProjects.flatMap((p) => p.focusTags))].sort();

  const update = (key: string, value: string) => {
    const params = new URLSearchParams({ ...(query && { q: query }), ...(technology && { tech: technology }), ...(focus && { focus }) });
    if (value) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, { scroll: false });
  };

  const term = query.toLowerCase().trim();
  const results = validatedProjects.filter((project) => {
    const haystack = [project.name, localize(project.problem, locale), localize(project.focus, locale), ...project.technologies, ...project.focusTags].join(" ").toLowerCase();
    return (!term || haystack.includes(term)) && (!technology || project.technologies.includes(technology)) && (!focus || project.focusTags.includes(focus));
  });

  return (
    <>
      <div className="rounded-3xl border border-line bg-muted/50 p-5 sm:p-6">
        <label className="block font-semibold" htmlFor="project-search">{t("search")}</label>
        <div className="relative mt-2">
          <Search className="absolute start-4 top-1/2 size-5 -translate-y-1/2 text-ink/40" aria-hidden />
          <input id="project-search" type="search" defaultValue={query} placeholder={t("searchPlaceholder")} onChange={(event) => update("q", event.target.value)} className="h-12 w-full rounded-xl border border-line bg-paper px-12 text-base outline-none focus:ring-2 focus:ring-accent" />
        </div>
        <FilterGroup label={t("technology")} values={technologies} active={technology} onChange={(value) => update("tech", value)} />
        <FilterGroup label={t("focus")} values={focuses} active={focus} onChange={(value) => update("focus", value)} />
        {(query || technology || focus) && <Button variant="ghost" size="sm" className="mt-4" onClick={() => router.replace(pathname)}><X className="size-4" aria-hidden />{actions("clear")}</Button>}
      </div>
      <p className="mt-8 text-sm font-semibold" role="status" aria-live="polite">{t("results", { count: results.length })}</p>
      {results.length ? <div className="mt-5 grid gap-6 lg:grid-cols-2">{results.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <p className="mt-8 rounded-2xl border border-dashed border-line p-8 text-center text-ink/60">{t("noResults")}</p>}
    </>
  );
}

function FilterGroup({ label, values, active, onChange }: { label: string; values: string[]; active: string; onChange: (value: string) => void }) {
  return (
    <fieldset className="mt-5">
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => <button key={value} type="button" aria-pressed={active === value} onClick={() => onChange(active === value ? "" : value)} className="min-h-10 rounded-full border border-line bg-paper px-4 text-xs font-medium transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink" dir="ltr">{value}</button>)}
      </div>
    </fieldset>
  );
}
