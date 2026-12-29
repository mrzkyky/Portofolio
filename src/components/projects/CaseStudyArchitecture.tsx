"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { ProjectCaseStudy } from "@/types";
import { Layers, Terminal } from "lucide-react";

export function CaseStudyArchitecture({ caseStudy }: { caseStudy: ProjectCaseStudy }) {
  const t = useTranslations("caseStudy");
  const tData = useTranslations(`caseStudiesData.${caseStudy.slug}`);
  const { architecture } = caseStudy;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
        <Layers className="w-4 h-4" />
        <span>{t("archSpecLabel")}</span>
      </div>

      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        {tData("architecture.description")}
      </p>

      {/* Visual Topology Diagram Box */}
      <div className="p-6 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 shadow-xl overflow-hidden font-mono text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5 text-accent-cyan">
            <Terminal className="w-3.5 h-3.5" />
            architecture-topology-spec.mermaid
          </span>
          <span className="text-emerald-400">{t("statusVerifiedSpec")}</span>
        </div>

        {/* Visual Layer Flow */}
        <div className="py-6 space-y-4">
          {architecture.layers.map((layer, idx) => (
            <div key={idx} className="relative">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-brand-500/20 text-brand-300 font-bold">
                      {t("layerPrefix")} 0{idx + 1}
                    </span>
                    <strong className="text-sm text-white font-semibold">
                      {tData(`architecture.layers.${idx}.name`)}
                    </strong>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {tData(`architecture.layers.${idx}.description`)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-sky-300 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {idx < architecture.layers.length - 1 && (
                <div className="flex justify-center py-1 text-slate-600">
                  <div className="w-0.5 h-4 bg-slate-800" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
