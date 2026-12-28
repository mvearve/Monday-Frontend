# Monday Design System

## Direction
Premium automotive editorial showroom. The content experience uses a warm, restrained light theme. The hero remains a dark cinematic video stage so its white overlay typography stays legible.

Design dials: energy 5/10, rhythm 3/10, motion 4/10.

## Color
- Page background: #FAFAF9
- Primary text: #0C0A09
- Secondary text: #57534E
- Muted text: #78716C
- Border: #E7E5E4
- Accent: #A16207, reserved for limited editorial emphasis
- Hero surface: #080909
- Hero text: #FFFFFF

## Typography
Use Geist Variable. Headlines are large, tightly tracked, and editorial. Supporting copy stays quiet, readable, and comfortably spaced. Avoid unnecessary uppercase copy; let brand names and photography carry the identity.

## Layout
- Use generous editorial whitespace and asymmetrical heading/copy alignment.
- Brand browsing is a centered horizontal rail with perspective depth: the focused card sits forward while neighboring cards turn away and recede.
- The carousel opens on a centered middle brand. JavaScript calculates equal leading and trailing inset from the untransformed card width so the first and last slides can reach the same centered position.
- Keep the hero full viewport height and the brand section naturally content-sized.
- A restrained current-slide counter and progress line provide orientation without adding arrow controls or scroll instructions.

## Motion
Use GSAP for the hero entrance and one restrained ScrollTrigger reveal for the brand section. Respect prefers-reduced-motion. Carousel scrolling is native horizontal scrolling with centered snap points and a restrained GSAP depth response tied to scroll position. Card imagery receives a slight overscan to prevent transform seams at its edges. Cards open their respective official brand websites.

## Accessibility
Use semantic sections and linked article slides, visible keyboard focus, descriptive alt text, and minimum 44px touch targets. Keep vehicle photography decorative when the visible brand name already identifies each slide.
