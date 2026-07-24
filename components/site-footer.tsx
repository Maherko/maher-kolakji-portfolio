import { ArrowUp } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { validatedProfile } from "@/lib/content";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} {validatedProfile.name}. {t("note")}</p>
        <a href="#top" className="inline-flex items-center gap-2 rounded-sm font-medium text-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {t("top")} <ArrowUp className="size-4" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
