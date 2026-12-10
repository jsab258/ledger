# C6 oracles: Wet streets and rain

Written by the verifier opening C6 (runs hb-20261210-1449-verify, sources and mark, and hb-20261210-1514-verify, the
oracles, 10 December 2026), from STAGE-1-PROMPT heading 5 C6 (Builds 4.8 5.3.2 5.3.3 5.3.4 5.12.1 5.12.3 5.12.4; Reads
5.12.2 5.12.5 and data/light-weather.json; Proves the bright spell after rain on Quay Street; Finish; Routes H P), the
parts by part.py and harness/keyframe-rubric.json. Read-only to the builder from "C6 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked on build 24b1aa03c480 (C5 green): no wetness value from light-weather.json wet_road
(src/render/core.js holds a fixed uWet 0.8 and uRain 0.3), no wet row on any material (only the ground patch darkens by
0.38 x wet and mirrors through tRefl), no puddle mask or ladder from wet_street_table, no sheltered boxes or dry mask,
rain streaks by preset counts (1,200, 2,600, 4,200, not 9,000 x density) with no share by rain_level and no removal
under cover, no bright spell in the look. None of C6's capabilities is made.

Run: `node test/oracles/C6/run.mjs DIST [--out RESULT.json] [--only O1,O3]`. Two seeds, 1990 and 20261207, on the stepped
clock (60 logic steps a real second, 120 a game minute). Every oracle reaches play as A4a does (New game by Enter, the
ferry shot ended by Escape, control); O7 then walks by the frozen S01 driver (test/drivers/S01/walk.mjs). Fixed cameras
are A4a's stands (test/oracles/A4a/s01-places.json) through the harness's view(); O4 places its own round each sheltered
box. Routes H and P are the verifier's at check 3 (LEDGER_ROUTE), applied to O7's walk through C5's routedDoor
(harness/perturb.mjs; H stays by day inside S01's afternoon); the other oracles stand at fixed cameras and set the
weather themselves, where neither route changes what is read.

## What the game owes these oracles

- `window.LEDGER.wet()` with no argument returns the wet state as plain data:
  `{ weather, wetness, puddles, rainLevel, brightSpell, coat, materials, sheltered }`. weather is a light-weather.json
  weather profile id (dry_overcast, drizzle, rain); wetness the street's one wetness value (wet_road, 0 to 1); puddles
  the puddle level (wet_road.puddles, 0 to 1); rainLevel the weather's rain_level now applied; brightSpell true while a
  bright spell is lit; coat Frank's coat wetness (0 to 1); materials one entry per lit material the scene draws:
  `{ uuid, name, kind, outdoor, wetRow, wetness }`, uuid the three.js material's uuid, kind one of asphalt, paving,
  kerbstone, glass, metal, paint, default (5.12.1's rows and LEDGER's materials), outdoor true for a material drawn in
  the town (false for a room's own materials), wetRow 5.12.1's four numbers [darkening, roughness multiplier, vertical
  wetness, beads] (null only where outdoor is false), wetness the wetness the patch applies to it now (0 indoors);
  sheltered the sheltered boxes in map frame, `{ id, kind, min: [x, y, z], max: [x, y, z] }` (5.12.1: every awning,
  blind, canopy, porch, bay roof, deep doorway recess and car underside, and the roofed shelters of data/map.json).
- `window.LEDGER.wet(opts)` is a look switch, applied from the next drawn frame, never saved, returning the state:
  `weather`, `wetness`, `puddles` and `brightSpell` set those values (brightSpell true lights a spell as
  light-weather.json bright_spell draws one, by day); `coat` sets Frank's coat wetness (a test switch: from then on it
  wets and dries by the game's own rates); `view: 'wetness'` draws each pixel's applied wetness (after the shelter mask,
  the puddle ladder and the indoor rule) as an untoned grey, the pixel's red value / 255 the wetness, with the post chain
  bypassed; `view: 'sunlit'` draws white where the spell's sun reaches the surface directly and black where it does not;
  `view: null` the picture.
- `window.LEDGER.scene` is the scene the world is drawn from and `window.LEDGER.THREE` the three.js module (O1 walks the
  scene and both O1 and O5 plant a probe in it, placed through the scene's own transform; on build 24b1aa03c480 the scene
  sits at world z minus 3,000 with the map town moved back, which the probe allows for).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | at A4a's four outdoor stands and the game's camera: every lit material drawn (walked by the oracle) listed by uuid in wet().materials, outdoor agreeing with the oracle's (mesh centre inside map.json's footprint, 20 m margin); every outdoor one with a wet row of four numbers in range; asphalt, paving and kerbstone among them; glass rows 0, 1, 0, 0 | C6 Finish "every lit outdoor material has a wet row"; 5.12.1 Standard and S line (material audit) |
| O2 | at wet({weather: 'rain', wetness: 1}): each outdoor asphalt, paving and kerbstone material's wet factor (1 - darkening) equal to wet_street_table's rain row (0.72, 0.57, 0.57) within 0.01; the dry albedo measured by the oracle from the material's colour and colour map, times the factor: asphalt 0.07 to 0.08, paving 0.13 to 0.22 | C6 Finish; 5.3.2 prior research; 5.12.1 (darkening 0.28 and 0.43); light-weather.json wet_street_rain |
| O3 | at the four outdoor stands after rain: the shaded pixels (the game's sunlit view under 128) in the bright spell at least 0.8 of the same pixels on the grey day, after 270 steps each; at least two stands with 10% shade a seed; some sunlit pixel somewhere | C6 Finish "the shaded street keeps 0.8 of the grey day's luminance"; 5.12.2 step 2 |
| O4 | (amended 10 Dec, flag B-135) full rain: sheltered boxes hold the roofed map shelters (shelter_landing, shelter_bus_qs); 100 frames a seed shared among cameras 1 m up, each waiting 270 steps after it is placed: cameras 4 m off each side whose eye is not over map.json's water read floor points 0.3 m inside the edge (at most 0.12 x wetness + 0.03 in the wetness view) and a strip of control ground 1 to 3 m out on their own side, not over water (at least 0.8 x wetness on the mean; streaks seen there in more than 0.2% of readings); cameras 0.2 m off each side, not over water, read the inside points' streaks (a point 0.06 over its lowest from that camera, at most 0.2%; 5.12.4's drops fade in from 0.7 m, so no open-air drop is drawn in front of them). The streak half inside is a guard only: it did not separate on a planted fault (below) | C6 Finish "nothing wet over 0.3 m under an awning"; 5.12.1 Dry under awnings and S line; 5.12.4 (drops removed under cover; S line) |
| O5 | full rain and puddles, at the landing and Quay Street from the quay: the oracle's magenta probe laid on the road seen in at least 0.5% of the picture; sunk with its top 0.4 m under the ground, in no more than 0.02% of the picture on any of 25 frames a stand | C6 Finish "nothing under the ground in a reflection"; 5.12.3 (mirror below the road plane, oblique clipping; S line 50 frames) |
| O6 | the bright spell after rain at A4a's five stands and the game's camera: the four machine screens and the count; the judge's record (C6_VERDICTS) accepted by harness/keyframe_rubric.py, the judge adding 5.12.3's standard and the spell's (low sun on wet ground and brick, glare as glare, the street mirroring sky and buildings) beside the Hook sheet | C6 Proves; Finish (the rubric); 5.12.1 and 5.12.3 H lines; 5.3.3; BUILD-METHOD 4.12 |
| O7 | the S01 walk to Mickey's door, wet({weather: 'rain', coat: 1}), the use key: coat above 0.85 one game minute (by LEDGER.G.t) after he is inside, at most 0.01 after ten; every indoor material's wetness 0 at both | 5.12.1 Dry under awnings (people carry wetness in, 0.1 a game minute) and its S line |

O6's judged half: at verification the verifier looks at every picture in C6_KEYFRAMES (default
build/artifacts/keyframes/C6), writes the record in harness/keyframe_rubric.py's shape and runs O6 with it. Without a
record O6 fails as "judge owed". A machine fail stands; a judge may only add fails.

Not made an oracle, with the reason: the plan's O8 (C5's O1 and O4 again under rain) is dropped, since check 4 runs
every earlier step's oracles on C6's build anyway and C5-O4's near-black screen reads the picture whatever the weather;
the puddle cover at levels 0, 0.35 and 1.0 (5.12.3 S line) and the streak count and share by weather (5.12.4 S line)
are logs, not pass lines, and are read at the audit from the game's own log; ripples, splashes, drips and the lamp
backlight on rain at night are judged with C7's night view (Routes N there).

## Calibration (hb-20261210-1514-verify)

On stage-1-build's head (build 24b1aa03c480) every oracle is red on both seeds, each first on the missing read. To show
each red comes from the capability and not from the read alone, each was run on scratch copies of that build outside
the repository with a planted wet() appended (good and faulted), as the table below records; measured values beside
each threshold. See the audit line in build/DECISIONS.md.

| Id | On the head (build 24b1aa03c480), both seeds | Scratch copy, planted wet() sound | Planted faults (each failed by this oracle alone) | Measured beside the threshold |
|---|---|---|---|---|
| O1 | red: no wet() read; the oracle's walk finds 247 lit materials drawn, 145 outdoor | passes all but "no outdoor material of kind kerbstone drawn": the head draws its kerbs inside the town's merged batches, with no material of their own (the capability) | an outdoor paving material dropped from the list; one outdoor row null | probe in LEDGER.scene seen in 12.9% of the landing picture (threshold 0.5%) |
| O2 | red: no wet() read | with the asphalt and flag colours lifted to a dry 0.104 and 0.300: passes, wet 0.075 and 0.171 | asphalt darkening 0.45 (the note's row): factor 0.55 against 0.72 | the head's own textures: asphalt dry 0.0208 (wet 0.0150 against 0.07 to 0.08), flags dry 0.1025 (wet 0.0584 against 0.13 to 0.22): too dark by about five and two times, a real red (5.3.2 calibrated reflectances) |
| O3 | red: no wet() read | not plantable: the sunlit view and the spell are drawn by the game; checked at the first verification against the game's own views | owed to the first verification (adaptation unclamped toward the sun; no sun mask) | 270 steps settle (C5-O3's figure) |
| O4 | red: no wet() read | the planted wet() draws no wetness view, so the control half fails as it should ("the wetness view reads 0.169 on the open street, under 0.8"), and every inside point reads the picture (2,812 readings over 0.15): the wet half's reading is caught when the view is missing | the streak half did not separate on the head: streaks inside the boxes in 0.02% and 0.10% of readings against 2.4% and 2.2% outside (the head's rain is not removed under cover, but the shelters' glass sides dim it below the 0.06 lift): kept as written, a guard, to be judged with the game's own view at the first verification | frames 104 a seed, 8 cameras, boxes landing and bus_qs |
| O5 | red: no wet() read | passes: the head's reflection already shows nothing of the sunk probe in 25 frames at either stand (worst 0%); kept as a regression guard | the mirror with no clip plane not plantable on a scratch copy without the game's mirror code; the probe and its reading are calibrated by the control | control 12.9% at the landing, 6.9% at Quay Street (threshold 0.5%); with no wait for a fresh frame a stale shot showed the control's slab in a sunk frame (5.25%), mended by c6lib fresh() |
| O6 | red: no wet() read; judge owed | as C5-O6 (the same capture and checker) | as C5-O6 | as C5-O6 |
| O7 | red: no wet() read | passes: coat 0.90 one game minute in, 0 after ten | coat dry at once (0 at one minute); coat never dries (1 at ten) | one game minute read by LEDGER.G.t: with 120 steps taken for a minute the planted coat read 0.456 at "ten", since the room's clock does not run 120 steps a minute; mended to the game's own minute |

## O4 amended, 10 December 2026 (hb-20261210-1700-verify, the builder's flag B-135 of C6 slice 1)

The flag was right in its three parts, checked against 5.12.1's S line ("no wet pixel more than 0.3 m inside the mask's
edge") and 5.12.4's ("no streak inside the mask"), neither of which asks what the opening's views read. On build
8958e36285e4 (stage-1-wip/C6 74a6d5f4e), both seeds, the oracle as opened read: 75 inside readings over the line, all from
the south camera, which stood over the harbour and saw the quay's wall in front of the floor; a control mean of 0.500
(one control point over the water, one behind the shelter's panels); inside streaks 0.37% from drops falling in the
open between camera and shelter. Two more faults found while mending: an unsettled eye after each camera move stepped
six inside points down after ten frames (read as 3.3% streaks); one control point a camera reads too few to see rain.

Mends: no camera whose eye is over map.json's water; control points a strip on the camera's own side, none over water;
inside streaks read from cameras 0.2 m off each side, where 5.12.4's near fade (drops fade in from 0.7 to 2.6 m) draws no
open-air drop in front; 270 steps' settle after each camera move (C5-O3's figure). Thresholds unchanged.

Calibration on build 8958e36285e4, both seeds: sound, the one miss left is the builder's own (no box holds shelter_bus_qs);
wet readings over the line 0, control wetness 0.859 (threshold 0.8), control streaks 0.81% and 0.61% (above 0.2%), inside
streaks 0 and 0. Planted share 1 under cover (data look.wet_shelter_share 1, build 976107696d6e): failed, 7,480 wet readings
over the line a seed. Planted rain kept under cover (the streak shader's cover term removed, build d694f898d1c8): not
caught, inside streaks 0 and 0.02% (the landing shelter is small, and drops inside it lie within 2.6 m of every camera that
can see its floor, so they draw faint and under the 0.06 lift; a camera under the roof sees none inside 0.7 m). The streak
half is kept as a guard, as at the opening; 5.12.4's own S line ("streak count and share logged by weather") is the better
reading and is owed to the next verification of C6, by the game's logged count under cover if the build gives one.


## O4 amended again, 10 December 2026 (hb-20261210-1951-verify, the builder's flag B-139 of C6 slice 2)

The flag was right in two of its three parts and is refused in the third, checked against 5.12.1's S line ("no wet pixel
more than 0.3 m inside the mask's edge"), which asks about the floor under the roof, not a level plane.

Accepted, level floor: the bus shelter of Quay Street stands on a pavement that rises about 0.28 m under its 3.3 m roof.
Points laid on one level plane at the box's lowest height lie under the real ground, and the ray from a camera to such a
point meets open pavement uphill of it. Mend: each inside point stands on the first solid surface a ray straight down from
5 cm under the roof meets in LEDGER.scene, the box's own pieces left out; each control point on the first surface under a
ray from 3 m over the roof; each outside camera 1.0 m over the ground under its eye, the 0.2 m cameras and every look point
over the box's centre floor. A point no ray finds keeps the plane and is counted (measured.floorMissed); over a quarter
missed is a miss.
Accepted, camera in a building: the west camera of shelter_bus_qs (111.1, 34.5) stands inside a built plot (Peart's) and
read 168 of the 392 wet readings through its walls. Mend: a camera whose eye is inside a built plot of data/map.json (not
the shelter's own) is not used, and no control point inside one is read.
Refused, the control streak threshold ("more than 0.2%"): it is the oracle's own check that the rain is drawn and seen on
the open street, and it is kept. On slice 1's build 8958e36285e4, by the builder's own probe in its level mode, seed 1990,
the landing shelter's east camera saw streaks in 40 of 1,785 control readings (2.2%; 0.81% and 0.61% over all cameras at
the 17:42 amendment); on slice 2's final build c172c125df69, the same probe and cameras, 0 of 833, and the amended O4 reads
0.08% on both seeds (the builder reported 0.16% and 0.21% on build 35a6f7e41004). The rain is drawn in both (wet().streaks
about 5,900 of 9,000 after 300 steps, share 0.65 against 0.71) but is no longer seen to move between the oracle's frames.
Slice 2 changed src/clock.js and how a look switch reaches the next drawn frame on the stepped clock (B-140); the drop is
the build's to find, not the oracle's to lower.

Calibration on build c172c125df69 (stage-1-wip/C6 938857b1c), both seeds: floor points 149, none missed; wet readings over
the line 0 and 0; control wetness 0.881 (threshold 0.8); inside streaks 0 and 0; control streaks 0.08% and 0.08% (above
0.2% wanted): red on the rain alone. Cameras 14 a seed, the landing's over-water one and the bus shelter's west one not
used.
Planted share 1 under cover (data look.wet_shelter_share 1, build ba05230222b9): failed, 7,032 wet readings over the line
a seed, floor points all found. The other planted faults were not rerun at this amendment.
