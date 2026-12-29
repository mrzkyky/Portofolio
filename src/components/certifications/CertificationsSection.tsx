"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Award, Clock } from "lucide-react";

export function CertificationsSection() {
  const t = useTranslations("certifications");
  const expectedTracks = t.raw("expectedTracks") as string[];

  return (
    <section id="certifications" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
            <Award className="w-4 h-4" />
            <span>{t("badge")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("title")}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Empty State / In Verification Banner */}
        <div className="mt-10 p-8 sm:p-12 rounded-2xl glass-panel border border-dashed border-slate-300 dark:border-slate-700 max-w-4xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-accent-cyan flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {t("noticeTitle")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {t("noticeDesc")}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
              {t("targetsTitle")}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {expectedTracks.map((track, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-1.5" />
                  <span>{track}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
