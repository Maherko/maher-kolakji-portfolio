import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return <div className="mx-auto grid min-h-[65vh] max-w-3xl place-items-center px-5 py-20 text-center"><div><p className="font-mono text-sm text-accent">404 / route_not_found</p><h1 className="mt-4 text-5xl font-bold">{t("title")}</h1><p className="mt-5 text-lg text-ink/65">{t("text")}</p><Button asChild className="mt-8"><Link href="/">{t("home")}</Link></Button></div></div>;
}
