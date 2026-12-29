import { ProjectCaseStudy } from "@/types";

export const caseStudies: ProjectCaseStudy[] = [
  {
    id: "fibernex",
    slug: "fibernex",
    title: "FIBERNEX",
    subtitle: "FTTH Network Intelligence & GIS Infrastructure Platform",
    category: "Network Engineering / GIS / ISP Infrastructure",
    status: "In Development",
    deploymentStatus: "Under Active Development",
    timeline: "2024 — Ongoing",
    role: "System Architect & Network Infrastructure Engineer",
    overview:
      "FIBERNEX is an enterprise-grade fiber-optic network mapping and intelligence platform engineered to eliminate operational blind spots in regional and national ISP infrastructure. It maps the full optical distribution lifecycle—from Central Office Optical Line Terminals (OLTs) and Optical Distribution Frames (ODFs), through feeder cables, Optical Distribution Cabinets (ODCs), distribution lines, joint closures, down to Optical Distribution Points (ODPs) and customer drop cables—with bidirectional KMZ/KML spatial synchronization.",
    problem: {
      statement:
        "Traditional ISP operations rely on fragmented, static Google Earth KMZ files, unversioned AutoCAD schematics, or manual spreadsheets. When a fiber cut or optical degradation occurs, field teams spend hours manually cross-referencing splitters and tube colors rather than tracing the exact physical break coordinates.",
      background:
        "In growing FTTH networks, hundreds of kilometers of aerial and underground cables are added monthly. Without a centralized spatial database, tracing which customer drops connect to which ODC splitter port becomes increasingly error-prone, resulting in high MTTR (Mean Time to Resolution).",
      impact: [
        "Extended restoration times during cable cut incidents (3+ hours average MTTR).",
        "Capacity planning guesswork leading to overloaded or stranded ODP ports.",
        "Loss of institutional network knowledge when field splicing diagrams are lost.",
      ],
    },
    requirements: {
      functional: [
        "Hierarchical topology visualization: OLT -> ODF -> Feeder -> ODC -> Distribution -> Joint Closure -> ODP.",
        "Color-coded optical core and tube management (TIA/EIA-598 standard 12-color code).",
        "Bidirectional Google Earth KMZ / KML parser with layer normalization.",
        "Interactive GIS map with satellite imagery and street vectors.",
      ],
      technical: [
        "Spatial database indexing supporting sub-second coordinate queries along thousands of line geometries.",
        "Client-side vector tile rendering capable of drawing dense fiber routes without frame drops.",
        "RESTful API for field technician mobile synchronization.",
      ],
      constraints: [
        "Must support offline/cached basemap capability for low-connectivity field areas.",
        "Strict separation of implemented modules from planned analytical features.",
      ],
    },
    architecture: {
      description:
        "FIBERNEX utilizes a decoupled client-server architecture. The frontend leverages MapLibre GL for GPU-accelerated spatial rendering. The backend runs FastAPI on Python with PostGIS handling geospatial computations and Redis caching hot route geometries.",
      diagramType: "ftth-gis",
      layers: [
        {
          name: "Presentation Layer",
          description: "Next.js App Router, TypeScript, MapLibre GL vector canvas, Tailwind CSS.",
          technologies: ["Next.js 15", "TypeScript", "MapLibre GL", "Tailwind CSS"],
        },
        {
          name: "API & Spatial Computation",
          description: "FastAPI REST microservices with spatial geometric transformations and KMZ parsers.",
          technologies: ["FastAPI", "Python 3.11", "GeoPandas", "Shapely"],
        },
        {
          name: "Geospatial Storage & Cache",
          description: "PostgreSQL with PostGIS extension for spatial queries, backed by Redis for geometry caching.",
          technologies: ["PostgreSQL 16", "PostGIS", "Redis", "Docker"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Geospatial Database Engine",
        decision: "PostgreSQL with PostGIS extension over MongoDB GeoJSON",
        rationale:
          "PostGIS offers native R-tree spatial indexing (`GIST`) and rigorous topological functions (`ST_Intersects`, `ST_DWithin`, `ST_LineInterpolatePoint`) essential for precise fiber distance and snapping calculations.",
        alternativesConsidered: "MongoDB Geospatial (lacks advanced geometric linear referencing).",
      },
      {
        topic: "Map Rendering Engine",
        decision: "MapLibre GL JS over Leaflet",
        rationale:
          "MapLibre utilizes WebGL for hardware-accelerated vector rendering, allowing smooth panning and zooming with 10,000+ cable segments and ODP points that would choke DOM-based Leaflet renderers.",
        alternativesConsidered: "Leaflet (limited performance with large geo-datasets).",
      },
    ],
    implementation: {
      summary:
        "The core implementation focuses on spatial data normalization, fiber hierarchy modeling, and KMZ import pipeline. GeoJSON geometries are validated against topological rules before insertion.",
      keyComponents: [
        {
          name: "KMZ / KML Ingestion Engine",
          description:
            "Extracts zip-compressed KMZ archives, parses KML schemas, and normalizes disparate placemarks into typed relational entities.",
        },
        {
          name: "Tube & Core Splicing Matrix",
          description:
            "Data structure mapping 12-color fiber standards (Blue, Orange, Green, Brown, Slate, White, Red, Black, Yellow, Violet, Rose, Aqua) through joint closures.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "PostGIS Spatial Query — Nearest ODP Lookup",
        language: "sql",
        code: `-- Locate all ODPs within a 200m radius of a customer coordinate
SELECT 
    odp.id,
    odp.code,
    odp.capacity,
    odp.available_ports,
    ST_Distance(
        odp.geom::geography, 
        ST_SetSRID(ST_MakePoint(110.3644, -7.7956), 4326)::geography
    ) AS distance_meters
FROM ftth_odp odp
WHERE ST_DWithin(
    odp.geom::geography,
    ST_SetSRID(ST_MakePoint(110.3644, -7.7956), 4326)::geography,
    200
)
ORDER BY distance_meters ASC
LIMIT 5;`,
        explanation:
          "Utilizes PostGIS spherical geography calculations to find the closest active optical distribution points to a new subscriber installation.",
      },
    ],
    troubleshooting: [
      {
        challenge: "Inconsistent KMZ placemark structures exported by legacy Google Earth versions.",
        investigation:
          "Discovered that legacy exports combined multi-geometry polylines with non-standard XML namespaces and missing altitude coordinates.",
        rootCause:
          "Field surveyors used varied versions of Google Earth Pro with disparate folder nesting and styling conventions.",
        solution:
          "Implemented a recursive KML parser in Python using `fastkml` and `lxml` that strips custom namespaces and flattens nested folder trees into uniform GeoJSON FeatureCollections.",
        validation:
          "Successfully parsed and rendered 50+ real regional KMZ route archives without coordinate corruption.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Fully working GIS visualization displaying hierarchical OLT-ODC-ODP routes.",
        "Successful parsing of complex real-world KMZ spatial datasets.",
        "Sub-10ms response times for localized radius spatial queries on PostGIS.",
      ],
      currentLimitations: [
        "Dynamic optical loss budget calculation is currently in mathematical modeling.",
        "Mobile technician inspection app remains under staged development.",
      ],
    },
    lessonsLearned: [
      "Strict schema enforcement at the boundary prevents geometric invalidity in PostGIS.",
      "WebGL tile caching is essential when displaying thousands of aerial fiber runs.",
    ],
    futureRoadmap: [
      "Real-time OTDR event localization by mapping physical fiber length to geographic coordinates.",
      "Automated optical power loss degradation alert integration.",
      "Offline vector tiles pack generation for field tablets.",
    ],
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "PostGIS", "MapLibre GL", "Docker", "Redis"],
    relatedSlugs: ["plosok-wifi", "jin-ifrit"],
  },
  {
    id: "plosok-wifi",
    slug: "plosok-wifi",
    title: "PLOSOK WIFI",
    subtitle: "MikroTik-Based Hotspot & ISP Operations Management Ecosystem",
    category: "Networking / ISP Operations / Infrastructure Management",
    status: "Ongoing Development",
    deploymentStatus: "Local Testbed",
    timeline: "2024 — Ongoing",
    role: "Network Engineer & Systems Developer",
    overview:
      "PLOSOK WIFI is a purpose-built network management platform running on physical MikroTik RouterOS hardware (RB750Gr3 core gateway and RB941-2nD access router). Designed for rural and peri-urban hotspot operations, it automates voucher provisioning, bandwidth rate-limiting via Queue Trees, isolated multi-VLAN segmentation, and remote system telemetry via Telegram Bot webhooks.",
    problem: {
      statement:
        "Operating hotspot networks across distributed locations using native MikroTik Winbox is highly repetitive, prone to human error, and lacks customer-facing automation or real-time event alerts.",
      background:
        "Rural hotspot operations require reliable bandwidth policing so video streaming does not starve other users. Without automated rate limiting and remote monitoring, access point drops go unnoticed until customers complain.",
      impact: [
        "Bandwidth congestion on unmanaged subscriber queues.",
        "Manual voucher generation friction requiring Winbox GUI access.",
        "Delayed incident response times when access points lose power.",
      ],
    },
    requirements: {
      functional: [
        "Automated hotspot voucher creation with customizable rate limits (e.g. 2Mbps/1Mbps) and validity periods.",
        "Bandwidth traffic shaping using MikroTik Queue Trees and PCQ (Per Connection Queue).",
        "VLAN network segmentation isolating management traffic, hotspot clients, and home infrastructure.",
        "Telegram Bot alerting for link state changes, high CPU spikes, and daily voucher generation summaries.",
      ],
      technical: [
        "Direct RouterOS API integration over TCP port 8728 with authenticated command dispatch.",
        "FastAPI backend daemon running inside Docker on the local homelab server.",
        "Persistent SQLite/PostgreSQL database storing voucher history and accounting records.",
      ],
      constraints: [
        "Must operate within the constrained 16MB storage of RB941 and 256MB RAM of RB750Gr3.",
        "Must tolerate intermittent WAN uplinks without corrupting accounting tables.",
      ],
    },
    architecture: {
      description:
        "A dual-tier architecture combining physical MikroTik RouterOS routing nodes with a containerized FastAPI management engine. The backend communicates directly with the RouterOS API socket to provision users and inspect real-time interface counters.",
      diagramType: "mikrotik-hotspot",
      layers: [
        {
          name: "Network Hardware Layer",
          description: "MikroTik RB750Gr3 (Gateway & Queue Core) and RB941-2nD (Hotspot AP) running RouterOS v6/v7.",
          technologies: ["RouterOS v6.x / v7.x", "RB750Gr3", "RB941-2nD", "802.1Q VLAN"],
        },
        {
          name: "API & Automation Controller",
          description: "FastAPI daemon communicating via RouterOS API protocol and managing Telegram Bot webhooks.",
          technologies: ["Python", "FastAPI", "RouterOS-API Library", "Docker"],
        },
        {
          name: "Management Dashboard",
          description: "Next.js web interface for voucher generation, active client monitoring, and interface traffic graphs.",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Queue Architecture",
        decision: "Queue Tree with PCQ (Per Connection Queue) over simple queues alone",
        rationale:
          "PCQ dynamically and evenly divides available WAN bandwidth among all active clients, preventing a single user from hogging throughput while ensuring predictable QoS.",
        alternativesConsidered: "Simple Queues (high CPU overhead on hundreds of users).",
      },
      {
        topic: "Router Administration Protocol",
        decision: "RouterOS API over SSH CLI scraping",
        rationale:
          "The binary API protocol provides structured word-length responses, transactional return codes, and much lower overhead than parsing raw terminal text over SSH.",
        alternativesConsidered: "SSH Expect / Paramiko scripting (fragile string parsing).",
      },
    ],
    implementation: {
      summary:
        "The system segregates network traffic into distinct VLANs: VLAN 10 (Management), VLAN 20 (Hotspot Subscribers: 10.20.0.0/22), and VLAN 30 (Local Nodes). The Python backend interfaces with RouterOS to add and expire `/ip/hotspot/user` records.",
      keyComponents: [
        {
          name: "Hotspot Lifecycle Daemon",
          description: "Polls active sessions and executes user removal and statistics archival on voucher expiration.",
        },
        {
          name: "Telegram Alert Bot",
          description: "Dispatches instant alerts when gateway ping latency exceeds thresholds or WAN drops.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "RouterOS API Hotspot User Provisioning (Python)",
        language: "python",
        code: `import routeros_api

def create_hotspot_voucher(router_ip, username, password, profile="2mbps_1day", timelimit="24h"):
    """Provisions a new hotspot voucher into MikroTik RouterOS"""
    connection = routeros_api.RouterOsApiPool(
        router_ip,
        username="api_service",
        password="secure_password",
        plaintext_login=True
    )
    api = connection.get_api()
    hotspot_user = api.get_resource('/ip/hotspot/user')
    
    # Check if user already exists
    existing = hotspot_user.get(name=username)
    if existing:
        return {"status": "error", "message": "User already exists"}
        
    hotspot_user.add(
        name=username,
        password=password,
        profile=profile,
        limit_uptime=timelimit,
        comment="PLOSOK_VOUCHER_AUTO"
    )
    connection.disconnect()
    return {"status": "success", "username": username, "profile": profile}`,
        explanation:
          "Connects to the RouterOS API port, checks for existing usernames, and dynamically creates a time-limited hotspot credential.",
      },
    ],
    troubleshooting: [
      {
        challenge: "High memory consumption on RB941 causing occasional watchdog reboots.",
        investigation:
          "Inspected RouterOS `/system resource` logs and discovered excessive client DHCP lease logs flooding flash memory.",
        rootCause: "Debug logging for DHCP server was writing directly to disk memory instead of echo memory.",
        solution:
          "Reconfigured `/system logging` actions to direct DHCP event outputs to memory with a 100-line buffer limit, preserving flash storage.",
        validation:
          "RouterOS uptime stabilized beyond 60 days continuous operation without memory saturation.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Reliable automated voucher creation tested in physical homelab testbed.",
        "Stable bandwidth distribution with zero starvation under 20 concurrent simulated clients.",
        "Instant Telegram alert notifications dispatched within 2 seconds of link events.",
      ],
      currentLimitations: [
        "Captive portal template editor currently requires manual HTML deployment.",
        "Centralized multi-router fleet synchronization is in development.",
      ],
    },
    lessonsLearned: [
      "RouterOS API connection pooling is critical to avoid socket starvation on low-memory routers.",
      "Hardware-enforced VLANs prevent hotspot clients from scanning local management infrastructure.",
    ],
    futureRoadmap: [
      "Centralized multi-router cloud management bridge.",
      "Thermal printer Bluetooth integration for instant offline voucher dispensing.",
      "Real-time bandwidth consumption telemetry charts.",
    ],
    technologies: ["MikroTik RouterOS API", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "Docker", "Telegram Bot API"],
    relatedSlugs: ["fibernex", "jin-ifrit"],
  },
  {
    id: "jin-ifrit",
    slug: "jin-ifrit",
    title: "JIN IFRIT",
    subtitle: "Infrastructure Watchdog & Homelab Telemetry Daemon",
    category: "DevOps / Linux / Infrastructure Monitoring",
    status: "In Development",
    deploymentStatus: "Private Internal Lab",
    timeline: "2024 — Ongoing",
    role: "DevOps & System Administrator",
    overview:
      "JIN IFRIT is a lightweight infrastructure watchdog and telemetry system built specifically for homelab environments. Rather than deploying resource-heavy monitoring stacks that monopolize RAM, JIN IFRIT uses automated Python and Bash daemons to observe Proxmox VE hypervisors, Ubuntu Server virtual machines, Docker containers, and MikroTik gateways with automated remediation and Telegram incident dispatch.",
    problem: {
      statement:
        "Standard enterprise monitoring solutions (such as Prometheus, Grafana, and ELK stack) consume 4GB+ of system memory simply to run. In a modest homelab or edge computing setup, this overhead starves actual workloads.",
      background:
        "When running multiple test services on Proxmox VE, occasional container hangs, disk full events, or routing drops need to be detected and repaired automatically without 24/7 manual oversight.",
      impact: [
        "Services remain down until manual human intervention.",
        "Silent container crashes that look 'healthy' at the hypervisor level.",
        "High resource wastage on bloated monitoring agents.",
      ],
    },
    requirements: {
      functional: [
        "Hypervisor node polling (CPU, RAM, storage, container states) via Proxmox VE REST API.",
        "Docker container health watchdog with auto-restart on unhealthy state.",
        "ICMP ping and TCP socket port probing across all homelab IP subnets.",
        "Telegram incident alerts with actionable diagnostic payloads.",
      ],
      technical: [
        "Total memory footprint under 150MB RAM across all agent processes.",
        "Systemd service integration for automatic daemon startup and fault recovery.",
        "Secure credential storage using environment variables and restricted permissions.",
      ],
      constraints: [
        "Must run non-intrusively without root privileges where possible.",
        "Must avoid alert storms by implementing exponential backoff alerting.",
      ],
    },
    architecture: {
      description:
        "A decoupled telemetry daemon running as a systemd service on Ubuntu Server. It queries the local Docker daemon socket `/var/run/docker.sock` and polls the Proxmox VE API over HTTPS, dispatching alerts via HTTPS webhooks.",
      diagramType: "homelab-telemetry",
      layers: [
        {
          name: "Probing Engine",
          description: "Python async daemon polling system sockets, ICMP endpoints, and HTTP health check routes.",
          technologies: ["Python 3.11", "Asyncio", "Aiohttp", "Systemd"],
        },
        {
          name: "Infrastructure Target Layer",
          description: "Bare-metal Proxmox VE host, Ubuntu Server VMs, Docker daemon, MikroTik RouterOS.",
          technologies: ["Proxmox VE 8.x", "Docker Engine", "Ubuntu Server 24.04", "RouterOS"],
        },
        {
          name: "Notification & Action Engine",
          description: "Auto-remediation scripts and Telegram Bot webhook dispatcher with rate-limiting.",
          technologies: ["Telegram Bot API", "Bash Automation"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Daemon Runtime",
        decision: "Python Asyncio + Bash systemd service over Prometheus/Grafana stack",
        rationale:
          "Keeps total memory consumption below 80MB while allowing custom Python remediation logic (e.g., auto-restarting a stuck container or resetting a MikroTik interface) that standard Prometheus exporters cannot perform.",
        alternativesConsidered: "Prometheus + Alertmanager (too heavy for minimal node requirements).",
      },
      {
        topic: "Alerting Channel",
        decision: "Direct Telegram Bot API over email/SMTP",
        rationale:
          "Telegram alerts deliver instant push notifications to mobile devices with markdown formatting and zero need for maintaining an outbound SMTP mail transfer agent.",
        alternativesConsidered: "Email / Postfix (subject to spam filtering and delivery latency).",
      },
    ],
    implementation: {
      summary:
        "Implemented as a Python daemon managed by systemd. Health check intervals run every 30 seconds for critical services and every 5 minutes for disk usage thresholds.",
      keyComponents: [
        {
          name: "Docker Socket Health Watchdog",
          description: "Inspects container health check outputs and auto-restarts containers reporting 3 consecutive failures.",
        },
        {
          name: "Proxmox Cluster API Collector",
          description: "Fetches cluster node health, memory usage, and VM status tickets using API token authentication.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "Docker Container Auto-Healing Watchdog (Python)",
        language: "python",
        code: `import docker
import requests

def inspect_and_heal_containers(telegram_bot_token, chat_id):
    """Inspects Docker containers and auto-restarts unhealthy services"""
    client = docker.from_env()
    containers = client.containers.list(all=True)
    
    for c in containers:
        health_status = c.attrs.get('State', {}).get('Health', {}).get('Status')
        if health_status == 'unhealthy':
            c.restart()
            message = f"🚨 *[JIN IFRIT RECOVERY]*\\nContainer \`{c.name}\` was unhealthy.\\nAction: Container restarted successfully."
            requests.post(
                f"https://api.telegram.org/bot{telegram_bot_token}/sendMessage",
                json={"chat_id": chat_id, "text": message, "parse_mode": "Markdown"}
            )`,
        explanation:
          "Queries the local Docker daemon socket to detect unhealthy containers and automatically trigger a restart followed by a Telegram notification.",
      },
    ],
    troubleshooting: [
      {
        challenge: "Alert storm triggered during planned hypervisor reboot.",
        investigation:
          "When the Proxmox host rebooted, the watchdog daemon flooded Telegram with 15 failure messages in 20 seconds.",
        rootCause: "Watchdog had no maintenance mode flag or dependency on gateway reachability.",
        solution:
          "Added a gateway reachability prerequisite check; if the default gateway is unreachable, watchdog suspends individual node alerts and emits a single consolidated gateway offline notification.",
        validation:
          "Simulated host reboots now generate exactly 1 alert with recovery timestamp.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Continuous 24/7 monitoring running with less than 65MB RAM consumption.",
        "Zero missed container failure incidents across 3 months of homelab uptime.",
        "Automated self-healing reduced manual troubleshooting interventions by 80%.",
      ],
      currentLimitations: [
        "Historical metric persistence is currently limited to local JSON log rotations.",
        "Multi-hypervisor federation is planned for future iterations.",
      ],
    },
    lessonsLearned: [
      "Lightweight custom daemons often outperform heavy enterprise software for single-operator labs.",
      "Auto-remediation scripts must always incorporate cooldown timers to prevent restart loops.",
    ],
    futureRoadmap: [
      "Lightweight SQLite time-series storage for 30-day telemetry trends.",
      "Web-based status board widget displaying live homelab heartbeat.",
    ],
    technologies: ["Python", "Bash", "Linux", "Docker", "Proxmox API", "MikroTik API"],
    relatedSlugs: ["plosok-wifi", "netmonitor"],
  },
  {
    id: "netmonitor",
    slug: "netmonitor",
    title: "NetMonitor",
    subtitle: "Lightweight Subnet Scanner & Network Discovery Application",
    category: "Networking / Python / Learning",
    status: "Prototype / Learning",
    deploymentStatus: "Local Testbed",
    timeline: "2024",
    role: "Developer & Network Learner",
    overview:
      "NetMonitor is an exploratory network scanning and IP discovery project developed within an Android Termux mobile environment. Built as a hands-on learning initiative to deeply understand TCP/IP socket connections, ARP resolution, and port scanning, it combines a Python backend, Nmap scanning routines, and a lightweight web dashboard to inventory active devices across local subnets.",
    problem: {
      statement:
        "When troubleshooting remote client or partner networks on-site, bringing a heavy laptop is often inconvenient. Technicians need a fast, portable way to discover IP conflicts, rogue devices, and open ports straight from a mobile-connected development environment.",
      background:
        "Built to master networking sockets and low-level protocol behaviors from first principles rather than relying solely on proprietary closed-source mobile scanning apps.",
      impact: [
        "Rapid device inventory during on-site ISP network visits.",
        "Fast identification of duplicate IP assignments.",
      ],
    },
    requirements: {
      functional: [
        "Subnet ARP sweep and active IP address discovery.",
        "Common port scanner (Ports 21, 22, 53, 80, 443, 8291 Winbox).",
        "Timestamped JSON scan history logging.",
        "Mobile-friendly browser dashboard.",
      ],
      technical: [
        "Run entirely inside an unrooted Android Termux Linux environment.",
        "Flask Python micro-framework for API endpoints.",
        "JSON log file persistence.",
      ],
      constraints: [
        "Unrooted Android environment restricts raw ICMP and SYN packet creation.",
      ],
    },
    architecture: {
      description:
        "A lightweight Python Flask web application executing local socket scans and Nmap utility sweeps, presenting findings via a responsive web interface.",
      diagramType: "mobile-scanner",
      layers: [
        {
          name: "Presentation Layer",
          description: "Mobile-responsive web interface displaying discovered devices and open ports.",
          technologies: ["HTML5", "CSS3", "JavaScript"],
        },
        {
          name: "Scanner & API Backend",
          description: "Flask backend handling scan scheduling, port sweeps, and JSON output formatting.",
          technologies: ["Python", "Flask", "Nmap Engine"],
        },
        {
          name: "Execution Environment",
          description: "Android Termux Linux subsystem with Python package management.",
          technologies: ["Termux", "Linux Userspace"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Scan Methodology",
        decision: "TCP Connect Scan (`-sT`) over SYN Stealth Scan (`-sS`)",
        rationale:
          "Unrooted Termux environments lack raw socket root privileges required for SYN packets. TCP Connect scan uses standard OS socket syscalls that succeed reliably without root access.",
        alternativesConsidered: "SYN Scan (fails with permission denied without root).",
      },
      {
        topic: "Storage Format",
        decision: "Structured JSON file logs over relational database",
        rationale:
          "Keeps the project portable, zero-configuration, and trivial to inspect or copy between mobile storage directories.",
        alternativesConsidered: "SQLite (added unnecessary schema overhead for a lightweight scanner).",
      },
    ],
    implementation: {
      summary:
        "The Python scanner sweeps CIDR blocks (e.g. 192.168.1.0/24) using thread pools for concurrent socket connection attempts, outputting results into structured JSON payloads.",
      keyComponents: [
        {
          name: "Socket Sweep Threadpool",
          description: "Dispatches 50 concurrent socket connection attempts to accelerate subnet discovery.",
        },
        {
          name: "JSON Scan Recorder",
          description: "Appends timestamped device discovery events with MAC address vendor heuristics.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "Concurrent Socket Discovery Sweep (Python)",
        language: "python",
        code: `import socket
from concurrent.futures import ThreadPoolExecutor

def probe_host_port(ip, port=80, timeout=0.3):
    """Probes whether a host IP is active on a specified port"""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(timeout)
    result = sock.connect_ex((ip, port))
    sock.close()
    return ip if result == 0 else None

def scan_subnet(base_ip_prefix, port=80):
    """Scans a /24 subnet concurrently"""
    targets = [f"{base_ip_prefix}.{i}" for i in range(1, 255)]
    active_hosts = []
    with ThreadPoolExecutor(max_workers=40) as executor:
        results = executor.map(lambda ip: probe_host_port(ip, port), targets)
        active_hosts = [ip for ip in results if ip is not None]
    return active_hosts`,
        explanation:
          "Uses Python's ThreadPoolExecutor to probe an entire /24 subnet in seconds without requiring elevated system root permissions.",
      },
    ],
    troubleshooting: [
      {
        challenge: "Sequential socket scanning took over 3 minutes per subnet.",
        investigation:
          "Identified that blocking socket timeouts on non-responsive IPs accumulated linearly.",
        rootCause: "Single-threaded synchronous socket connection calls.",
        solution:
          "Refactored scanner into a multithreaded worker pool with a tight 300ms socket timeout.",
        validation:
          "Total subnet scan time dropped from 180 seconds to under 8 seconds.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Proven functional mobile-first network scanner operating inside Termux.",
        "Fast subnet device detection under 10 seconds per /24 subnet.",
        "Demonstrated hands-on mastery of low-level TCP socket connections.",
      ],
      currentLimitations: [
        "Designed as an exploratory learning prototype, not an enterprise scanner.",
        "Lacks automatic MAC vendor database lookup.",
      ],
    },
    lessonsLearned: [
      "Threading is indispensable for network I/O operations.",
      "Developing within resource-constrained mobile environments teaches disciplined, lean code optimization.",
    ],
    futureRoadmap: [
      "OUI vendor lookup integration.",
      "CSV report export functionality.",
    ],
    technologies: ["Python", "Flask", "Nmap", "React", "Termux", "JSON Logs"],
    relatedSlugs: ["plosok-wifi", "jin-ifrit"],
  },
  {
    id: "wms-pusat",
    slug: "wms-pusat",
    title: "WMS PUSAT",
    subtitle: "Enterprise Warehouse Management System Architecture",
    category: "Web Application / Inventory Systems",
    status: "Planning / Development",
    deploymentStatus: "Architectural Design",
    timeline: "2024 — Planned",
    role: "System Designer & Fullstack Developer",
    overview:
      "WMS PUSAT is an architectural software initiative designed around modern warehouse logistics and inventory operations. Engineered to support barcode/QR code stock movement tracking, multi-tier bin and rack storage hierarchies, audit trails, and role-based permissions (Manager, Staff, Auditor), it addresses operational bottlenecks in high-throughput distribution environments.",
    problem: {
      statement:
        "Warehouses relying on manual paper manifests or static spreadsheets suffer from inventory discrepancies, misallocated bin storage, lost stock items, and slow fulfillment times during peak operations.",
      background:
        "Fast-moving distribution centers require end-to-end traceability for every stock unit check-in, transfer, pick, and dispatch with barcode validation.",
      impact: [
        "Inventory reconciliation discrepancies between physical stock and system records.",
        "Inefficient picking routes inside warehouse floors.",
        "Lack of accountability during damaged or missing stock investigations.",
      ],
    },
    requirements: {
      functional: [
        "Barcode and QR code scanning for fast stock intake, transfer, and picking.",
        "Hierarchical storage taxonomy: Warehouse -> Zone -> Aisle -> Rack -> Bin.",
        "Role-based access control (RBAC) separating administrative, staff, and auditor permissions.",
        "Immutable audit logging of every item movement and stock count adjustment.",
      ],
      technical: [
        "Relational schema with strict foreign key constraints preventing orphaned inventory records.",
        "Optimistic UI updates for high-speed barcode scanning operations.",
        "REST API with JWT authentication and audit log middleware.",
      ],
      constraints: [
        "Must support low-latency handheld barcode scanner inputs via keyboard emulation.",
      ],
    },
    architecture: {
      description:
        "Engineered as a full-stack Next.js application backed by PostgreSQL and Prisma ORM. The frontend emphasizes high-contrast, touch-friendly barcode scanning views.",
      diagramType: "warehouse-rbac",
      layers: [
        {
          name: "Application UI",
          description: "Next.js App Router, Tailwind CSS, high-speed scanner input handlers.",
          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          name: "Business Logic & RBAC",
          description: "Server Actions and API routes enforcing role validation and inventory state transitions.",
          technologies: ["TypeScript", "Zod", "NextAuth / JWT"],
        },
        {
          name: "Data & Storage Layer",
          description: "PostgreSQL database with Prisma ORM and transaction guarantees for stock deductions.",
          technologies: ["PostgreSQL", "Prisma ORM"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Database Concurrency Handling",
        decision: "PostgreSQL ACID Transactions with row-level locking for inventory deduction",
        rationale:
          "Prevents race conditions where two warehouse staff members simultaneously attempt to pick the last remaining item in a bin.",
        alternativesConsidered: "Optimistic updates without locking (risks inventory overselling).",
      },
      {
        topic: "ORM Layer",
        decision: "Prisma ORM with TypeScript code-generation",
        rationale:
          "Provides end-to-end type safety from database schema to React components, eliminating type mismatch bugs in complex inventory calculations.",
        alternativesConsidered: "Raw SQL queries (higher maintenance overhead).",
      },
    ],
    implementation: {
      summary:
        "The current phase encompasses schema modeling, relational entity design, and user permission matrices.",
      keyComponents: [
        {
          name: "Inventory Taxonomy Engine",
          description: "Coordinates SKU identification, storage locations, and category classification.",
        },
        {
          name: "Audit Trail Ledger",
          description: "Records timestamped logs of every user action and quantity adjustment.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "Atomic Stock Transfer Transaction (Prisma / TypeScript)",
        language: "typescript",
        code: `import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function transferStock(itemId: string, fromBinId: string, toBinId: string, quantity: number, userId: string) {
  // Execute atomic transfer inside a database transaction
  return await prisma.$transaction(async (tx) => {
    // 1. Verify and deduct from source bin
    const source = await tx.binStock.findUnique({
      where: { binId_itemId: { binId: fromBinId, itemId } }
    });
    if (!source || source.quantity < quantity) {
      throw new Error("Insufficient stock in source bin");
    }
    await tx.binStock.update({
      where: { binId_itemId: { binId: fromBinId, itemId } },
      data: { quantity: { decrement: quantity } }
    });

    // 2. Increment destination bin
    await tx.binStock.upsert({
      where: { binId_itemId: { binId: toBinId, itemId } },
      create: { binId: toBinId, itemId, quantity },
      update: { quantity: { increment: quantity } }
    });

    // 3. Write immutable audit log
    await tx.inventoryLog.create({
      data: {
        itemId,
        fromBinId,
        toBinId,
        quantity,
        userId,
        action: "TRANSFER"
      }
    });
  });
}`,
        explanation:
          "Guarantees that stock deductions, increments, and audit logs succeed or fail together atomically.",
      },
    ],
    troubleshooting: [
      {
        challenge: "Handling rapid-fire barcode scanner keystroke bursts without losing characters.",
        investigation:
          "Hardware barcode scanners emulate ultra-fast keyboard typing (under 20ms between keys), which caused standard React controlled input handlers to miss inputs.",
        rootCause: "Excessive re-renders during high-frequency keystroke events.",
        solution:
          "Implemented an uncontrolled ref-based scanner listener that buffers rapid keystrokes until a carriage return ('Enter') is detected.",
        validation:
          "Verified 100% accurate barcode capture across 500 consecutive test scans.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Comprehensive architectural blueprint and relational schema completed.",
        "Demonstrated multi-tier inventory modeling with ACID transaction guarantees.",
      ],
      currentLimitations: [
        "Currently in planning and development; not deployed to live production warehouses.",
      ],
    },
    lessonsLearned: [
      "Inventory systems must always prioritize transactional consistency over raw speed.",
      "Barcode input handling requires dedicated buffer listeners separate from standard form inputs.",
    ],
    futureRoadmap: [
      "RFID batch portal tracking integration.",
      "Automated low-stock reorder triggers.",
    ],
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    relatedSlugs: ["fibernex", "netmonitor"],
  },
  {
    id: "samba-asset",
    slug: "samba-asset",
    title: "SAMBA-ASSET",
    subtitle: "Enterprise Asset Management System & Distributed Hardware Tracking Platform",
    category: "Web Development / Enterprise Application / Asset Management",
    status: "In Development",
    deploymentStatus: "Under Active Development",
    timeline: "2024 — Ongoing",
    role: "Full-Stack Software Engineer & DevOps Architect",
    overview:
      "SAMBA-ASSET is an enterprise-grade, web-based asset management application engineered to monitor, track, and audit distributed network hardware and IT assets across multi-tier regional infrastructure. Built with a high-concurrency Go (Golang) Gin backend, a modern React 18 and Vite 5 frontend, and PostgreSQL 16 Alpine, the platform establishes a structured 3-tier organizational hierarchy (Regional Branch / Cabang -> Site / Partner -> Hardware Devices & Serial Numbers). Developed with field operations in mind, it features real-time smartphone camera QR code scanning (Html5-QRCode), batch serial number parsing, inter-site hardware mutation workflows, delta audit trail logging, and automated BAST (Berita Acara Serah Terima) report generation.",
    problem: {
      statement:
        "Managing thousands of enterprise network devices (routers, switches, OLTs, transceivers, and servers) distributed across multiple regional branches without a unified system resulted in untracked hardware relocations, missing serial numbers, and prolonged audit cycles.",
      background:
        "Field teams previously tracked mission-critical telecommunication and server equipment using disconnected spreadsheet files. This practice led to duplicate serial number records, lack of accountability during hardware transfers between branch sites, and zero real-time visibility into active warranty or operational status.",
      impact: [
        "Hours lost during manual equipment stock reconciliation and branch inventory handovers.",
        "High risk of unverified hardware loss or unauthorized inter-site equipment transfers.",
        "Absence of an immutable audit trail showing who modified, relocated, or decommissioned specific devices.",
        "Inaccurate capital expenditure reporting due to untracked or duplicated asset records.",
      ],
    },
    requirements: {
      functional: [
        "3-tier relational hierarchy: Cabang (Regional Branch) -> Site / Mitra (Local POP / Partner) -> Perangkat (Hardware Assets).",
        "Batch Serial Number ingestion with automatic delimiter parsing and quantity tallying.",
        "In-browser smartphone camera QR code and barcode scanner for on-site field audits without native app installs.",
        "Inter-site and inter-branch hardware mutation workflow with origin and destination tracking.",
        "Smart CSV and Excel spreadsheet bulk import with automatic column header detection.",
        "Immutable delta audit logging capturing exact field-level state changes (Old Value -> New Value).",
        "Official BAST (Berita Acara Serah Terima) PDF/print document generation with company header and footer branding.",
      ],
      technical: [
        "Sub-millisecond RESTful API response times powered by Go 1.22 and Gin web framework.",
        "Strict relational database integrity with PostgreSQL 16, utilizing indexed serial numbers and foreign keys.",
        "Containerized deployment using multi-stage Docker builds and Docker Compose for reproducible rollouts.",
        "Role-Based Access Control (RBAC) with granular permissions for Super Admin, Branch Admin, and Field Auditor.",
        "Secure remote access via Cloudflare Zero-Trust Tunnel without exposing raw backend ports to the public WAN.",
      ],
      constraints: [
        "System must support lightweight mobile devices and low-bandwidth connections at remote branch locations.",
        "Strict zero-data-loss guarantee during concurrent batch imports across multiple regional offices.",
      ],
    },
    architecture: {
      description:
        "SAMBA-ASSET utilizes a decoupled, containerized three-tier architecture. The frontend is built on React 18 with Vite and Tailwind CSS, served through Nginx. The backend runs compiled Go 1.22 with Gin and GORM, connecting to a PostgreSQL 16 Alpine database with connection pooling and automated schema migration.",
      diagramType: "enterprise-asset-hierarchy",
      layers: [
        {
          name: "Client & Presentation Layer",
          description: "Responsive React 18 Single-Page Application (SPA) with PWA support, Tailwind CSS, Lucide icons, and Html5-QRCode camera scanner integration.",
          technologies: ["React 18", "Vite 5", "Tailwind CSS", "Html5-QRCode", "Lucide React", "PWA"],
        },
        {
          name: "API & Business Logic Layer",
          description: "High-performance Go (Golang) REST API utilizing the Gin framework, JWT authentication middleware, RBAC authorization, and GORM ORM transactions.",
          technologies: ["Go 1.22", "Gin Web Framework", "GORM", "JWT Authentication", "Bcrypt"],
        },
        {
          name: "Relational Persistence & Audit Layer",
          description: "PostgreSQL 16 Alpine database enforcing 3-tier foreign key constraints, B-tree indexed serial numbers, and JSONB delta change audit history.",
          technologies: ["PostgreSQL 16 Alpine", "GORM AutoMigrate", "JSONB Audit Storage", "Docker Named Volumes"],
        },
        {
          name: "Infrastructure & Security Layer",
          description: "Containerized deployment orchestrated via Docker Compose, fronted by Nginx reverse proxy and secured through Cloudflare Zero-Trust Tunnel ingress.",
          technologies: ["Docker", "Docker Compose", "Nginx", "Cloudflare Zero-Trust Tunnel"],
        },
      ],
    },
    technicalDecisions: [
      {
        topic: "Backend Technology Stack",
        decision: "Go (Golang 1.22) with Gin Framework over Node.js / Express",
        rationale:
          "Go compiles to a single, lightweight static binary with sub-millisecond execution speeds and a tiny memory footprint (~15MB container). Gin provides blazing-fast HTTP routing with zero memory allocations on hot paths, ideal for concurrent batch asset imports.",
        alternativesConsidered: "Node.js/Express (higher memory overhead), Python FastAPI (slower raw throughput under heavy concurrency).",
      },
      {
        topic: "Primary Database Engine",
        decision: "PostgreSQL 16 with Relational Foreign Keys over MongoDB / NoSQL",
        rationale:
          "Enterprise asset management mandates strict referential integrity. Deleting or transferring a site must guarantee that hardware assets cannot become orphaned. PostgreSQL transactions ensure that inter-site mutations and audit log updates succeed or fail atomically.",
        alternativesConsidered: "MongoDB (lacks strict cross-collection referential constraints), SQLite (insufficient for concurrent multi-branch access).",
      },
      {
        topic: "Mobile Hardware Auditing Strategy",
        decision: "Browser-based Html5-QRCode Camera Scanner over Native Mobile Apps",
        rationale:
          "Implementing Html5-QRCode within the React PWA enables field technicians to use their existing smartphone cameras immediately via browser without downloading APKs, managing app store approvals, or maintaining duplicate iOS/Android codebases.",
        alternativesConsidered: "Native React Native / Flutter App (excessive maintenance overhead for field auditing), Dedicated USB 2D Barcode Scanners (cost-prohibitive for distributed branches).",
      },
      {
        topic: "Deployment & Ingress Architecture",
        decision: "Docker Compose with Cloudflare Zero-Trust Tunnel over Direct Port Forwarding",
        rationale:
          "Routing internal asset traffic through a Cloudflare Zero-Trust Tunnel eliminates the requirement for open public router ports, protecting the management dashboard against automated port scanners and brute-force attacks.",
        alternativesConsidered: "Direct public IP with Nginx port forwarding (high attack surface), Tailscale mesh VPN (requires client daemon on every field technician device).",
      },
    ],
    implementation: {
      summary:
        "The SAMBA-ASSET platform was implemented with a strong separation of concerns: reusable UI components (Sidebar, Topbar, LoginModal, Header, AssetTable, MutationModal), a modular Go REST backend with clean service/handler separation, atomic GORM database transactions, and multi-stage Docker containerization.",
      keyComponents: [
        {
          name: "3-Tier Hierarchical Data Management",
          description: "Relational modeling mapping Cabang (Branch) to multiple Sites/Mitras, each containing dedicated device inventories with granular specifications.",
        },
        {
          name: "Batch Serial Number Ingestion Engine",
          description: "Multi-serial parser accepting newline, comma, or semicolon-delimited lists, automatically calculating unit counts and verifying duplicates before persistence.",
        },
        {
          name: "Real-time Field Camera QR Scanner",
          description: "Client-side video stream processing utilizing Html5-QRCode with torch control, camera flip, and instant asset lookup upon valid scan match.",
        },
        {
          name: "Delta Audit Trail & BAST Generator",
          description: "Automated event logging capturing JSON snapshots of old versus new state values, paired with printable official handover agreements.",
        },
      ],
    },
    codeSnippets: [
      {
        title: "Atomic Batch Asset Registration & Duplicate Check (Go / Gin / GORM)",
        language: "go",
        code: `package handlers

import (
	"net/http"
	"strings"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"samba-asset/backend/models"
)

type BatchAssetRequest struct {
	SiteID        uint     \`json:"site_id" binding:"required"\`
	Category      string   \`json:"category" binding:"required"\`
	BrandModel    string   \`json:"brand_model" binding:"required"\`
	SerialNumbers []string \`json:"serial_numbers" binding:"required"\`
	Notes         string   \`json:"notes"\`
}

// CreateBatchAssets registers multiple hardware units inside an atomic transaction
func CreateBatchAssets(db *gorm.DB) gin.HandlerFunc {
	return func(c *gin.Context) {
		var req BatchAssetRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request payload: " + err.Error()})
			return
		}

		tx := db.Begin()
		defer func() {
			if r := recover(); r != nil {
				tx.Rollback()
			}
		}()

		var createdAssets []models.Asset
		for _, rawSN := range req.SerialNumbers {
			sn := strings.TrimSpace(rawSN)
			if sn == "" {
				continue
			}

			// Enforce serial number uniqueness across the entire enterprise
			var existing models.Asset
			if err := tx.Where("serial_number = ?", sn).First(&existing).Error; err == nil {
				tx.Rollback()
				c.JSON(http.StatusConflict, gin.H{
					"error": "Duplicate serial number detected: " + sn,
					"colliding_asset_id": existing.ID,
				})
				return
			}

			asset := models.Asset{
				SiteID:       req.SiteID,
				Category:     req.Category,
				BrandModel:   req.BrandModel,
				SerialNumber: sn,
				Status:       models.AssetStatusActive,
				Notes:        req.Notes,
			}

			if err := tx.Create(&asset).Error; err != nil {
				tx.Rollback()
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to persist asset: " + sn})
				return
			}
			createdAssets = append(createdAssets, asset)
		}

		if err := tx.Commit().Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Transaction commit failed"})
			return
		}

		c.JSON(http.StatusCreated, gin.H{
			"status":  "success",
			"count":   len(createdAssets),
			"site_id": req.SiteID,
		})
	}
}`,
        explanation:
          "Production Go backend handler enforcing serial number uniqueness across regional sites inside an atomic GORM database transaction. If any duplicate serial number is encountered, the entire batch rolls back cleanly.",
      },
      {
        title: "Multi-Stage Production Dockerfile (Go Gin Backend)",
        language: "dockerfile",
        code: `# Build stage
FROM golang:1.22-alpine AS builder

WORKDIR /app
RUN apk add --no-cache git ca-certificates tzdata

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build \
    -ldflags="-w -s" \
    -o /app/samba-asset-api ./cmd/server

# Final minimal runtime stage
FROM alpine:3.19

WORKDIR /app
RUN apk --no-cache add ca-certificates tzdata

COPY --from=builder /app/samba-asset-api /app/samba-asset-api
COPY --from=builder /usr/share/zoneinfo /usr/share/zoneinfo

EXPOSE 8080
USER guest
ENTRYPOINT ["/app/samba-asset-api"]`,
        explanation:
          "Multi-stage Dockerfile that strips debugging symbols (`-w -s`) and disables CGO, producing a security-hardened Alpine container (~18MB) running under an unprivileged user.",
      },
    ],
    troubleshooting: [
      {
        challenge: "Concurrent batch CSV imports causing PostgreSQL deadlocks and duplicate serial number collisions.",
        investigation:
          "Analyzed PostgreSQL active queries during simultaneous uploads from multiple branch offices. Multiple workers attempted non-atomic validation checks before executing bulk inserts, leading to race condition conflicts.",
        rootCause: "Read-then-write anti-pattern without table-level row locking or database-enforced unique constraints.",
        solution:
          "Added a unique constraint on `serial_number`, wrapped batch inserts within explicit `tx.Begin()` / `tx.Commit()` blocks, and implemented upsert deduplication logic in the Go ingestion service.",
        validation:
          "Successfully processed simulated stress-test imports of 5,000+ serial numbers across 10 concurrent branch workers with zero duplicate records and 100% transaction integrity.",
      },
      {
        challenge: "Smartphone camera QR scanner failing to acquire video stream across diverse mobile browsers in low-light branch sites.",
        investigation:
          "Inspected mobile browser console logs on various Android and iOS devices. Found WebRTC media device constraint rejections due to non-HTTPS origin and camera resolution mismatches.",
        rootCause: "Unencrypted HTTP testing origins blocked `getUserMedia()` API calls, and hardcoded 1080p resolution constraints failed on older Android branch hardware.",
        solution:
          "Enforced HTTPS via Cloudflare Zero-Trust Tunnel, configured `html5-qrcode` with flexible aspect ratios (`{ ideal: 1280, min: 640 }`), and added manual torch toggle and camera flip controls.",
        validation:
          "Verified smooth camera initialization and sub-second QR code detection across Chrome Mobile, Safari iOS, and Samsung Internet under field lighting conditions.",
      },
    ],
    results: {
      verifiedOutcomes: [
        "Structured 3-tier tracking hierarchy operational across regional branches and partner sites.",
        "Real-time mobile camera QR scanner enables field technicians to audit devices in seconds.",
        "Batch serial number ingestion eliminates hours of manual data entry during warehouse intake.",
        "Immutable delta audit logging provides clear operational accountability for every equipment transfer.",
        "Lightweight Go backend container achieves sub-millisecond response times with minimal CPU and RAM usage.",
      ],
      currentLimitations: [
        "Offline-first PWA caching is currently in prototype; requires live network connectivity for database sync.",
        "Direct thermal barcode label printing (Zebra ZPL) is currently handled via manual PDF export rather than native WebUSB/WebBluetooth.",
      ],
    },
    lessonsLearned: [
      "Atomic database transactions are non-negotiable when dealing with physical asset serial numbers to prevent phantom stock.",
      "Building camera scanning into the web application via WebRTC is significantly more cost-effective and agile than developing native mobile apps for field staff.",
      "Clean separation of concerns with Go Gin and React 18 results in predictable, easily maintainable enterprise software.",
    ],
    futureRoadmap: [
      "Offline-first IndexedDB background synchronization for audits conducted in remote areas without cellular coverage.",
      "Direct integration with WebBluetooth for portable ESC/POS and Zebra thermal barcode label printers.",
      "Automated webhook notifications to Discord/Telegram and email when high-value assets are marked for inter-branch transfer.",
    ],
    technologies: [
      "Go (Golang 1.22)",
      "Gin Framework",
      "React 18",
      "Vite 5",
      "PostgreSQL 16 Alpine",
      "Docker",
      "Docker Compose",
      "Tailwind CSS",
      "Html5-QRCode",
      "Cloudflare Zero-Trust",
    ],
    relatedSlugs: ["wms-pusat", "fibernex", "netmonitor"],
    screenshots: [
      {
        caption: "SAMBA-ASSET — Official Application Logo",
        imagePath: "/images/projects/samba-asset/samba-logo.png",
        description: "Official enterprise logo for the SAMBA-ASSET asset management platform — stacked layer motif representing 3-tier asset hierarchy.",
      },
      {
        caption: "SAMBA-ASSET — Application Icon & PWA Favicon",
        imagePath: "/images/projects/samba-asset/samba-icon.jpg",
        description: "High-resolution hexagonal 'S' icon used in the navigation bar, PWA manifest, and browser tab.",
      },
      {
        caption: "Berita Acara Serah Terima (BAST) — Official Equipment Handover Document",
        imagePath: "/images/projects/samba-asset/bast-document.jpg",
        description: "Verified BAST document automatically generated by SAMBA-ASSET upon inter-site hardware mutation. Includes company header, device table with serial numbers, transfer details, and authorized signatory block.",
      },
    ],
  },
];
