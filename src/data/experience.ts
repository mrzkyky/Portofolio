import { ExperienceItem } from "@/types";

export const experiences: ExperienceItem[] = [
  {
    id: "exp-isp-field",
    position: "Network & Field Operations Support",
    company: "ISP Partner & Residential Operations",
    companyPlaceholder: true, // Editable placeholder as specified in prompt
    industry: "ISP / Computer Networking",
    location: "Indonesia",
    period: "2024 — Present",
    employmentType: "Field Operations / Technical Support",
    status: "completed",
    verified: true,
    responsibilities: [
      "Diagnosed and resolved residential subscriber connectivity and Wi-Fi performance degradations.",
      "Investigated and resolved partner/mitra network incidents and link quality issues.",
      "Conducted on-site physical layer inspection, optical power checks, and Ethernet termination.",
      "Configured customer-premises equipment (CPE routers, ONUs, access points) and static/DHCP IP addressing.",
      "Collaborated with upstream network operations to isolate routing, gateway, and service access faults.",
    ],
    technologies: [
      "MikroTik RouterOS",
      "FTTH / GPON",
      "TCP/IP",
      "Subnetting",
      "VLAN",
      "Wi-Fi Diagnostics",
      "Ethernet / Fiber Cabling",
    ],
  },
];
