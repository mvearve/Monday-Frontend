# Monday Anti-Slop Implementation 005
Date: 2026-12-28
Mode: DURING BUILD

## Evidence
Reviewed the user-provided screen recording. The final slide remained visually short of the centered end position, and the rail footer still displayed "THE LINEUP".

## Root cause
The previous GSAP depth transform was applied directly to each scroll-snap item. CSS scroll snapping can use transformed snap areas, so the visual transform could alter the snap target geometry. The previous centering calculation also relied on rendered bounding boxes rather than stable layout dimensions.

## Changes
- Removed the "THE LINEUP" label completely; retained only the active slide count and progress line.
- Separated each slide's stable outer layout box from its inner 3D visual layer.
- GSAP now transforms only .brand-card-visual; the scroll-snap article remains untransformed.
- Calculated equal leading/trailing inset from the actual rail client width and card offsetWidth.
- Centering now uses offsetLeft and offsetWidth, clamped against the actual scroll range.
- Added scroll-snap-stop: always to make each slide a stable snap destination.
- Preserved the initial BMW-centered position and all existing brand links.

## Verification
- PASS — TypeScript and Vite production build.
- PASS — Oxlint: 0 errors; one existing fast-refresh warning in src/components/ui/button.tsx.
- PASS — Vite dev endpoint returned HTTP 200.
- NOT VERIFIED — real device swipe behavior and screenshot comparison after the fix. The stable snap geometry addresses the identified cause, but device confirmation is still required.
