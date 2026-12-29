"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { homelabNodes, homelabVlans } from "@/data/homelab";
import {
  Server,
  Network,
  Cpu,
  Layers,
  Terminal,
  Shield,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { SpotlightCard } from "@/components/animation/MotionPrimitives";

export function HomelabTopology() {
  const t = useTranslations("homelab");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-router-core");
  const selectedNode = homelabNodes.find((n) => n.id === selectedNodeId) || homelabNodes[0];

  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    router: Network,
    hypervisor: Server,
    vm: Cpu,
    container: Terminal,
    access_point: Radio,
    switch: Layers,
  };

  return (
    <div className="space-y-8">
      {/* Top Topology & Inspector Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Topology Canvas & Node Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 shadow-xl overflow-hidden relative">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-indicator" />
                <span className="text-white font-semibold">{t("topologyHeader")}</span>
              </div>
              <span className="text-slate-400 text-[10px]">{t("activeNodes")}</span>
            </div>

            {/* Topology Node Buttons */}
            <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {homelabNodes.map((node) => {
                const Icon = iconMap[node.type] || Server;
                const isSelected = selectedNodeId === node.id;
                return (
                  <motion.button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all duration-200 relative font-mono",
                      isSelected
                        ? "bg-brand-600/20 border-brand-500 ring-2 ring-brand-500/30 text-white"
                        : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={cn(
                            "p-2 rounded-lg",
                            isSelected ? "bg-brand-500 text-white" : "bg-slate-800 text-accent-cyan"
                          )}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-xs text-white block font-semibold truncate max-w-[140px]">
                            {node.name.split("(")[0]}
                          </strong>
                          <span className="text-[10px] text-slate-400 block">{node.hostname}</span>
                        </div>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1" />
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                      <span>IP: {node.ip}</span>
                      <span className="text-sky-400">{node.vlan.split(" ")[0]}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Topology Status Bar */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-brand-400" />
                {t("vlanIsolation")}
              </span>
              <span>{t("subnetsLabel")}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Node Inspector Panel (5 cols) */}
        <div className="lg:col-span-5">
          <SpotlightCard className="p-6 sm:p-7 space-y-6">
            {/* Inspector Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200/80 dark:border-slate-800/80">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan block">
                  {t("inspectorHeader")}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedNode.name}
                </h3>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {selectedNode.hostname} &bull; {selectedNode.ip}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-indicator" />
                {t("online")}
              </span>
            </div>

            {/* Key Specs */}
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {t("operationalRole")}
                </span>
                <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                  {t(`nodes.${selectedNode.id}.role`)}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {t("osFirmware")}
                </span>
                <p className="font-mono text-slate-700 dark:text-slate-300 mt-0.5">
                  {selectedNode.os}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {t("hardwareAllocation")}
                </span>
                <p className="font-mono text-slate-700 dark:text-slate-300 mt-0.5">
                  {selectedNode.hardware}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                  {t("descriptionIntegration")}
                </span>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                  {t(`nodes.${selectedNode.id}.description`)}
                </p>
              </div>
            </div>

            {/* Active Services */}
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                {t("activeServices")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.services.map((svc) => (
                  <span
                    key={svc}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                  >
                    {svc}
                  </span>
                ))}
              </div>
            </div>

            {/* Ports & Interfaces */}
            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                {t("interfacesPorts")}
              </span>
              <ul className="space-y-1 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                {selectedNode.ports.map((port, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-brand-500">&bull;</span>
                    <span>{port}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* VLAN Segmentation Table */}
      <div className="p-6 sm:p-7 rounded-2xl glass-panel border border-slate-200/90 dark:border-slate-800/90 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand-600 dark:text-accent-cyan">
          <Layers className="w-4 h-4" />
          <span>{t("vlanTitle")}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {t("vlanDesc")}
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-[10px] uppercase">
                <th className="py-2.5 px-3">{t("colVlanId")}</th>
                <th className="py-2.5 px-3">{t("colName")}</th>
                <th className="py-2.5 px-3">{t("colSubnet")}</th>
                <th className="py-2.5 px-3">{t("colDhcp")}</th>
                <th className="py-2.5 px-3">{t("colPurpose")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {homelabVlans.map((vlan) => (
                <tr key={vlan.vlanId} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                  <td className="py-3 px-3 font-bold text-brand-600 dark:text-accent-cyan">
                    VID {vlan.vlanId}
                  </td>
                  <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">
                    {vlan.name}
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                    {vlan.subnet}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded text-[10px]",
                        vlan.dhcp
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      )}
                    >
                      {vlan.dhcp ? t("dhcpActive") : t("dhcpStatic")}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500 dark:text-slate-400 font-sans text-xs">
                    {t(`vlans.${vlan.vlanId}`)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
