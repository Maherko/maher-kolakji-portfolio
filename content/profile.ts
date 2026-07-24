import type { z } from "zod";
import type { profileSchema } from "./schemas";

export const profile = {
  name: "Maher Kolakji",
  title: { en: "Frontend Developer", ar: "مطوّر واجهات أمامية" },
  location: { en: "Damascus, Syria", ar: "دمشق، سوريا" },
  phone: "+963 945 408 153",
  email: "maherkolakaji@gmail.com",
  github: "https://github.com/Maherko",
  linkedin: "https://www.linkedin.com/in/maherkolakaji",
  siteUrl: "https://maher-kolakji-portfolio.maher-syrian21.chatgpt.site",
  availability: {
    en: "Open to frontend opportunities",
    ar: "متاح لفرص تطوير الواجهات الأمامية",
  },
  resumePdf: "/resume/maher-kolakji-cv.pdf",
  summary: {
    en: "Product AI Engineer and frontend developer with experience building data-heavy dashboards and interfaces using React, Next.js, TypeScript, and Vue.js. I currently work remotely at Cellusys on telecom fraud-monitoring software, translating customer needs and complex call-data requirements into practical investigation workflows.",
    ar: "مهندس منتجات ذكاء اصطناعي ومطوّر واجهات أمامية، لدي خبرة في بناء لوحات بيانات كثيفة وواجهات باستخدام React وNext.js وTypeScript وVue.js. أعمل حالياً عن بُعد لدى Cellusys على برمجيات لمراقبة الاحتيال في الاتصالات، وأحوّل احتياجات العملاء ومتطلبات بيانات المكالمات المعقّدة إلى مسارات تحقيق عملية.",
  },
} satisfies z.input<typeof profileSchema>;
