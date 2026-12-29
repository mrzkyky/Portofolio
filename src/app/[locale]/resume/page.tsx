"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { profileData } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { Printer, Mail, MapPin } from "lucide-react";

export default function ResumePage() {
  const t = useTranslations("resume");
  const tExp = useTranslations("experience");
  const tProj = useTranslations("projects");
  const tSkills = useTranslations("skills");

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Non-print Top Action Bar */}
      <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-brand-600 dark:text-accent-cyan block">
            {t("eyebrow")}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {t("title")}
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-medium text-xs font-mono shadow-sm transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>{t("printBtn")}</span>
          </button>
        </div>
      </div>

      {/* Printable Resume Sheet Container */}
      <article className="p-8 sm:p-12 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 shadow-sm print:shadow-none print:border-none print:p-0 print:bg-white print:text-black space-y-10">
        {/* Header: Personal Identity & Contact */}
        <header className="pb-6 border-b border-slate-200 dark:border-slate-800 print:border-slate-400 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white print:text-black">
                {profileData.fullName}
              </h1>
              <p className="text-sm sm:text-base font-semibold font-mono text-brand-600 dark:text-accent-cyan print:text-slate-800 mt-1">
                {profileData.role}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-400 print:text-slate-600">
              {t("brandPrefix")} {profileData.brand}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs font-mono text-slate-600 dark:text-slate-400 print:text-slate-700 pt-1">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-brand-600 print:text-black" />
              mohrizkynurfadil@gmail.com
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-600 print:text-black" />
              {t("location")}
            </span>
            <span>&bull;</span>
            <span>{t("portfolioLabel")} mrnf.engineering</span>
          </div>
        </header>

        {/* Executive Summary */}
        <section className="space-y-2">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 print:text-slate-600 font-bold">
            {t("summaryTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 print:text-slate-800 leading-relaxed">
            {t("summaryText")}
          </p>
        </section>

        {/* Professional Field Experience */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 print:text-slate-600 font-bold">
            {t("experienceTitle")}
          </h2>

          {experiences.map((exp) => {
            const responsibilities = tExp.raw(`items.${exp.id}.responsibilities`) as string[];
            return (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white print:text-black">
                      {tExp(`items.${exp.id}.position`)}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 print:text-slate-700">
                      {tExp(`items.${exp.id}.industry`)} &bull; {t("fieldOpsSub")}
                    </p>
                  </div>
                  <div className="text-xs font-mono text-slate-500 print:text-slate-700">
                    {tExp(`items.${exp.id}.period`)} | {tExp(`items.${exp.id}.location`)}
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 print:text-slate-800 pt-1">
                  {responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-brand-600 print:text-black font-bold">&bull;</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 print:border print:border-slate-300 text-slate-700 dark:text-slate-300 print:text-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Technical Portfolio & Engineering Case Studies */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 print:text-slate-600 font-bold">
            {t("projectsTitle")}
          </h2>

          <div className="space-y-4">
            {projects.slice(0, 5).map((proj) => (
              <div key={proj.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white print:text-black">
                    {tProj(`items.${proj.id}.name`)}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500 print:text-slate-700">
                    {t("statusPrefix")} {tProj(`statuses.${proj.status}`)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-800 leading-relaxed">
                  {tProj(`items.${proj.id}.description`)}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 print:border print:border-slate-300 text-slate-700 dark:text-slate-300 print:text-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills Matrix */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 print:text-slate-600 font-bold">
            {t("skillsTitle")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="space-y-1">
                <strong className="text-slate-800 dark:text-slate-200 print:text-black block text-[11px] uppercase tracking-wide">
                  {tSkills(`categories.${cat.id}.name`)}
                </strong>
                <p className="text-slate-600 dark:text-slate-400 print:text-slate-700 text-[11px]">
                  {cat.skills.map((s) => s.name).join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Notice */}
        <section className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-slate-800/80 print:border-slate-300">
          <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 print:text-slate-600 font-bold">
            {t("certsTitle")}
          </h2>
          <p className="text-xs font-mono text-slate-500 print:text-slate-700 italic">
            {t("certsNotice")}
          </p>
        </section>
      </article>
    </div>
  );
}
