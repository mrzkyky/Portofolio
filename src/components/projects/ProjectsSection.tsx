"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import { FolderGit2, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard, ScrollReveal } from "@/components/animation/MotionPrimitives";
import { motion } from "motion/react";

export function ProjectsSection() {
  const t = useTranslations("projects");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) =>
          activeFilter === "featured"
            ? p.featured
            : p.category.toLowerCase().includes(activeFilter.toLowerCase())
        );

  return (
    <section id="projects" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <FolderGit2 className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveFilter("all")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
              activeFilter === "all"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
            )}
          >
            {t("filterAll")} ({projects.length})
          </button>
          <button
            onClick={() => setActiveFilter("featured")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
              activeFilter === "featured"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
            )}
          >
            {t("filterFeatured")}
          </button>
          <button
            onClick={() => setActiveFilter("network")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
              activeFilter === "network"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
            )}
          >
            {t("filterNetwork")}
          </button>
          <button
            onClick={() => setActiveFilter("devops")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
              activeFilter === "devops"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
            )}
          >
            {t("filterDevops")}
          </button>
        </div>

        {/* Project Cards Grid */}
        <ScrollReveal delay={0.2} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isFlagship = project.id === "fibernex" || project.id === "plosok-wifi";
            const localizedHighlights = t.raw(`items.${project.id}.highlights`) as string[];
            const localizedStatus = t(`statuses.${project.status}`);

            return (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <SpotlightCard
                  spotlightColor={
                    isFlagship ? "rgba(37, 99, 235, 0.2)" : "rgba(56, 189, 248, 0.15)"
                  }
                  className={cn(
                    "p-6 sm:p-8 flex flex-col justify-between hover:shadow-soft transition-all space-y-6 h-full",
                    isFlagship && "ring-1 ring-brand-500/30"
                  )}
                >
                  {/* Top Status & Category */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-semibold text-brand-600 dark:text-accent-cyan uppercase tracking-wider">
                        {t(`items.${project.id}.category`)}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-mono px-2.5 py-0.5 rounded-full border shrink-0",
                          project.status === "Ongoing Development"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            : project.status === "In Development"
                            ? "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        )}
                      >
                        {localizedStatus}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {t(`items.${project.id}.name`)}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 italic">
                        &ldquo;{t(`items.${project.id}.tagline`)}&rdquo;
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(`items.${project.id}.description`)}
                    </p>

                    {/* Highlights */}
                    {localizedHighlights && (
                      <div className="pt-2 space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                          {t("archFeatures")}
                        </span>
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 font-mono">
                          {localizedHighlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Footer: Tech Stack & Link */}
                  <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tTech) => (
                        <span
                          key={tTech}
                          className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800/70"
                        >
                          {tTech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono pt-1">
                      <span className="text-slate-400">
                        {t("phase")} {localizedStatus}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-brand-600 dark:text-accent-cyan hover:underline font-semibold group"
                      >
                        <span>{t("exploreCaseStudy")}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
