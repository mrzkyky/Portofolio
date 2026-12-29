"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ProjectCaseStudy } from "@/types";
import { ChevronRight, ArrowLeft } from "lucide-react";

export function CaseStudyHeader({ caseStudy }: { caseStudy: ProjectCaseStudy }) {
  const t = useTranslations("caseStudy");
  const tProj = useTranslations("projects.statuses");
  const tData = useTranslations(`caseStudiesData.${caseStudy.slug}`);

  return (
    <div className="space-y-6 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Navigation Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
        <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
          {t("home")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">
          {t("projects")}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-brand-600 dark:text-accent-cyan font-semibold">
          {caseStudy.slug}
        </span>
      </div>

      {/* Back Button */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t("backToProjects")}</span>
        </Link>
      </div>

      {/* Title & Badges */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold text-brand-600 dark:text-accent-cyan uppercase tracking-wider">
            {tData("category")}
          </span>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-sky-300 border border-brand-500/20">
            {tProj(caseStudy.status)}
          </span>
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {t(`deploymentStatuses.${caseStudy.deploymentStatus}`)}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {tData("title")}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium">
          {tData("subtitle")}
        </p>
      </div>

      {/* Meta Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-mono text-xs">
        <div className="p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70">
          <span className="text-slate-400 block text-[10px]">{t("timeline")}</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">{tData("timeline")}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70">
          <span className="text-slate-400 block text-[10px]">{t("role")}</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">
            {tData("role").split("&")[0]}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70">
          <span className="text-slate-400 block text-[10px]">{t("environment")}</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {t(`deploymentStatuses.${caseStudy.deploymentStatus}`)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/70">
          <span className="text-slate-400 block text-[10px]">{t("integrity")}</span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t("verifiedCaseStudy")}
          </span>
        </div>
      </div>
    </div>
  );
}
