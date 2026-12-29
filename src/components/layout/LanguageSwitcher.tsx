"use client";

import React, { useId, useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const localeOptions: { code: Locale; flag: string; label: string }[] = [
  { code: "id", flag: "🇮🇩", label: "ID" },
  { code: "en", flag: "🇬🇧", label: "EN" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const pillId = useId();

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale, scroll: false });
    });
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "relative inline-flex items-center p-1 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-xs backdrop-blur-md",
        isPending && "opacity-75 pointer-events-none",
        className
      )}
    >
      {localeOptions.map((opt) => {
        const isActive = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => handleLocaleChange(opt.code)}
            aria-pressed={isActive}
            aria-label={opt.code === "id" ? "Bahasa Indonesia" : "English"}
            className={cn(
              "relative z-10 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold transition-colors duration-200 cursor-pointer",
              isActive
                ? "text-white"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`lang-pill-${pillId}`}
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-full bg-brand-600 shadow-sm -z-10"
              />
            )}
            <span aria-hidden="true" className="text-xs leading-none">
              {opt.flag}
            </span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
