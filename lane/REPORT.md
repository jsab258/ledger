# SC6 slice 7 report

Status: continue. Slice 7 made the wet-ground mirror reach the ground above its plane and made it sharper: the mirror lookup is now projected onto the plane through the mirrored camera (new shared uniform uReflVP, F01's own method) and the height fade stands at 1 for ground, so the hill's flags and road at Mickey's front, which gave back no reflection at all before, now reflect the street and sky; the high-quality mirror picture is drawn at full size instead of half and the rain film reads it at mirror level 0.35 instead of 1.2. C6-O3 passes both seeds with wider margins (landing 1.294 and 1.293, Quay Street 0.875, Mickey's front 0.821; slice 6: 1.291, 0.861, 0.801). The five views are not yet at F01's floor: the bright landing and Mickey's front frames still lack a visible low sun, glare and hard shadows (the spell's real afternoon sun at bearing 227.7, elevation 16.7 lies just outside the landing frame and behind the camera at Mickey's front, against F01's fixed 140, 20 sun: an advisor ruling), and the flags at Mickey's front still read pale at steep viewing angles.

## Tests (final build a9810f23626d, both seeds 1990 and 20261207)
- C6-O1 official run.mjs --only O1,O2,O5: PASS both seeds, identical. drawnLit 198, outdoor 96, listed 198; kinds default, paving, asphalt, kerbstone, paint, glass, metal.
- C6-O2 official: PASS both seeds, identical. paving dry 0.25 x 0.57 = 0.1425; asphalt 0.104 x 0.72 = 0.0749; kerbstone 0.203 x 0.57 = 0.1157.
- C6-O3 official run.mjs --only O3 (lane/o3-new.json): PASS both seeds. landing shadeShare 0.574, grey 0.4054, spell 0.5244, ratio 1.294 (1990) and 1.293 (20261207); quay_street_from_quay 0.490, 0.5168/0.5167, 0.4519, ratio 0.875; mickeys_front 0.119, 0.5906, 0.4851/0.4850, ratio 0.821; mickeys_yard 0.095 (under the 0.10 count).
- C6-O5 official: PASS both seeds, identical. landing control 0.0098, quay_street_from_quay control 0.0096; worst 0, framesOver 0 both stands.
- C6-O7 no render (test/builder/SC6/o7fast.mjs on the final build): PASS both seeds, identical: stepsToInside 1, space mickeys_office, minuteIn 995.558, coat door 1, one minute 0.8992, ten minutes 0.
- C6-O4, C6-O6: not run (O4 is 100 frames a seed, hours here; O6 needs the verifier's judge record).
- Earlier steps' tests: not rerun this slice.
- python3 harness/data_validator.py --data data: 0 failures in 292 files.

## Five views (final build a9810f23626d, 1600 by 900 JPEG under test/builder/SC6/, F01 beside)
| View | Game mean / std | F01 mean / std | Result |
|---|---|---|---|
| landing-grey | 103.6 / 38.3 | 101.7 / 45.7 | deck still flatter and duller than F01 |
| landing-bright | 132.2 / 46.4 | 108.2 / 52.9 | still reads overcast; no glare or hard shadows |
| landing-rain | 104.0 / 36.2 | 101.7 / 45.7 | sharper reflections, still a milky veil |
| mickeys_front-grey | 98.9 / 44.7 | 85.1 / 43.6 | road above the plane now reflects; flags still pale |
| mickeys_front-bright | 101.2 / 42.0 | 86.5 / 58.2 | road reflects; flags pale; shadows weak |

## Change by file (this slice)
- src/render/grime.js: GROUND_PARS gains uniform mat4 uReflVP; GROUND_REFL reads the mirror at the fragment's own point on the plane (vec4(vGp.x, uReflY + uGnd2.z, vGp.z, 1) through uReflVP, F01's method) instead of its screen pixel, and lvl is 1 for ground; SHARED gains 'uReflVP'.
- src/render/effects.js: QUAL.high refl 0.5 to 1 (mirror picture at full size); renderReflection sets U.uReflVP from reflCam.projectionMatrix and matrixWorldInverse.
- src/render/core.js: new shared uniform uReflVP.
- data/look.json: look.rain_film 7th number (film mirror level) 1.2 to 0.35, src amended.
- test/builder/SC6/game-*.jpg: five views retaken on build a9810f23626d (1600 by 900, 211 to 260 KB).
- build/DECISIONS.md: B-191 appended.
- build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md, lane/TASKS.md, lane/o3-new.json, lane/o125-new.json.

## Trials reverted
- qSky dome reflection added to wet ground under all surfaces (smooth dome sky reflection): landing-grey std fell 38.7 to 36.8, no visible gain on flags; reverted.
- Wet-ground specular boost (gDamp mixes specularColor toward look.mirror_read[3]=0.18 by 0.7): flags at Mickey's front unchanged (mean 98.4 to 99.0, std 44.3 to 45.0); reverted.
- Spell exposure 1.46 with sky gain 1.40 (compensated shade for more sun contrast): landing-bright mean 130.6 to 135.9, std 47.3 to 46.2 (no more spread); reverted. Slice 6's spell sun gain, grade contrast, sky gain and sky light share trials stay reverted.

## git diff --stat origin/lane-base/look-b1...HEAD
 build/DECISIONS.md                              |   7 +
 build/HANDOFF.json                              | 219 ++++++++----------------
 data/look.json                                  |  24 ++-
 lane/HANDOFF.md                                 |   9 +
 lane/REPORT.md                                  |  36 ++++
 lane/STATE.json                                 | 125 ++++++++++++++
 lane/TASKS.md                                   |   8 +
 lane/o125-new.json                              | 155 +++++++++++++++++
 lane/o3-new.json                                |  75 ++++++++
 src/main.js                                     |  62 +++++--
 src/render/core.js                              |   1 +
 src/render/effects.js                           |  16 +-
 src/render/grime.js                             |   8 +-
 test/builder/SC6/fable-landing-bright.jpg       | Bin 0 -> 356226 bytes
 test/builder/SC6/fable-landing-grey.jpg         | Bin 0 -> 300543 bytes
 test/builder/SC6/fable-mickeys_front-bright.jpg | Bin 0 -> 341544 bytes
 test/builder/SC6/fable-mickeys_front-grey.jpg   | Bin 0 -> 336519 bytes
 test/builder/SC6/frames.mjs                     |  31 ++++
 test/builder/SC6/game-landing-bright.jpg        | Bin 0 -> 235337 bytes
 test/builder/SC6/game-landing-grey.jpg          | Bin 0 -> 229349 bytes
 test/builder/SC6/game-landing-rain.jpg          | Bin 0 -> 210918 bytes
 test/builder/SC6/game-mickeys_front-bright.jpg  | Bin 0 -> 260040 bytes
 test/builder/SC6/game-mickeys_front-grey.jpg    | Bin 0 -> 243955 bytes
 test/builder/SC6/maskshot.mjs                   |  15 ++
 test/builder/SC6/norender.js                    |   1 +
 test/builder/SC6/o3one.mjs                      |  59 +++++++
 test/builder/SC6/o3probe.mjs                    |  24 +++
 test/builder/SC6/o7fast.mjs                     |  48 ++++++
 test/builder/SC6/probe.mjs                      |  28 +++
 test/builder/SC6/probe2.mjs                     |  26 +++
 test/builder/SC6/probe3.mjs                     |  30 ++++
 31 files changed, 827 insertions(+), 180 deletions(-)
