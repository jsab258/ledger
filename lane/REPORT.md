# SB6 slice 3 report: B6 Sight and sound

Final build 99462ba9a688 (rebuilt from this tree with `node build.mjs --out /home/claude/dist-SB6`; same id as slice 2). Slice 3 changed no game code, data or drivers; it finished the verification on the final build. Whole-drill runs were made with the oracle's own b6lib.mjs playDrill and judges in parallel workers because software rendering is slow; O3 and O4 were run with test/oracles/B6/run.mjs itself.

## Tests on both seeds

- O1: PASS on the final build. Keys, both drills, both seeds (fresh in slice 3: Light and dark 2,336 steps both seeds, Noisy floors 2,526 steps both seeds; keyboard only; Labs and Stealth yard panels seen; Frank in control at start; done panel seen; 0 faults, no page errors). Light and dark route R, both seeds, fresh in slice 3: seed 1990 steps 2,666, mark 619, saved and restored, applied complete true, 0 faults, done panel seen; seed 20261207 steps 2,336, mark 1,709, saved and restored, applied complete true, 0 faults, done panel seen. Route P, both drills, both seeds and Noisy floors route R, both seeds: PASS in slice 2 on the same build 99462ba9a688 (pad only, applied complete true; no code or data changed since).
- O2: PASS both seeds on the final build (fresh in slice 3, 2,000 runs a scene plus 500-run reaction-0 control). Seed 1990 out shares: doorway 99.0, unlit street 85.0, lamp 16.3, day 6.9, metal deck 22.4 per cent (gaps -0.8, -1.8, -2.4, +0.5, -2.8 points; window -10 to +5). Seed 20261207: 99.6, 85.3, 16.3, 6.0, 23.7 per cent (gaps -0.2, -1.5, -2.4, -0.4, -1.5). Endings add to 2,000; 200 runs twice on one seed give the same endings; steps above 525 a run out; bot reaches equal the map's at the scene's hour; reactions 16,745 events mean 0.250 s least 0.200 s (seed 1990) and 16,557 events mean 0.250 s least 0.200 s (seed 20261207); reaction source logged; controls 500 runs logged at reaction 0.
- O3: PASS both seeds on the final build via run.mjs --only O3,O4 (decision-line branch, B-186 naming Perception.h; 2.2.3 figures judged by the port audit at green).
- O4: PASS both seeds on the final build via run.mjs --only O3,O4: 3.6 m dry flags at 03:00, x1.25 wet cobbles, x1.7 gravel, x2.1 metal deck, x0.5 crouched, slow walking and rain, 0 at noon.
- O5: PASS both seeds on the final build (fresh key runs slice 3). Seed 1990: step.surf_wet.gait_walk -26.0 dB, step.surf_iron.gait_walk -21.5 dB, deck over wet 4.5 dB. Seed 20261207: wet -26.3 dB, iron -22.0 dB, over 4.3 dB. The map's ratio wants 4.5 dB; both gaps are at least 3 dB and within 1 dB of 4.5 dB.
- O6: machine half PASS both seeds on the final build (fresh key runs slice 3): samples 38; corner darkening doorway 0.378 (11 samples), unlit street 0.299 (17), lamp 0.074 (10); doorway over lamp 0.304 (owed 0.05 or more); order holds. Judged half: the frames capture ran clean on both seeds (3 frames each: doorway 0.12, unlit street 0.25, lamp 0.7, each through protanopia, deuteranopia and tritanopia, with build 99462ba9a688 and picture SHA-256 in frames.json); the oracle reports "judge owed: no fresh reviewer record (B6_AX11_VERDICTS)" until the fresh reviewer supplies the blind judge's record at verification. The builder cannot write that record.
- O7: PASS both seeds, both drills, on the final build (fresh key runs slice 3): look({ surfaces: true }) 220 pieces, 0 without grime, 0 without a macro row (drawn outside the root reported: town 74, Group 260); wet() 195 lit materials drawn, 0 without a good row.

## Change by file

No source, data or driver changes in slice 3.
- build/HANDOFF.json: slice 3 hand-off (status ready to verify; O6 judged half owed to the fresh reviewer).
- lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md: slice 3 records.

## git diff --stat lane-base/look-b1...HEAD (origin/lane-base/look-b1...HEAD)
```
 build/DECISIONS.md                      |   4 +
 build/HANDOFF.json                      | 190 ++++++++----------
 data/labs.json                          | 346 ++++++++++++++++++++++++++++++--
 lane/HANDOFF.md                         |  23 +++
 lane/REPORT.md                          |  40 ++++
 lane/STATE.json                         |  71 +++++++
 lane/TASKS.md                           |   8 +
 src/audio.js                            |   2 +-
 src/labs.js                             |  41 +++-
 src/main.js                             |  26 ++-
 src/render/effects.js                   |   2 +-
 src/render/look.js                      |   4 +
 src/stealth.js                          | 259 ++++++++++++++++++++++++
 test/drivers/lab-stealth/lib.mjs        |  48 +++++
 test/drivers/lab-stealth/lightdark.mjs  |  19 ++
 test/drivers/lab-stealth/noisyfloor.mjs |  23 +++
 16 files changed, 968 insertions(+), 138 deletions(-)
```
