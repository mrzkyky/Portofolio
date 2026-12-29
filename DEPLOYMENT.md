# PRODUCTION DEPLOYMENT GUIDE — MRNF PORTFOLIO
## MOH RIZKY NUR FADIL (MRNF)

This document provides production deployment procedures for the MRNF Personal Engineering Portfolio across Vercel, standalone Node.js, and Docker container environments.

---

## 1. Option A: Vercel Deployment (Recommended)

Next.js App Router applications are natively supported on Vercel with zero-configuration Edge Caching, global CDN, and automated SSL.

### Step 1: Push Repository to GitHub
```bash
git init
git add .
git commit -m "feat: complete MRNF engineering portfolio v1.0"
git branch -M main
git remote add origin https://github.com/<your-username>/mrnf-portfolio.git
git push -u origin main
```

### Step 2: Import into Vercel
1. Log in to [Vercel Dashboard](https://vercel.com).
2. Click **"Add New..."** -> **"Project"**.
3. Select your GitHub repository `mrnf-portfolio`.
4. Leave build settings at default:
   - **Framework Preset**: `Next.js`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
5. Click **"Deploy"**.

### Step 3: Configure Custom Domain
1. In Vercel Project Settings -> **Domains**.
2. Add your custom domain (e.g. `mrnf.engineering` or `rizky.engineering`).
3. Point your DNS CNAME/A records as guided by Vercel.

---

## 2. Option B: Self-Hosted Docker Container (Homelab / Proxmox)

To run the portfolio inside your homelab (e.g. on Proxmox VE under an Ubuntu VM with Docker Compose):

### Dockerfile
Create a `Dockerfile` in the root:
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

### Docker Compose
```yaml
version: "3.8"

services:
  mrnf-portfolio:
    image: mrnf-portfolio:latest
    build:
      context: .
      dockerfile: Dockerfile
    container_name: mrnf-portfolio
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

---

## 3. Option C: Standalone Node.js PM2 Deployment

On any Ubuntu / Debian VPS or local node:
```bash
# 1. Clone repository
git clone https://github.com/<your-username>/mrnf-portfolio.git
cd mrnf-portfolio

# 2. Install dependencies & build
npm ci
npm run build

# 3. Start with PM2
npm install -g pm2
pm2 start npm --name "mrnf-portfolio" -- start -- -p 3000
pm2 save
pm2 startup
```

---

## 4. Verification Checklist

Before announcing production release:
- [x] All 17 static pages generated cleanly via SSG (`npm run build`).
- [x] Dynamic sitemap accessible at `/sitemap.xml`.
- [x] Robots directives accessible at `/robots.txt`.
- [x] Interactive node inspector and packet simulation functional.
- [x] Case study pages `/projects/[slug]` operational with code viewers.
- [x] Contact form inputs validated client-side.
- [x] Print stylesheet (`@media print`) validated on `/resume`.
- [x] Zero exposed private credentials or API keys.
