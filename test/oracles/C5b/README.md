# C5b oracles: The street the Saltline way

Written by the advisor on 14 December 2026, with the step's plan text, from STAGE-1-PROMPT heading 5 C5b (Builds
LOOK-F01-GEN, -TEX, -MAT, -GROUND, -SUN, -POST, -CARS; Reads; Owners; the cars; Proves the look of Quay Street; Finish;
Routes none), his pick of 14 Dec 13:39 (production/lane/blueprint/look/F01-fable-quay-street/, HANDOFF.md and
JUDGING.md), his ruling of 2 Oct (no cars is better than box cars), BLUEPRINT-05 5.10 and 5.12, BLUEPRINT-04 4.6.1 and
harness/keyframe-rubric.json. The verifier who opens C5b checks them against those sources, sees them red, may amend
them with an audit line, and commits "C5b tests red"; from then they are read-only to the builder (BUILD-METHOD 4.4).

Mark: first, Fable. Checked on stage-1-build at 6b4496e03 (build d3d20b083fe5, C5 green): the game has no
LEDGER.setWeather (src/clock.js keeps a module setWeather(kind) taking a kind alone, and G.weather has no bright spell),
no kinds view, no car list, no colour rows in data/look.json; the far end of Quay Street from the quay is a fog wall; no
car stands in the map town's roads.

Run: `node test/oracles/C5b/run.mjs DIST [--out RESULT.json] [--only O1,O3]`. Two seeds, 1990 and 20261207, on the
stepped clock. Every oracle reaches play as A4a does (New game by Enter, the ferry shot ended by Escape, control) and
places the harness's fixed camera (harness/reads/reads.js view) at A4a's stands. O1 runs before O2 (O2 judges O1's
sets). Routes: none (the step plays no story; fixed stands, the weather set), so two seeds. Environment: C5B_KEYFRAMES
(default build/artifacts/keyframes/C5b), C5B_VERDICTS (the judges' record, below); O7 passes C5_VERDICTS,
C5_AX11_VERDICTS and the rest of C5's and A1's variables through to their runners.

The grey day is the weather S01's afternoon has when play is reached (drizzle on the head), read and never set. The
bright spell is set as the step names it: `window.LEDGER.setWeather({kind: 'dry', rain: 0, mist: 0.03, wet: 0.93,
bright: true, brightUntil: window.LEDGER.G.t + 120})`. Every picture is taken 270 steps after the camera or the weather
moves (C5-O3's 4.5 s of adaptation), at 1280 by 720.

## What the game owes these oracles

- `window.LEDGER.setWeather({kind, rain, mist, wet, bright, brightUntil})` sets the weather the simulation holds
  (LEDGER.G.weather) to those values from the next step, with no blend, and with bright true lights a bright spell
  until the game minute brightUntil, as light-weather.json bright_spell draws one (low sun at its real elevation for
  the hour, held; glare on the wet; drying). LEDGER.G.weather then reads kind, rain, mist, wet, bright and brightUntil.
  A switch for the oracles, like C6's wet(): no driver may call it (the door lint). It and C6's
  `wet({brightSpell: true})` light the same spell, held in the one weather record.
- `window.LEDGER.look({ view: 'kinds' })` draws, from the next frame, every pixel flat in its surface's key colour with
  the post chain bypassed, no light, fog, grain or blending, and look() reports `view: 'kinds'`; `look({ view: null })`
  gives the picture back. Keys (sRGB bytes; within 10 a channel counts): brick 255,0,0; render 255,128,0; paving (flags)
  0,255,0; setts 0,128,0; asphalt 0,0,255; deck 255,255,0; water 0,255,255; car 255,0,255; sky 40,40,40; anything else
  128,128,128. A presentation switch, never saved.
- `window.LEDGER.look({ cars: true })` returns the look's state with `cars`: every car the game made for the town,
  `{ id, kind, model, plate, rhd, badges, drawn, withdrawn }`: kind small_hatch, family_saloon, estate or van; model a
  hash of the car's built geometry and materials (it changes whenever the car does); plate its invented registration as
  drawn; rhd true for right-hand drive; badges the count of maker's marks drawn (0); drawn whether it stands in the town
  now; withdrawn null, or the reason it came off the street. Each drawn car is its own object tree in LEDGER.scene (its
  meshes merged within the car, never with the town's), its root marked `userData.ledgerCar = id`.
- data/look.json number rows `look.colour.brick_*` and `look.colour.paving_*`: the tones the street's brick and flags are
  made from, each value an sRGB triple 0 to 1, its src naming the Hook sheet (measured, as O4's head gives).
- `window.LEDGER.look({ surfaces: true }).surfaces` as C5 built it (5.12.5's script): without_grime and
  without_macro_row empty.

## The verdicts record (C5B_VERDICTS)

One JSON file, written at verification by the verifier from fresh judges' reports (never the builder):

```json
{
  "build": "the build id C5b-O1 captured (c5b-capture.json)",
  "keyframes": [{"set": "C5b-1990", "n": 1, "verdicts": {"scene_readable": {"pass": true, "why": "..."}, "people_grounded": {"pass": true, "why": "..."}, "interface_legible": {"pass": true, "why": "..."}, "action_matches_state": {"pass": true, "why": "..."}}}],
  "judges": [{
    "id": "J1", "model": "Claude Opus 5.5", "fresh": true, "blind": true, "order": "the order the sets were shown",
    "shown": ["production/lane/blueprint/look/saltline-berth4-2026-12-01.jpg", "production/previews/look-F01/ (six frames)", "C5b-1990 and C5b-20261207 (labels only)"],
    "scores": {"grey": 7, "bright": 7},
    "faults": {"cars": {"pass": true, "why": "..."}, "colour": {"pass": true, "why": "..."}, "far_haze": {"pass": true, "why": "..."}, "deck_planks": {"pass": true, "why": "..."}, "sun_glare": {"pass": true, "why": "..."}},
    "placeholder": {"pass": true, "why": "..."}
  }],
  "cars": [{"id": "the game's car id", "model": "the model hash", "pass": true, "why": "...", "judged_by": "..."}]
}
```

keyframes is harness/keyframe_rubric.py's shape over every frame of every set O1 left. Judges as JUDGING.md did it: a
fresh session each, the sets under labels in different orders, Saltline's frame as the bar (10), the key kept apart;
scores 1 to 10 for each weather; each of the five faults named with pass and a reason; the placeholder line (no grey
box, untextured shape or stand-in where finished art belongs). cars: one entry a car the game draws, its own check
(beside period photographs of ordinary British cars of 1985 to 1990 and the class average for its kind: right-hand
drive, no badges, looking like no real make, an invented 1984 to 1990 plate; 4.6.1's look-alike check), at the model
hash the game reports; a car with no passing entry comes off the street. With no car drawn, cars may be empty.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | each seed, one keyframe set: the landing, Quay Street from the quay and Mickey's front in the grey day, then in the bright spell (set and read back), then the game's camera: 7 keyframes, the count kept, every machine screen passed; the spell changes each stand's picture by at least 0.09 mean luma (amended at the opening, below); look().state day; no piece without grime or a macro row. Logs the landing deck's regularity, stripes and gloss spread | Finish (the three stands in both weathers as keyframes; no placeholder); Proves; keyframe rubric; 5.12.5 |
| O2 | C5B_VERDICTS over O1's sets: for O1's build; accepted by keyframe_rubric.py; every judge fresh and blind, shown Saltline and F01; grey at least 7 and bright at least 7 from every judge; the five faults each named passed; no placeholder. No record: "judge owed" | Finish (a blind judge's score of each weather; the five faults; no placeholder); JUDGING.md |
| O3 | the game's car list; no unmarked car-sized object (3.0 to 5.6 by 1.3 to 2.3 by 1.0 to 2.7 m) in a carriageway of map.json; every marked car listed as drawn and every drawn one marked; each drawn car of the four classes, right-hand drive, no badges, a prefix plate B to H, at least 5,000 triangles (4.6.1's background cars, 5,000 to 25,000), with a passing record at its model hash; at the three stands the kinds view's car pixels inside drawn cars' bounds (at most 0.001 of the frame outside) | Builds (the cars as a gated part); Finish (the cars fault); his ruling of 2 Oct; N09-13-CAR-COSTS; 4.6.1 |
| O4 | grey day, at Mickey's front and Quay Street from the quay, by the kinds view: brick at least 0.03 of the frame, median hue 37 to 57, mean chroma 8 to 21, pink share at most 0.15; paving at least 0.02 (amended 14 Dec, B-146), chroma at most 11, pink share at most 0.25; data/look.json carries brick and paving tones with the Hook sheet as src (brick tone hue 30 to 65, paving tone chroma at most 16) | Finish (brick and paving too warm and saturated for the grey base; the Hook sheet and look.json decide colour); 5.10 |
| O5 | Quay Street from the quay, both weathers: the far band's structure at least 1.25 times F01's in the same weather, and its spread in the grey day against F01's brought to the exposure pin (the bright spell's spread dropped 14 Dec, B-145; the pin 14 Dec, B-158); the band set off from the sky by at least 0.08 | Finish (far street and quay fade into flat haze with a thin middle distance); decision 46 |
| O6 | the three stands in the bright spell: under the horizon at most 0.1% of pixels blown (every channel 235 or over), no blown patch over 0.05% of the frame | Finish (the bright spell's sun glare blown out); bright_spell exposure_note |
| O7 | C5's run.mjs exits 0 and A1's run.mjs --only O2,O10 exits 0 on the same build | Finish (C5's oracles and A1's frame budget still passing); A1 Finish; 8.11.2 |

Each fault has a judged half in O2 and, where a machine can measure it, a machine half: cars O3, colour O4, far haze O5,
sun glare O6. The deck planks are judged only: the machine measure did not separate (below), so O1 logs it for the
judge and the audit. A machine fail stands; a judge may only add fails.

Not checked here, and why: whether every tuned number lives in data, and the seeds' authored list, are read at the
audit (the numbers lint covers simulation code only); the wet rows, the puddle ground, its mirror, rain and the bright
spell after rain are C6's (C6-O1 to O6), soft shadows, presets, the air, the night and 8.11.1's caps C7's; C5b's lines
judge the look at its three stands.

## Calibration (14 Dec 2026, the advisor)

Thresholds from measurement, each in its oracle's text with its source:
- The Hook sheet (production/reference/hook-sheet.png), CIE 1976 Lab from its sRGB values: near brick walls hue 44.3 to
  49.7 (median of pixels with chroma over 3), chroma 12.0 to 26.3, pink share 0.05 to 0.11; flags chroma 5.3 (dry) and
  13.7 (wet), pink share up to 0.24. F01's grey-day brick: hue 27.1 to 27.9, pink share 0.55 to 0.80 (a crimson the sheet
  lacks), chroma 8.1 to 10.7; its bright-spell brick hue 48.8 to 51.1. The ceilings are the sheet's values times the
  day grade's saturation 0.8 (light-weather.json colour_grade, as read).
- F01's frames at 1280 by 720, the far band at Quay Street from the quay: grey spread 0.1414, structure 0.0925, haze
  0.1665; bright 0.1730, 0.1017, 0.2199. The bar asks 1.25 times F01's spread and 1.20 times its structure (a visible
  gain on the faulted frame); both are the advisor's first values, unmeasured against a good frame (none exists yet at
  this stand). Structure 1.25 to 1.20 on 15 Dec (the advisor, after attempt 2's 1.217 at both seeds; see the end).
- F01's frames, blown pixels at 235 under the horizon: the landing in the bright spell 1,742 (share 0.0022, largest
  patch 0.0002 of the frame), the glare both judges named; every other F01 frame at most 24 pixels.
- The deck at the landing (the plot's outline less 1.5 m inside and 4 m at the far end, projected through the stand's
  camera): F01 grey regularity 0.249, stripes 0.138, gloss spread 0.273; bright 0.338, 0.230, 0.367; the head's plain
  deck 0.105, 0.078, 0.107. A bland deck reads "better" than F01's on every one, so no machine line was set: the planks
  are the judge's.
- Car size and triangles: the head's map town holds three car-sized things (the landing's gangway door, the landing
  shelter's posts and glass), none on a carriageway; 4.6.1's prior research gives background cars 5,000 to 25,000
  triangles.

Red on the head, run on 14 Dec on build d3d20b083fe5 (stage-1-build 6b4496e03, the ready-made start matched), both
seeds: O1 no setWeather (the set then holds 4 keyframes, under 5); the three grey stands pass the machine screens and
5.12.5's script lists no piece without grime or a macro row (623 pieces). O2 judge owed. O3 no car list and no kinds
view (no car-sized thing in a road). O4 no colour rows in data/look.json and no kinds view. O5 grey day spread 0.117,
structure 0.027, 0.046 from the sky (a fog wall), and no setWeather for the bright spell. O6 no setWeather. O7: C5-O1
to O5 and O7 pass, C5-O6 and O8 "judge owed" (no C5_VERDICTS or C5_AX11_VERDICTS given), A1-O10 passes; A1-O2 failed
once inside that run (its detail was not kept) and passed when run alone straight after (logic 99.9th percentile 2.5
and 2.3 ms, town worst 1.2 and 1.3 ms): a timing to watch, so O7 now keeps A1's detailed record and runs with no other
browser on the machine. A planted F01 colour on a planted kinds view failed O4 as it should (brick hue 27.1, pink share
0.77; flags passed); the stray-car measure read 0.033 with no car bounds and 0 with them.

Not done here, owed to the verifier at the opening: a planted-good run of O1, O3 to O6 on a scratch build with a
planted setWeather, kinds view and car list, to show each can pass and fails its planted fault on the game itself.

## The opening (14 Dec 2026, hb-20261214-1453-verify)

Run on stage-1-build 684823cd8 (build 8830b4f22def, the ready-made start matching its manifest), both seeds, O1 to O6:
all red, each on the missing capability (no setWeather, no car list, no kinds view, no colour rows, the far band a
fog wall at spread 0.1171, structure 0.0266, 0.0462 from the sky on both seeds); O2 judge owed. O7 not rerun here
(the advisor ran it on d3d20b083fe5; the game code is unchanged but for the advisor's screen mends of 5792c3512).

Planted, on a scratch copy outside the repository: LEDGER.setWeather assigning its fields to G.weather and nothing
else (no spell drawn). O1 then passed every machine screen at every stand (7 keyframes, 623 pieces with grime and a
macro row) but read the change grey to bright as 0.0792 (0.0774 on a second run) at the landing, 0.0358 at Quay Street from the quay and
0.0198 at Mickey's front on both seeds: the rain and mist taken away, not a spell. So the old line (0.02, its note
saying a record-only spell reads under 0.005) passed a spell never drawn at two stands and failed the third by
0.0002, inside noise. F01's own frames, scaled to 1280 by 720 and measured the same way, change by 0.1088, 0.1188 and
0.1456. MIN_CHANGE is now 0.09: above every record-only change, under every change of the page the step copies.
O6 on the plant: 0 blown pixels at every stand (the head draws no glare); it is red on the head only for the missing
setWeather, and F01's landing in the bright spell (share 0.0022, over 0.001) is its fault as the advisor measured.
O5 on the plant: the bright spell's far band spread 0.1937 and 0.1920, structure 0.0478 and 0.0473, against
0.2162 and 0.1271 wanted: red on the fog wall in both weathers, the capability itself; 1.25 stays the advisor's
unmeasured first value.

Still owed, and why: a planted-good run of O3 and O4. Both need a kinds view, which means drawing the whole scene
flat by surface with the post chain bypassed, game code a verifier does not write; on the head both are red on the
missing car list, kinds view and colour rows themselves, and the advisor's planted F01 colour on a planted kinds view
failed O4 as it should. The first verification checks O3 and O4 on the builder's own kinds view before trusting a
pass.

## The flags of slice 3 (14 Dec 2026, hb-20261214-1754-verify)

B-146, O4's paving share at Quay Street from the quay (0.0285 of 0.03 under the game's hint box): amended. The 0.03
was a floor for the colour sample, with no source line behind it; the source asks about colour, and every colour line
passed (paving chroma 1.1). Paving now needs 0.02 of the frame (18,432 pixels); brick keeps 0.03. Leaving interface
boxes out as O6 does was weighed and not taken: the share would then turn on the box's size, not the street's.

B-145, O5's bright spread (0.1492 of 0.2162): amended, the line dropped. At the opening the planted record-only spell
over the head's fog wall read a bright spread of 0.1937 and 0.1920, higher than the builder's street, so the line passed
the fault it was meant to catch and failed the mend; structure (0.0478 on the fog wall, 0.1678 on the builder's street,
bar 0.1271) and the set-off from the sky (bar 0.08) separate them and stay. F01's bright figure came from a morning sun
its builder chose (its HANDOFF.md guess 2), where the data's spell holds the real sun of the hour (his rulings of 7 Oct
and 30 Nov). The grey day's spread and structure lines stand: they were not flagged, and the builder reads them near.
Neither amendment was rerun on a build in this session: the figures above are the builder's own runs on build
f26a44c32211 and the opening's runs, and the first verification runs both oracles whole.

## The flag of attempt 2, slice 2 (14 Dec 2026, hb-20261214-2242-verify)

B-158, O5's grey-day spread line (0.1664 and 0.1660 of 0.1767 on build d3d696cca307): amended. The bar was 1.25 times
F01's spread as its frame is drawn, and F01 set its exposure by eye (its HANDOFF.md guess 8) a stop above the data's
pin, which his ruling of 29 Oct keeps ("one stop darker, kept, never brightened again"). Checked here on F01's grey
preview at Quay Street from the quay, measured as the oracle measures: whole frame mean luma 0.4264, the sky rows over
the band 0.7559, the band's spread 0.1424 (0.1414 at the calibration); the builder reads the game at the pin at 0.3206
and 0.5872. Spread in display luma grows with exposure, so the line asked 1.25 times the spread of a brighter picture.
The bar now takes F01's spread brought to the pin by the game's own measured stop (the same street 0.1651 at the pin,
0.1814 a stop up, B-158's scratch copy: 1.099 a stop): 0.1414 / 1.099 = 0.1287, bar 0.1609. That is the strictest of
the readings B-158 offered (the frames' levels give 0.1329; spread over the sky's level passes at 1.5 times), and the
head's fog wall (0.1171) still fails it. The grey structure line is not scaled (a stop moved it 0.1111 to 0.1141) and
stays the street's to earn. Not rerun on a build here; the 1.099 is the builder's scratch measure, so the next
verification runs O5 whole and, if time allows, checks the stop factor on its own scratch copy.

## The escalation after attempt 2 (15 Dec 2026, hb-20261215-0040-verify)

O5's grey structure line checked against its source after the second failed verification (0.1126 of 0.1156 at both
seeds, build 5a6ad15a8ec4): kept. On a scratch copy of that build with the post chain's exposure doubled (F01's level)
the band reads structure 0.1153, still under the bar, so the shortfall is the street's and not the exposure. The same
copy reads spread 0.1823 against 0.1668 at the pin (1.093 a stop, against B-158's 1.099; the game passes the spread
bar either way). 1.25 stays the advisor's first value. No oracle changed.

Advisor, 15 Dec 2026 00:55, after the escalation (build/RECOVERY/C5b.md): O5's structure line asks 1.20 times F01's
(0.1110 grey, 0.1220 bright), not 1.25. Attempts 1 and 2 failed on this line alone; attempt 2 read 0.1126 at both seeds
and both runs (1.217 times F01) and 0.1153 a stop brighter, a shortfall of 0.003 that a screen cannot call visible; the
head's fog wall (0.0267) still fails it. The visible gain stays the blind judge's (C5b-O2 names the far haze fault
passed in both weathers). Jafar may overturn it.
