import type { z } from "zod";
import { type skillGroupSchema } from "./schemas";

export const skillGroups = [
  { label: { en: "Core", ar: "الأساسيات" }, items: ["React", "Vue.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  {
    label: { en: "Application architecture", ar: "معمارية التطبيقات" },
    items: ["Next.js", "React Router", "Redux Toolkit", "Context", "React Query"],
  },
  {
    label: { en: "Data & communication", ar: "البيانات والاتصال" },
    items: ["REST APIs", "Python", "Flask", "Database design", "Socket.IO", "Caching", "Offline synchronization"],
  },
  {
    label: { en: "UI engineering", ar: "هندسة الواجهات" },
    items: ["Tailwind CSS", "Responsive design", "Arabic RTL", "Accessibility", "Design systems"],
  },
  {
    label: { en: "Quality", ar: "الجودة" },
    items: ["React Testing Library", "Playwright", "Git", "Jira", "Unit testing", "Integration testing", "Performance"],
  },
] satisfies z.input<typeof skillGroupSchema>[];
