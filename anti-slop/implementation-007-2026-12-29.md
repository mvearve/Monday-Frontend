# Monday Single-Car Garage — Implementation Log 007

Date: 2026-12-29

- Replaced the multi-car Performance Lab with a single-car experience titled “Under the skin.”
- Removed all comparison-specific content and interaction: comparison selector, two/three-car state, comparison tabs, comparison bars, engineering comparison table, and comparison scoreboard.
- Added a single selected vehicle state. The picker searches the existing 13-car performance collection and selecting a model updates the hero image, brand wordmark, title, performance metrics, specifications, and source.
- Added a custom animated picker modal with search, keyboard Escape close, selected-row state, and responsive mobile bottom-sheet behavior.
- Added a cinematic vehicle image entrance animation on each selection, animated orbit detail, metric bars, and staggered section reveal.
- Reworked the page-wide dark transition to use a root class and a longer 2.2-second easing transition for background, text and border colors.
- Kept source links and caveats for variant-dependent or historical specifications.
- Build and lint completed successfully; one existing unrelated warning remains in src/components/ui/button.tsx.
