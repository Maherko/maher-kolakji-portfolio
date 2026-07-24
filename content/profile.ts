import type { z } from "zod";
import type { profileSchema } from "./schemas";

export const profile = {
  name: "Maher Kolakji",
  title: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
  location: { en: "Damascus, Syria", ar: "دمشق، سوريا" },
  email: "",
  github: "",
  linkedin: "",
  siteUrl: "https://example.com",
  availability: {
    en: "Open to frontend opportunities",
    ar: "متاح لفرص تطوير الواجهات الأمامية",
  },
  resumePdf: "",
  summary: {
    en: "Frontend developer with an Informatics Engineering background in Artificial Intelligence and experience with telecom fraud-monitoring applications. I focus on reliable React systems for complex data, real-time updates, unstable networks, and bilingual interfaces.",
    ar: "مطوّر واجهات أمامية بخلفية في الهندسة المعلوماتية واختصاص الذكاء الاصطناعي، مع خبرة في تطبيقات مراقبة الاحتيال في قطاع الاتصالات. أركّز على بناء أنظمة React موثوقة للبيانات المعقّدة والتحديثات اللحظية والشبكات غير المستقرة والواجهات ثنائية اللغة.",
  },
} satisfies z.input<typeof profileSchema>;
