import { ProfileData } from "@/types";

export const profileData: ProfileData = {
  fullName: "MOH RIZKY NUR FADIL",
  brand: "MRNF",
  brandSub: "ENGINEERING",
  nickname: "Rizky",
  role: "Network & Infrastructure Engineer | DevOps Enthusiast",
  greeting: "Hi, I'm Rizky.",
  tagline: "Building Networks. Automating Infrastructure. Engineering Solutions.",
  shortBio:
    "I build, manage, and troubleshoot network infrastructure while developing technical solutions and exploring Linux, DevOps, automation, and modern infrastructure engineering.",
  status: {
    state: "available",
    text: "Operational & Exploring New Engineering Frontiers",
    location: "Indonesia",
  },
  metrics: [
    {
      label: "Specialization",
      value: "ISP & NetOps",
      description: "Residential & partner network troubleshooting",
    },
    {
      label: "Homelab",
      value: "Proxmox + MikroTik",
      description: "Virtualization, containers, and routing labs",
    },
    {
      label: "Target Focus",
      value: "DevOps & SRE",
      description: "Automation, monitoring, and Linux systems",
    },
  ],
};
