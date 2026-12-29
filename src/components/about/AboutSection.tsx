"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { User, Terminal, Wrench, Compass, BookOpen } from "lucide-react";
import { ScrollReveal, SpotlightCard } from "@/components/animation/MotionPrimitives";

export function AboutSection() {
  const t = useTranslations("about");

  const pillars = [
    {
      icon: Wrench,
      title: t("pillars.0.title"),
      description: t("pillars.0.description"),
    },
    {
      icon: Terminal,
      title: t("pillars.1.title"),
      description: t("pillars.1.description"),
    },
    {
      icon: Compass,
      title: t("pillars.2.title"),
      description: t("pillars.2.description"),
    },
    {
      icon: BookOpen,
      title: t("pillars.3.title"),
      description: t("pillars.3.description"),
    },
  ];

  return (
    <section id="about" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <User className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Narrative & Highlights Grid */}
        <ScrollReveal delay={0.15} className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Story Narrative (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            <SpotlightCard className="p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-500" />
                {t("educationTitle")}
              </h3>
              <p>{t("educationP1")}</p>
              <p>{t("educationP2")}</p>
            </SpotlightCard>

            <SpotlightCard className="p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-cyan" />
                {t("philosophyTitle")}
              </h3>
              <p className="italic text-slate-700 dark:text-slate-200 border-l-2 border-brand-500 pl-4 py-1">
                {t("philosophyQuote")}
              </p>
              <p>{t("philosophyP2")}</p>
            </SpotlightCard>
          </div>

          {/* Core Pillars (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 px-1">
              {t("tenetsLabel")}
            </h3>
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={idx}
                  className="p-5 hover:border-brand-500/40 transition-colors duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-accent-cyan shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
