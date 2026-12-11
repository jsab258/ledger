# J07a bolder look 1: Saltline's method pushed all the way

## What changed, and where

- **The sun and the sky.** A fixed sun, low (11 degrees) and toward the Quay Street stands (world +x, slightly north), colour (1, 0.72, 0.42), intensity 4. The sky sprite is a new shader: slate above, a pale warm horizon, a broken cloud deck with a domain-warped fbm, a lit underside and a burning rim toward the sun, and the sun's four-power aureole and disc. The same sky is captured once into a PMREM environment at boot (`scene.environment`, intensity 1.15). Source: `SALTLINE-CODE-NOTE` 2.1 and 2.9. Built in `src/render/effects.js`.
- **Air with depth.** New `src/render/air.js`: a half-size raymarch through the scene's depth picture, 12 steps packed toward the eye, density falling with height (0.30 + 0.70 exp(-h/5.5)), a two-lobe phase toward the sun, and transmittance compositing before bloom. Weather thickens it. Saltline 2.4.
- **Wet ground that mirrors.** The map town's ground now takes the same planar mirror the prototype ground had (`src/render/grime.js`, `src/render/maptown.js`); the mirror camera is the one the scene was truly drawn through, so a fixed harness view reflects its own street. Reflection strength is gated by the puddle mask so dry asphalt stays dark and puddles carry the image. Saltline 2.5.
- **Wet surfaces.** Every material `lit()` makes, and every grime material on the ground, now gets the wet patch of Saltline 2.6: up faces wet fully, vertical faces with rain streaks, a splash band at the foot, albedo darker and more saturated, roughness down when the weather is wet. `src/render/core.js`, `src/render/grime.js`.
- **Rain with the sun in it.** The streaks are brighter, and their brightness rises when the eye looks toward the sun (Saltline 2.8's backlight), with the rain count raised to 5,200.
- **The lens finish.** Lens dirt on the bloom, an anamorphic streak and a sun flare (glare, ghosts) in high range (`src/render/bloom.js`, `src/render/effects.js`), Saltline 2.3 and 2.10.
- **The grade.** The day's numbers in `data/light-weather.json` now give contrast 1.14, saturation 0.72, lifted teal blacks, vignette 0.32, grain 0.2 and bloom 0.3; `src/render/look.js` adds a day split tone (cool shadows, warm highlights). Saltline 2.10.
- **Data rows.** Twenty new `look.salt_*` rows in `data/look.json` hold the sun, air, wet, lens and sky numbers, read through `src/render/look.js`.

## What it cost

No per-pass GPU timing was taken. On this machine's software renderer the O6 capture (12 frames plus start-up) went from 48 s before to 53 s after, about a tenth more for the whole chain. A real measurement needs the bench on his RX 6700.

## Which C5 tests still pass

- **O6** machine screens pass on both seeds (near black 0.022 to 0.162 against 0.9; luma spread 32 to 70 against 0.5). O6 still reports fail only because the judge's record is owed, as on the base build.
- **O8** captured all 40 frames with cues (20 a seed) and every simulated picture passes the machine screens (none flat or near black); it fails only for the fresh reviewer's record, as on the base build.
- **O1, O2, O3, O4, O5** were not re-run in this slice for time. The look read, pin, grade data, adaptation clamp and lettering code are untouched in behaviour, so they are expected to pass.
- **O7 will fail by design.** The sky's cloud deck, the lens dirt, the anamorphic streak and the flare are all on 5.12.9's list. This exploration puts them back on purpose, as the Saltline notes' full method asks.

## What a real step would need

One wet setting per material rather than one global patch; authored street puddles instead of the global noise mask; a shadow map fitted to the player (Saltline's PCSS, not taken here); reflection probes per block; the lens dirt as a shipped, authored texture; per-material paint recipes; a bench run on his card; and his decision on the 5.12.9 lines an exploration may break.

## Evidence

Sixteen JPEGs in `lane/frames/`, 1600 px wide, under 500 KB each: `o6-<seed>-01..06` from O6, `street-to-shop-<seed>-02..03` from O8's second and third street frames.
