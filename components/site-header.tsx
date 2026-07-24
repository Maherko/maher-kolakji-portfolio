"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";
import { ThemeSwitch } from "./theme-switch";
import { Button } from "./ui/button";

const items = [
  ["home", "/"],
  ["projects", "/projects"],
  ["about", "/about"],
  ["resume", "/resume"],
  ["contact", "/contact"],
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="rounded-sm font-mono text-sm font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          MK<span className="text-accent">/</span>FE
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {items.map(([key, href]) => (
            <Link
              key={key}
              href={href}
              className={cn(
                "rounded-full px-4 py-2 text-sm text-ink/70 transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                pathname === href && "bg-muted font-semibold text-ink",
              )}
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <LocaleSwitch />
          <ThemeSwitch />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={t("menu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-paper p-4 md:hidden" aria-label="Mobile">
          {items.map(([key, href]) => (
            <Link key={key} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-muted">
              {t(key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
