import { ProjectSummary } from "@/types";

export const projects: ProjectSummary[] = [
  {
    id: "fibernex",
    slug: "fibernex",
    name: "FIBERNEX — FTTH Intelligence Platform",
    category: "Network Engineering / GIS / ISP Infrastructure",
    status: "In Development",
    tagline: "Fiber-optic infrastructure mapping and GIS management for scalable ISP operations.",
    description:
      "A specialized fiber-optic network mapping system designed for national and regional ISP deployments. Provides detailed topology intelligence from central OLTs through backbone, distribution routes, joint closures, down to customer ODPs with KMZ/KML synchronization.",
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PostGIS", "MapLibre GL", "Docker", "Redis"],
    featured: true,
    highlights: [
      "National & regional scale fiber route mapping with satellite basemaps.",
      "Integrated OLT, ODF, ODC, and ODP hierarchical structure.",
      "Google Earth Pro / KMZ structure parsing and dashboard synchronization.",
      "Optical tube, core, splicing, and fiber tracing visualization.",
    ],
    plannedScope: [
      "Automated optical loss budget calculation.",
      "Field technician mobile inspection sync.",
      "Real-time OTDR event localization.",
    ],
    stats: [
      { label: "Target Scope", value: "National ISP" },
      { label: "GIS Engine", value: "PostGIS + MapLibre" },
    ],
  },
  {
    id: "plosok-wifi",
    slug: "plosok-wifi",
    name: "PLOSOK WIFI — Network Management Ecosystem",
    category: "Networking / ISP Operations / Infrastructure",
    status: "Ongoing Development",
    tagline: "MikroTik-based hotspot voucher and infrastructure management ecosystem.",
    description:
      "A comprehensive network management platform built on real MikroTik RouterOS hardware (RB750Gr3 & RB941-2nD). Coordinates hotspot voucher generation, user queue management, multi-segment network isolation, and automated Telegram bot telemetry.",
    technologies: ["MikroTik RouterOS API", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Docker", "Telegram Bot API"],
    featured: true,
    highlights: [
      "Direct RouterOS API integration for dynamic hotspot voucher lifecycle management.",
      "Bandwidth queue control (Simple Queues & Queue Tree) for fair bandwidth distribution.",
      "Segmented VLAN architecture separating management, hotspot, and local infrastructure.",
      "Automated health and billing notifications dispatched via Telegram webhook.",
    ],
    plannedScope: [
      "Multi-router centralized fleet dashboard.",
      "Dynamic captive portal theme editor.",
      "Offline voucher printing generator.",
    ],
    stats: [
      { label: "Hardware Nodes", value: "RB750Gr3 & RB941" },
      { label: "Firmware", value: "RouterOS v6.x / v7.x" },
    ],
  },
  {
    id: "jin-ifrit",
    slug: "jin-ifrit",
    name: "JIN IFRIT — Infrastructure Watchdog & Telemetry",
    category: "DevOps / Linux / Infrastructure Monitoring",
    status: "In Development",
    tagline: "Automated monitoring and watchdog daemon observing homelab nodes.",
    description:
      "A telemetry and automated watchdog service built to ensure high reliability across bare-metal Proxmox VE hypervisors, Ubuntu Server VMs, Docker containers, and MikroTik gateways. Triggers proactive alerts and automatic recovery workflows on failures.",
    technologies: ["Python", "Bash", "Linux", "Docker", "Proxmox API", "MikroTik API"],
    featured: true,
    highlights: [
      "Scheduled node polling and service liveness checks across Linux infrastructure.",
      "Hypervisor metrics collection (CPU, Memory, Storage, VM state) via Proxmox API.",
      "Docker container auto-restart and anomaly detection watchdog scripts.",
      "Lightweight alerting without the overhead of heavy enterprise monitoring stacks.",
    ],
    plannedScope: [
      "Prometheus & Grafana lightweight dashboard export.",
      "Automated snapshot before updates.",
    ],
    stats: [
      { label: "Hypervisor", value: "Proxmox VE" },
      { label: "Automation", value: "Python + Bash" },
    ],
  },
  {
    id: "netmonitor",
    slug: "netmonitor",
    name: "NetMonitor — Network Discovery & Scanner",
    category: "Networking / Python / Learning",
    status: "Prototype / Learning",
    tagline: "Lightweight network scanner and IP discovery dashboard developed in Termux.",
    description:
      "An exploratory learning project built directly inside an Android Termux development environment. Combines Python socket scanning, Nmap network discovery, and a lightweight web UI to inspect active subnet hosts, open ports, and device statuses.",
    technologies: ["Python", "Flask", "Nmap", "React", "Termux", "JSON Logs"],
    featured: false,
    highlights: [
      "Subnet IP sweeping and ARP table discovery.",
      "Port scanning for common services (SSH, HTTP, DNS, Winbox).",
      "Local JSON logging of scan history and timestamped changes.",
      "Mobile-first development environment proof-of-concept.",
    ],
    plannedScope: [
      "OUI vendor lookup integration.",
      "Export reports to CSV and JSON formats.",
    ],
    stats: [
      { label: "Dev Environment", value: "Termux / Mobile" },
      { label: "Scan Engine", value: "Nmap & Python" },
    ],
  },
  {
    id: "samba-asset",
    slug: "samba-asset",
    name: "SAMBA-ASSET — Enterprise Asset Management System",
    category: "Web Development / Enterprise Application / Asset Management",
    status: "In Development",
    tagline: "Web-based asset management platform for monitoring, tracking, and auditing national network infrastructure.",
    description:
      "A full-stack enterprise web application and PWA designed to track, audit, and manage network hardware assets across multi-tier regional branches, POPs, and partner sites. Built with Go (Golang) Gin backend, React 18 Vite frontend, PostgreSQL 16, and integrated camera QR scanning.",
    technologies: ["Go (Golang 1.22)", "Gin Framework", "React 18", "Vite 5", "PostgreSQL 16", "Docker", "Tailwind CSS", "Html5-QRCode"],
    featured: true,
    highlights: [
      "3-tier hierarchy: Regional Branch -> Site / Partner -> Hardware Devices & Serial Numbers.",
      "Integrated smartphone camera QR code scanner (Html5-QRCode) for real-time field audits.",
      "Multi-Serial Number batch parsing and automatic unit count calculation.",
      "Smart CSV/Excel bulk import with flexible column header auto-detection.",
      "Delta audit trail logging (Old Value -> New Value tracking) and role-based access control (RBAC).",
    ],
    plannedScope: [
      "Offline-first PWA indexedDB background sync for remote technicians.",
      "Automated optical power loss correlation with asset failure history.",
    ],
    stats: [
      { label: "Backend Core", value: "Go 1.22 + Gin" },
      { label: "Frontend", value: "React 18 + Vite" },
    ],
  },
  {
    id: "wms-pusat",
    slug: "wms-pusat",
    name: "WMS PUSAT — Warehouse Management System",
    category: "Web Application / Inventory Systems",
    status: "Planning / Development",
    tagline: "Warehouse management initiative engineered for inventory movements and tracking.",
    description:
      "An architectural initiative designed for inventory operations, stock tracking, and structured warehouse workflows with barcode/QR scanning support and role-based access control.",
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    featured: false,
    highlights: [
      "Inventory tracking with SKU, category, and storage bin classification.",
      "Barcode & QR code identification design for rapid stock check-in/out.",
      "Role-based access permissions (Manager, Staff, Auditor).",
    ],
    plannedScope: [
      "Batch movement audit logging.",
      "Stock forecast alerts and reorder thresholds.",
    ],
    stats: [
      { label: "Design Target", value: "Scalable Operations" },
      { label: "Status", value: "Architectural Planning" },
    ],
  },
];
