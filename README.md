# Hiren Studio — Creative Developer Portfolio

A high-contrast, motion-driven developer portfolio built with **React 19**, **Vite**, **Lenis**, **GSAP**, **OGL (WebGL)**, and a lightweight **Node.js + Nodemailer** backend for secure project inquiry delivery.

---

## Features

- **Preloader & Adaptive Rem Grid:** Viewport-proportional typography and layout (`Anton` + `Onest`), with smooth wheel scrolling via `Lenis` and `prefers-reduced-motion` fallbacks.
- **Interactive WebGL Ripple Showcase (`RippleImage`):** Custom `OGL` framebuffer & GLSL displacement ripple effect with grayscale-to-color reveal on hover.
- **Selected Work & Scroll-Stack Archive (`/work`):**
  - Curated 4-project **Selected Work** showcase on the landing page.
  - Full category-filterable **Scroll Exhibition** archive on `/work` powered by `<ScrollStack />`.
  - Smooth shared-element **Project Case Study Modal** (`ProjectModal`) with multi-screen screenshot galleries, architecture stack pills, and automatic disabled (`not-allowed`) state on **Live Demo** buttons when a project is not deployed.
- **Client Voices (`#voices`):** Interactive testimonial switcher with word-by-word animated quotes and liquid-filtered portraits.
- **Interactive Resume (`/resume`):** Structured CV experience, skills breakdown, project showcase links, and downloadable/printable PDF (`Hiren_Dadhaniya_Resume.pdf`).
- **Hardened Contact Form (`/contact` + `/api/contact`):**
  - Client- and server-side input restrictions (letters-only Name, digits-only Custom INR Budget estimator).
  - Required **Declaration & Voluntary Consent** checkbox.
  - Origin validation, `application/json` content-type enforcement, `16 KB` payload cap, prototype-pollution protection, HTML escaping, SMTP header-injection stripping, security response headers (`nosniff`, `DENY`, `no-store`), and sliding-window per-IP rate limiting.
- **Optimized `.webp` Assets:** All raster imagery converted to `.webp` for fast page loads.

---

## Tech Stack

- **Frontend:** React `19`, Vite `6`, GSAP `3.15`, Lenis `1.3`, OGL (WebGL) `1.0`, `@astryxdesign/core` & `@astryxdesign/theme-neutral`
- **Backend / Mailer:** Node.js HTTP server (`server/index.js`), `server/mailer.js` (`nodemailer`), `dotenv`

---

## Project Structure

```text
├── api/
│   └── contact.js              # Vercel serverless function (/api/contact)
├── public/
│   ├── Hiren_Dadhaniya_Resume.pdf
│   └── images/                 # WebP portrait, client voices, and project screenshots
├── server/
│   ├── index.js                # Production Node server (static dist/ + /api/contact)
│   └── mailer.js               # Input validation, rate limiting, security headers & SMTP delivery
├── src/
│   ├── components/             # Hero, Work, WorkPage, ProjectModal, Voices, ResumePage, ContactPage, etc.
│   ├── data/portfolioData.js   # Portfolio copy, projects, voices, social links & resume data
│   ├── hooks/                  # useAdaptiveGrid, useInView, useLenis, useReducedMotion
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json                 # Vercel SPA rewrites & /api route pass-through
└── vite.config.js              # Integrates /api/contact middleware into dev & preview servers
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root with your Gmail SMTP credentials for `/api/contact`:

```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
PORT=3001
```

### 3. Run Development Server

```bash
npm run dev
```

Vite serves the frontend alongside `/api/contact` middleware automatically.

### 4. Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

Or serve the compiled `dist/` bundle and `/api/contact` endpoint with the standalone Node server:

```bash
npm run build
npm start
```

### 5. Deploying on Vercel

1. Add `GMAIL_USER` and `GMAIL_APP_PASSWORD` under **Project Settings → Environment Variables** in Vercel (`.env` is gitignored and never pushed to GitHub).
2. Vercel serves the SPA routes via `vercel.json` and executes `/api/contact` via the serverless function in `api/contact.js`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with `/api/contact` API middleware |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview built `dist/` bundle locally via Vite |
| `npm start` | Start Node production server (`server/index.js`) |
