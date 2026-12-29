"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { experiences } from "@/data/experience";
import { Briefcase, Calendar, MapPin, CheckCircle2, ShieldCheck, Info } from "lucide-react";
import { SpotlightCard, ScrollReveal } from "@/components/animation/MotionPrimitives";
import { motion } from "motion/react";

export function ExperienceSection() {
  const t = useTranslations("experience");

  return (
    <section id="experience" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <Briefcase className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Notice regarding authentic experience separation */}
        <div className="mt-6 p-4 rounded-xl bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200/60 dark:border-brand-900/60 flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300 max-w-2xl font-mono">
          <Info className="w-4 h-4 text-brand-600 dark:text-accent-cyan shrink-0 mt-0.5" />
          <span>
            <strong>{t("authenticityTitle")}</strong> {t("authenticityDesc")}
          </span>
        </div>

        {/* Animated Vertical Timeline */}
        <ScrollReveal delay={0.15} className="mt-12 relative border-l-2 border-brand-500/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12">
          {experiences.map((exp) => {
            const responsibilities = t.raw(`items.${exp.id}.responsibilities`) as string[];

            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Pin Indicator */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-brand-600 border-4 border-background ring-4 ring-brand-500/20 group-hover:scale-125 transition-transform" />

                {/* Experience Card */}
                <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <SpotlightCard
                    spotlightColor="rgba(37, 99, 235, 0.15)"
                    className="p-6 sm:p-8 hover:shadow-soft transition-all space-y-6"
                  >
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-semibold text-brand-600 dark:text-accent-cyan uppercase tracking-wider">
                            {t(`items.${exp.id}.industry`)}
                          </span>
                          {exp.verified && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                              <ShieldCheck className="w-3 h-3" />
                              {t("verifiedFieldWork")}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                          {t(`items.${exp.id}.position`)}
                        </h3>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {t(`items.${exp.id}.company`)}
                          {exp.companyPlaceholder && (
                            <span className="text-xs font-mono text-slate-400 ml-2">
                              {t("fieldOperationsTag")}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-xs font-mono text-slate-500">
                        <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md">
                          <Calendar className="w-3.5 h-3.5" />
                          {t(`items.${exp.id}.period`)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {t(`items.${exp.id}.location`)}
                        </span>
                      </div>
                    </div>

                    {/* Key Responsibilities */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {t("responsibilitiesTitle")}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                        {responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies Applied */}
                    <div className="pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
                        {t("technologiesTitle")}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
