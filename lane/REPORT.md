# SB6 slice 2 report: B6 Sight and sound

Build 99462ba9a688 (final). Whole-drill runs were made with the oracle's own b6lib.mjs playDrill and judges on four parallel workers because software rendering is slow; O3 and O4 were run with test/oracles/B6/run.mjs itself.

## Tests on both seeds
- O1: key runs pass for both drills on both seeds on the final build (Light and dark 2,336 steps, Noisy floors 2,526 steps; keyboard only; Labs and Stealth yard panels seen; Frank in control at start; done panel seen; no faults or page errors). Route P passes for both drills on both seeds (pad only; Light and dark 2,396 steps, Noisy floors 2,526; applied complete true; done panel seen). Noisy floors route R passes both seeds (2,526 steps, applied complete true). Light and dark route R is the only run still owed; two plays were started at 11:30 and their result is in the hand-off.
- O2: not rerun this slice; passed both seeds in slice 1 on build a6cecbca1c7c; labBot, its scenes and the stealth map rows it reads were not changed this slice.
- O3: PASS both seeds on the final build (decision-line branch B-186 naming Perception.h; 2.2.3 figures by the port audit; slice 1 port agreed with 1,766 of 1,766 golden rows).
- O4: PASS both seeds on the final build: 3.6 m dry flags at 03:00, x1.25 wet cobbles, x1.7 gravel, x2.1 metal deck, x0.5 crouched, slow walking and rain, 0 at noon.
- O5: PASS both seeds on the final build. Seed 1990: step.surf_wet.gait_walk -26.9 dB, step.surf_iron.gait_walk -21.8 dB, deck over wet 5.1 dB. Seed 20261207: wet -26.1 dB, iron -22.1 dB, over 4.0 dB. The map's ratio wants 4.5 dB; both gaps are at least 3 dB and within 1 dB of 4.5 dB.
- O6: machine half PASS both seeds on the final build: samples 38; darkening doorway 0.378 (11 samples), unlit street 0.299 (17), lamp 0.074 (10); doorway over lamp 0.304 (owed 0.05 or more); order holds. Judged half is owed to the fresh reviewer (no B6_AX11_VERDICTS record exists for the builder); the oracle as a whole therefore does not pass yet.
- O7: PASS both seeds on the final build for both drills: look({ surfaces: true }) 220 pieces, 0 without grime, 0 without a macro row (drawn outside the root reported: town 74, Group 260); wet() 195 lit materials drawn, 0 without a good row.

## Change by file
- data/labs.json: Noisy floors metal deck surface zone x1 59.0 to 60.5 so a walk stopped by the post at 59.3 stays on surf_iron.
- test/drivers/lab-stealth/noisyfloor.mjs: ticks 5 logic steps and rests 90 ms while the cue says hold W (30 steps and 60 ms while it says let go), so a 1.0 s footstep is still sounding when the oracle reads mix() after a tick.
- build/DECISIONS.md: B-189 appended (driver tick cadence and deck zone, with the oracle levels and gaps).
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md; build/HANDOFF.json.

## git diff --stat lane-base/look-b1...HEAD
 build/DECISIONS.md                      |   4 +
 build/HANDOFF.json                      | 190 ++++++++----------
 data/labs.json                          | 346 ++++++++++++++++++++++++++++++--
 lane/HANDOFF.md                         |  19 ++
 lane/REPORT.md                          |  18 ++
 lane/STATE.json                         |  44 ++++
 lane/TASKS.md                           |  10 +
 src/audio.js                            |   2 +-
 src/labs.js                             |  41 +++-
 src/main.js                             |  26 ++-
 src/render/effects.js                   |   2 +-
 src/render/look.js                      |   4 +
 src/stealth.js                          | 259 ++++++++++++++++++++++++
 test/drivers/lab-stealth/lib.mjs        |  48 +++++
 test/drivers/lab-stealth/lightdark.mjs  |  19 ++
 test/drivers/lab-stealth/noisyfloor.mjs |  23 +++
 16 files changed, 915 insertions(+), 140 deletions(-)
