# Monday Anti-Slop Implementation 003
Date: 2026-12-28
Mode: DURING (session override)

## Changes
- Removed the scroll hint.
- The carousel starts with BMW centered so neighboring cards reveal the 3D rail immediately.
- Symmetric inline padding and scroll padding let both the first and last card snap fully into the center.
- Cards link to the official global websites for Porsche, Mercedes-Benz, BMW, Ferrari, Lamborghini, and McLaren.
- Card labels show brand names only.
- Replaced the six card photos with locally hosted iconic heritage models: 911 GT3 RS, 300 SL Gullwing, M3 E30, F40, Countach, and McLaren F1.
- Added attribution and license notes for the six Wikimedia Commons photos.
- Added a dark-to-warm-white transition above the section heading.
- Added restrained image hover/focus feedback and kept the scroll-linked 3D perspective.
- Reduced-motion users receive a static, readable carousel.

## Design rationale
See design-read-003-2026-12-28.md.

## Delivery Gate
- PASS — npm run build completed TypeScript and Vite production build.
- PASS — npm run lint reports 0 errors; one existing shadcn Button fast-refresh warning remains in src/components/ui/button.tsx.
- PASS — source assertions verify the scroll hint and arrow controls are absent, BMW is the initial centered card, the rail has symmetric end padding, the fade exists, brand-only labels and six official links are present, and reduced-motion keeps the carousel centered without depth transforms.
- PASS — all six local JPEGs have valid JPEG signatures and non-trivial file sizes; the BMW image was resized to reduce transfer size.
- PASS — five official brand URLs returned HTTP 200 in a direct check. Ferrari's official site returned an anti-bot response to the command-line request; the domain and destination are the manufacturer's official site.
- PASS — local Vite endpoint returns HTTP 200.
- PASS — keyboard focus styling exists for both the scroll rail and card links; card links are native anchors with accessible names.
- PASS — reduced-motion branch disables the depth effect and keeps the initial card centered.
- NOT VERIFIED — visual screenshot and real pointer/touch click-through on mobile and desktop were not captured in this session. The carousel geometry is checked in source and the build passes.
