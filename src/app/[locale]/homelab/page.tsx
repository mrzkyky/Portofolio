"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { HomelabTopology } from "@/components/homelab/HomelabTopology";
import { HomelabDocs } from "@/components/homelab/HomelabDocs";
import { Server, ShieldCheck } from "lucide-react";

export default function HomelabPage() {
  const t = useTranslations("homelab");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan mb-2">
          <Server className="w-4 h-4" />
          <span>{t("badge")}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t("title")}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {t("subtitle")}
        </p>

        {/* Security / Privacy Notice */}
        <div className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-slate-500 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>{t("securityNotice")}</span>
        </div>
      </div>

      {/* Interactive Topology & Node Inspector */}
      <HomelabTopology />

      {/* Operational Documentation & Runbooks */}
      <HomelabDocs />
    </div>
  );
}
