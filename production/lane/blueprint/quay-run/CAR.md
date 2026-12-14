# The driving study's car: the floor for the street's cars

14 Dec 2026, advisor. Jafar on C5b's parked cars (attempt 2, slice 1), 22:08: "they look like shit... pretty sure the
car in the driving study was much better." He is right about the study's own car; the study's parked traffic is about
as plain as C5b's. Pictures side by side: production/previews/look-quay-run-car/compare-study-car-and-c5b-cars-2026-12-14.jpg.

## What this is

Quay Run, the browser driving study (Fable, round 3, 18 Nov 2026; https://claude.ai/artifact/UdoyuRSba3tseVmA5daeFq),
made for LEDGER and owned by it. Its car code, unchanged, from the page's own source files:

- source/src/gfx/carmodel.js: procedural cars. The body is a loft of cross-sections along the length (sill, lower side, a shoulder
  crease, glass leaning inward, roof) with the wheel arches cut out; glass, bumpers, lamps and wheels are separate
  meshes. STYLES holds all four of C5b's classes: hatch, saloon, estate, van. buildPlayerCar is the detailed one (the
  floor); buildTrafficCars merges plainer bodies for traffic (below the floor: do not copy that level).
- source/src/gfx/core.js (Geo, lit, U), source/src/gfx/tex.js (canvas textures, the plate sheet), source/src/util.js: what carmodel.js imports.
  It imports three.js as 'three'; the game's src/render/core.js exports THREE.

## The floor, from the study's own car (pictures quay-run-car-own-*.jpg)

- Glass you see through, with seats and a steering wheel behind it (on the right).
- Door mirrors, wipers, door shut lines, black rubbing strips, a thin pin stripe.
- Bumpers and a lower valance as their own pieces, wheel trims with holes, tyres with a sidewall.
- Lamps as lenses (white, amber, red), readable plates: white front, yellow rear, 1984 to 1990 prefix.
- No maker's badge, no real model copied; right-hand drive.

## The camera for the close-ups

Front and rear corners: 3.6 m along the car from its centre, 3.0 m out to the side, eye 1.6 m above the car's lowest
point, looking at 0.7 m above it, 50 degrees field of view. The study's pictures were taken that way (dry day).
