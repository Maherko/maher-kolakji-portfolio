import { describe, expect, it } from "vitest";
import { profileSchema, projectSchema } from "@/content/schemas";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { configuredLinks } from "@/lib/content";

describe("validated content", () => {
  it("validates the profile", () => expect(profileSchema.safeParse(profile).success).toBe(true));
  it("validates every project", () => projects.forEach((project) => expect(projectSchema.safeParse(project).success).toBe(true)));
  it("keeps exactly the three honest project records", () => expect(projects.map((p) => p.slug)).toEqual(["teamflow", "signalguard", "souqsync"]));
  it("hides unconfigured links", () => expect(configuredLinks({ github: "", linkedin: "https://linkedin.com/in/example" })).toEqual([{ key: "linkedin", href: "https://linkedin.com/in/example" }]));
});
