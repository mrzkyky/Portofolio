import { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "networking",
    name: "Networking & ISP",
    tagline: "Core protocols, hardware switching, routing, and subscriber troubleshooting.",
    icon: "Network",
    skills: [
      { name: "TCP/IP & OSI Model", description: "L2/L3 addressing, packet encapsulation, and protocol analysis." },
      { name: "Subnetting & IP Planning", description: "IPv4 VLSM, CIDR design, and subnet allocation." },
      { name: "Routing & Switching", description: "Static routing, default gateways, VLAN tagging (802.1Q), and trunking." },
      { name: "DHCP & DNS Services", description: "DHCP pools, lease reservations, and DNS server configuration." },
      { name: "MikroTik RouterOS", description: "RB750Gr3 & RB941 configuration, firewall filters, NAT, and Winbox CLI." },
      { name: "Hotspot & Vouchers", description: "Captive portal setup, user profiles, and bandwidth limitation." },
      { name: "Network Troubleshooting", description: "Link fault isolation, Wi-Fi interference diagnosis, and packet loss tracing." },
      { name: "FTTH Fundamentals", description: "GPON principles, OLT, ODC, ODP optical splitters, and drop-fiber cabling." },
    ],
  },
  {
    id: "sysadmin",
    name: "System Administration",
    tagline: "Operating systems, virtualization, containers, and server operations.",
    icon: "Server",
    skills: [
      { name: "Linux (Ubuntu Server)", description: "CLI operations, user permissions, systemd service management, and cron jobs." },
      { name: "SSH Remote Administration", description: "Public/private key authentication, port forwarding, and secure tunnels." },
      { name: "Bash Shell Scripting", description: "Automation scripts for backup, log rotation, and server diagnostics." },
      { name: "Proxmox VE Virtualization", description: "Bare-metal hypervisor management, KVM virtual machines, and LXC containers." },
      { name: "Docker Containers", description: "Containerized application deployment, volumes, and bridge network configuration." },
      { name: "System Telemetry & Health", description: "Process monitoring (top, htop), disk I/O, and syslog inspection." },
    ],
  },
  {
    id: "devops",
    name: "DevOps & Automation",
    tagline: "Infrastructure automation, version control, and operational monitoring.",
    icon: "Terminal",
    skills: [
      { name: "Docker Compose", description: "Multi-container orchestration, environment configuration, and service restart policies." },
      { name: "Git & GitHub", description: "Branching, commits, pull requests, and Git repository management." },
      { name: "CI/CD Fundamentals", description: "Automated linting, building, and basic pipeline workflows." },
      { name: "Infrastructure Monitoring", description: "Watchdog automation, health check scripts, and Telegram incident alerts." },
    ],
  },
  {
    id: "programming",
    name: "Programming & Web",
    tagline: "Backend APIs, network utilities, and modern web interfaces.",
    icon: "Cpu",
    skills: [
      { name: "Python", description: "Network scanners, socket programming, script automation, and API clients." },
      { name: "FastAPI & Flask", description: "RESTful web APIs, JSON serialization, and background task integration." },
      { name: "TypeScript / JavaScript", description: "Strong typing, asynchronous programming, and modern ES6+ paradigms." },
      { name: "React & Next.js", description: "Component-driven architecture, App Router, SSR, and responsive styling." },
      { name: "Tailwind CSS", description: "Utility-first design tokens, dark mode, responsive layouts, and glassmorphism." },
    ],
  },
  {
    id: "security",
    name: "Network Security",
    tagline: "Firewalls, perimeter controls, and security hygiene.",
    icon: "Shield",
    skills: [
      { name: "Firewall Configuration", description: "Filter rules (Input/Forward/Output), drop rules, and stateful inspection." },
      { name: "NAT & Port Forwarding", description: "Source NAT (Masquerade) and Destination NAT for service publishing." },
      { name: "Access Control & Hardening", description: "Service port restriction, brute-force mitigation, and brute address lists." },
    ],
  },
];
