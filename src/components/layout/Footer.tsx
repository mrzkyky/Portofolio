"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { profileData } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { Server, Terminal, Cpu, ShieldCheck } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const tFooter = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tMeta = useTranslations("metadata");

  const mainNavLinks = [
    { title: tNav("home"), href: "/" },
    { title: tNav("about"), href: "/about" },
    { title: tNav("experience"), href: "/experience" },
    { title: tNav("projects"), href: "/projects" },
    { title: tNav("skills"), href: "/skills" },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-brand-500/5 to-transparent blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Identity & Engineering Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-navy-900 flex items-center justify-center text-white font-mono font-bold text-sm shadow-sm">
                <span>M</span>
                <span className="text-accent-cyan text-xs">.</span>
              </div>
              <div>
                <h3 className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
                  {profileData.fullName}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {profileData.brand} — {profileData.brandSub}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              {tMeta("shortBio")}
            </p>

            {/* Live Operational Status Box */}
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-indicator" />
              <span className="text-slate-700 dark:text-slate-300">
                {tFooter("homelabStatus")}{" "}
                <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  {tFooter("online")}
                </strong>
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {tFooter("architecture")}
            </h4>
            <ul className="space-y-2 text-sm">
              {mainNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-cyan transition-colors duration-150 inline-flex items-center gap-1 group"
                  >
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Engineering Laboratory & Socials */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {tFooter("technicalExploration")}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/homelab"
                  className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-cyan transition-colors duration-150 flex items-center gap-1.5"
                >
                  <Server className="w-3.5 h-3.5 text-brand-500" />
                  <span>{tFooter("proxmoxLab")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-cyan transition-colors duration-150 flex items-center gap-1.5"
                >
                  <Cpu className="w-3.5 h-3.5 text-accent-cyan" />
                  <span>{tFooter("networkSystems")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/resume"
                  className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-cyan transition-colors duration-150 flex items-center gap-1.5"
                >
                  <Terminal className="w-3.5 h-3.5 text-amber-500" />
                  <span>{tFooter("engineeringCv")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications"
                  className="text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-accent-cyan transition-colors duration-150 flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{tFooter("credentials")}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>&copy; {currentYear} {profileData.fullName}</span>
            <span>&bull;</span>
            <span className="text-brand-600 dark:text-accent-cyan font-semibold">{profileData.brand}</span>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks
              .filter((s) => s.isAvailable)
              .map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {s.platform}
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
