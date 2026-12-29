export interface HomelabNode {
  id: string;
  name: string;
  hostname: string;
  type: "router" | "hypervisor" | "vm" | "container" | "access_point" | "switch";
  os: string;
  hardware: string;
  role: string;
  ip: string;
  vlan: string;
  status: "online" | "standby" | "maintenance";
  uptime: string;
  description: string;
  services: string[];
  ports: string[];
}

export interface HomelabVlan {
  vlanId: number;
  name: string;
  subnet: string;
  dhcp: boolean;
  purpose: string;
  color: string;
}

export interface HomelabRunbook {
  title: string;
  category: string;
  objective: string;
  commandSnippet: string;
  validationCheck: string;
}

export const homelabVlans: HomelabVlan[] = [
  {
    vlanId: 10,
    name: "MGMT-VLAN",
    subnet: "192.168.10.0/24",
    dhcp: false,
    purpose: "Dedicated out-of-band management: Proxmox Web GUI, Winbox, SSH bastion.",
    color: "#2563EB",
  },
  {
    vlanId: 20,
    name: "INFRA-VLAN",
    subnet: "192.168.20.0/24",
    dhcp: true,
    purpose: "Internal VM hypervisor bridges, Docker microservices, and databases.",
    color: "#38BDF8",
  },
  {
    vlanId: 30,
    name: "HOTSPOT-VLAN",
    subnet: "10.30.0.0/22",
    dhcp: true,
    purpose: "Isolated subscriber pool with captive portal and per-user queue limits.",
    color: "#10B981",
  },
  {
    vlanId: 40,
    name: "SANDBOX-VLAN",
    subnet: "172.16.40.0/24",
    dhcp: true,
    purpose: "Ephemeral test environments, packet sniffing, and experimental routing.",
    color: "#F59E0B",
  },
];

export const homelabNodes: HomelabNode[] = [
  {
    id: "node-router-core",
    name: "MikroTik RB750Gr3 (hEX)",
    hostname: "edge-router.lab",
    type: "router",
    os: "MikroTik RouterOS v7.x",
    hardware: "MediaTek MT7621A Dual-Core 880MHz, 256MB RAM, 5x Gigabit Ethernet",
    role: "Core Gateway, NAT Firewall & 802.1Q VLAN Inter-Routing",
    ip: "192.168.10.1",
    vlan: "VLAN 10 / Trunk",
    status: "online",
    uptime: "48 days, 14 hours",
    description:
      "Primary edge gateway terminating WAN fiber uplink, handling source NAT masquerading, Queue Tree traffic shaping, and hardware-accelerated VLAN tagging.",
    services: ["RouterOS API (8728)", "Winbox (8291)", "DHCP Server Pools", "DNS Cache Resolver", "SSH (22)"],
    ports: ["ether1: WAN Uplink", "ether2: Trunk to Proxmox", "ether3: Trunk to AP", "ether4: Management", "ether5: Spare"],
  },
  {
    id: "node-router-ap",
    name: "MikroTik RB941-2nD (hAP lite)",
    hostname: "access-point.lab",
    type: "access_point",
    os: "MikroTik RouterOS v6.x",
    hardware: "QCA9533 650MHz, 32MB RAM, 2.4GHz 802.11b/g/n Wi-Fi",
    role: "Hotspot Captive Portal AP & Wireless Testbed",
    ip: "192.168.10.2",
    vlan: "VLAN 30 (Hotspot)",
    status: "online",
    uptime: "35 days, 08 hours",
    description:
      "Dedicated wireless testing node running captive portal voucher authentication with strict bandwidth limits per client profile.",
    services: ["Hotspot HTTP Server", "Wireless Access Point (2.4GHz)", "Winbox Management"],
    ports: ["wlan1: Hotspot SSID", "ether1: Trunk Uplink", "ether2-4: Lab LAN"],
  },
  {
    id: "node-pve-host",
    name: "Proxmox VE Hypervisor",
    hostname: "pve-node-01.lab",
    type: "hypervisor",
    os: "Proxmox Virtual Environment 8.x (Debian 12 Bookworm)",
    hardware: "8-Core 16-Thread CPU, 32GB DDR4 RAM, 1TB NVMe ZFS Storage Pool",
    role: "Bare-Metal Virtualization Host (KVM & LXC)",
    ip: "192.168.10.10",
    vlan: "VLAN 10 (Management)",
    status: "online",
    uptime: "62 days, 19 hours",
    description:
      "Physical server powering the entire virtualized homelab. Bridges physical NICs into software bridges (`vmbr0`, `vmbr0.10`, `vmbr0.20`) with ZFS automated snapshots.",
    services: ["PVE Web GUI (8006)", "PVE REST API", "SSH Daemon", "ZFS Storage Manager", "SPICE / VNC Console"],
    ports: ["eno1: 1000Base-T Trunk to Core Router"],
  },
  {
    id: "node-vm-ubuntu-infra",
    name: "Ubuntu Server VM — Infra",
    hostname: "srv-infra.lab",
    type: "vm",
    os: "Ubuntu Server 24.04 LTS",
    hardware: "KVM 4 vCPU, 4GB RAM, 80GB VirtIO SCSI",
    role: "Docker Microservice Host & Reverse Proxy",
    ip: "192.168.20.15",
    vlan: "VLAN 20 (Infra)",
    status: "online",
    uptime: "28 days, 06 hours",
    description:
      "Core application VM hosting containerized services, reverse proxies, and database instances. Configured with systemd health watchdogs.",
    services: ["Docker Engine 26.x", "Nginx Reverse Proxy", "Samba Server (SMB 3.1.1)", "PostgreSQL 16", "Redis 7", "SSH Key Auth"],
    ports: ["eth0: VLAN 20 Bridge (192.168.20.15)"],
  },
  {
    id: "node-ct-telemetry",
    name: "JIN IFRIT Telemetry LXC",
    hostname: "ct-telemetry.lab",
    type: "container",
    os: "Alpine Linux 3.19 LXC",
    hardware: "1 vCPU, 512MB RAM, 8GB Rootfs",
    role: "Automated Infrastructure Watchdog & Telegram Bridge",
    ip: "192.168.20.25",
    vlan: "VLAN 20 (Infra)",
    status: "online",
    uptime: "45 days, 11 hours",
    description:
      "Dedicated ultra-lightweight LXC container running the JIN IFRIT Python daemon. Continuously probes hypervisor metrics and dispatches incident alerts.",
    services: ["JIN IFRIT Watchdog Daemon", "Telegram Alert Webhook", "ICMP Probe Engine"],
    ports: ["eth0: VLAN 20 (192.168.20.25)"],
  },
  {
    id: "node-ct-dns",
    name: "Local DNS Resolver LXC",
    hostname: "ct-dns.lab",
    type: "container",
    os: "Ubuntu 22.04 LTS LXC",
    hardware: "1 vCPU, 1GB RAM, 10GB Storage",
    role: "Internal Domain Name Resolution & Ad Blocking",
    ip: "192.168.20.53",
    vlan: "VLAN 20 (Infra)",
    status: "online",
    uptime: "50 days, 22 hours",
    description:
      "Authoritative local DNS server resolving `*.lab` internal domain names for VMs and containers while blocking telemetry trackers across subscriber VLANs.",
    services: ["Pi-hole DNS Engine (53/udp)", "Web Admin Console (80)", "Upstream DoH (Cloudflare)"],
    ports: ["eth0: VLAN 20 (192.168.20.53)"],
  },
];

export const homelabRunbooks: HomelabRunbook[] = [
  {
    title: "MikroTik VLAN 802.1Q Bridge Configuration",
    category: "Networking",
    objective: "Configure hardware-accelerated VLAN filtering across bridge interfaces.",
    commandSnippet: `/interface bridge add name=bridge-vlan vlan-filtering=no
/interface bridge port add bridge=bridge-vlan interface=ether2
/interface bridge port add bridge=bridge-vlan interface=ether3
/interface bridge vlan add bridge=bridge-vlan tagged=bridge-vlan,ether2,ether3 vlan-ids=10,20,30
/interface bridge set bridge-vlan vlan-filtering=yes`,
    validationCheck: "Verify with `/interface bridge vlan print` and inspect tagged/untagged status on ports.",
  },
  {
    title: "Proxmox Linux Bridge (vmbr) VLAN Trunking",
    category: "Virtualization",
    objective: "Enable VLAN awareness on Proxmox hypervisor network bridge.",
    commandSnippet: `auto vmbr0
iface vmbr0 inet manual
    bridge-ports eno1
    bridge-stp off
    bridge-fd 0
    bridge-vlan-aware yes
    bridge-vids 10 20 30 40`,
    validationCheck: "Execute `ifreload -a` and inspect `bridge vlan show dev vmbr0` to confirm active VIDs.",
  },
  {
    title: "Docker Host Network Isolation via Docker Compose",
    category: "DevOps",
    objective: "Segregate microservice containers into dedicated internal bridge networks.",
    commandSnippet: `networks:
  infra-net:
    driver: bridge
    ipam:
      config:
        - subnet: 172.28.0.0/16
          gateway: 172.28.0.1`,
    validationCheck: "Run `docker network inspect infra-net` to verify subnet boundaries and connected container IPs.",
  },
];
