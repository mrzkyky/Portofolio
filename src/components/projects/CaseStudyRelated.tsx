"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export function CaseStudyRelated({ currentSlug, relatedSlugs }: { currentSlug: string; relatedSlugs: string[] }) {
  const t = useTranslations("caseStudy");
  const tProj = useTranslations("projects.items");

  const relatedProjects = projects.filter(
    (p) => relatedSlugs.includes(p.slug) && p.slug !== currentSlug
  );

  if (relatedProjects.length === 0) return null;

  return (
    <div className="pt-12 border-t border-slate-200/80 dark:border-slate-800/80 space-y-6">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
        <FolderGit2 className="w-4 h-4" />
        <span>{t("relatedTitle")}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {relatedProjects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 hover:border-brand-500/50 hover:shadow-soft transition-all space-y-3 group"
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-brand-600 dark:text-accent-cyan uppercase tracking-wider">
                {tProj(`${project.id}.category`).split("/")[0]}
              </span>
              <span className="text-slate-400 group-hover:text-brand-600 dark:group-hover:text-accent-cyan transition-colors flex items-center gap-1 font-semibold">
                <span>{t("viewCaseStudy")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-accent-cyan transition-colors">
              {tProj(`${project.id}.name`)}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
              {tProj(`${project.id}.description`)}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
