import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { profileSchema, projectSchema, type Locale, type Localized } from "@/content/schemas";

export const validatedProfile = profileSchema.parse(profile);
export const validatedProjects = projects.map((project) => projectSchema.parse(project));

export function localize(value: Localized, locale: Locale) {
  return value[locale] ?? value.en;
}

export function configuredLinks(
  values: Record<string, string>,
): Array<{ key: string; href: string }> {
  return Object.entries(values)
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([key, href]) => ({ key, href }));
}

export function getProject(slug: string) {
  return validatedProjects.find((project) => project.slug === slug);
}
