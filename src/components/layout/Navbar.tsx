"use client";

import React, { useState, useEffect } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { profileData } from "@/data/profile";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Menu, X, ArrowUpRight, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { title: t("home"), href: "/" },
    { title: t("about"), href: "/about" },
    { title: t("experience"), href: "/experience" },
    { title: t("projects"), href: "/projects" },
    { title: t("skills"), href: "/skills" },
    { title: t("homelab"), href: "/homelab", badge: t("liveLab") },
    { title: t("certifications"), href: "/certifications" },
    { title: t("contact"), href: "/contact" },
    { title: t("resume"), href: "/resume" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "py-3 glass-panel shadow-soft border-b border-slate-200/80 dark:border-slate-800/80"
          : "py-5 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg p-1 shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-navy-900 flex items-center justify-center text-white font-mono font-bold text-base shadow-sm group-hover:shadow-glow transition-all duration-300">
              <span className="tracking-tighter">M</span>
              <span className="text-accent-cyan text-xs">.</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
                  {profileData.brand}
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-emerald pulse-indicator" />
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400">
                {t("engineering")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/70 dark:bg-slate-900/70 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800/80 shadow-xs backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 whitespace-nowrap",
                    isActive
                      ? "text-brand-600 dark:text-accent-cyan font-semibold bg-brand-50/80 dark:bg-brand-950/40"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    {link.title}
                    {link.badge && (
                      <span className="px-1.5 py-0.2 text-[9px] font-mono uppercase bg-accent-emerald/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
                        {link.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Bar (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <ThemeToggle />

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white shadow-sm transition-all duration-200 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-brand-500/40 whitespace-nowrap"
            >
              <span>{t("letsConnect")}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu, Language Switcher & Theme Toggle Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? t("closeMenu") : t("openMenu")}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-accent-cyan font-semibold"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    )}
                  >
                    <span>{link.title}</span>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-mono bg-accent-emerald/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono px-3 py-1">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-accent-emerald" />
                    {t("telemetryActive")}
                  </span>
                  <span>v1.0-STABLE</span>
                </div>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-600 text-white font-medium text-sm shadow-sm"
                >
                  <span>{t("letsConnect")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
