"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { homelabRunbooks } from "@/data/homelab";
import { Terminal, Copy, Check, BookOpen, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/animation/MotionPrimitives";

export function HomelabDocs() {
  const t = useTranslations("homelab");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
        <BookOpen className="w-4 h-4" />
        <span>{t("runbooksHeader")}</span>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {t("runbooksDesc")}
      </p>

      <div className="grid grid-cols-1 gap-6">
        {homelabRunbooks.map((rb, idx) => (
          <SpotlightCard key={idx} className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/70 dark:border-slate-800/70">
              <div>
                <span className="text-[10px] font-mono uppercase text-brand-600 dark:text-accent-cyan font-semibold">
                  {t("runbookPrefix")} 0{idx + 1} &bull; {t(`runbooks.${idx}.category`)}
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {t(`runbooks.${idx}.title`)}
                </h4>
              </div>
              <span className="text-xs text-slate-500 font-mono italic">
                {t(`runbooks.${idx}.objective`)}
              </span>
            </div>

            {/* Code Box */}
            <div className="rounded-xl bg-slate-950 text-slate-200 border border-slate-800 overflow-hidden font-mono text-xs">
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900 border-b border-slate-800 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-sky-400" />
                  {t("configCommands")}
                </span>
                <button
                  onClick={() => handleCopy(rb.commandSnippet, idx)}
                  className="flex items-center gap-1 text-[10px] hover:text-white transition-colors"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">{t("copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{t("copy")}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3.5 overflow-x-auto">
                <pre className="text-slate-300 leading-relaxed">
                  <code>{rb.commandSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Validation Check */}
            <div className="flex items-start gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-lg border border-slate-200/60 dark:border-slate-800/60">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-700 dark:text-slate-300">
                  {t("verificationCheck")}
                </strong>{" "}
                {t(`runbooks.${idx}.validationCheck`)}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
