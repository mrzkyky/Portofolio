"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Copy, Check, Code2 } from "lucide-react";

interface Snippet {
  title: string;
  language: string;
  code: string;
  explanation: string;
}

export function CaseStudyCodeViewer({
  snippets,
  slug,
}: {
  snippets: Snippet[];
  slug?: string;
}) {
  const t = useTranslations("caseStudy");
  const [activeIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!snippets || snippets.length === 0) return null;

  const current = snippets[activeIdx];
  const tData = slug ? useTranslations(`caseStudiesData.${slug}`) : null;
  const title = tData ? tData(`codeSnippets.${activeIdx}.title`) : current.title;
  const explanation = tData
    ? tData(`codeSnippets.${activeIdx}.explanation`)
    : current.explanation;

  const handleCopy = () => {
    navigator.clipboard.writeText(current.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
        <Code2 className="w-4 h-4" />
        <span>{t("codeArtifactLabel")}</span>
      </div>

      <div className="rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 shadow-xl overflow-hidden font-mono text-xs">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 select-none">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 text-white font-medium text-[11px]">{title}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-slate-800 text-sky-300 border border-slate-700">
              {current.language}
            </span>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title={copied ? t("copied") : t("copySnippet")}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Code Block with line numbering */}
        <div className="p-4 overflow-x-auto">
          <pre className="text-slate-300 leading-relaxed font-mono text-xs selection:bg-brand-600 selection:text-white">
            <code>{current.code}</code>
          </pre>
        </div>

        {/* Technical Explanation Footer */}
        <div className="p-3.5 bg-slate-900/80 border-t border-slate-800/80 text-[11px] text-slate-400 font-sans leading-relaxed">
          <strong className="text-slate-200 font-mono block mb-0.5">{t("engineeringContext")}</strong>
          {explanation}
        </div>
      </div>
    </div>
  );
}
