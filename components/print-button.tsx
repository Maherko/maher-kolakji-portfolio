"use client";

import { Printer } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "./ui/button";

export function PrintButton() {
  const t = useTranslations("actions");
  return <Button onClick={() => window.print()}><Printer className="size-4" aria-hidden />{t("print")}</Button>;
}
