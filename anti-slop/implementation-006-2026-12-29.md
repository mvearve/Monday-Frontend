# Monday Performance Lab — Implementation Log 006

Date: 2026-12-29

- Replaced the old benchmark section's kicker copy and generic selection cards with a concise Performance Lab intro.
- Added a blueprint-style side elevation drawing with grid, callout labels, chassis line and wheelbase guide. It is explicitly identified as a reference schematic and not to scale.
- Expanded the selectable showroom catalogue to 13 models backed by existing local image assets: Porsche 911 GT3 RS, Ferrari 296 GTB, McLaren 750S, Mercedes-AMG GT Black Series, BMW M4 CSL, Ferrari SF90 Stradale, Lamborghini Revuelto, Lamborghini Huracán EVO, Ferrari F40, McLaren F1, Mercedes-Benz 300 SL Gullwing, BMW M3 E30, and Lamborghini Countach LP5000 QV.
- Built a custom animated modal-style model picker with search, image thumbnails, manufacturer/model labels, keyboard Escape dismissal, and a mobile bottom-sheet layout.
- Preserved a two-car minimum and a three-car maximum so comparison columns remain readable.
- Added Performance and Engineering views. Performance shows relative bars for top speed, 0–100 km/h, power, and torque. Acceleration is scored inversely; the other metrics use higher-is-better scoring.
- Engineering view covers engine layout, displacement, powertrain, driven wheels, transmission, engine speed, and weight.
- Added quick-read stat panels, model-specific source links, and notes about variant and period-reference differences.
- Normalized horsepower-family figures to PS-equivalent values for chart scaling while preserving the original manufacturer unit in visible labels.
- Kept the existing GSAP ScrollTrigger page-wide dark transition and reduced-motion behavior.
- All vehicle photos use existing local assets with alt text on meaningful images; picker thumbnails are decorative.
