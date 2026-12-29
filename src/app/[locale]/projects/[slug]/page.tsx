import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { caseStudies } from "@/data/case-studies";
import { CaseStudyHeader } from "@/components/projects/CaseStudyHeader";
import { CaseStudyArchitecture } from "@/components/projects/CaseStudyArchitecture";
import { CaseStudyCodeViewer } from "@/components/projects/CaseStudyCodeViewer";
import { CaseStudyRelated } from "@/components/projects/CaseStudyRelated";
import {
  AlertCircle,
  CheckCircle2,
  Wrench,
  Lightbulb,
  TrendingUp,
  ShieldCheck,
  Image as ImageIcon,
} from "lucide-react";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    caseStudies.map((cs) => ({
      locale,
      slug: cs.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const cs = caseStudies.find((item) => item.slug === slug);
  if (!cs) return { title: "Project Not Found" };

  const tData = await getTranslations({ locale, namespace: `caseStudiesData.${cs.slug}` });
  const baseUrl = "https://mrnf.engineering";

  return {
    title: `${tData("title")} — ${tData("subtitle")} | MRNF`,
    description: tData("overview"),
    alternates: {
      canonical: `${baseUrl}/${locale}/projects/${slug}`,
      languages: {
        id: `${baseUrl}/id/projects/${slug}`,
        en: `${baseUrl}/en/projects/${slug}`,
        "x-default": `${baseUrl}/id/projects/${slug}`,
      },
    },
    openGraph: {
      title: `${tData("title")} — ${tData("subtitle")}`,
      description: tData("overview"),
      locale: locale === "id" ? "id_ID" : "en_US",
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const cs = caseStudies.find((item) => item.slug === slug);
  if (!cs) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "caseStudy" });
  const tData = await getTranslations({ locale, namespace: `caseStudiesData.${cs.slug}` });

  const impacts = tData.raw("problem.impact") as string[];
  const functionalReqs = tData.raw("requirements.functional") as string[];
  const techConstraints = tData.raw("requirements.constraints") as string[];
  const technicalDecisions = tData.raw("technicalDecisions") as {
    topic: string;
    decision: string;
    rationale: string;
    alternativesConsidered: string;
  }[];
  const troubleshooting = tData.raw("troubleshooting") as {
    challenge: string;
    investigation: string;
    rootCause: string;
    solution: string;
    validation: string;
  }[];
  const verifiedOutcomes = tData.raw("results.verifiedOutcomes") as string[];
  const currentLimitations = tData.raw("results.currentLimitations") as string[];
  const lessonsLearned = tData.raw("lessonsLearned") as string[];
  const futureRoadmap = tData.raw("futureRoadmap") as string[];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* 1. Case Study Header */}
      <CaseStudyHeader caseStudy={cs} />

      {/* 2. Overview */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec1Title")}
        </h2>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {tData("overview")}
        </p>
      </section>

      {/* 3. Problem Statement & Impact */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-600 dark:text-rose-400">
          <AlertCircle className="w-4 h-4" />
          <span>{t("problemLabel")}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec2Title")}
        </h2>
        <div className="p-6 sm:p-7 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 space-y-4">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {tData("problem.statement")}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {tData("problem.background")}
          </p>
          <div className="pt-2 space-y-2">
            <span className="text-xs font-mono font-semibold text-rose-700 dark:text-rose-300 block">
              {t("directImpacts")}
            </span>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {impacts.map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">&bull;</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Requirements & Constraints */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec3Title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono uppercase tracking-wider">
              {t("functionalReq")}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {functionalReqs.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-accent-cyan shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono uppercase tracking-wider">
              {t("technicalConstraints")}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {techConstraints.map((c, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Architecture */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec4Title")}
        </h2>
        <CaseStudyArchitecture caseStudy={cs} />
      </section>

      {/* 6. Technical Decisions */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec5Title")}
        </h2>
        <div className="space-y-4">
          {technicalDecisions.map((td, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {t("decisionDomain")} {td.topic}
                </span>
                <span className="text-xs font-mono font-semibold text-brand-600 dark:text-accent-cyan">
                  {t("selected")} {td.decision}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>{t("rationale")}</strong> {td.rationale}
              </p>
              <p className="text-xs text-slate-500 font-mono">
                {t("alternativesConsidered")} {td.alternativesConsidered}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Code Snippet Artifact */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec6Title")}
        </h2>
        <CaseStudyCodeViewer snippets={cs.codeSnippets} slug={cs.slug} />
      </section>

      {/* 8. Troubleshooting Challenges & Solutions */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400">
          <Wrench className="w-4 h-4" />
          <span>{t("challengesLabel")}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec7Title")}
        </h2>
        <div className="space-y-6">
          {troubleshooting.map((tb, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-4"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                {t("challengePrefix")} {tb.challenge}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                  <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider block">
                    {t("investigationRootCause")}
                  </span>
                  <p className="text-slate-600 dark:text-slate-300">{tb.investigation}</p>
                  <p className="text-slate-500 italic mt-1">{tb.rootCause}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                  <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                    {t("engineeredSolution")}
                  </span>
                  <p className="text-slate-700 dark:text-slate-200">{tb.solution}</p>
                  <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-xs mt-1">
                    &radic; {tb.validation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Verified Results & Current Limitations */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t("sec8Title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-500/20 space-y-3">
            <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 font-mono uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              {t("verifiedOutcomes")}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {verifiedOutcomes.map((vo, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">&radic;</span>
                  <span>{vo}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 font-mono uppercase tracking-wider">
              {t("knownLimitations")}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {currentLimitations.map((lim, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-slate-400">&bull;</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Lessons Learned & Future Roadmap */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
            <Lightbulb className="w-4 h-4" />
            <span>{t("lessonsLearned")}</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {lessonsLearned.map((l, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0 mt-2" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
            <TrendingUp className="w-4 h-4" />
            <span>{t("futureRoadmap")}</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {futureRoadmap.map((r, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0 mt-2" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visual Assets & Verified Screenshots */}
      {cs.screenshots && cs.screenshots.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
            <ImageIcon className="w-4 h-4" />
            <span>{t("visualLabel")}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t("visualTitle")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cs.screenshots.map((s, idx) => (
              <div
                key={idx}
                className="group p-4 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-3 overflow-hidden"
              >
                <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden bg-slate-900/60 flex items-center justify-center border border-slate-800/60 p-4">
                  <Image
                    src={s.imagePath}
                    alt={tData(`screenshots.${idx}.caption`)}
                    width={500}
                    height={300}
                    className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {tData(`screenshots.${idx}.caption`)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tData(`screenshots.${idx}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 11. Related Projects */}
      <CaseStudyRelated currentSlug={cs.slug} relatedSlugs={cs.relatedSlugs} />
    </article>
  );
}
