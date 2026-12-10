# C5 oracles: The grade and the light

Written by the verifier opening C5 (run hb-20261210-0246-verify, 10 December 2026), from STAGE-1-PROMPT heading 5 C5
(Builds 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 AX-11; Reads 5.11.1 5.11.2, 5.3.2 and 2.1.4 for their standards only,
data/light-weather.json; Proves the grey-day view on Quay Street; Finish; Routes H P), the parts by part.py, FINISH-1.md
and harness/keyframe-rubric.json. Read-only to the builder from "C5 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the build has no eye adaptation, no exposure pin from light-weather.json (src/render/
effects.js sets renderer.toneMappingExposure to 0.92 to 1.08 by night share and 1.05 indoors, with three.js's ACES tone
mapping on), no grade read from colour_grade, world lettering drawn in faces that are neither listed nor loaded (the
canvas falls back to system faces), and a procedural cloud deck in the sky shader (5.12.9's list). None of C5's
capabilities is made.

Run: `node test/oracles/C5/run.mjs DIST [--out RESULT.json] [--only O1,O3]`. Two seeds, 1990 and 20261207, on the stepped
clock (60 logic steps a real second). O1, O2 and O6 reach play as A4a does (New game by Enter, the ferry shot ended by
Escape, control); O3, O4 and O8 walk by the frozen S01 driver (test/drivers/S01/walk.mjs) to Mickey's door and go in by
the use key, as A5's driver does. S01's afternoon is day (control at game minute 936, 15:36 on 15 October 1990).
Routes H and P are the verifier's at check 3, applied by harness/perturb.mjs (H: another hour in the story's window,
so the oracles read whatever state the hour gives and O1's "day" holds only by day; P: pad for keys under the walk).

## What the game owes these oracles

- `window.LEDGER.look()` with no argument returns the look's state as plain data:
  `{ state, indoor, adaptation, pin, sunElevationDeg, grade: { white_balance_K, contrast, saturation, lift_rgb,
  gamma_rgb, gain_rgb }, toneMap: { agx }, rendererToneMapping }`. state is light-weather.json's state id less
  "state_" (day, dusk, night, small_hours, dawn); indoor true when the camera's space is a room; adaptation the eye
  adaptation factor now applied (5.12.2 step 2: outdoors 0.6 to 1.0, indoors 0.6 to 2.0); pin the exposure pin now;
  sunElevationDeg the sun's centre elevation the pin is keyed by; grade the colour grade now applied; toneMap.agx the
  AgX share of the tone map; rendererToneMapping "none" when the renderer's own tone mapping is off.
- `window.LEDGER.look({ adaptation: false })` applies the pin alone from the next drawn frame, with no logic step and no
  other change; `look({ adaptation: true })` puts adaptation back. Both return the state. A look switch, not a game
  state: it is never saved.
- Adaptation advances with the game's step clock (the logic step's time, 60 a second on the stepped clock), not the
  browser's frame time, so that a frame drawn twice with no step between is the same frame and two runs on one seed
  read the same (A1's determinism). The time constant is 1.5 s of step time.
- World lettering: every face used to draw text on a texture canvas is a font face the page loads from the game's own
  folder, listed in data/letters-and-print.json `world_faces` as `{ family, photo, photo_date, licence, src }` (photo:
  the dated photograph it is taken from; photo_date 1990 or before; licence "OFL 1.1", or "Apache 2.0" for Special Elite
  alone, the licence allowlist's items 7 and 14), with the OFL text shipped in the game's folder.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | by day, at A4a's four outdoor stands and every 40 ticks of a 600-tick walk: the picture's mean display luminance with adaptation on at most the same frame's at the pin alone plus 0.004; indoor false; adaptation in 0.6 to 1.0 | C5 Finish "by day the street's mean luminance with adaptation on is never above the same frame at the pin alone"; 5.12.2 S line and step 2 (outdoor clamp) |
| O2 | at the start of play and 1,200 ticks on: pin within 2% of light-weather.json elevation_keys.curves.exposure_pin at the read elevation (log interpolation); state a light-weather.json state, day here; grade equal to colour_grade.by_state[state] (six fields); tone map 0.25 AgX; the renderer's tone mapping off | 5.12.2 steps 2, 3 and 4 and its first line; 5.4.3 (one grade, the same numbers); C5 Reads data/light-weather.json |
| O3 | the use key at Mickey's door: indoor true within 240 ticks; from then, adaptation's final value (600 ticks) in 0.6 to 2.0, and at 270 ticks (4.5 s) within 5% of the step to it; the picture's mean at 270 ticks within 0.01 of its value at 600 | C5 Finish "street to shop (Mickey's front office) settles within 4.5 s"; 5.12.2 S line (three time constants) and step 2 |
| O4 (regression guard) | near-black share at or under 0.9 at A4a's five stands, every 60 steps of the S01 walk from New game (the ferry shot included) and every 30 of 300 ticks inside the office | C5 Finish "no black frame in any S01 place"; keyframe-rubric thresholds; A4a-O4 |
| O5 | every face drawn on a texture canvas in 600 ticks of play listed in world_faces (standing in for a 1990 letter of 4-SIGNAGE-AND-WEAR.md A2 and among its fonts; a dated photograph 1986 to 1992 named, or owed and listed as owed art; allowlisted licence), loaded by the page, fetched from the game's own folder; the OFL text shipped (amended 10 Dec 2026, flag B-109; the row rule in o5-faces-rule.mjs) | C5 Finish "period lettering"; 5.12.9 item 12; 5.12.5 Labels; 4-SIGNAGE-AND-WEAR.md A2; licence allowlist items 7 and 14 |
| O6 | keyframes at A4a's five stands and the game's camera by day: four machine screens and the count; the judge's record (C5_VERDICTS) accepted by harness/keyframe_rubric.py, the judge adding 5.12.2's grey-day line beside the Hook sheet | C5 Finish "the rubric"; Proves "the grey-day view on Quay Street"; 5.12.2 Standard and H line; 5.10; BUILD-METHOD 4.12 |
| O7 | no line of src/ names a part on 5.12.9's list (lens dirt, anamorphic streak, flare ghosts, a cloud deck, thunder, a weapon camera) | 5.12.9 Standard and S line |
| O8 | 40 frames with cues (20 a seed) over the S01 walk and into the office, each through Machado 2009 protanopia, deuteranopia and tritanopia at severity 1 in linear RGB; none flat or near black; a fresh reviewer's record (C5_AX11_VERDICTS) names every cue's meaning, readable | AX-11 Standard and Test; C5 Finish ("AX-11's pass covers the cues built by now") |

O6's and O8's judged halves: at verification the verifier looks at every picture in C5_KEYFRAMES (default
build/artifacts/keyframes/C5) and has a fresh reviewer name the cues in C5_AX11 (default build/artifacts/ax11/C5), each
record in its shape, and runs the oracle with it. Without a record each fails as "judge owed". A machine fail stands;
a judge may only add fails.

O7 is a screen, not the reading: a renamed comment would pass it. At the audit the verifier reads the look code (src/
render/effects.js, src/render/extras.js, src/light.js) against the whole of 5.12.9's list, the sky shader first.

Not checked here, and why: the night lines of 5.12.2 (near-black share at most 0.45, the 5 m disc over 0.05) are C7's;
the bright spell's 0.8 of the grey day and the wet rows (5.12.5 S line at wetness 1) are C6's; AX-11's light cue is
judged at B6, the cab at B2, C1 to C4's cues at C4; grime and lettering on what the cab, C1 and C1b add at C1b; grime
over the labs at B9 (C5's Finish, which places them). 5.12.5's grime script ("a script lists any building piece or prop
without vertex grime or a macro row") is in Builds but not in C5's Finish; its tiling and grime are the judge's in O6.

## Red at the opening, and calibration (10 Dec, hb-20261210-0246-verify)

See the measured values below, taken on stage-1-build's head (build 57f40ab2b0b3) with the ready-made start, both
seeds, and on scratch builds of the same source outside the repository with a planted look() (a stand-in adaptation
on the step clock, outdoors target 1.0 or a planted 1.5, time constant 1.5 s or a planted 3 s, grade saturation 0.8 or
a planted 0.9).

Measured, stage-1-build's head (build 57f40ab2b0b3), seeds 1990 and 20261207, all eight red:
- O1, O2, O3 red on both seeds: "the game has no look() read". The capability itself: there is no adaptation to switch
  or read, no pin and no grade from the data.
- O4 passes on both seeds (153 pictures a seed; worst near-black share 0.2792 and 0.2774 against 0.9; the stands
  0.0092, 0.0243, 0.1953, 0.1465, 0.0301): kept as a regression guard, as the Finish line asks that the new look keep it.
- O5 red on both seeds: data/letters-and-print.json has no world_faces; seven faces asked for on texture canvases
  (Oswald, Alfa Slab One, Fredoka, Playfair Display, Yellowtail, Courier Prime, Georgia) and none loaded by the page,
  so the system's fallback faces draw every sign.
- O6 red: no look() read; the machine screens pass on all twelve keyframes (near black 0.009 to 0.196, spread 36 to
  55); the judge's record is owed at verification.
- O7 red: src/render/effects.js lines 113 and 114, the sky shader's two noise-driven cloud layers ("the high deck",
  "low scud"), a procedural cloud deck on 5.12.9's list; and src/design_notes_text.js line 58 ("two cloud decks").
- O8: 40 frames with cues kept (20 a seed: the dustbin lid's and Mickey's door prompts on the walk, then the office's
  way-out and Sheila's prompts), every simulated picture readable by the machine screens; red only for the fresh
  reviewer's record. Few cues exist by C5, so most frames are the office's prompts; that is AX-11's pass "on the cues
  built by now". The reviewer is a fresh session that has not seen the normal pictures first (the two-hourly review,
  or a verifier reading the simulated pictures before the normal ones).

Calibration, each red from the missing capability (scratch builds outside the repository from the same source, a
planted look() and a stand-in adaptation on the step clock):
- O1: planted good (outdoors 1.0) passes on both seeds, the largest lift of a pair 0.00089 and 0.00114; planted bad
  (outdoors target 1.5) fails on both, by the clamp read and by the picture (lifts 0.0127 and 0.0708). Two pictures of
  one frame on the head differ by at most 0.00422, so TOL is 0.008 (mended from 0.004). Mended too: the switch is now
  followed by one step before each picture, since on the stepped clock the page draws only after a step and three
  pictures with no step between were one frame (a planted lift went unseen in that form).
- O2: planted good passes on both seeds; a planted day saturation 0.9 fails on all four reads. pinAt checked against
  the curve: 4.000 at 12 and 6 degrees, 3.688 at 4.5, 2.244 at 0, 1.000 at -3, 0.497 at -7.5, 0.400 at -20.
- O3: planted 1.5 s passes on both seeds (residual at 4.5 s 3.4% and 2.4% of the step from the street); planted 3 s
  fails on both (14.8% and 11.9%). Mended from 5% of the step from the value at the flip, which sat on the edge of
  e to the minus 3 (a planted 1.5 s read 6.6% and 5.0%): now 6% of the step from the street's value. The office
  pictures at 270 and 600 ticks differed by 0.0009 to 0.0048 on the planted builds, under SETTLE_TOL 0.01.
- O5: read on planted page words only (the real head's seven unlisted, unloaded faces are its red).
- O7: its two planted lines were not run as files; its patterns found the head's real cloud deck, which is the red.

Amendment, 10 Dec 2026 (hb-20261210-0644-verify, the builder's flag B-109): O5's row rule moved to o5-faces-rule.mjs. A face's period basis is the research's dated letter row (4-SIGNAGE-AND-WEAR.md A2: the 1990 letter it stands in for, and the face among that letter's fonts); the per-face dated photograph is named (1986 to 1992, the research's window for signs) or owed, and an owed one is listed as owed art, not a fail. Calibrated on stage-1-wip/C5's five world_faces rows (1e337870c): all pass, five photographs owed. Planted faults fail: Oswald under the slab letter, a row with neither photo nor photo_owed, a photo dated 1985, a letter the research does not name, Courier Prime as Apache 2.0; a named photograph dated 25 August 1990 passes. The page half (faces used, loaded, served from the game's folder, OFL text shipped) is unchanged.

Amendment, 10 Dec 2026 (hb-20261210-1350-verify, at check 3): the second route had no hook in these oracles (A4 to A6 have LEDGER_ROUTE). c5lib.mjs routedDoor() now hands the frozen S01 walk of O3 and O4 a door driven by harness/perturb.mjs when LEDGER_ROUTE is H, P or pick (H or P by seed), the driver untold; unset, the door is the game's own and nothing else changes (both oracles passed unchanged with it unset on build 24b1aa03c480, both seeds). H's window is S01's afternoon to the lamps on in drizzle (light-weather.json days day_1990-10-15, 18:05, minute 1085). Seen working: P applied whole (complete, every key sent as its pad press) on both seeds; H refused with a RouteError before the driver's first press, because the walk starts at the title, where the clock reads minute 1053 before New game sets 15:36 (the harness's rule: not valid for that run, picked again, never against the game).
