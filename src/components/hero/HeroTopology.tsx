"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { Server, Network, Laptop, Shield, Cpu, Activity, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopologyNode {
  id: string;
  name: string;
  role: string;
  ip: string;
  status: "up" | "syncing";
  x: number; // percentage
  y: number; // percentage
  icon: React.ComponentType<{ className?: string }>;
}

export function HeroTopology() {
  const t = useTranslations("hero.topology");
  const [activeNode, setActiveNode] = useState<string>("router");
  const [isSimulatingBurst, setIsSimulatingBurst] = useState(false);
  const [packetCount, setPacketCount] = useState(24);
  const shouldReduceMotion = useReducedMotion();

  const nodes: TopologyNode[] = [
    {
      id: "isp",
      name: t("nodes.isp.name"),
      role: t("nodes.isp.role"),
      ip: "103.178.x.1",
      status: "up",
      x: 14,
      y: 24,
      icon: Shield,
    },
    {
      id: "router",
      name: t("nodes.router.name"),
      role: t("nodes.router.role"),
      ip: "192.168.88.1",
      status: "up",
      x: 48,
      y: 28,
      icon: Network,
    },
    {
      id: "server",
      name: t("nodes.server.name"),
      role: t("nodes.server.role"),
      ip: "192.168.88.10",
      status: "up",
      x: 82,
      y: 35,
      icon: Server,
    },
    {
      id: "docker",
      name: t("nodes.docker.name"),
      role: t("nodes.docker.role"),
      ip: "192.168.88.10:8080",
      status: "up",
      x: 75,
      y: 78,
      icon: Cpu,
    },
    {
      id: "clients",
      name: t("nodes.clients.name"),
      role: t("nodes.clients.role"),
      ip: "10.20.0.0/22",
      status: "up",
      x: 24,
      y: 76,
      icon: Laptop,
    },
  ];

  const connections = [
    { from: "isp", to: "router", label: "Fiber WAN (1Gbps)", duration: 2.2 },
    { from: "router", to: "server", label: "Trunk 802.1Q", duration: 1.8 },
    { from: "router", to: "clients", label: "VLAN 20 Hotspot", duration: 2.5 },
    { from: "server", to: "docker", label: "Bridge vmbr0", duration: 1.6 },
  ];

  const handleTriggerBurst = () => {
    setIsSimulatingBurst(true);
    setPacketCount((prev) => prev + 16);
    setTimeout(() => {
      setIsSimulatingBurst(false);
    }, 2500);
  };

  return (
    <div className="relative w-full rounded-2xl glass-panel p-5 border border-slate-200/90 dark:border-slate-800/90 overflow-hidden shadow-soft">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-500 pulse-indicator" />
          <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
            {t("title")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Dynamic Packet Burst Trigger */}
          <button
            onClick={handleTriggerBurst}
            disabled={isSimulatingBurst}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all",
              isSimulatingBurst
                ? "bg-brand-600 text-white animate-pulse"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-slate-700"
            )}
          >
            <Zap className="w-3 h-3 text-amber-500" />
            <span>{isSimulatingBurst ? t("simulating") : t("injectBurst")}</span>
          </button>
        </div>
      </div>

      {/* Topology Canvas */}
      <div className="relative h-64 w-full rounded-xl bg-slate-950/95 border border-slate-800/80 overflow-hidden select-none">
        {/* Subtle grid lines inside canvas */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        {/* SVG connection paths with animated pulse and packets */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="packetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>

          {connections.map((c, idx) => {
            const fromNode = nodes.find((n) => n.id === c.from)!;
            const toNode = nodes.find((n) => n.id === c.to)!;
            const pathId = `path-${c.from}-${c.to}`;

            return (
              <g key={`${c.from}-${c.to}`}>
                {/* Background dashed link */}
                <line
                  x1={`${fromNode.x}%`}
                  y1={`${fromNode.y}%`}
                  x2={`${toNode.x}%`}
                  y2={`${toNode.y}%`}
                  stroke="#334155"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Active telemetry signal path */}
                <line
                  x1={`${fromNode.x}%`}
                  y1={`${fromNode.y}%`}
                  x2={`${toNode.x}%`}
                  y2={`${toNode.y}%`}
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeDasharray="6 14"
                  className="animate-pulse"
                />

                {/* Animated Packet Flow (using SVG SMIL path animation for hardware acceleration) */}
                {!shouldReduceMotion && (
                  <>
                    <path
                      id={pathId}
                      d={`M ${fromNode.x}% ${fromNode.y}% L ${toNode.x}% ${toNode.y}%`}
                      fill="none"
                      stroke="transparent"
                    />
                    <circle r="3.5" fill="#38BDF8" filter="drop-shadow(0 0 4px #38BDF8)">
                      <animateMotion
                        dur={isSimulatingBurst ? `${c.duration * 0.4}s` : `${c.duration}s`}
                        repeatCount="indefinite"
                        path={`M ${fromNode.x * 4} ${fromNode.y * 2.4} L ${toNode.x * 4} ${toNode.y * 2.4}`}
                      />
                    </circle>
                    {isSimulatingBurst && (
                      <circle r="2.5" fill="#10B981" filter="drop-shadow(0 0 3px #10B981)">
                        <animateMotion
                          dur={`${c.duration * 0.3}s`}
                          begin="0.3s"
                          repeatCount="indefinite"
                          path={`M ${toNode.x * 4} ${toNode.y * 2.4} L ${fromNode.x * 4} ${fromNode.y * 2.4}`}
                        />
                      </circle>
                    )}
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => {
          const Icon = node.icon;
          const isSelected = activeNode === node.id;
          return (
            <motion.button
              key={node.id}
              onClick={() => setActiveNode(node.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={cn(
                "absolute p-2.5 rounded-xl border font-mono transition-all duration-200 flex flex-col items-center group shadow-md",
                isSelected
                  ? "bg-brand-600 text-white border-brand-400 ring-2 ring-brand-400/40 z-20 shadow-glow"
                  : "bg-slate-900/90 text-slate-300 border-slate-700/80 hover:border-slate-500 z-10"
              )}
            >
              <Icon className={cn("w-4 h-4", isSelected ? "text-white" : "text-sky-400")} />
              <span className="text-[9px] mt-1 whitespace-nowrap font-medium">
                {node.name.split(" ")[0]}
              </span>
            </motion.button>
          );
        })}

        {/* Live Packet Telemetry HUD on Canvas Corner */}
        <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-slate-400 pointer-events-none flex items-center gap-2">
          <span>TX: 58.4 KB/s</span>
          <span>&bull;</span>
          <span>RX: 242.1 KB/s</span>
          <span>&bull;</span>
          <span className="text-emerald-400">0.0% LOSS</span>
        </div>
      </div>

      {/* Selected Node Inspector Footer */}
      {(() => {
        const selected = nodes.find((n) => n.id === activeNode);
        if (!selected) return null;
        return (
          <div className="mt-3 p-3 rounded-xl bg-slate-100/70 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-indicator" />
              <strong className="text-slate-900 dark:text-white font-semibold">
                {selected.name}
              </strong>
              <span className="text-slate-500 dark:text-slate-400">({selected.role})</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <span className="bg-slate-200/80 dark:bg-slate-800 px-2 py-0.5 rounded">
                IP: {selected.ip}
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                STATUS: {selected.status.toUpperCase()}
              </span>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
