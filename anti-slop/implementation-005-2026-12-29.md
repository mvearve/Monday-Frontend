# Monday Benchmark Experience — During-Build Review

Date: 2026-12-29
Scope: Benchmark overview, car selection, comparison matrix, and global dark transition.

- Added a dedicated benchmark experience after Selected Machines.
- Overview cards surface top speed, 0–100 km/h, and power for all three featured cars.
- Interactive selector supports two- or three-car comparison.
- Comparison matrix covers top speed, 0–100, 0–200, power, torque, engine layout, displacement, powertrain, drivetrain, transmission, and maximum engine speed.
- Selection is state-driven and comparison columns update from the chosen vehicles.
- ScrollTrigger changes a root theme attribute as the benchmark section enters/leaves the viewport; CSS transitions the whole page background and existing editorial sections.
- Reduced-motion preference is respected for reveal animations and theme transitions.
- Manufacturer source links are included in the UI. Ferrari combined hybrid-system output is labelled as such.
- Responsive layout switches overview cards to compact mobile rows; comparison table remains horizontally scrollable.
