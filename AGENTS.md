# AGENTS.md — Monday

## Project

Monday is a premium, multi-brand automotive digital showroom and catalog. It is a frontend experience for discovering manufacturers and exploring vehicle models. It is not an e-commerce marketplace or admin dashboard.

Read `PRD.md` before planning or implementing product work. The PRD defines the product scope and requirements.

## Technology Stack

- **React** — component-based UI.
- **TypeScript** — typed application code and local content models.
- **Vite** — development server and build tooling.
- **Tailwind CSS v4** — utility-first styling.
- **shadcn/ui** — accessible, composable UI primitives when appropriate.
- **GSAP** — animation and motion.
- **@gsap/react** — React integration with scoped animation cleanup.
- **GSAP ScrollTrigger** — scroll-linked animation and cinematic sections.
- **Lucide React** — interface icons.

## Architecture Guidelines

- Keep the application frontend-only unless the product plan is explicitly revised.
- Use local, typed data for manufacturers, vehicles, specifications, and media.
- Separate content/data from UI components.
- Organize components by responsibility and feature; avoid oversized files.
- Reuse existing components and project conventions before introducing new abstractions.
- Keep dependencies lean. Do not add a package for functionality already covered by the stack or platform.
- Use semantic HTML and accessible shadcn/ui primitives where they improve the interface.
- Keep responsive behavior intentional across mobile, tablet, and desktop.

## Design and UX Direction

- Build a premium, cinematic, editorial automotive experience.
- Treat imagery, typography, spacing, and composition as core parts of the interface.
- Keep layouts minimal and content hierarchy clear.
- Use motion purposefully; avoid animation that distracts from vehicle content or navigation.
- Support reduced-motion preferences.
- Avoid generic dashboard and marketplace visual patterns.
- Do not assume the product is Porsche-only. Support multiple manufacturers and model collections.

## GSAP Guidelines

- Use GSAP for complex, sequenced, or scroll-linked motion rather than basic CSS transitions.
- Use GSAP context/scoping patterns in React and clean up animations when components unmount.
- Keep ScrollTrigger instances scoped to the relevant page or component.
- Avoid unnecessary timelines and duplicated triggers.
- Ensure content remains accessible and usable when animation is disabled or reduced.

## Code Quality

- Prefer the smallest complete implementation that meets the requirement.
- Follow existing naming, folder, and formatting conventions.
- Use TypeScript types for shared content structures and component interfaces.
- Handle loading, empty, and error states where relevant.
- Add focused tests or self-checks for non-trivial logic.
- Do not invent vehicle specifications or present uncertain data as fact.
- Do not add backend, authentication, database, payment, or API infrastructure without an approved change to the PRD.

## Working Rules

1. Read this file and `PRD.md` before making implementation decisions.
2. Inspect the existing project structure before creating or changing files.
3. Keep implementation aligned with the PRD; raise scope changes before implementing them.
4. Prefer reusable, focused components over monolithic page components.
5. Verify the build and the affected interactions after making changes.
6. Report what changed, what was verified, and any important unchecked areas.

## Language

- Use English for code identifiers, filenames, components, variables, and agent names.
- Use Indonesian for discussion, planning prompts, and user-facing explanations unless requested otherwise.
