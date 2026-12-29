"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { skillCategories } from "@/data/skills";
import { Cpu, Network, Server, Terminal, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard, ScrollReveal } from "@/components/animation/MotionPrimitives";
import { motion } from "motion/react";

export function SkillsSection() {
  const t = useTranslations("skills");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Network,
    Server,
    Terminal,
    Cpu,
    Shield,
  };

  const displayedCategories =
    activeCategoryId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategoryId);

  return (
    <section id="skills" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <Cpu className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveCategoryId("all")}
            className={cn(
              "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
              activeCategoryId === "all"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
            )}
          >
            {t("allDisciplines")} ({skillCategories.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Cpu;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200",
                  activeCategoryId === cat.id
                    ? "bg-brand-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-brand-500/50"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t(`categories.${cat.id}.name`)}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <ScrollReveal delay={0.15} className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Cpu;
            const localizedSkills = t.raw(`categories.${cat.id}.skills`) as Record<string, string>;

            return (
              <motion.div
                key={cat.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(56, 189, 248, 0.12)"
                  className="p-6 space-y-4 hover:shadow-soft transition-all h-full flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Category Header */}
                    <div className="flex items-start justify-between pb-3 border-b border-slate-200/70 dark:border-slate-800/70">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-accent-cyan">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {t(`categories.${cat.id}.name`)}
                          </h3>
                          <span className="text-[10px] font-mono text-slate-400 block">
                            {cat.skills.length} {t("coreCompetencies")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                      {t(`categories.${cat.id}.tagline`)}
                    </p>

                    {/* Skills List */}
                    <ul className="space-y-2.5 pt-1">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="p-2.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 text-xs space-y-1 hover:border-brand-500/40 transition-colors"
                        >
                          <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-200 font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                            <span>{skill.name}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-3 leading-relaxed">
                            {localizedSkills?.[skill.name] ?? skill.description}
                          </p>
                        </li>
                      ))}
                    </ul>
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
