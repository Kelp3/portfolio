# Netium Technologies Limited — Corporate Website

**Beyond Digital Security. Into a Safer Future.**

A responsive, animated corporate web application for **Netium Technologies Limited** (`Cybersecurity | Cloud Advisory | Digital Protection | Technology Solutions`), built with React, TypeScript, Tailwind CSS v4, Three.js, GSAP, Framer Motion, and Firebase Firestore.

---

## Features & Architecture

- **3D Hero Defense Experience (`HeroDefenseScene3D`)**: Interactive Three.js holographic shield surrounded by a spatial digital grid, geodesic network nodes, curved data streams, and orbiting encrypted particles with mouse-reactive damping and a toggleable static fallback for reduced-motion or low-power devices.
- **Interactive Cybersecurity & Cloud Advisory Services**:
  - **5 Core Cybersecurity Services**: Interactive split-stage showcase with bespoke animated SVG visuals, deliverables, and individual `/services/:slug` detail pages.
  - **9 Cloud Advisory Services**: Synchronized with an interactive 3D Cloud Infrastructure Topology (`CloudInfraScene3D`) that highlights and animates the corresponding infrastructure plane when explored on desktop or touch devices.
- **Scroll-Driven Interactive Cybersecurity World (`CybersecurityWorld3D`)**: Educational conceptual 3D network visualization highlighting connected computers/mobile endpoints, encrypted pathways, cloud workloads, and outer protection layers as visitors scroll or select stages.
- **Corporate Storytelling & Legal Pages**:
  - Who We Are (`/who-we-are`)
  - About Us — Mission, Vision & 5 Strategic Focus Objectives (`/about-us`)
  - Main Cybersecurity Services (`/main-services`)
  - Cloud Services (`/cloud-services`)
  - Individual Service Detail Pages (`/services/:slug`)
  - Contact Us (`/contact`) with clickable contact details (`info@netiumtechnologies.com`, `0721939393`, `Applewood Adams`)
  - Privacy Policy (`/privacy-policy`) and Terms of Service (`/terms-of-service`)
- **Validated Inquiry Persistence & Admin Inbox (`/admin`)**: Client inquiries are validated against spam (honeypot + dwell/cooldown checks) and stored in Firebase Firestore (`contactMessages`), accessible only to verified admin users.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, React Router DOM v7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Motion**: Three.js (`RoomEnvironment`, `ACESFilmicToneMapping`, `InstancedMesh`), GSAP (`ScrollTrigger`), Motion (`motion/react`), Lucide React
- **Backend / Persistence**: Firebase Authentication & Cloud Firestore (`firebase-applet-config.json`, `firestore.rules`)
- **Build Tooling**: Vite 8

---

## Getting Started

### 1. Prerequisites

- Node.js 20+ (or compatible LTS)
- npm or bun

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Copy `.env.example` to `.env` if deploying outside AI Studio or configuring custom runtime variables:

```bash
cp .env.example .env
```

> Note: Never commit `.env` files or private API keys. `.gitignore` excludes `.env*` while keeping `.env.example`.

### 4. Local Development Server

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

### 5. Typecheck & Production Build

```bash
npm run lint
npm run build
```

Production assets are output to `dist/`.

---

## Firebase Configuration

- Client Firebase project and Firestore database settings live in `firebase-applet-config.json`.
- Firestore security rules are defined in `firestore.rules`.
- To deploy updated Firestore rules using Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

---

## Project Structure

```text
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── AboutPhilosophySection.tsx
│   │   ├── CloudInfraScene3D.tsx
│   │   ├── CloudServicesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CybersecurityWorld3D.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroDefenseScene3D.tsx
│   │   ├── MagneticButton.tsx
│   │   ├── MainServicesSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── NetiumLogo.tsx
│   │   ├── SecurityEcosystemVisualizer.tsx
│   │   ├── WhoWeAreSection.tsx
│   │   └── WhyChooseSection.tsx
│   ├── data/
│   │   └── netiumData.ts
│   ├── lib/
│   │   ├── contactService.ts
│   │   └── firebase.ts
│   ├── pages/
│   │   ├── AboutUsPage.tsx
│   │   ├── AdminPage.tsx
│   │   ├── CloudServicesPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── MainServicesPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── PrivacyPolicyPage.tsx
│   │   ├── ServiceDetailPage.tsx
│   │   ├── TermsOfServicePage.tsx
│   │   └── WhoWeArePage.tsx
│   ├── types/
│   │   └── contact.ts
│   ├── utils/
│   │   └── seo.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── firebase-applet-config.json
├── firebase-blueprint.json
├── firestore.rules
├── index.html
├── metadata.json
├── package.json
├── security_spec.md
├── tsconfig.json
└── vite.config.ts
```

---

## Editing Company Content

All company copy, services, contact details (`info@netiumtechnologies.com`, `0721939393`, `Applewood Adams`), and visualization labels are centralized in `src/data/netiumData.ts`.
