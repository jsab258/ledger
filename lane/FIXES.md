# J13: the plans of C6, C7, B1, B2, B3 and B4, mended before they are built

Written 12 December 2026 by the Flash lane (job J13, slice 1), from a read of stage-1-build's tree at commit
0c2bce9af (11 December, 14:36), including the C6 oracles of 10 December. Nothing in this file changes a plan, a
part, data or a test. Every mend below is a proposal, quoted against the words it replaces or naming the exact
test change, with the file and the step.

The two sources are job J08a's pre-check (origin/flash-lane/J08a, lane/PRECHECK.csv and lane/PRECHECK.md, 11
December) and my own read of the six blocks in production/lane/build-plan/STAGE-1-PROMPT.md, their parts, their
data and the frozen harness. For each J08a row I checked whether it still stands on this tree. The C6 oracles,
written at C6's opening on 10 December, mend three of J08a's four C6 rows; that is why three C6 rows read "no".

## Counts

| Step | Problems | From J08a | New | Still stands: yes | Still stands: no | Partly |
|---|---|---|---|---|---|---|
| C6 Wet streets and rain | 5 | 4 | 1 | 2 | 3 | 0 |
| C7 Night and air | 4 | 3 | 1 | 3 | 1 | 0 |
| B1 The Labs menu and the walking lab | 3 | 3 | 0 | 2 | 0 | 1 |
| B2 The cab | 1 | 1 | 0 | 1 | 0 | 0 |
| B3 The driving yard | 1 | 1 | 0 | 1 | 0 | 0 |
| B4 The fight core | 1 | 1 | 0 | 0 | 1 | 0 |
| All six | 15 | 13 | 2 | 9 | 5 | 1 |

"Partly" means one half of the finding is already mended in the tree and one half is not. It is counted in
neither the yes nor the no column. The mends that follow are the ones a builder or a verifier would need; the
"no" rows say so in one line and need no change.

---

## C6 Wet streets and rain

The block: production/lane/build-plan/STAGE-1-PROMPT.md, heading 5, "C6 Wet streets and rain" (Builds 4.8 5.3.2
5.3.3 5.3.4 5.12.1 5.12.3 5.12.4; Reads 5.12.2 5.12.5; Proves the bright spell after rain on Quay Street;
Finish the five lines and the LOOK-FIRST-1 sentence). The oracles: test/oracles/C6/, written by the verifier on
10 December.

### 1. The material audit has no list of what counts as "lit outdoor" (J08a row 1)

**Still stands: no.**

The oracle O1, written on 10 December, is the audit and fixes the membership test. Quoted from
test/oracles/C6/o1-every-material-wet-row.mjs, lines 7 to 12:

> the oracle walks the drawn scene itself (window.LEDGER.scene, every shown mesh; first shown to be the scene
> drawn by a magenta probe the oracle lays on the road at the landing stand, seen in at least 0.5% of the
> picture) and takes every lit material (a three.js standard, physical, Lambert or Phong material; unlit basic,
> sprite, line, point and shader materials are not lit). A material is outdoor when its mesh's world box centre
> lies inside the town's footprint (data/map.json footprint, 20 m margin; this build's rooms are drawn far off
> the map).

The same file then requires every drawn lit material to be listed in `LEDGER.wet().materials` by uuid, with
`outdoor` agreeing with the oracle's, and every outdoor one to carry a wet row of four finite numbers (lines 12
to 15). The calibration on the same page records that the walk finds 247 lit materials drawn, 145 outdoor. The
audit and the verifier now count the same materials because they are the same walk.

There is no registry to name instead: data/look.json's `materials` list holds only the four 5.12.5 macro rows
(`default`, `asphalt`, `paint`, `paint_iron`), not the wet rows, so J08a's proposed data/look.json registry does
not exist.

**Mend: none needed to pass C6.** A hardening for B9 and C1b, which repeat the phrase "every lab's materials and
props carry C6's wet rows" and "what the cab, C1 and C1b add carries C6's wet rows", would put O1's definition in
the one home. In production/lane/blueprint/BLUEPRINT-05-looks-sound.md, 5.12.1 Standard, replace:

> every lit outdoor material carries a wet row.

with:

> every lit outdoor material carries a wet row, lit and outdoor read as C6-O1 reads them: every lit three.js
> standard, physical, Lambert or Phong material a shown mesh carries in the scene drawn at A4a's four outdoor
> stands and the game's camera, outdoor when the mesh's centre lies inside data/map.json's footprint grown by
> 20 m.

**Why:** one definition for the audit, the oracle and every later step that re-checks the rows; the drawn scene
is the only place the materials exist, since data/look.json has no wet rows.

### 2. The bright spell's opening and length are 2.1.4 at C28, and the door had no weather start (J08a row 2)

**Still stands: no.**

The C6 oracle contract of 10 December gives the door a look switch that opens the spell for the proof. Quoted
from test/oracles/C6/README.md, "What the game owes these oracles":

> `window.LEDGER.wet(opts)` is a look switch, applied from the next drawn frame, never saved, returning the
> state: `weather`, `wetness`, `puddles` and `brightSpell` set those values (brightSpell true lights a spell as
> light-weather.json bright_spell draws one, by day)

O6 uses it directly: `wet({weather: 'dry_overcast', wetness: 1, puddles: 1, brightSpell: true})`, 270 steps, then
keyframes at A4a's five stands (test/oracles/C6/o6-bright-spell-rubric.mjs, lines 8 to 10). So C6 can open the
spell it proves. The seeded weather draw and the spell's chance and length remain 2.1.4's, built at C28, as
5.4.1 and data/light-weather.json's `bright_spell` say.

**Mend: none needed to pass.** A hardening, so no builder makes the weather draw at C6: in the C6 block, replace

> Reads: 5.12.2 5.12.5; data/light-weather.json.

with

> Reads: 5.12.2 5.12.5; data/light-weather.json; 2.1.4 (the bright spell's openings and length, built at C28)
> for what C6 does not build.

**Why:** 2.1.4 is the spell draw's home and is built at C28; C6 proves the look under a spell the door sets, so
it reads 2.1.4 and does not build it.

### 3. The dry albedos have no home, so the absolute check cannot be computed (J08a row 3)

**Still stands: no.**

O2 computes the dry albedo itself. Quoted from test/oracles/C6/o2-wet-albedo.mjs, lines 9 to 14:

> the oracle measures its dry albedo itself from the material's own colour (linear) times the mean of its colour
> map (each texel decoded from sRGB to linear, Rec. 709 luminance, read at 64 by 64), and takes its wet factor as
> 1 - wetRow darkening x 1. The wet factor equals wet_street_table's albedo share (asphalt 0.72, paving and
> kerbstone 0.57) within 0.01; asphalt's wet albedo (dry x factor) lies in 0.07 to 0.08 and every paving
> material's in 0.13 to 0.22.

The calibration in the same README records the measure working both ways: a scratch build with the asphalt and
flag colours lifted to dry 0.104 and 0.300 passes at wet 0.075 and 0.171; the head's own textures measure dry
0.0208 and 0.1025 and fail, which is a real red for the build and not a missing home. The absolute check can be
computed and failed.

**Mend: none needed.** **Why:** the material is the dry albedo's home and the colour map is read by the test;
light-weather.json's `albedo_share_of_dry` is the factor, which is exactly what the data has.

### 4. C6 builds 5.3.2, but its browser form and grime test are 5.12.5, built at C5 (J08a row 4)

**Still stands: yes.**

The C6 block still lists 5.3.2 in Builds with no qualification. 5.3.2's own browser line says the browser's
grime, contact darkening, world-space variation and texture baker are 5.12.5 (BLUEPRINT-05, 5.3.2, "Browser
method"), and C5's block builds 5.12.5 (C5 Builds: 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 AX-11). C6's Finish
tests the wet rows and reflectances, not the grime layer, and none of the seven C6 oracles tests grime.

**Mend:** after the C6 Reads line, add:

> 5.3.2's browser form is 5.12.5 and was built at C5: C6 adds only 5.12.1's wet rows and checks 5.3.2's wet
> reflectances, and builds no grime.

**Why:** 5.3.2's Browser method names 5.12.5 as its browser home, and C5's block already built 5.12.5; a builder
reading "Builds 5.3.2" without this sentence may rebuild the grime layer C5 owns.

### 5. C6 builds 5.3.4, but its frames, glass and watcher rules are Unreal work (new)

**Still stands: yes.**

The C6 block lists 5.3.4 in Builds. 5.3.4's Status is "outside (Unreal work; his rulings bind it, as noted
above)", and its rules are white frames, real glass, a watcher seen at the glass, the pawnbroker's lit window and
broken glass. C6's Finish tests only the wet rows, and O1's only 5.3.4 line is the glass wet row (0, 1, 0, 0).
The step would turn 5.3.4 green without testing its own standard.

**Mend:** after the same C6 Reads line, add:

> Of 5.3.4, C6 builds only the glass wet row (0, 1, 0, 0) that 5.12.1 gives; its frames, glass and watcher rules
> are Unreal work.

**Why:** 5.3.4's Status is outside and its rules are Unreal's; the only 5.3.4 rule the browser's wet patch owns
is the glass row, which O1 checks.

---

## C7 Night and air

The block: STAGE-1-PROMPT heading 5, "C7 Night and air" (Builds 5.4.2 5.11.4 TP-06.3 5.12.6 5.12.7 5.12.8;
Reads 5.12.2 8.11.1; Proves the night view on Quay Street; Finish the five clauses and the LOOK-FIRST-1
sentence). No C7 oracle exists yet.

### 1. "The yard and dock readable at night" has no measure (J08a row 1)

**Still stands: yes.**

5.4.2's only picture measure is the 5 m disc round Frank above the brightness floor: "Frank and the ground 5 m
round him must always be visible above a brightness floor kept in the one tuning table." It says nothing about a
yard or a dock view. The C7 Finish repeats the undefined word "readable" for Mickey's yard and the ferry landing.
A4a has stands for both: test/oracles/A4a/s01-places.json's `mickeys_yard` (eye 141, 2, 8; look 141, 10.5, 0)
and `landing` (eye 15, 2, 6; look 15, -15, 0). So the pictures can be taken; only the bar is missing.

**Mend, in the C7 Finish,** replace:

> the yard and dock readable at night, as Mickey's yard and the quay at the ferry landing (both built at A4a);

with:

> the yard and dock readable at night, as Mickey's yard and the quay at the ferry landing (both built at A4a),
> each from A4a's own stand at 22:00 on a seeded night and named readable by a fresh reviewer beside the night
> photograph;

**Mend, in BLUEPRINT-05 5.4.2 Standard,** after the sentence quoted above, add:

> At the yard and the ferry landing, readable also means a fresh reviewer's yes on each picture beside the night
> photograph.

**Why:** 5.4.2's floor is a machine measure for the ground round Frank, not a view; "readable" is a judgement,
and a fresh reviewer is the gate's stated measure for a look (CLAUDE.md's gate; the keyframe rubric's judge).

### 2. TP-06.3 asks for the crowd at C7, before the crowd is built (J08a row 2)

**Still stands: no.**

The current C7 Finish already splits the check: "Run before B1 (LOOK-FIRST-1): the night view with the crowd,
5.11.4's standards for what the cab, C1 and C1b add, and the frame rows with the crowd (TP-06.3) at C1b". The
COVERAGE-1.csv row TP-06.3 says the same: "Built at C7, before B1 (LOOK-FIRST-1): measured there with the wet
mirror on, and with the crowd at C1b (frame rows, draw calls and triangles)." C1b's Finish also carries the
crowd version: "perf() over 600 ticks with the crowd and the wet mirror on logs the frame rows, draw calls and
triangles on High (TP-06.3)."

**Mend: none needed.** **Why:** the plan and the coverage note already measure TP-06.3 at C7 with the wet mirror
on and at C1b with the crowd; the row's short name ("Draw calls with the crowd and the wet mirror on") is not its
schedule.

### 3. The near-black share, the 5 m disc and the 10 to 1 cannot all be read through the door (J08a row 3)

**Still stands: partly.**

The near-black share can be read: the harness's `screen()` answer carries `nearBlackShare`, the share of pixels
whose brightest channel is at or under 24 in a 64 by 36 read-back of the drawn canvas
(harness/reads/reads.js, line 6 and line 33). But the 64 by 36 read gives no patch means and no spatial mask,
so the under-lamp to midpoint ratio and the 5 m disc cannot be read from it. `screen()` has no other picture
field (harness/door-contract.schema.json, `$defs.screen`: frame, subtitles, prompts, panels, ledgerOpen, people,
nearBlackShare).

The C5 and A4a oracles already read a picture by screenshot: `test/oracles/C5/o4-no-black-frame-s01.mjs` decodes
the page's screenshot at 160 by 90 and reads `nearBlack`; `harness/keyframes.mjs`'s `pagePixels` does the same at
160 by 90 and also returns `lumaMean` and `lumaStd`. So a picture measure is the established route; it needs a
patch and a projected disc.

**Mend, in the C7 Finish,** replace:

> near-black share at most 0.45; the 5 m disc round Frank above 0.05; under-lamp to midpoint at least 10 to 1;

with:

> near-black share at most 0.45, the 5 m disc round Frank above 0.05, and under-lamp to midpoint at least 10 to 1,
> all read from the keyframe screenshot at 320 by 180 (near-black at black_level 24; the 5 m disc from the fixed
> stand's projection of 5 m round Frank; the ratio between a 9 by 9 patch at a lamp's foot and one at the midpoint
> between two lamps on the same road);

**Mend, the test change:** a new C7 oracle, `test/oracles/C7/o2-night-picture.mjs` (with a `c7lib.mjs` picture
reader on the pattern of C5's `c5lib.mjs`), at A4a's `quay_street_from_quay` stand, 22:00 on seeds 1990 and
20261207:
- captures the page's screenshot, decodes it at 320 by 180, and computes the near-black share at black_level 24
  (at most 0.45);
- projects the 5 m circle round Frank's map point through the fixed stand's camera (eye, look, fov 86) and takes
  the mean display luminance inside it (at least 0.05, the home in tune.json `light.night_floor`);
- projects the foot of the nearest lamp column on Quay Street from data/map.json `lamp_columns` and the midpoint
  between that lamp and the next on the same road, samples a 9 by 9 patch at each, and takes the ratio of their
  means (at least 10 to 1).

**Why:** the three numbers are 5.12.2's and 5.12.8's own S lines; the picture is how C5 and A4a already read a
near-black share, and only the picture can give a patch mean and a projected disc.

### 4. C7 builds 5.12.6, 5.12.7 and TP-06.3, but its Finish tests none of their own standards (new)

**Still stands: yes.**

The C7 Finish's last clause is "perf() over 600 ticks with the wet mirror on logs the frame rows on High." But:
- 8.11.1 sets draw calls 1,000 and triangles 1.5 million in the busiest view, and 5.12.7's Standard repeats
  "draw calls with the mirror on are logged against 8.11.1's 1,000 in the busiest view". `perf()`'s answer has
  logic and frame timings only; no draw calls or triangles (harness/door-contract.schema.json, `$defs.perf`).
  The game's own frame measure returns them: `benchmark()` in src/render/effects.js returns `{ ms, calls, tris,
  w, h, gpu }`, and `hook.benchmark` is on `window.LEDGER` (src/hook.js line 552, passed from src/main.js line
  439).
- 5.12.7's Standard asks for "the dynamic resolution log and the time below scale 1.0", and says the rows pass
  "with no preset step-down during the run". The C7 Finish does not ask for either.
- 5.12.6's Standard asks two machine tests: "Frank walking and turning over 300 frames; his shadow's offset from
  his feet stays constant within a texel" and "a still camera while the box steps shows no shimmer". The C7
  Finish tests neither.

So three parts the step builds have no check in its Finish.

**Mend, in the C7 Finish,** replace:

> perf() over 600 ticks with the wet mirror on logs the frame rows on High.

with:

> perf() over 600 ticks with the wet mirror on logs the frame rows on High; the game's own frame measure
> (LEDGER.benchmark) at the night view's stand logs draw calls at most 1,000 and triangles at most 1.5 million;
> the dynamic resolution log shows no preset step-down and the time below scale 1.0; Frank's shadow stays within
> a texel of his feet over 300 frames of walking and turning, and a still camera while the box steps shows no
> shimmer.

**Why:** 5.12.7's and 5.12.6's Standards are the parts' own acceptance, and `perf()`'s answer has only timings;
the draw call and triangle rows are 8.11.1's budgets and the game's `benchmark()` is the build's own measure.

---

## B1 The Labs menu and the walking lab

The block: STAGE-1-PROMPT heading 5, "B1 The Labs menu and the walking lab" (Builds 5.5.1 5.5.2 6.11.1 6.11.2
LAB-WALK-PACE LAB-WALK-TURNS LAB-WALK-ROOMS; Finish the six clauses). No B1 oracle exists yet.

### 1. The footstep rows are missing, so the builder invents names and the oracle cannot cite a row (J08a row 1)

**Still stands: partly.**

The data exists. data/sounds.json has a `footsteps` table with 7 surfaces (`surf_setts`, `surf_flagstone`,
`surf_tarmac`, `surf_wet`, `surf_wood`, `surf_iron`, `surf_boards_lino`), each with 8 variants except the
synthesised iron (a recipe), 3 gaits (`gait_slow_walk`, `gait_walk`, `gait_run`) with steps a second and reach
keys, 3 shoes and a `rules` block (alternate feet, no repeat, pan and pitch, the wet rule, the stop rule). The
variants and reach keys are therefore not the builder's to invent. What is missing is a name for `mix()`: the
sound_list has no footstep row, and nothing says what a footstep source is called. The oracle can cite
`surf_flagstone` and `gait_walk`, but not the string to look for in `mix()`.

**Mend, in data/sounds.json `footsteps.rules`,** after `"stop_rule"`, add:

```json
"mix_id": "step.<surface id>.<gait id>, both as this file writes them, for example step.surf_flagstone.gait_walk; the game names each footstep source so and B1's oracle reads mix() for it",
```

**Mend, in the B1 Finish,** replace:

> footsteps and doors heard by mix().

with:

> footsteps named step.<surface id>.<gait id> and doors heard by mix(), each from its data/sounds.json row.

**Why:** 5.5.1's data line points to sounds.json for the values, and the footsteps table is that home; the only
thing absent is the `mix()` name, which the oracle must know to see the sound.

### 2. "A note survives a reload" has no note record, storage key or box mark (J08a row 2)

**Still stands: yes.**

6.11.1 says "A note is kept with the drill's id, the build, the date and the feel rows in force. Notes are kept
in browser storage and the account database, as saves are (8.11.3)". But 8.11.3 defines one save object and no
notes; there is no note record, storage key or `data-door` mark for the box. The test line "S: a note written,
the page reloaded, the note read back" is stated, but a verifier cannot find the box or the record, and a save
and restore cannot stand in for a reload.

**Mend, in BLUEPRINT-06 6.11.1, the Notes bullet,** replace:

> Notes: each drill has a notes box where he types what he felt. A note is kept with the drill's id, the build,
> the date and the feel rows in force. Notes are kept in browser storage and the account database, as saves are
> (8.11.3), and are read at the next fix round (chosen 13c).

with:

> Notes: each drill has a notes box where he types what he felt, marked data-door="notes". A note is one record,
> {drill, build, date, feelRows, text}, kept under browser storage key ledger.notes.<drill> and, when the account
> database exists, in its notes collection with the same fields and 8.11.3's chunking and newest-wins rule; it is
> read at the next fix round (chosen 13c).

**Mend, in 6.11.1's Standard,** replace:

> S: a note written, the page reloaded, the note read back.

with:

> S: a note written, the page reloaded, the note read back: the box's text after the reload equals the note's
> text, and the record's drill, build, date and feelRows match the drill's.

**Why:** a reload test needs a stable box and a storage key; 8.11.3's save object is not the notes' home, and
the account database is later, so browser storage is the stage 1 route.

### 3. The labs page is claimed by both B1 and B9 (J08a row 3)

**Still stands: yes.**

B1 Builds 6.11.1, which says "The labs are published as a playable page when ready, early in stage 1, right
after the foundation". B9's whole Finish is "the published page opens to Labs and every drill starts", but B9
Builds only 9.9 (a measuring sheet) and Reads 6.11.1 to 6.11.6. Each step can assume the other owns the page
build. 6.11.1's own line places the page early, and B1 is the first Labs step.

**Mend, in the B1 block, after the Finish line,** add:

> The labs page is first published here, as 6.11.1's line says ("early in stage 1, right after the foundation"):
> it opens to Labs and the walking lab's drills start. B9 publishes it again with every lab and checks it.

**Mend, for the advisor, in the B9 block (outside this job's six),** replace:

> Builds: 9.9.

with:

> Builds: 9.9; the labs page's final publish (first published at B1).

**Why:** 6.11.1's page line is B1's part and says early in stage 1; B9 has no page part to build, so it can only
re-publish with every lab and check it.

---

## B2 The cab

The block: STAGE-1-PROMPT heading 5, "B2 The cab" (Builds 1.2.1 1.2.2 FIT-G2 4.6.1 INV-26 verb:drive; Finish
the car, the replay and the colour-blind clause). No B2 oracle exists yet.

### 1. The door has no frame pacing, so the 30, 60 and 144 replay cannot run (J08a row 1)

**Still stands: yes.**

The frozen door's `launch` takes seed, clock, save, width and height; `tick` takes `steps` only. Quoted from
harness/door-contract.schema.json, `$defs.tickArgs`:

```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["steps"],
  "properties": {
    "steps": { "type": "integer", "minimum": 1, "maximum": 1000000 }
  }
}
```

The game's fixed step is 1/60 s (`fixedStep` calls `logic(STEP_SECONDS)`), so a frame rate is only the grouping
of fixed steps into frames: 2 a frame at 30, 1 at 60, 0 or 1 at 144. The door's `tick({steps})` runs the steps
but presents once and has no frame grouping, so no driver can play the same recorded input at three rates. The
state to compare is the game's own save text, which is exposed as `window.LEDGER.saveText` (src/hook.js line
679, `saveText: serialize`), but the door has no `state` read either.

**Mend, in harness/door-contract.schema.json, `$defs.tickArgs`,** replace the block quoted above with:

```json
{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "steps": { "type": "integer", "minimum": 1, "maximum": 1000000 },
    "frames": { "type": "integer", "minimum": 1, "maximum": 1000000 },
    "fps": { "enum": [30, 60, 144] }
  },
  "oneOf": [
    { "required": ["steps"] },
    { "required": ["frames"] }
  ]
}
```

and replace `$defs.tickAnswer` with:

```json
{
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "ok": { "const": true },
    "steps": { "type": "integer", "minimum": 1 },
    "frames": { "type": "integer", "minimum": 1 }
  },
  "required": ["ok"],
  "oneOf": [
    { "required": ["steps"] },
    { "required": ["frames"] }
  ]
}
```

**Mend, in src/door.js, the door's `tick`,** add a branch before the `steps` branch:

```js
if (Number.isInteger(a.frames) && a.frames >= 1) {
  const fps = a.fps || 60;
  let bank = frameBank;
  for (let i = 0; i < a.frames; i++) {
    bank += 1 / fps;
    let n = Math.floor(bank / STEP_SECONDS + 1e-9);
    if (n > MAX_STEPS_A_FRAME) { n = MAX_STEPS_A_FRAME; bank = 0; } else bank -= n * STEP_SECONDS;
    for (let j = 0; j < n; j++) window.LEDGER.step();
    x.present();
  }
  frameBank = bank;
  return { ok: true, frames: a.frames };
}
```

with `let frameBank = 0;` beside `const saves = new Map()`, `STEP_SECONDS` added to the existing import from
./game/time.js (`import { CLOCK_OPTIONS, clock, tickOfMinute, STEP_SECONDS } from './game/time.js';`), and
`MAX_STEPS_A_FRAME` imported from ./game/step.js, which already exports it. The `steps` branch stays as it is.
This is the same accumulator rule as `createBank().spend` in src/game/step.js: bank the frame, run whole steps,
cap at the data row. The door contract is frozen with the harness, so this is a verifier's amendment with an
audit line at B2's opening; B3 reuses it.

**Mend, in the B2 Finish,** replace:

> one seed and one recorded input end in the same state at 30, 60 and 144 frames a second.

with:

> one seed and one recorded input, applied at the same logic step, end in the same saved state (the game's save
> text) after 600 logic steps played as 10 real seconds at 30, 60 and 144 frames a second (the door's frames
> call, feeding the game's own accumulator).

**Why:** 8.11.2's Standard is identical outcomes at 30, 60 and 144 frames a second, and the fixed step's own
comment says the count is a count and not a stopwatch reading; the door's current `tick` runs fixed steps but
never groups them into frames, so the test has no way to vary the rate.

---

## B3 The driving yard

The block: STAGE-1-PROMPT heading 5, "B3 The driving yard" (Builds 1.2.3 1.2.10 GV-01 5.5.5 6.11.3 LAB-DRIVE-*
SND-GEARS verb:getin; Finish the six drills, the grip, the gear sounds and the replay). No B3 oracle exists yet.

### 1. The same frame-rate gap, and the gear changes inside the replay (J08a row 1)

**Still stands: yes.**

The door has no frame pacing (B2's item 1). B3's test is larger: the same recorded input must carry the
automatic gear changes and end in the same state. The `tick({steps})` call runs fixed steps but presents once;
it cannot group 600 steps as 300 frames of 2, 600 of 1, or 1,440 of 0 or 1.

**Mend, the test change:** B2's `tick({frames, fps})` amendment is used here unchanged; the same door version
serves both. The oracle records the input at the same logic step for each rate and compares the game's save text
after 600 steps.

**Mend, in the B3 Finish,** replace:

> gears included, the same end at 30, 60 and 144 frames a second.

with:

> the same recorded input, its gears included, ends in the same saved state after 600 logic steps played as 10
> real seconds at 30, 60 and 144 frames a second (B2's door frames call).

**Why:** 6.11.3's Standard and test name the three rates and "the cab at 120 steps a second"; the automatic
gearbox is game state in the save text, so the gear rows are covered by the same comparison.

---

## B4 The fight core

The block: STAGE-1-PROMPT heading 5, "B4 The fight core" (Builds 1.3.1 1.3.2 1.3.3 1.3.4 CS-08 CS-13 1.3.7
CS-26 CS-31 CS-35 RT2-11 5.2.2 5.2.8 5.5.6 CS-00 CS-01 CS-02 CS-03 CS-05 combat/COMBAT-SYSTEM.md verb:strike
verb:guard verb:grab; Finish the four clauses). No B4 oracle exists yet.

### 1. The takedown clause's drill and CS-13 scene are B5's, so B4 has no runnable test (J08a row 1)

**Still stands: no.**

CS-13 is B4, not B5. COVERAGE-1.csv has two CS-13 rows, both `built_in_step` B4: "Light in stage 1 (owner 3
Dec), full in stage 2: the takedown from behind of an unaware man, built with the fight core. Built here for
verb:grab (B4)." The B4 block itself lists CS-13 in Builds. Only the ring drill is B5: LAB-RING-TAKEDOWN is
`built_in_step` B5, with the note "in CS-13's scene; CS-13 is a stage 2 part in STAGES". So B4 builds the
takedown and its scene, and its own oracle can test it through CS-13; B5's ring drill is the lab version, not
the only test.

**Mend: none needed to pass.** A hardening, so no verifier demands B5's ring drill at B4: in the B4 Finish,
replace

> the ladder, blocks and the takedown from behind work;

with

> the ladder, blocks and the takedown from behind work in CS-13's own scene (its ring drill is B5's);

**Why:** the coverage rows put CS-13 and verb:grab at B4 and only LAB-RING-TAKEDOWN at B5; the scene is B4's, the
ring drill is B5's.

---

## What I did not change, and what this slice did not reach

- No plan, part, data file or test was edited. lane/FIXES.md is the only file this slice writes.
- I did not run the game or any oracle. This is a read of the plans, the parts, the data and the frozen harness
  against the current tree; the build needs the ready-made start, and this job is a plan mend, not a build.
- The mends for B2 and B3 need a verifier's door amendment with an audit line; the contract is frozen with the
  harness. The mends for C6, C7, B1 and B4 are text in the plan or a part, or a new oracle, and need the
  advisor's or the verifier's hand as the build method says.
- The remaining J08a rows for B5 to B9 are outside this job's six steps. B5 and B9 still need the advisor's
  design decision named in the pre-check; B9's page line is touched only as the counterpart of B1's item 3.
