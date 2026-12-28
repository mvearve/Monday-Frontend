# Monday

A cinematic automotive showroom built around performance, design, and the stories behind exceptional machines.

**Live website:** https://monday.maeveflow.com

## About

Monday is a frontend-only automotive showcase. It brings together selected vehicles from multiple manufacturers in an editorial browsing experience, with cinematic media, restrained motion, and focused performance details.

The project is a visual exploration and vehicle catalog — not a dealership, marketplace, or purchasing platform.

## Highlights

- Cinematic landing experience with automotive video.
- Curated multi-brand browsing.
- Selected Machines collection with vehicle performance and engineering details.
- Responsive layouts for mobile, tablet, and desktop.
- Scroll-based transitions and motion powered by GSAP.
- Reduced-motion support.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui and Radix UI primitives
- GSAP and ScrollTrigger
- Lucide React

## Getting Started

### Requirements

- Node.js
- npm

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

### Production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    home/
  data/
  lib/
  assets/
public/
  media/
    cars/
```

## Notes

- Vehicle content is maintained locally in the frontend.
- No backend, database, authentication, or payment flow is required.
- Vehicle specifications should be treated as model-specific reference data and verified before publication.
- Media credits and source notes are maintained alongside the relevant assets where available.

---

Built as an independent automotive frontend project.
