# Monday Anti-Slop Implementation 004
Date: 2026-12-28
Mode: DURING BUILD

## Changes
- Replaced Mercedes, BMW, Ferrari, Lamborghini, and McLaren imagery with contemporary performance sports cars: AMG GT Black Series, M4 CSL, SF90 Stradale, Revuelto, and 750S. Porsche 911 GT3 RS remains.
- Updated local brand data to use the new image assets.
- Rebuilt carousel edge spacing from the actual rail width and untransformed card width. Leading and trailing inset are symmetrical, so the final McLaren card can reach center.
- Preserved BMW as the initial centered slide.
- Added active slide count, progress line, and restrained "THE LINEUP" footer label.
- Added a subtle "EXPLORE BRAND" hover/focus affordance inside each card without adding arrows or autoplay.
- Added 2px image overscan, dark backing, and backface hints to reduce hairline seams during 3D transforms.
- Updated image attribution and license notes in public/media/cars/iconic/CREDITS.md.

## Verification
- PASS — TypeScript and Vite production build.
- PASS — Oxlint: 0 errors; one existing fast-refresh warning in src/components/ui/button.tsx.
- PASS — all six local image assets have valid JPEG signatures and non-trivial sizes.
- PASS — Vite dev endpoint returned HTTP 200.
- NOT VERIFIED — direct visual screenshot comparison and physical touch testing were not available in this session.
