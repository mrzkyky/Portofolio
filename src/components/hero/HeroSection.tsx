"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { profileData } from "@/data/profile";
import {
  SlideUp,
  StaggerContainer,
  StaggerItem,
  TiltCard,
  FloatingElement,
  MagneticButton,
  TextScramble,
} from "@/components/animation/MotionPrimitives";
import { HeroTerminal } from "@/components/hero/HeroTerminal";
import { HeroTopology } from "@/components/hero/HeroTopology";
import {
  Server,
  Network,
  Terminal,
  Activity,
  ArrowUpRight,
  Download,
} from "lucide-react";

export function HeroSection() {
  const t = useTranslations("hero");

  const metrics = [
    {
      label: t("metrics.specialization.label"),
      value: t("metrics.specialization.value"),
      description: t("metrics.specialization.description"),
    },
    {
      label: t("metrics.homelab.label"),
      value: t("metrics.homelab.value"),
      description: t("metrics.homelab.description"),
    },
    {
      label: t("metrics.targetFocus.label"),
      value: t("metrics.targetFocus.value"),
      description: t("metrics.targetFocus.description"),
    },
  ];

  return (
    <section className="relative overflow-hidden pt-4 pb-16 lg:pb-24">
      {/* Background Ambient Glows & Layered Technical Orbs */}
      <div className="absolute top-10 left-1/4 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-600/10 via-accent-cyan/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-[450px] h-[350px] bg-gradient-to-bl from-accent-cyan/10 via-brand-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP ROW: Main Headline & Interactive Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & Actions (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <StaggerContainer delay={0.1}>
              {/* Telemetry Status Indicator Pill */}
              <StaggerItem className="inline-flex">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-accent-emerald pulse-indicator" />
                  <span className="text-xs font-mono text-slate-700 dark:text-slate-300">
                    <TextScramble text={t("statusText")} speed={25} />
                  </span>
                </div>
              </StaggerItem>

              {/* Main Greeting & Role */}
              <StaggerItem className="mt-3">
                <div className="space-y-1">
                  <p className="text-lg sm:text-xl font-semibold text-brand-600 dark:text-accent-cyan tracking-tight">
                    {t("greeting")}
                  </p>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                    {t("roleTitle")}
                    <span className="block text-slate-500 dark:text-slate-400 text-2xl sm:text-3xl lg:text-4xl font-semibold mt-1">
                      {t("roleSubtitle")}
                    </span>
                  </h1>
                </div>
              </StaggerItem>

              {/* Supporting Text */}
              <StaggerItem className="mt-4">
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                  {t("supportingText")}
                </p>
              </StaggerItem>

              {/* Action Buttons */}
              <StaggerItem className="mt-6">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <MagneticButton strength={12}>
                    <Link
                      href="#projects"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-medium text-sm shadow-md transition-all duration-200 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                    >
                      <span>{t("exploreProjects")}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </MagneticButton>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-sm border border-slate-200 dark:border-slate-800 shadow-xs transition-all duration-200 hover:shadow-sm"
                  >
                    <span>{t("letsConnect")}</span>
                  </Link>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-mono text-xs border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t("downloadCv")}</span>
                  </Link>
                </div>
              </StaggerItem>

              {/* Engineering Metrics Row */}
              <StaggerItem className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xs"
                    >
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                        {m.label}
                      </span>
                      <strong className="text-sm font-semibold text-slate-900 dark:text-white block mt-0.5">
                        {m.value}
                      </strong>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 block truncate">
                        {m.description}
                      </span>
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right Column: 3D Tilt Identity Card & Floating Hardware Panels (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <SlideUp delay={0.25}>
              <TiltCard intensity={12} className="relative z-10">
                {/* Main Identity Hero Card */}
                <div className="rounded-2xl glass-panel p-6 sm:p-7 shadow-glass border border-slate-200/90 dark:border-slate-800/90 overflow-hidden relative">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="ml-2 font-mono text-[10px] text-slate-400">
                        NODE // MRNF-EDGE-01
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-indicator" />
                      {t("card.online")}
                    </span>
                  </div>

                  {/* Profile & Brand Header */}
                  <div className="py-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                          {t("card.verifiedIdentity")}
                        </span>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5">
                          {profileData.fullName}
                        </h2>
                        <p className="text-xs font-mono text-brand-600 dark:text-accent-cyan mt-0.5">
                          {profileData.brand} &bull; {t("card.brandRole")}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-600 to-navy-900 flex items-center justify-center text-white font-mono font-bold text-base shadow-sm">
                        M.
                      </div>
                    </div>

                    {/* Integrated Diagnostics Console */}
                    <div className="p-3.5 rounded-xl bg-slate-950 text-slate-300 font-mono text-[11px] space-y-2 border border-slate-800">
                      <div className="flex items-center justify-between text-slate-400 border-b border-slate-800/80 pb-1.5">
                        <span className="flex items-center gap-1.5 text-accent-cyan">
                          <Terminal className="w-3.5 h-3.5" />
                          edge-router.sh
                        </span>
                        <span className="text-[10px] text-emerald-400">RTT 1.2ms</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-400">{t("card.checkingUplinks")}</p>
                        <p className="text-emerald-400">{t("card.uplink1")}</p>
                        <p className="text-emerald-400">{t("card.uplink2")}</p>
                        <p className="text-sky-400">
                          {t("card.statusPrefix")} {t("card.statusText")}
                        </p>
                      </div>
                    </div>

                    {/* Tech Badges Grid */}
                    <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
                      <div className="p-2 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-400 block text-[9px]">{t("card.routerLabel")}</span>
                        <strong className="text-slate-800 dark:text-slate-200">MikroTik</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-400 block text-[9px]">{t("card.hypervisorLabel")}</span>
                        <strong className="text-slate-800 dark:text-slate-200">Proxmox</strong>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                        <span className="text-slate-400 block text-[9px]">{t("card.containersLabel")}</span>
                        <strong className="text-slate-800 dark:text-slate-200">Docker</strong>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Status */}
                  <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>HOST: MRNF-HOMELAB-01</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {t("card.allNominal")}
                    </span>
                  </div>
                </div>
              </TiltCard>

              {/* Floating Element 1: RouterOS Badge */}
              <FloatingElement
                amplitude={6}
                duration={4.8}
                delay={0.2}
                className="absolute -top-5 -right-5 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md text-xs font-mono z-20"
              >
                <Network className="w-3.5 h-3.5 text-brand-600" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">RouterOS v6/v7</span>
              </FloatingElement>

              {/* Floating Element 2: Proxmox Virtualization */}
              <FloatingElement
                amplitude={7}
                duration={5.2}
                delay={0.8}
                className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md text-xs font-mono z-20"
              >
                <Server className="w-3.5 h-3.5 text-accent-cyan" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">Proxmox VE</span>
              </FloatingElement>
            </SlideUp>
          </div>
        </div>

        {/* BOTTOM ROW: Interactive Terminal & Topology Lab side-by-side (2-col grid) */}
        <div className="mt-14 pt-12 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" />
                {t("liveLab")}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                {t("activeTelemetry")}
              </h3>
            </div>
            <p className="text-xs text-slate-500 font-mono">
              Proxmox Cluster &bull; MikroTik RB750Gr3 &bull; Docker
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Terminal Window (5 cols) */}
            <div className="lg:col-span-5">
              <HeroTerminal />
            </div>

            {/* Interactive Network Topology (7 cols) */}
            <div className="lg:col-span-7">
              <HeroTopology />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
