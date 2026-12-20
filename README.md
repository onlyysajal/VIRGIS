# VIRGIS — Web Design, Three.js & Full-Stack Studio

Interactive studio website for **VIRGIS**, inspired by high-contrast editorial choreography and built with **Next.js 15**, **Three.js (custom GLSL shaders)**, and **Node.js API routes**.

## Architecture & Highlights

- **Blinking Eye Preloader (`EyePreloader.tsx`)** — Cursor-tracking stylized editorial eyes on pitch obsidian with blinking reveal and click-to-skip.
- **Hero Stage (`HeroSection.tsx` + `HeroSculpture3D.tsx`)** — Off-white Swiss editorial canvas featuring a live interactive Three.js obsidian & chrome sculpture, monumental `VIRGIS` display wordmark, and a scroll-driven black capsule portal transition.
- **3D Curved Showcase Tunnel (`WorkTunnelSection.tsx` + `WorkTunnelCanvas.tsx`)** — Sticky scroll-linked Three.js WebGL filmstrip warped with custom GLSL vertex curvature and scroll-velocity RGB shift. Click any 3D frame to open its case study modal.
- **Editorial Manifesto (`ManifestoSection.tsx`)** — Monumental uppercase typography with embedded inline visual cutouts and studio KPIs.
- **Horizontal Services Track (`ServicesSection.tsx`)** — Pinned giant `SERVICES` wordmark with scroll-driven horizontal parallax cards.
- **Strategic "LET'S COOK" Finale (`LetsCookSection.tsx` + `LetsCookScene3D.tsx`)** — Interactive Three.js monochrome chess studio diorama that expands and blurs into a frosted `GET IN TOUCH` glass overlay.
- **Node.js Backend Layer (`src/app/api/*` + `src/lib/store.ts`)**
  - `GET /api/health` — Node runtime health check.
  - `GET /api/projects` — Serves portfolio projects from `data/projects.json` (supports `?slug=...`).
  - `GET /api/services` — Serves studio capabilities from `data/services.json`.
  - `GET / POST /api/inquiries` — Validates and persists project briefs atomically to `data/inquiries.json`.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run typecheck
npm run build
npm start
```
