"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Terminal, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CommandKey = "diag" | "ping" | "proxmox" | "mikrotik";

export function HeroTerminal() {
  const t = useTranslations("hero.terminal");
  const [activeTab, setActiveTab] = useState<CommandKey>("diag");
  const [copied, setCopied] = useState(false);

  const commands: Record<CommandKey, { title: string; cmd: string; output: string[] }> = {
    diag: {
      title: "sys-diag",
      cmd: "curl -s https://mrnf.net/health | jq",
      output: [
        "{",
        '  "engineer": "MOH RIZKY NUR FADIL",',
        '  "alias": "MRNF (Rizky)",',
        '  "status": "OPERATIONAL",',
        '  "focus": "Network Engineering, Linux & DevOps",',
        '  "homelab": "Proxmox Cluster + MikroTik RB750Gr3",',
        '  "uptime": "99.98%"',
        "}",
      ],
    },
    ping: {
      title: "net-ping",
      cmd: "ping -c 3 gateway.local",
      output: [
        "PING gateway.local (192.168.88.1): 56 data bytes",
        "64 bytes from 192.168.88.1: icmp_seq=0 ttl=64 time=0.824 ms",
        "64 bytes from 192.168.88.1: icmp_seq=1 ttl=64 time=0.741 ms",
        "64 bytes from 192.168.88.1: icmp_seq=2 ttl=64 time=0.789 ms",
        "--- gateway.local ping statistics ---",
        "3 packets transmitted, 3 packets received, 0.0% packet loss",
      ],
    },
    proxmox: {
      title: "pve-status",
      cmd: "pvesh get /nodes/mrnf-pve/status",
      output: [
        "CPU Utilization: 12.4% (8 cores active)",
        "Memory Usage: 14.8 GB / 32.0 GB (46.25%)",
        "Storage (vm-pool): 480 GB / 1.0 TB allocated",
        "VMs Running: 4 (ubuntu-infra, docker-srv, dns-pi, lab-cpe)",
        "Containers Active: 6 (unifi, watchdog, proxy, db)",
      ],
    },
    mikrotik: {
      title: "routeros",
      cmd: "/ip address print detail",
      output: [
        "Flags: X - disabled, I - invalid, D - dynamic",
        " 0   ;;; WAN Internet Gateway",
        "     address=103.178.x.x/29 network=103.178.x.x interface=ether1-gateway",
        " 1   ;;; Local Infrastructure LAN",
        "     address=192.168.88.1/24 network=192.168.88.0 interface=bridge-lan",
        " 2   ;;; Hotspot Voucher Segment",
        "     address=10.20.0.1/22 network=10.20.0.0 interface=vlan20-hotspot",
      ],
    },
  };

  const current = commands[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(current.cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl bg-slate-950 text-slate-200 border border-slate-800 shadow-xl overflow-hidden font-mono text-xs">
      {/* Top Terminal Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-slate-400 text-[11px] flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-brand-400" />
            rizky@mrnf-workstation: ~
          </span>
        </div>

        {/* Command Tabs */}
        <div className="flex items-center gap-1">
          {(Object.keys(commands) as CommandKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                "px-2 py-0.5 rounded text-[10px] transition-colors",
                activeTab === key
                  ? "bg-brand-600/30 text-accent-cyan border border-brand-500/40"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
              )}
            >
              {commands[key].title}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between text-slate-400 pb-1 border-b border-slate-900">
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold">$</span>
            <span className="text-white font-medium">{current.cmd}</span>
          </div>
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title={copied ? t("copied") : t("copyCommand")}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="space-y-0.5 text-[11px] text-slate-300 pt-1 leading-relaxed">
          {current.output.map((line, idx) => (
            <div
              key={idx}
              className={cn(
                line.startsWith("{") || line.startsWith("}")
                  ? "text-slate-400"
                  : line.includes("OPERATIONAL") || line.includes("0.0% packet loss")
                  ? "text-emerald-400 font-semibold"
                  : line.includes("192.168") || line.includes("103.")
                  ? "text-sky-300"
                  : "text-slate-300"
              )}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
