# SB6 slice 1 report: B6 Sight and sound

## Tests on both seeds
- O1: not run by the oracle this slice (software rendering slow). Quick no-render probes: lightdark and noisyfloor both reach the complete panel with Frank in control; lightdark shows light 0.12, 0.25, 0.7. Owed on both seeds.
- O2: PASS both seeds on final build a6cecbca1c7c. Seed 1990: out 99.0, 85.0, 16.3, 6.9, 22.4% of 2,000 (figures 99.8, 86.8, 18.7, 6.4, 25.2), 16,745 reaction events, mean 0.250 s, least 0.200 s, controls logged. Seed 20261207: out 99.6, 85.3, 16.3, 6.0, 23.7% of 2,000, 16,557 reaction events, mean 0.250 s, least 0.200 s, controls logged; reaches tied on both.
- O3: PASS both seeds on the decision-line branch (B-186; no LEDGER.perception). Scratch port agreed with 1766 of 1766 golden rows and 2.2.3's six figures.
- O4: PASS both seeds (3.6 m dry flags; x1.25 wet; x1.7 gravel; x2.1 metal; x0.5 crouch, slow, rain; 0 at noon).
- O5: not run by the oracle; quick no-render probe on build b8d3aeb3b2f0 after mapping data/sounds.json surface ids to CS-12 surfaces: step.surf_wet.gait_walk max -29.8 dB, step.surf_iron.gait_walk max -25.5 dB, gap 4.3 dB (owed 3 dB or more and within 1 dB of 20 log10(2.1/1.25) = 4.5 dB). Full oracle run owed.
- O6: not run by the oracle; full-render probe at the doorway (seed 1990, build a6cecbca1c7c): lightOnFrank 0.12, look({ lightCue: false }) answers false, corner brightness 0.024 with cue and 0.038 without (darkening 0.378), centre unchanged at 0.132. Full machine and judged halves owed.
- O7: not run by the oracle; scene probe at Light and dark start: look({ surfaces: true }) 220 pieces, none without grime or a macro row; wet() 195 materials, 0 without a wet row after giving unpatched lit materials the default row.

## Change by file
- data/labs.json: LAB-STEALTH marked built; two stealth drills (lightdark, noisyfloor) with light/surface zones and goals; stealth block with map numbers, bot values and Perception.h constants, each with src.
- src/stealth.js (new): noiseReach, sightReach, labLightAt/labSurfaceAt/inZone/zoneNamed, Perception.h port (unexposed), careful labBot on the 1/60 s step.
- src/labs.js: Stealth yard menu button and stealthLabHTML; surfaceAt drill zones and footstepName drill arg; light_hold, surface_walk_hold and stand_hold goals; cue_in text.
- src/main.js: imports; labstealth panel; lab light and noiseReach overrides per step; fx.light snapped on the stepped clock; hook.look lightCue forces a redraw; hook.lightOnFrank/noiseReach/sightReach/labBot; wet() default row for unpatched materials.
- src/audio.js: footstepName receives the active drill for surface zones.
- src/render/look.js: LIGHT_CUE state and look({ lightCue }) in lookSwitch/lookNow.
- src/render/effects.js: uCorner drops the light term when the cue is off.
- test/drivers/lab-stealth/lib.mjs, lightdark.mjs, noisyfloor.mjs: drivers from title through Labs, Stealth yard and drills by cues; RESET export.
- build/DECISIONS.md: B-186, B-187, B-188 appended.
- build/HANDOFF.json, lane/HANDOFF.md, lane/REPORT.md, lane/TASKS.md.

## git diff --stat origin/lane-base/look-b1...HEAD
 build/DECISIONS.md                      |   3 +
 build/HANDOFF.json                      | 203 +++++++++----------
 data/labs.json                          | 346 ++++++++++++++++++++++++++++++--
 lane/HANDOFF.md                         |  28 +++
 lane/REPORT.md                          |  40 ++++
 lane/STATE.json                         |  22 ++
 lane/TASKS.md                           |  13 ++
 src/audio.js                            |   2 +-
 src/labs.js                             |  41 +++-
 src/main.js                             |  26 ++-
 src/render/effects.js                   |   2 +-
 src/render/look.js                      |   4 +
 src/stealth.js                          | 259 ++++++++++++++++++++++++
 test/drivers/lab-stealth/lib.mjs        |  48 +++++
 test/drivers/lab-stealth/lightdark.mjs  |  19 ++
 test/drivers/lab-stealth/noisyfloor.mjs |  18 ++
 16 files changed, 937 insertions(+), 137 deletions(-)
