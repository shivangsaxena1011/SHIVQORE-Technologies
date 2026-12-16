# SHIVQORE Technologies

> **Securing Tomorrow. Engineering Intelligence.**  
> An independent cybersecurity and applied AI research studio operating under the **Youth Forge** ecosystem.

**Live Production Site:** [https://shivqore.yuvaforge.workers.dev](https://shivqore.yuvaforge.workers.dev)  
**Primary Repository:** [https://github.com/yuvaforge/SHIVQORE-Technologies](https://github.com/yuvaforge/SHIVQORE-Technologies)  
**Mirror Repository:** [https://github.com/shivangsaxena1011/SHIVQORE-Technologies](https://github.com/shivangsaxena1011/SHIVQORE-Technologies)

---

## Overview

**SHIVQORE Technologies** is a client-service technology and research studio focused on two core divisions:

1. **Cybersecurity & Digital Safety** — Authorized website security audits, configuration reviews, scoped vulnerability assessments, backup & recovery planning, access control reviews, and security awareness workshops.
2. **AI Research & Product Studio** — Document intelligence, private business knowledge search, AI research assistants, data classification, custom AI prototypes, and human-in-the-loop workflow automation.

This repository powers the studio's frontend-only web platform, designed with a **Luminous Futurism / Dark Intelligence** aesthetic, interactive WebGL/Three.js scenes, responsive mobile-first layouts, and static export deployment on Cloudflare Workers.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Static Export `output: "export"`)
- **Language & Styling:** React 19, TypeScript, Tailwind CSS v4
- **3D & Shaders:** Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`, custom GLSL vertex/fragment shaders
- **Motion & Scroll:** Framer Motion, GSAP (`ScrollTrigger`)
- **Icons & Typography:** Lucide React, `Space Grotesk`, `Inter`, `JetBrains Mono`
- **Hosting:** Cloudflare Workers Static Assets (`wrangler.jsonc` → `./out`)

---

## Key Features

- **Interactive 3D Intelligence Core:** Custom GLSL noise-displaced Fresnel core, studio `<Environment>` / `<Lightformer>` reflections, orbiting titanium shards, gimbal rings, soft radial-glow particles, desktop pointer parallax, and scroll-driven dual-system morphing.
- **Performance-First WebGL:** `IntersectionObserver` pauses offscreen 3D canvases (`frameloop`), DPR is capped for desktop and mobile, and `prefers-reduced-motion` / WebGL-unavailable environments fall back cleanly to static visuals.
- **Complete Multi-Page Architecture:**
  - `/` — Studio homepage (Hero, Introduction, Core Capabilities, Concept Demonstrations, 5-Stage Interactive Workflow, Why Work With Us, Insights Preview, CTA)
  - `/cybersecurity` — 6 detailed security services + Authorization & Responsible Assessment Statement
  - `/ai-research` — Interactive 5-stage Illustrative AI Architecture diagram + 6 applied AI service sections
  - `/approach` — Engagement commitments, 5-stage process, and interactive FAQ accordion
  - `/insights` & `/insights/[slug]` — Static technical editorial briefs with client-side search and category filtering
  - `/about` — Studio positioning and Youth Forge ecosystem context
  - `/contact` — Validated inquiry form with transparent `mailto:` draft launcher and clipboard copy fallback
  - `/privacy`, `/terms`, and custom `404` page
- **Dark & Light Themes:** Persistent theme toggle with accessible contrast across both modes.

---

## Project Structure

```text
├── public/
│   └── images/                 # Brand visual assets
├── src/
│   ├── app/                    # Next.js App Router pages, layout, icon.svg, globals.css
│   ├── components/
│   │   ├── contact/            # Validated contact form & mailto launcher
│   │   ├── home/               # Homepage sections
│   │   ├── insights/           # Client-side search & category filter
│   │   ├── layout/             # Navbar (isometric S-orbit BrandMark), Footer, ScrollToTop
│   │   ├── providers/          # ThemeProvider & MotionConfig
│   │   ├── services/           # Service detail cards & illustrative AI architecture
│   │   ├── three/              # Lazy-loaded 3D Intelligence Sphere, Cyber Shield, Neural Net
│   │   └── ui/                 # MagneticButton, Reveal, Accordion, CursorAura, SectionHeader
│   ├── config/
│   │   ├── site.ts             # Brand metadata, tagline, navigation & footer links
│   │   └── contact.ts          # Centralized business email & external link placeholders
│   └── data/                   # Static services, concept demonstrations, approach, and insights
├── next.config.ts              # Static export configuration (`output: "export"`)
└── wrangler.jsonc              # Cloudflare Workers Static Assets configuration (`./out`)
```

---

## Getting Started

### Prerequisites

- Node.js `20+` (tested on `24.x` / `26.x`)
- npm `10+`

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`npm run build` generates the static production bundle in `./out`.

---

## Deployment (Cloudflare Workers Static Assets)

The project is configured for zero-server static deployment via [wrangler.jsonc](./wrangler.jsonc):

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Assets directory:** `./out`
- **Live URL:** [https://shivqore.yuvaforge.workers.dev](https://shivqore.yuvaforge.workers.dev)

---

## Configuration Before Production Launch

Update placeholder contact and external links in:

- [src/config/contact.ts](./src/config/contact.ts) — `businessEmail`, `linkedinUrl`, `githubUrl`, `youthForgeUrl`, `bookingUrl`, and `whatsappUrl`
- [src/config/site.ts](./src/config/site.ts) — production canonical `url`
