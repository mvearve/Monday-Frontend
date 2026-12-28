# Monday Anti-Slop Implementation 001
Date: 2026-12-28
Approved scope: findings 1–5 from audit-001.

## Changes
- Removed Featured Collection and The Collection from the home page and deleted their components.
- Explore by Brand is now the only section after the hero.
- Converted page surfaces, typography, borders, controls, and focus states to the light palette.
- Kept the video hero dark as an intentional cinematic contrast stage.
- Removed the nonfunctional Menu control.
- Replaced the dead brand-card action with semantic, non-interactive carousel slides.
- Added measured carousel movement, native touch scrolling, snap points, named controls, disabled states, and responsive card sizing.
- Changed the hero CTA to Browse brands and scrolls it to the brand section.
- Added DESIGN.md to persist the design direction and tokens.

## Delivery Gate
- PASS — TypeScript and Vite production build completed successfully.
- PASS — oxlint reports 0 errors; one pre-existing shadcn Button fast-refresh warning remains in src/components/ui/button.tsx.
- PASS — source checks confirm only BrandCarousel remains below the hero, old sections/components are removed, the CTA points to #brands, and the Menu control is gone.
- PASS — six local JPEG brand images have valid JPEG signatures and non-trivial file sizes.
- PASS — light-theme text contrast: #0C0A09 18.92:1, #57534E 7.30:1, #78716C 4.59:1 on #FAFAF9.
- PASS — local dev server returns HTTP 200.
- N/A — git diff --check; project directory has no .git metadata.
- NOT VERIFIED — browser screenshot review at all breakpoints; responsive rules and source checks pass, but no visual capture was run.
