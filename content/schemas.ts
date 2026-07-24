import { z } from "zod";

export const localizedSchema = z.object({ en: z.string().min(1), ar: z.string().min(1) });
const optionalUrl = z.union([z.literal(""), z.url()]);

export const profileSchema = z.object({
  name: z.string().min(1),
  title: localizedSchema,
  location: localizedSchema,
  phone: z.string(),
  email: z.union([z.literal(""), z.email()]),
  github: optionalUrl,
  linkedin: optionalUrl,
  siteUrl: z.url(),
  availability: localizedSchema,
  resumePdf: z.string(),
  summary: localizedSchema,
});

export const skillGroupSchema = z.object({
  label: localizedSchema,
  items: z.array(z.string()).min(1),
});

export const projectSchema = z.object({
  slug: z.enum(["teamflow", "signalguard", "souqsync"]),
  name: z.string().min(1),
  status: localizedSchema,
  repository: optionalUrl,
  demo: optionalUrl,
  problem: localizedSchema,
  focus: localizedSchema,
  purpose: localizedSchema,
  targetUser: localizedSchema,
  objectives: z.array(localizedSchema).min(1),
  features: z.array(localizedSchema).min(1),
  technologies: z.array(z.string()).min(1),
  focusTags: z.array(z.string()).min(1),
  challenge: localizedSchema,
  architecture: localizedSchema,
  diagram: z.string().min(1),
  diagramText: localizedSchema,
  ownership: z.array(z.object({ concern: localizedSchema, owner: z.string() })),
  states: z.array(z.object({ state: localizedSchema, handling: localizedSchema })),
  accessibility: z.array(localizedSchema),
  performance: z.array(localizedSchema),
  testing: z.array(localizedSchema),
  lessons: localizedSchema,
  preview: z.enum(["kanban", "monitor", "pos"]),
});

export type Locale = "en" | "ar";
export type Localized = z.infer<typeof localizedSchema>;
export type Project = z.infer<typeof projectSchema>;
