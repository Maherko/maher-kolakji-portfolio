"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "./ui/button";

export function LocaleSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("language");
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={t("label")}
      onClick={() => {
        router.replace(`${pathname}${window.location.search}`, { locale: nextLocale });
      }}
    >
      <Languages className="size-4" aria-hidden />
      <span>{t("switch")}</span>
    </Button>
  );
}
