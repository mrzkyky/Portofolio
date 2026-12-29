# ARCHITECTURE — MRNF ENGINEERING PORTFOLIO

## 1. High-Level Architecture

The MRNF Engineering Portfolio is built using Next.js App Router with TypeScript and Tailwind CSS, following a modular, content-separated design pattern.

```
src/
├── app/                  # Next.js App Router pages and global layouts
│   ├── globals.css       # Design tokens, engineering grid, glassmorphism
│   ├── layout.tsx        # Root layout, metadata, ThemeProvider, Navbar, Footer
│   ├── page.tsx          # Phase 1 Home shell & Hero composition preview
│   ├── about/            # About page
│   ├── experience/       # Professional experience timeline
│   ├── projects/         # Engineering projects showcase
│   ├── skills/           # Technical competencies
│   ├── certifications/   # Credential showcase (verified records only)
│   ├── homelab/          # Infrastructure laboratory
│   ├── contact/          # Direct communication channels & message transmission
│   └── resume/           # Engineering CV with print support
├── components/
│   ├── animation/        # Motion primitives (FadeIn, SlideUp, Stagger, TiltCard, Floating)
│   ├── layout/           # Navbar, Footer, ThemeToggle
│   └── providers/        # ThemeProvider (light / dark mode context with localStorage)
├── data/                 # Content schemas & typed data
│   ├── profile.ts        # Verified personal brand and identity details
│   ├── navigation.ts     # Global navigation configuration
│   └── social-links.ts   # Contact endpoints and handles
├── lib/                  # Utilities (e.g. cn merge utility)
└── types/                # Core TypeScript interfaces
```

## 2. Visual Design System

- **Primary Colors**:
  - Primary: `#2563EB` (Electric Royal Blue)
  - Secondary: `#0F172A` (Deep Slate / Navy)
  - Background: `#F8FAFC` (Light theme primary)
  - Surface: `#FFFFFF`
  - Accent: `#38BDF8` (Sky / Network Cyan)
  - Indicators: `#10B981` (Operational Emerald)
- **Atmosphere**: Controlled glassmorphism (`.glass-panel`), engineering grid background (`.engineering-grid`), subtle hardware telemetry badges.
- **Offline & Build Resilience**: System font stacks (`font-sans`, `font-mono`) avoiding external network dependencies at build time.

## 3. Data Integrity & Verification Standard

Per project directives:
- No fabricated employment or metrics.
- Unverified certifications display an explicit empty state.
- Hardware topologies reflect actual Proxmox VE, MikroTik RouterOS, and Ubuntu Server homelab environments.
