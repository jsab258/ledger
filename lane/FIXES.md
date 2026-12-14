# J20: the plans of C1 to C4, mended before they are built

Written 14 December 2026 by the Flash lane (job J20, slice 1; fix rounds 1 and 2 in slices 2 and 3), from a read of stage-1-build's tree at commit 1d5e825b4, in the worktree lane-J20. Nothing in this file changes a plan, a part, data or a test. Every mend below is a proposal, quoted against the words it replaces or naming the exact test or data change, with the file and the step. Every question is for the advisor, with a recommendation marked; where a mend would need a design decision it is a question instead. There are no test/oracles/C1, C1b, C2, C2b, C2c, C3 or C4 folders on this tree (test/oracles holds A1 to A6, C5, C5b, C6, J14 and J16), so none of these mends is already covered by an oracle. J08a's pre-check has no rows for C1 to C4 (its rows cover C6, C7 and B1 to B9).

Sources read: the seven blocks C1, C1b, C2, C2b, C2c, C3 and C4 and headings 2 to 5 in production/lane/build-plan/STAGE-1-PROMPT.md; COVERAGE-1.csv rows and notes for those steps; BUILD-METHOD.md; FINISH-1.md; LOOK-FIRST-1.md; REVIEW-STAGE-1-PROMPT-2026-12-07.md; BLUEPRINT-01-hands.md, BLUEPRINT-02-town.md, BLUEPRINT-03-story.md, BLUEPRINT-04-place.md, BLUEPRINT-05-looks-sound.md, BLUEPRINT-06-interface.md, BLUEPRINT-07-shape.md, BLUEPRINT-08-technical.md, BLUEPRINT-10-shipping.md and BLUEPRINT-12-general-rules.md; SOUND-PLAN.md; foundation/FOUNDATION.md; questions/angles/RULES-R01-R23.md; ai-brain/BRAIN-SWITCH.md; TECH-PLAN.md; data/crowd.json, routines.json, people/ (among them sheila_dunn.json, ron_kirby.json, darren_milner.json), timetables.json, places.json, verbs.json, sounds.json, light-weather.json, line-situations.json, lines/frank.json, lines/story.json, ledger-texts.json, letters-and-print.json, schemas.json and tune.json; harness/door-contract.schema.json, door-record.mjs, monitors/monitors.mjs and README.md; test/oracles/C5 (README and o8-cues-colour-blind.mjs) and test/oracles/C6 (README); production/lane/story/paper/scenes/01-the-ferry-and-the-office.md and production/lane/story/paper/frank-written/scenes/01-the-ferry-and-the-office.md (searched for the walk-round lines); production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl; J08a's PRECHECK.md and .csv; and J13's lane/FIXES.md with the checks J18-C1, J18-C2, J18-C3 and R11 for the method.

## Counts

| Step | Problems | Mends proposed | Questions for the advisor | From J08a |
|---|---|---|---|---|
| C1 The crowd | 4 | 3 | 1 | 0 |
| C1b Bodies, faces and clothes | 3 | 0 | 3 | 0 |
| C2 Sheila's walk-round | 4 | 3 | 1 | 0 |
| C2b The Hook's sound | 4 | 4 | 0 | 0 |
| C2c The radio station | 4 | 3 | 1 | 0 |
| C3 The act menu | 5 | 3 | 2 | 0 |
| C4 The Ledger | 3 | 2 | 1 | 0 |
| All seven | 27 | 18 | 9 | 0 |

One rule: each numbered problem is counted once, as a mend when its answer is exact replacement text or a named test or data change, and as a question when it needs the advisor's decision. In every row mends plus questions equal problems.

---

## C1 The crowd

The block: STAGE-1-PROMPT.md heading 5, "C1 The crowd", lines 338 to 344 (Builds L3 2.1.1 2.1.5 FIT-G9 FIT-G10 3.2.4 3.6.3 FIT-F19 FIT-L01 4.3.3 4.4 4.9 4.10 FIT-P45 CLK-03 INV-09 INV-28 G09 G23; Reads 4.1.1 4.2.1; build/notes/SCOUT-crowd.md; data/routines.json, crowd.json, people/; Proves S01's world lines). The scout note is missing, which heading 4 allows ("read the named note if it has come, else build from the blueprint alone"), so that is not counted.

### 1. C1's street-line repeat rule has no speaker and no clock, and contradicts 3.6.3

**Problem.** The Finish says "no street line repeats within 30 minutes". It does not say whether the limit is real or game minutes, nor whether it counts one speaker's own lines or shared lines from anyone. Blueprint 3.6.3 sets one shared street line at most once in one real hour anywhere, and FINISH-1 counts a repeat as the same speaker saying the same words within 30 real minutes. A check written from the Finish can pass a fault (two speakers repeating a shared line 5 minutes apart, or a speaker repeating a line 31 minutes apart) or fail a sound one.

**Evidence.** BLUEPRINT-03-story.md line 535 (3.6.3 How it works): "No shared street line is heard twice in one real hour anywhere." Line 537 (3.6.3 Standard): "no shared street line heard twice in one real hour of play anywhere (GD-02)". data/timetables.json `talk.rules`: "a shared line never twice in one real hour anywhere (3.6.3)". FINISH-1.md line 181: "no line by the same speaker repeated within 30 real minutes of play, over every run's screen log", and line 247: "A repeated line counted as the same speaker saying the same words within 30 real minutes". REVIEW-STAGE-1-PROMPT-2026-12-07.md S12 records the mismatch and recommends naming the speaker and the real minutes.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C1 Finish (line 343), replace:

> no street line repeats within 30 minutes.

with:

> no line is repeated by the same speaker within 30 real minutes of play, and no shared street line is heard twice in one real hour anywhere.

**Why.** The words follow 3.6.3 (BLUEPRINT-03-story.md lines 535 and 537), data/timetables.json's `talk.rules` and FINISH-1.md lines 181 and 247; both clocks and both scopes are now stated.

### 2. C1's crowd count compares one drawn frame with FIT-G9's stretch band

**Problem.** The Finish says "the crowd, counted as drawn each game hour, sits inside FIT-G9's band when dry and inside half of it in rain". FIT-G9's band is a stretch count over a 100 m parade front, 12 to 20 at busy bands, more than one camera frame holds (a frame is 4 to 10, see GD-02). The frozen door has no call that returns a stretch count: `screen()` returns only the people drawn in the frame (`screen.people`), and none of the door's eleven calls returns a crowd count over a stretch. An oracle that compares one drawn frame with FIT-G9's stretch band can never pass. data/crowd.json carries the per-frame band beside the stretch band for every zone and hour (`frame_min` and `frame_max`), which the door's `screen()` count can be measured against.

**Evidence.** BLUEPRINT-02-town.md line 114 (FIT-G9 How it works): "People in view over Quay Street's parade front (100 m, both pavements), by hour, rescaled to GD-02: ... busy bands ... 12 to 20; ... These are stretch counts, more than one camera frame holds (a frame is 4 to 10, see GD-02)." data/crowd.json `count_kinds.per_frame`: "people in one camera frame at the default 86-degree view; settled design counts (GD-02): busy 4 to 10, other daytime 2 to 7, quiet streets at night 0 to 2, market and match 15 to 25"; `zones[0]` is `z_parade_quay_street`, whose busy_am band has `frame_min` 4, `frame_max` 10 (stretch 12 to 20). harness/door-contract.schema.json `screen` returns `people` with screen positions only, the people drawn in the frame; harness/reads/reads.js `readPeople` builds it from the drawn skinned meshes. None of the eleven calls in harness/door-record.mjs line 15 returns a stretch count.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C1 Finish (line 343), replace:

> the crowd, counted as drawn each game hour, sits inside FIT-G9's band when dry and inside half of it in rain, and no hour falls under a quarter of the dry band's low figure

with:

> the people drawn in one screen() frame at Quay Street's parade front (data/crowd.json zone z_parade_quay_street), sampled each game hour, sit between that hour band's frame_min and frame_max when dry and inside half of it in rain, and no hour falls under a quarter of the dry band's frame_min

and in C1 Reads (line 341), replace:

> data/routines.json, crowd.json, people/.

with:

> data/routines.json, crowd.json, people/, timetables.json, places.json.

**Why.** The door returns only the people drawn in a frame (door-contract.schema.json `screen.people`), and data/crowd.json gives the matching per-frame band `frame_min` and `frame_max` for z_parade_quay_street (busy_am 4 to 10), so the count is measurable through `screen()` without a door change; the Reads line names the homes of FIT-G10's hours and places.json's shops (data/timetables.json `shop_hours`, data/places.json `places`), which the block builds but did not read.

### 3. C1 builds FIT-G10 but its Finish has no opening-hours check

**Problem.** C1's Builds names FIT-G10 and COVERAGE-1.csv's note says "Opening hours of S01's places; C28 checks them across the day", but the Finish never mentions opening hours or the 23:00 minimum. A build with wrong shop hours, or with nothing open at 23:00, passes every clause of the Finish.

**Evidence.** STAGE-1-PROMPT.md line 340 (C1 Builds) names FIT-G10; COVERAGE-1.csv FIT-G10 row notes: "Opening hours of S01's places; C28 checks them across the day." BLUEPRINT-02-town.md line 124 (FIT-G10 How it works): "At 23:00 at least three places are open with people in them." Line 131 (Detail): the owner's yes of 2 Dec amends shop hours with early-closing days and the guardrail tests in places.json `shop_hours_rule.guardrail`. Data homes: data/timetables.json `shop_hours` and data/places.json `places`.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C1 Finish (line 343), replace:

> every named person keeps his schedule rows;

with:

> every named person keeps his schedule rows; shops keep FIT-G10's opening hours and at 23:00 at least three places are open with people in them;

**Why.** The clause is FIT-G10's own Standard (BLUEPRINT-02-town.md line 124) and the step's coverage note; without it the built part has no check in the Finish.

### 4. C1 builds 2.1.5 but its Finish has no measurable check for clipping or jams

**Problem.** C1's Builds names 2.1.5, whose Standard is "none yet" and whose Test is "30 minutes walking through crowds, no clipping or jams; H screenshots". The Finish has no clause for it, so a crowd whose people clip through Frank or jam at a door passes every Finish clause. But 2.1.5's only test is a 30-minute walk and H screenshots, with no numeric bar, so a Finish clause cannot be measured by an oracle as written.

**Evidence.** STAGE-1-PROMPT.md line 340 names 2.1.5. BLUEPRINT-02-town.md line 86 (2.1.5 How it works): "the crowd walks round people and things without clipping or jamming". Line 87 (2.1.5 Standard): "none yet Test: B: 30 minutes walking through crowds, no clipping or jams; H screenshots".

**Question for the advisor.** Should C1's Finish carry a 2.1.5 clause, and with what measurable bar? Recommendation: add a named human review at S01's gate, as 2.1.5's own test says, of 30 minutes walking through crowds with its H screenshots, because 2.1.5's Standard is none yet and neither the blueprint nor the data gives a numeric bar; if the advisor wants an oracle bar instead, name the figure to test from the road() obstacles or screen() frames over the walk.

Final merged C1 Finish under these three mends (item 4 is a question and is not applied):

> Finish: every named person keeps his schedule rows; shops keep FIT-G10's opening hours and at 23:00 at least three places are open with people in them; the people drawn in one screen() frame at Quay Street's parade front (data/crowd.json zone z_parade_quay_street), sampled each game hour, sit between that hour band's frame_min and frame_max when dry and inside half of it in rain, and no hour falls under a quarter of the dry band's frame_min; no line is repeated by the same speaker within 30 real minutes of play, and no shared street line is heard twice in one real hour anywhere.

Advisor note (items 1 and 2): applying the mends of items 1 and 2 also changes two other places in production/lane/build-plan/STAGE-1-PROMPT.md that use the old wording, or C1 and C28 will disagree. In heading 3 (lines 107 and 108), replace:

> - routines: FIT-G9's crowd band (dry: inside it; rain: inside half of it), every named person on his schedule rows, and no sampled hour under a quarter of the dry band's low figure;
> - talk: every person met can be spoken to and left by Escape; no line repeated within 30 minutes of play; every act reachable from suggested lines; a typed line is at most one act.

with:

> - routines: the people drawn in one screen() frame at Quay Street's parade front, sampled each game hour, inside the hour band's frame_min to frame_max (dry: inside it; rain: inside half of it), every named person on his schedule rows, and no sampled hour under a quarter of the dry band's frame_min;
> - talk: every person met can be spoken to and left by Escape; no line repeated by the same speaker within 30 real minutes of play, and no shared street line heard twice in one real hour anywhere; every act reachable from suggested lines; a typed line is at most one act.

and in C28 Finish (line 575), replace:

> Finish: people counted on the street every game hour, in rain and dry, inside FIT-G9's band as at C1.

with:

> Finish: the people drawn in one screen() frame at Quay Street's parade front, sampled each game hour, in rain and dry, inside the hour band's frame_min to frame_max as at C1.

---

## C1b Bodies, faces and clothes

The block: STAGE-1-PROMPT.md heading 5, "C1b Bodies, faces and clothes", lines 346 to 352 (Builds 5.1.1 5.1.2 5.1.3 5.1.4 5.1.5 5.2.5 5.11.3 INV-07 GV2; Reads 5.11.1 5.11.2; data/people/, crowd.json; Proves S01's first people, the quay crowd).

### 1. C1b asks perf() to log draw calls and triangles, which the door has no call to return

**Problem.** The Finish says "perf() over 600 ticks with the crowd and the wet mirror on logs the frame rows, draw calls and triangles on High (TP-06.3)". The frozen door's `perf` answer is closed and holds only `ticks`, `logic` and `frame` timings; it has no draw calls or triangles. C7's own Finish splits this: `perf()` logs the frame rows on High, and `LEDGER.benchmark` logs draw calls at most 1,000 and triangles at most 1.5 million (8.11.1's caps). But `benchmark` is not one of the frozen door's eleven calls (door-record.mjs line 15), and the build rules say drivers speak only through the door, so an oracle cannot reach `LEDGER.benchmark` either.

**Evidence.** harness/door-contract.schema.json `$defs.perf` (lines 143 to 157): `"required": ["ticks", "logic", "frame"]`, `"additionalProperties": false`, and `timing` holds `medianMs`, `p99Ms`, `p999Ms`, `worstMs`. harness/door-record.mjs line 15: `export const CALLS = ['launch', 'press', 'tick', 'save', 'restore', 'screen', 'mix', 'perf', 'places', 'road', 'control']`. TECH-PLAN.md line 24: "Frame, software, low quality, 960 by 540 | 367 to 370 ms, 121 draw calls, 70 thousand triangles | `LEDGER.benchmark()` (40 frames, readPixels each)". TECH-PLAN.md line 143 lists `benchmark` among window.LEDGER's test reads. STAGE-1-PROMPT.md line 246 (C7 Finish): "perf() over 600 ticks with the wet mirror on logs the frame rows on High; LEDGER.benchmark at the night view's stand with the wet mirror on logs draw calls at most 1,000 and triangles at most 1.5 million (8.11.1's caps; the crowd version is C1b's)". COVERAGE-1.csv TP-06.3 note: "frame rows, draw calls and triangles" at C1b.

**Question for the advisor.** How does C1b measure draw calls at most 1,000 and triangles at most 1.5 million on High, since `perf()` does not return them and `LEDGER.benchmark` is not on the frozen door? Recommendation: the verifier amends the door contract with an audit line to add a door read exposing the benchmark figures (or a harness read, as `screen()` and `mix()` are), and C1b's Finish reads "perf() over 600 ticks with the crowd and the wet mirror on logs the frame rows on High (TP-06.3); benchmark at the night view's stand with the crowd and the wet mirror on logs draw calls at most 1,000 and triangles at most 1.5 million (8.11.1's caps)". Alternative: C1b's Finish keeps only the perf() frame rows, and draw calls and triangles stay at C7.

### 2. C1b builds GV2 but its Finish has no measurable check for height, build and age

**Problem.** C1b's Builds lists GV2, which asks for townspeople visibly differing in height, build and age, carried as plain facts in the people data and kept. The Finish tests only "no identical pair of people in one frame (5.1.5)" and "every body an adult"; a crowd of identical-proportioned adults in different clothes passes both. GV2's stage 1 Standard gives no numeric bar, so a Finish clause can be measured only if the advisor names a figure or a human review.

**Evidence.** STAGE-1-PROMPT.md line 348 names GV2. BLUEPRINT-05-looks-sound.md line 55 (GV2): "townspeople visibly differing in height, build and age. Each person carries height, build (slight, average, heavy) and an age band as plain facts in the people data, drawn once and kept; the look shows them. ... Stage 1 as data and the browser's proportions". COVERAGE-1.csv GV2 row: built at C1b, proved by S01, "Bodies, faces, hair and clothes: C1b, split from C1 (job O)." data/people/sheila_dunn.json `look` holds `h` and `b` and `age`; data/crowd.json `look_tables.adults_only` and `age_bands` give the generator's adult bands.

**Question for the advisor.** What measurable bar should C1b's Finish set for GV2's height, build and age, and should it be a data check or a named human review? Recommendation: a named human review at S01's gate with keyframes of the quay crowd showing height, build and age differing as the people data holds them, because GV2 says "the look shows them" and gives no number; alternative: the advisor sets a spread figure in data (for example, the seeded crowd contains all three builds, at least three height values and every age band in data/crowd.json look_tables) and the oracle reads it from the people data.

### 3. C1b builds 5.2.5 but its Finish has no measurable check for idle or frozen figures

**Problem.** C1b's Builds names 5.2.5, whose Standard is "No stiff idle; nobody frozen stiff (clothes floor)" and whose Test is "the gate". The Finish has no clause for it, but keyframes are still pictures, so a frozen or identically-timed crowd passes the rubric. The frozen door's `screen()` returns only screen positions, so no oracle can fail on "frozen" through it, and 5.2.5's Standard gives no numeric bar.

**Evidence.** STAGE-1-PROMPT.md line 348 names 5.2.5. BLUEPRINT-05-looks-sound.md line 94 (5.2.5 Standard): "No stiff idle; nobody frozen stiff (clothes floor) Test: the gate"; line 93: "Idles must not hold still: looping idles with a random start, a play rate of 0.9 to 1.1 and neighbours differing, so nobody stands frozen." harness/door-contract.schema.json `screen.people` returns screen positions only.

**Question for the advisor.** How should C1b's Finish test 5.2.5's "No stiff idle; nobody frozen stiff"? Recommendation: a named human review of the quay crowd at S01's gate, which is 5.2.5's own Test ("the gate"), because keyframes are still pictures and the door returns only screen positions; alternative: the advisor sets a data bar from BLUEPRINT-05 line 93 (each idle loop carries a random start, a play rate of 0.9 to 1.1, and neighbours differ) and the oracle reads it from the idle data, since no door read measures a frozen figure.

Final C1b Finish (all three items are questions and none is applied; unchanged from STAGE-1-PROMPT.md line 351):

> Finish: keyframes at talk distance and of the quay crowd pass the rubric; no identical pair of people in one frame (5.1.5); every body an adult. From C5 to C7, which run before the cab, the crowd and its props (LOOK-FIRST-1): the grey-day, bright-spell and night views with the crowd drawn pass C5's, C6's and C7's finish tests again; what the cab (B2), C1 and C1b add carries C5's grime and period lettering (the cab's paint layer among them), C6's wet rows (rain on the cab's roof and bonnet, its dry underside, and clothes drying indoors among them) and C7's standards (5.11.4); perf() over 600 ticks with the crowd and the wet mirror on logs the frame rows, draw calls and triangles on High (TP-06.3).

---

## C2 Sheila's walk-round

The block: STAGE-1-PROMPT.md heading 5, "C2 Sheila's walk-round", lines 354 to 360 (Builds 1.1.7 3.2.1 4.3.2 6.10 INV-01 INV-14 INV-20 verb:sit verb:smoke verb:read; Reads 3.6.1 6.7; data/lines/story.json; Proves S01's walk-round lines).

### 1. Sheila's six approved walk-round lines have no home in the data C2 reads

**Problem.** The Finish requires Sheila to say "each of her six lines at the thing itself", and the block's only story-line input is data/lines/story.json. That file has no six-stop walk-round records: it holds one Sheila line with the fare-book rule ("story.sheila.the_line", "Every fare goes in the book. That was Mickey's rule, and it's mine now. So. What was last night?") and no record for the board, the locked door, the hooks, the rent or the flat. The six-stop round text exists only in the older paper draft production/lane/story/paper/scenes/01-the-ferry-and-the-office.md lines 169 to 173 (two stops shown, "She walks him round then, a line a stop"), which is story prose, not data, and the builder may not write story prose. C2 cannot meet its Finish from its Reads.

**Evidence.** data/lines/story.json has 516 lines; the Sheila lines outside the s1.* drafts are `story.sheila.reference`, `story.sheila.you_write`, `story.sheila.the_line` and `story.sheila.habit` only. Searches of data/ for the approved phrases "board and its hooks", "One driver by day", "Car two lives on that hook" and "Mickey's office. It's been locked" return no record; the one hit for the last phrase is a `for` note at data/lines/story.json line 1302 quoting an earlier wording. production/lane/story/paper/scenes/01-the-ferry-and-the-office.md lines 169 to 173 hold the only round with the board, the shut door and "a line a stop". production/lane/story/paper/frank-written/scenes/01-the-ferry-and-the-office.md has "New management" at line 49 and "Rent's forty-five a week" at line 185 but no six-stop round. STAGE-1-PROMPT.md heading 2: "Never: ... write story prose".

**Question for the advisor (needs a story-lane input, not a builder choice).** Where are Sheila's six approved walk-round lines homed before C2 opens? Recommendation: the story lane adds them as records in data/lines/story.json (one situation, six ordered stops), as it did for the stage 1 story lines, and C2 Reads data/lines/story.json as it already does. Alternative: add the file they live in to C2 Reads and say the six are read from it.

### 2. C2 builds 6.10 but its Finish has no letter-on-screen check, and its Reads omits letters-and-print.json

**Problem.** C2's 6.10 entry in COVERAGE-1.csv says stage 1 is light: "reading a letter or paper Frank holds, its words on screen. Built here for verb:read (C2)." C2's Finish says only "sit, smoke and read work at their places", with no check that a letter or paper opens on screen with its words. C2's Reads names data/lines/story.json only, not data/letters-and-print.json, which is 6.10's data home and holds the opening letter, `letter_mickey_will` (trigger: "the first read, in the flat").

**Evidence.** COVERAGE-1.csv 6.10 note: "Light in stage 1 (owner 3 Dec), full in stage 2: reading a letter or paper Frank holds, its words on screen. Built here for verb:read (C2)." BLUEPRINT-06-interface.md line 329 (6.10 Standard): "Nothing Frank could not know on screen (ER-SCREEN-01) Test: S: each letter opens and goes in the Ledger"; line 333 (Data): "exact values in production/lane/blueprint/data/letters-and-print.json". data/letters-and-print.json exists with 35 `letters`, the first `letter_mickey_will`, `goes_in_ledger: true`, trigger "the first read, in the flat". The Ledger is built at C4 (6.2.1 to 6.2.3 are in C4's Builds), so the Ledger half of 6.10's test stays with C4.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2 Finish (line 359), replace:

> sit, smoke and read work at their places.

with:

> sit, smoke and read work at their places; a letter or paper Frank holds opens on screen with its words (6.10).

and in C2 Reads (line 357), replace:

> data/lines/story.json.

with:

> data/lines/story.json, letters-and-print.json.

**Why.** The clause is 6.10's stage 1 light and its data line (BLUEPRINT-06-interface.md lines 329 and 333; COVERAGE-1.csv 6.10 note); without it the built part has no check and its data home is not read. The Ledger half of 6.10's test is left to C4, where the Ledger is built.

### 3. C2 builds 1.1.7 but its Finish never checks that sitting or smoking marks Frank as stopped, not loitering

**Problem.** C2 builds verb:sit and verb:smoke under 1.1.7, whose Standard is "A stopped Frank draws less notice than a loiterer". The Finish says "sit, smoke and read work at their places" (the verbs work), not how the verbs mark Frank; a build that treats sitting and smoking as loitering passes the Finish. The full test ("caught less than one standing about") needs watchers reading Frank, which come in later steps (2.2.1 and 2.3.1 at C19).

**Evidence.** STAGE-1-PROMPT.md line 356 names 1.1.7, verb:sit and verb:smoke. BLUEPRINT-01-hands.md line 76 (1.1.7 Standard): "A stopped Frank draws less notice than a loiterer; tobacco allowed (canon); waiting under 10% of play (ER-CORE-06) Test: S: a seated or smoking Frank is caught less than one standing about". COVERAGE-1.csv 1.1.7 note: "Light in stage 1 (owner 3 Dec), full in stage 2: sitting, smoking or standing to wait, which a watcher reads as ordinary. Built here for verb:sit and verb:smoke (C2)".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2 Finish (line 359), after:

> at the thing itself;

insert:

> the verbs mark Frank as stopped or smoking, not as loitering (1.1.7);

**Why.** The clause checks the stage 1 light form of 1.1.7 (COVERAGE-1.csv note: the watcher's reading is full in stage 2; watchers come at 2.2.1 and 2.3.1, C19); the verbs' mark is measurable at C2, where the full caught-less test is not.

### 4. C2 builds 4.3.2 but its Finish never names the flat, sleep or save

**Problem.** C2 builds 4.3.2, the flat above the office, whose stage 1 requirements are that it is up the stair, Sheila shows it in the first hour, Frank sleeps there, sleeping skips the night and the game saves. The Finish names only the walk-round lines and the three verbs, so a missing or unreachable flat passes every clause.

**Evidence.** STAGE-1-PROMPT.md line 356 names 4.3.2. BLUEPRINT-04-place.md line 154 (4.3.2 How it works): "The flat is up the stair from the office: Sheila shows it in the first hour, on the story lane's timing (his decision 15 of 29 Nov), with the fare book and the locked inner door; ... Frank sleeps there; sleeping skips the night, is never a need, and the game saves." Line 159 (system pass): "Stage 1 (S01) for the bed, the save and the letters".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2 Finish (line 359), after:

> each of her six lines at the thing itself;

insert:

> the flat is up the stair from the office, where Frank sleeps and the game saves (4.3.2);

**Why.** The clause is 4.3.2's own stage 1 obligation (BLUEPRINT-04-place.md lines 154 and 159), and the step builds the part with no Finish clause.

Final merged C2 Finish under these three text mends (item 1 is a question):

> Finish: Sheila walks her round on her own routine and says each of her six lines at the thing itself; the flat is up the stair from the office, where Frank sleeps and the game saves (4.3.2); the verbs mark Frank as stopped or smoking, not as loitering (1.1.7); sit, smoke and read work at their places; a letter or paper Frank holds opens on screen with its words (6.10).

---

## C2b The Hook's sound

The block: STAGE-1-PROMPT.md heading 5, "C2b The Hook's sound", lines 362 to 368 (Builds 5.5.3 5.5.4 5.5.7 SND-TV-WALLS SND-KEYSCENE-PASS 2.1.6 SND-34 SND-35 8.4.1; Reads blueprint/SOUND-PLAN.md; the played key scenes; data/sounds.json; Proves S01's sounds).

### 1. C2b builds SND-35 and 2.1.6 but its Finish has no ferry-horn clause, and its Reads omits timetables.json

**Problem.** C2b's Builds names SND-35 (the ferry horn by timetable) and 2.1.6 (whose coverage note says stage 1 light is "dates in talk and the ferry horn by timetable"). The Finish has no ferry-horn clause, so a silent or wrongly timed horn passes. The Reads names data/sounds.json only, not data/timetables.json, where the ferry's departures and `sound_timetable.ferry_horn` live.

**Evidence.** STAGE-1-PROMPT.md line 364 names 2.1.6 and SND-35; COVERAGE-1.csv 2.1.6 note: "Light in stage 1: dates in talk and the ferry horn by timetable (his picks of 2 Dec)." SOUND-PLAN.md line 115 (SND-35): "The Meridian Ferry sounds one blast at each departure from the Hook (timetables.json ferry) ... Test A: over a game day the ferry blasts equal the day's departures in the timetable (none on a day or hour with no sailing)." BLUEPRINT-02-town.md line 107 (2.1.6 detail): "Test: S: a horn event exists for each departure in the data and for no other minute". data/timetables.json `ferry.mon_sat.departures_from_hook` and `sound_timetable.ferry_horn.test`. REVIEW-STAGE-1-PROMPT-2026-12-07.md S1 gives the exact clause.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2b Finish (line 367), replace:

> every cue the played key scenes name is in sounds.json with its file or marked owed.

with:

> every cue the played key scenes name is in sounds.json with its file or marked owed. The ferry horn sounds at each departure in timetables.json and at no other minute (2.1.6).

and in C2b Reads (line 365), replace:

> data/sounds.json.

with:

> data/sounds.json, timetables.json.

**Why.** SND-35 and 2.1.6 both put the ferry horn's test on the departures in timetables.json (SOUND-PLAN.md line 115; BLUEPRINT-02-town.md line 107); S1 of the prompt review names the clause, and the data says `sound_timetable.ferry_horn.test` is "a blast event exists for each departure in the data and for no other minute".

### 2. C2b builds 2.1.6 but its Finish never tests the dates, weekday and Christmas words in talk

**Problem.** COVERAGE-1.csv's 2.1.6 note says stage 1 light is "dates in talk and the ferry horn by timetable". The Finish adds neither of 2.1.6's date tests: a line's date, weekday and weeks or days to Christmas must equal the clock on every seeded day, and no line may be typed with a date. A build with a hard-typed date passes the Finish.

**Evidence.** BLUEPRINT-02-town.md line 106 (2.1.6 detail): "The words come from tokens filled from the clock ({date_said}, {weekday}, {weeks_to_christmas}, {days_to_christmas}), never typed into a line, so a save replays them ... Test: S: a line's date, weekday and weeks or days to Christmas equal the clock's on every seeded day; no line is typed with a date." data/timetables.json `talk.dates_in_talk`. REVIEW-STAGE-1-PROMPT-2026-12-07.md table row 21: "2.1.6 X | C2b | ... dates in talk untested (S1)".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2b Finish (line 367), after:

> The ferry horn sounds at each departure in timetables.json and at no other minute (2.1.6).

insert:

> A line's date, weekday and weeks or days to Christmas equal the clock's on every seeded day, and no line is typed with a date (2.1.6).

**Why.** The test is 2.1.6's own (BLUEPRINT-02-town.md line 106) and the step's coverage note names dates in talk as part of the stage 1 light built here.

### 3. C2b builds 5.5.4 and 5.5.7 but its Finish has no room-crossfade or speech-first mix check

**Problem.** C2b's Builds names 5.5.4 (rain and rooms) and 5.5.7 (the mix). Their own tests are specific: across a doorway the shared reverb's wet level changes over at least 0.5 s (SND-16), and during a spoken line the bed is at least 6 dB under the voice (SND-24). C2b's Finish asks only that loops and timed sounds are heard by mix(); a build with a jump-cut reverb or a bed masking speech passes.

**Evidence.** STAGE-1-PROMPT.md line 364 names 5.5.4 and 5.5.7. SOUND-PLAN.md line 81 (SND-16): "Test A: crossing a door, the reverb's wet level changes over at least 0.5 s; E: no audible jump." SOUND-PLAN.md line 98 (SND-24): "Test A: during a spoken line the bed is at least 6 dB under the voice." BLUEPRINT-05-looks-sound.md line 253 (5.5.4): "Rooms change the echo at the doorway; in the prototype there is a reverb when inside but no echo at doorways." Line 257 (5.5.4 Prep): "A test: wet level changes over at least 0.5 s". Line 281 (5.5.7 How it works): "talk lowers the beds"; line 285 (Prep): "during a spoken line the bed is at least 6 dB under the voice".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2b Finish (line 367), after:

> a television murmurs through lived-in walls at night;

insert:

> crossing a door changes the room reverb's wet level over at least 0.5 s with no audible jump (5.5.4, SND-16); during a spoken line the bed is at least 6 dB under the voice (5.5.7, SND-24);

**Why.** Both checks are the parts' own test lines (SOUND-PLAN.md lines 81 and 98) for parts the block builds with no Finish clause.

### 4. C2b builds 8.4.1 but its Finish has no sound-shown clause

**Problem.** C2b's Builds names 8.4.1 (visual stand-ins for sound cues), whose stage 1 is sound shown: with the assist on, a short word at the screen's edge for the four cues, and none with it off. The Finish has no clause for it, so an assist that shows nothing, or shows words with the assist off, passes.

**Evidence.** STAGE-1-PROMPT.md line 364 names 8.4.1; COVERAGE-1.csv 8.4.1 note: "Light in stage 1 (its chapter's stage line), full in stage 2: sound shown, an assist off by default: a short word at the screen's edge, on the side it comes from, for each sound Frank hears by the sound map ... STAGES.csv places the part in stage 2 (S18)." BLUEPRINT-08-technical.md line 74 (8.4.1 How it works): "Sound shown, an assist off by default for deaf and hard-of-hearing players: a short word at the screen's edge when Frank makes a loud noise ('door forced', 'glass', 'running on cobbles'), when the street goes quiet, or when a shout or a car is heard. It shows what Frank hears and never what anyone knows or thinks, and no ring, gauge or other measure is drawn. With only this assist on, every other measure is unchanged." SOUND-PLAN.md line 100 (SND-26 Test A): "each of the four (a loud noise of Tom's, a street gone quiet, a shout, a car heard) produces its word when the assist is on, none when off."

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2b Finish (line 367), after:

> during a spoken line the bed is at least 6 dB under the voice (5.5.7, SND-24);

insert:

> with the sound-shown assist on, each of the four cues (Frank's loud noise, a street gone quiet, a shout, a car heard) shows its word at the screen's edge and none shows with the assist off (8.4.1, SND-26);

**Why.** The clause is SND-26's own test (SOUND-PLAN.md line 100): its coverage note gives "a short word at the screen's edge, on the side it comes from, for each sound Frank hears by the sound map (G12) from out of the picture or behind him", with the siren in stage 2; SND-26's four-cue test is the nearest measurable form of 8.4.1's stage 1 light; without it the assist has no check in the Finish.

Final merged C2b Finish under these four mends:

> Finish: every loop and timed sound of the Hook heard by mix(); a television murmurs through lived-in walls at night; crossing a door changes the room reverb's wet level over at least 0.5 s with no audible jump (5.5.4, SND-16); during a spoken line the bed is at least 6 dB under the voice (5.5.7, SND-24); with the sound-shown assist on, each of the four cues (Frank's loud noise, a street gone quiet, a shout, a car heard) shows its word at the screen's edge and none shows with the assist off (8.4.1, SND-26); every cue the played key scenes name is in sounds.json with its file or marked owed. The ferry horn sounds at each departure in timetables.json and at no other minute (2.1.6). A line's date, weekday and weeks or days to Christmas equal the clock's on every seeded day, and no line is typed with a date (2.1.6).

---

## C2c The radio station

The block: STAGE-1-PROMPT.md heading 5, "C2c The radio station", lines 370 to 376 (Builds 5.7.1 FIT-P09 2.4.5 SND-28; Reads 5.5.7; data/sounds.json, light-weather.json; build/pc/MEDIA.json; Proves the station's hours).

### 1. C2c's weather-bulletin clause tests one day, not 30 days and tomorrow

**Problem.** The Finish says "the weather bulletin matches the seeded day". The part it builds, SND-28, and 5.7.1's Standard require every bulletin's words for today and tomorrow to equal the seeded weather over 30 seeded days, including a bright spell when the seed draws one. A single-day check passes with tomorrow wrong, with a bright spell misread, or with a forecast that is right on one day only.

**Evidence.** STAGE-1-PROMPT.md line 375 (C2c Finish) and line 372 (Builds 5.7.1, SND-28). SOUND-PLAN.md line 108 (SND-28 Test A): "over 30 seeded days, every bulletin's words for today and tomorrow equal that day's drawn weather in the weather log (pass: no difference; a bright spell is read when the seed draws one)". BLUEPRINT-05-looks-sound.md line 328 (5.7.1 Standard): "the radio's forecasts always right Test: canon gate; S: over 30 seeded days every bulletin's today and tomorrow equal the weather log (SND-28)". data/light-weather.json `weather.radio_forecast.rule`: "the radio's forecasts are always right: a bulletin reads the seeded days exactly, today and tomorrow, including a sunny interval when the seed draws one; no forecast is ever wrong or softened".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2c Finish (line 375), replace:

> the weather bulletin matches the seeded day;

with:

> over 30 seeded days, every bulletin's words for today and tomorrow equal that day's drawn weather in the weather log (pass: no difference; a bright spell is read when the seed draws one);

**Why.** The words are SND-28's own Test A (SOUND-PLAN.md line 108), restated in 5.7.1's Standard (BLUEPRINT-05-looks-sound.md line 328).

### 2. C2c builds 2.4.5 but its Finish has no dedications, ferry-times or sea-forecast check, and its Reads omits timetables.json

**Problem.** C2c's Builds names 2.4.5 and its COVERAGE note says stage 1 light is "radio dedications, ferry times and the sea forecast on the station (his picks of 2 Dec)". The Finish has none of the three. A build with a dedication whose {to} or {from} is not an adult from the people records, a bulletin naming a sailing not in the data, or a sea forecast unrelated to the drawn day passes. C2c's Reads names data/sounds.json and light-weather.json only, not data/timetables.json, which holds `radio_lines` (ferry times, sea forecast, dedications) and the ferry data.

**Evidence.** STAGE-1-PROMPT.md line 372 names 2.4.5; COVERAGE-1.csv 2.4.5 note: "Light in stage 1: radio dedications, ferry times and the sea forecast on the station (his picks of 2 Dec)." BLUEPRINT-02-town.md line 340 (2.4.5 detail): "Test: S: every {to} and {from} resolves to an adult; the content gate finds no drink, chance or child; the departure a bulletin names is the next in the data at every game hour of a week." data/timetables.json `radio_lines.ferry_times.test`: "S: for every game hour of a week, the departure a bulletin names is the next in the data; the Sunday line equals ferry.sun"; `radio_lines.sea_forecast.test`: "S: for every drawn day type the bulletin's sea line equals its table row; no rule reads the wind words"; `radio_lines.dedications.test`: "S: every {to} and {from} resolves to an adult person; no line names a drink, a game of chance or a child (content gate)". BLUEPRINT-02-town.md line 80 (sea forecast detail): same sea-line test. REVIEW-STAGE-1-PROMPT-2026-12-07.md S1 gives the dedications and ferry-times clause.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2c Finish (line 375), replace:

> an owed item is silence for its length.

with:

> an owed item is silence for its length. Every {to} and {from} in a dedication resolves to an adult in the people records; each bulletin names the next departures in timetables.json and the Sunday line equals ferry.sun; the sea line matches its table row for the day's drawn type (2.4.5).

and in C2c Reads (line 373), replace:

> data/sounds.json, light-weather.json; build/pc/MEDIA.json.

with:

> data/sounds.json, light-weather.json, timetables.json; build/pc/MEDIA.json.

**Why.** The clauses are 2.4.5's own detail tests (BLUEPRINT-02-town.md line 340) and data/timetables.json `radio_lines`; the dedication test reads the adult check from the people records (age in data/people/), S1 names the first two, and COVERAGE-1.csv's note names the sea forecast as part of the same stage 1 light. Any air flag stays with item 4's question.

### 3. C2c builds 5.7.1 and FIT-P09 but its Finish has no music count, licence, content, no-score or placement check

**Problem.** C2c's Builds names 5.7.1, FIT-P09 and SND-28. Their tests require 10 to 12 music briefs and recipes in data, each carrying its tool and licence line (with files owed counting as present, since music comes only from his PC), the content check finding no real band, brand, drink or gambling word in any item, no score in stage 1, no music station in the cab, and music only where it plays in the world. The Finish has only the sets in the caff and office, the weather, the filter and owed silence, so a build with one instrumental, an unlicensed file, a real band name, a score, or a cab radio station passes.

**Evidence.** BLUEPRINT-05-looks-sound.md line 327 (5.7.1 How it works): "Stage 1 plays 10 to 12 period-style instrumentals ... There is no score in stage 1 ... Music is heard only where it plays in the world ... a set in the caff or the office, a shop, a window at night, the chapel organ." Line 328 (5.7.1 Standard): "No real bands, lyrics or brands (canon); content from the allowlist or the studio's own, only on licences that never expire; no score in stage 1 (2 Dec); the radio's forecasts always right". SOUND-PLAN.md line 108 (SND-28 Test A): "the music count is 10 to 12 and each file or recipe carries its tool and licence line; the content check finds no real band, brand, drink or gambling word in any item". SOUND-PLAN.md line 93 (SND-22 Test A): "every music file or recipe carries its tool and licence line; the content check finds no real band names". BLUEPRINT-05-looks-sound.md line 340 (FIT-P09 How it works): "No music station in the cab. Music is heard only where it plays in the world ... The check is the audio files listed against the allowlist and canon's fictional-brands rule."

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C2c Finish (line 375), after:

> every item through the small-speaker filter;

insert:

> the music count is 10 to 12 music briefs and recipes in data, each carrying its tool and licence line, with files owed counting as present; the content check finds no real band, brand, drink or gambling word in any item; no score plays in stage 1; no music station plays in the cab, and music is heard only where it plays in the world (5.7.1, FIT-P09, SND-28);

**Why.** The clauses are the tests of 5.7.1 (BLUEPRINT-05-looks-sound.md line 328), SND-28 (SOUND-PLAN.md line 108) and FIT-P09 (BLUEPRINT-05-looks-sound.md line 340), all built at C2c with no Finish clause. The count is of music briefs and recipes in data, with files owed counting as present, because the binding rule (STAGE-1-PROMPT.md heading 2, Q8) puts music only from his PC, so the cloud build owes the files rather than owning them. The music-count clause waits on item 4's answer, as item 2's adult test waits on the air flag.

### 4. C2c's radio content, station name and the air flag are not yet in the tree's data

**Problem.** C2c builds the local station, but on stage-1-build data/sounds.json `radio.stage_1` is only a shape: `station.name` is null and says the name is owed to the brand list; there are no links, bulletins, adverts or music files under it. data/timetables.json `radio_lines.dedications.templates` holds 5 templates and says "lines owed: at least 6 per kind" (2.4.5 requires at least 6 lines per kind). No data/people file carries an air flag, though 2.4.5's dedication test needs "every {to} and {from} resolves to an adult person" flagged for the air. BUILD-METHOD 4.13 says a writing-lane job writes the radio's links, bulletins and adverts and the music briefs before C2c (advisor 7 Dec), and the station's spoken items stay silent until his PC files arrive. A builder cannot write those lines (heading 2: never write story prose; 4.13: written in the cloud, never by the builder).

**Evidence.** data/sounds.json `radio.stage_1.station`: `"name": null`, `"name_note": "to be minted on the brand list (letters-and-print.json owns brand names) and run through canon-gate; Cutter FM stays the pirate station, which comes later"`, `"first_draft": "the presenters, programme grid and tune pools above are a first draft the writing-lane job (4.13) adapts to the local station; none of it is final"`. data/timetables.json `radio_lines.dedications.rules`: "names are adults from people/ flagged for the air"; `"lines owed: at least 6 per kind (first value)"`; `radio_lines.rules`: "text only here; the stage 1 station has no name yet (sounds.json radio.stage_1.station.name null)". The 119 files in data/people/ have keys id, cast_id, called, name, age, sex, role, kind, voice, look, temper, regard, keepsQuiet, temper_why, home, sched, speaker_kind, lines, card, can_die, invented, src, and optional fallback_role, fight_kind, name_ladder, never_called, soft_keys; none has an air flag. BUILD-METHOD.md 4.13: "The radio's links, bulletins and adverts and the music briefs ... are written by a writing-lane job ... which the advisor starts in daytime before step C2c (advisor 7 Dec; not before launch)".

**Question for the advisor.** Before C2c opens, who lands the writing-lane radio content on stage-1-build (station name, links, bulletins, adverts, dedications, 10 to 12 music briefs) and adds the air flag to the chosen adults in data/people/? Recommendation: the writing-lane job's output is folded into data/sounds.json and data/timetables.json with the station name run through canon-gate, and the chosen people records get a boolean air flag (or named dedications are dropped and the test reads only the five unnamed template kinds).

Final merged C2c Finish under the three text mends (item 4 is a question):

> Finish: the station heard by mix() on the caff's and the office's sets; over 30 seeded days, every bulletin's words for today and tomorrow equal that day's drawn weather in the weather log (pass: no difference; a bright spell is read when the seed draws one); every item through the small-speaker filter; the music count is 10 to 12 music briefs and recipes in data, each carrying its tool and licence line, with files owed counting as present; the content check finds no real band, brand, drink or gambling word in any item; no score plays in stage 1; no music station plays in the cab, and music is heard only where it plays in the world (5.7.1, FIT-P09, SND-28); an owed item is silence for its length. Every {to} and {from} in a dedication resolves to an adult in the people records; each bulletin names the next departures in timetables.json and the Sunday line equals ferry.sun; the sea line matches its table row for the day's drawn type (2.4.5).

---

## C3 The act menu

The block: STAGE-1-PROMPT.md heading 5, "C3 The act menu", lines 378 to 384 (Builds L1 RT2-03 2.14.1 3.2.6 3.6.6 3.6.7 3.6.8 RT-14 8.8 10.11 R01 R20 R21 R22 ai-brain/BRAIN-SWITCH.md and nine talk verbs; Reads 6.7 3.6.1; FOUNDATION B.5; data/line-situations.json, lines/frank.json; Proves S01's talk lines).

### 1. C3's Finish requires all ten talk acts but its Builds and COVERAGE omit verb:talk-insult, which COVERAGE puts at C21

**Problem.** C3's Finish says "all ten talk acts on the menu with a named person", RT-14 names ten acts including insult, and FINISH-1's EX-10 requires all ten acts on the menu at every talk with a named person. C3's Builds lists only nine talk verbs: ask, agree, refuse, offer, threaten, promise, claim, smalltalk and leave. `verb:talk-insult` is not in C3's Builds; COVERAGE-1.csv assigns it to C21 (proved by N02, not S01). A builder following C3's Builds cannot put all ten acts on the menu at C3, so C3's Finish cannot be met as written.

**Evidence.** STAGE-1-PROMPT.md line 380 (C3 Builds) lists verb:talk-ask, verb:talk-agree, verb:talk-refuse, verb:talk-offer, verb:talk-threaten, verb:talk-promise, verb:talk-claim, verb:talk-smalltalk, verb:talk-leave, with no verb:talk-insult; line 383 (C3 Finish) says "all ten talk acts on the menu with a named person". BLUEPRINT-06-interface.md line 268 (6.7 How it works): "Each typed line is read into at most one of RT-14's ten acts (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave)". BLUEPRINT-03-story.md line 580 (3.6.6 depth audit): "the act menu is the Ledger's claim builder (Ledger v2 L5.4) widened to all ten of RT-14's acts ... insult, small talk, leave (always) ... Stage 1." FINISH-1.md line 112 (EX-10): "each of the ten acts on the menu at every talk with a named person". data/verbs.json line 470 has `"id": "talk-insult"`, stage 1, core true. COVERAGE-1.csv line 584: `verb:talk-insult,core verb,C21,N02,...`.

**Question for the advisor (a build-order choice).** Either move `verb:talk-insult` from C21 to C3: append `verb:talk-insult` to C3's Builds line 380, change COVERAGE-1.csv's `verb:talk-insult` row to `built_in_step` C3, `proved_by` S01, `oracle_folder` test/oracles/C3/, `driver` test/drivers/S01/, and set its check_id to `C3:S01:verb:talk-insult`; or keep it at C21 and change C3's Finish to say "the nine talk acts built by now on the menu with a named person". Recommendation: move it to C3, because C3 is where the act menu is built, 3.6.6 puts all ten acts in stage 1 and FINISH-1 EX-10 names ten on the menu at every talk; C21 then still proves every remaining act by keys and pad (N02).

### 2. C3's typed-line clause is wrong against R20 and 6.7, and omits RT-14's own measured bar

**Problem.** The Finish says "a typed line is at most one act, and one matching no suggested line is none". There is no "none" outcome in RT-14 or 6.7: every typed line, whatever its form, is read into at most one of the ten acts and answered in character; two conflicting acts are answered as not understood. "Matching no suggested line is none" makes the reader's correctness depend on the suggested-line list, which RT-14 does not use, and lets a reader that always answers "none" pass the Finish while failing RT-14's labelled set. The Finish also never states RT-14's bar: at least 95% of 300 lines and 90% of 67 hard lines, and every amount read exactly. RT-14's memory clauses (every offer, threat, promise and lie enters the hearer's memory; two conflicting acts enter no memory) cannot be tested at C3 because the memory store is built at C19 (its Records line: "the memory store with its seven slots").

**Evidence.** STAGE-1-PROMPT.md line 383 (C3 Finish). BLUEPRINT-06-interface.md line 268 (6.7 How it works): "Each typed line is read into at most one of RT-14's ten acts (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave) with its nouns ... whatever its form (repeated, very long, in another language, nonsense) it is answered in character, in English, by the speaker's temper ... (R20, absorbed)." Line 277 (6.7 experience pass): "a typed line in which the reader finds two conflicting acts is answered as not understood, in character ('You what?'), and nothing enters anyone's memory (R20: a typed line is at most one act)." BLUEPRINT-06-interface.md line 283 (RT-14 Standard): "On the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, period, modern, terse and misspelt, 67 hard), the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines; every amount read exactly; every offer, threat, promise and lie enters the hearer's memory." production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl holds 300 lines, 67 marked hard, each with fields `act`, `amount_gbp`, `lie` and `also_ok`. FINISH-1.md line 112 (EX-10): "a typed line read as two conflicting acts is answered as not understood, with nothing entered in any memory".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C3 Finish (line 383), replace:

> a typed line is at most one act, and one matching no suggested line is none;

with:

> a typed line is read into at most one of RT-14's ten acts and answered in character, and two conflicting acts are answered as not understood; on the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, 67 hard) the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines, and every amount is read exactly (RT-14, R20, 6.7);

and carry RT-14's memory clauses to C19, where the memory store is built: in C19 Finish (line 503), replace:

> what Frank did comes back to his face.

with:

> what Frank did comes back to his face; every offer, threat, promise and lie enters the hearer's memory, and a typed line with two conflicting acts enters no memory (RT-14, 6.7).

**Why.** The clause is RT-14's own Standard and test (BLUEPRINT-06-interface.md line 283), 6.7's not-understood rule (line 277) and R20's at-most-one-act rule; the old "none" wording has no source and makes a do-nothing reader pass. The 95% and 90% labelled-set bar is RT-14's own Standard (BLUEPRINT-06-interface.md line 283), but heading 3 says that in the cloud typed lines are read by the written path (3.6.6, R20) with no model call, so question 5 asks the advisor whether RT-14's bar applies unchanged to that written reader. The memory halves wait for the memory store built at C19 (STAGE-1-PROMPT.md line 504, C19 Records), so they are carried there instead of into C3's Finish.

### 3. C3 Reads omits the RT-14 labelled set its own Standard runs on

**Problem.** C3 builds RT-14 and its Finish now carries RT-14's labelled-set test, but its Reads names 6.7, 3.6.1, FOUNDATION B.5, data/line-situations.json and lines/frank.json only. The file the Standard measures against, production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl, is not named, so a builder or oracle following Reads alone cannot find it.

**Evidence.** STAGE-1-PROMPT.md line 381 (C3 Reads) has no typed-talk path. BLUEPRINT-06-interface.md line 283 names `typed-talk/RT14-SET-2026-11-21.jsonl` (under production/lane/design-proof/). The file exists at production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl with 300 JSON lines.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C3 Reads (line 381), replace:

> data/line-situations.json, lines/frank.json.

with:

> data/line-situations.json, lines/frank.json; production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl.

**Why.** RT-14's Standard and Test name that labelled set (BLUEPRINT-06-interface.md line 283); without it in Reads the test cannot be run from the block.

### 4. C3 builds 8.8 and R21 but its Finish has no runtime content-guard check

**Problem.** C3's Builds names 8.8 (runtime content guards) and R21 (content held by meaning), and COVERAGE-1.csv's 8.8 note says "The runtime content guard on every suggested and typed line; the content scan also runs from A1." The Finish has no clause for it, so a suggested or typed line carrying a banned meaning (drink, gambling, a child, a slur) passes every Finish clause.

**Evidence.** STAGE-1-PROMPT.md line 380 names 8.8 and R21. COVERAGE-1.csv 8.8 note: "The runtime content guard on every suggested and typed line; the content scan also runs from A1." BLUEPRINT-08-technical.md line 213 to 215 (8.8): "Runtime content guards. The content rule on live speech and crowd generation." RULES-R01-R23.md line 127 (R21): "Content is held by meaning: canon's content rule binds every written and generated line by what it means, not only its words; each kind has a stated ceiling; every generated line passes a reader of meaning before it is heard; ... Law: canon content rule (enforced in 8.8)."

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C3 Finish (line 383), after:

> the AI notice once before the first talk;

insert:

> the runtime content guard screens every suggested and typed line by meaning before it is heard (8.8, R21);

**Why.** The check is the coverage note's own description of 8.8 and R21's rule (RULES-R01-R23.md line 127); the step builds both parts with no Finish clause.

### 5. C3's labelled-set bar is RT-14's own, and heading 3 makes the cloud's typed reader the written path with no model call

**Problem.** C3's Finish, under item 2's mend, sets RT-14's 95% and 90% labelled-set bar on the typed-line reader. Heading 3 says that in the cloud typed lines are read by the written path (3.6.6, R20) with no model call, while RT-14's Standard names the labelled set without saying whether the bar was measured for that written reader or for a model-backed one. If the bar was meant for a model-backed reader, the cloud builder's written reader could be held to a bar it was not designed for.

**Evidence.** STAGE-1-PROMPT.md heading 3: "Talk in the cloud: typed lines are read by the written path (3.6.6, R20), with no model call." BLUEPRINT-06-interface.md line 283 (RT-14 Standard): "On the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, period, modern, terse and misspelt, 67 hard), the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines; every amount read exactly; every offer, threat, promise and lie enters the hearer's memory." production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl holds 300 lines, 67 marked hard.

**Question for the advisor.** Does RT-14's 95% and 90% labelled-set bar apply unchanged to the cloud's written reader (3.6.6, R20, no model call)? Recommendation: yes, the bar applies unchanged, because RT-14's Standard names the labelled set without naming a reader, and heading 3 makes the written path the only typed-line reader in the cloud; alternative: the advisor sets a separate bar for the written reader and the clause in item 2 names it.

Final merged C3 Finish under the three text mends (items 1 and 5 are questions):

> Finish: S01's talk by keys, by pad and typed; the ten talk acts on the menu with a named person (subject to item 1); a typed line is read into at most one of RT-14's ten acts and answered in character, and two conflicting acts are answered as not understood; on the labelled set typed-talk/RT14-SET-2026-11-21.jsonl (300 lines, 67 hard) the reader's act matches the label or an allowed alternative on at least 95% of lines and 90% of hard lines, and every amount is read exactly (RT-14, R20, 6.7; subject to item 5); the AI notice once before the first talk; the runtime content guard screens every suggested and typed line by meaning before it is heard (8.8, R21); every act a deed. RT-14's memory clauses are carried to C19's Finish (item 2's second mend).

---

## C4 The Ledger

The block: STAGE-1-PROMPT.md heading 5, "C4 The Ledger", lines 386 to 392 (Builds S01 6.2.1 6.2.2 6.2.3 7.1 INV-19 TP-03.6 R08; Reads 6.1.1 6.1.2 R22; data/ledger-texts.json; Proves S01 whole).

### 1. C4's Finish asks for the four pages and the Money page's shape, but 6.2.4 is neither built nor read and the four pages are not named

**Problem.** The Finish says "the Ledger's four pages" and "the Money page in shape only". 6.2's system pass lists six pages (Open, People, Holdings, Arrangements, Day book, Money in words), and its stage line says stage 1 is Open, People, Day book and Money in words. C4's Builds lists 6.2.1, 6.2.2 and 6.2.3 only; 6.2.4 (Money in words) is not in Builds or Reads, and COVERAGE-1.csv assigns 6.2.4 to C8 with the note "The Money page's shape is built at C4 with the Ledger's four pages (INV-19)". An oracle written from the Finish can pick any four of the six pages, and the builder is never told to read 6.2.4's shape.

**Evidence.** STAGE-1-PROMPT.md line 388 (Builds 6.2.1 6.2.2 6.2.3, no 6.2.4) and line 389 (Reads 6.1.1 6.1.2 R22; data/ledger-texts.json). BLUEPRINT-06-interface.md line 67 (6.2 system pass rule 4): "Six pages, each a view over records and never a store of its own (one home per fact): Open (6.2.3), People (6.2.1), Holdings (6.2.6), Arrangements (6.2.7), Day book (6.2.2), Money in words (6.2.4); Frank's reading (6.2.5) at the back." Line 73: "Stage: 1 for Open, People, the Day book, Money in words, the taps and the builder (S03, S06); 2 for Holdings, Arrangements and the two hands; 3 for planted stories and the monthly fold." Line 127: "### 6.2.4 Money in words". COVERAGE-1.csv line 245 (6.2.4 row): built_in_step C8, note "The Money page's shape is built at C4 with the Ledger's four pages (INV-19); money in words, and the Money page oracle, at C8".

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C4 Reads (line 389), replace:

> 6.1.1 6.1.2 R22;

with:

> 6.1.1 6.1.2 6.2.4 R22;

and in C4 Finish (line 391), replace:

> the Ledger's four pages; every line traces to a deed Frank saw, heard or was told, the cause said; the Money page in shape only.

with:

> the Ledger's four stage 1 pages (Open, People, Day book and Money in words; 6.2's stage line), with Money in words in shape only (6.2.4); every line traces to a deed Frank saw, heard or was told, the cause said.

**Why.** 6.2 names six pages and only four stage 1 pages (BLUEPRINT-06-interface.md lines 67 and 73); 6.2.4 is the Money page part and its coverage note gives its shape to C4, so C4 must read it and name the four pages it means.

### 2. C4's Ledger-line trace, TP-03.6 and the frozen monitor disagree on how a line read from a paper or done by Frank is recorded

**Problem.** C4's Finish says "every line traces to a deed Frank saw, heard or was told". C4's Builds names TP-03.6, which records the source as "saw, heard, told, read". The frozen monitor accepts only `saw`, `heard`, `told` and `did` (a deed Frank did himself) and fails any other `how`. A Ledger line from a letter Frank reads cannot be marked `read` without failing the monitor; a line about Frank's own act needs `did`, which the Finish does not name. The plan, its part and the frozen check do not agree on the set.

**Evidence.** STAGE-1-PROMPT.md line 391 (C4 Finish) and line 388 (Builds TP-03.6). TECH-PLAN.md line 75: "The Ledger keeps only what Tom saw, heard or was told, as records `{t, kind, who, where, source (saw, heard, told, read), text}`." harness/monitors/monitors.mjs line 28: "Every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3; 4.5.5), the cause said from C4 on"; lines 203 to 207 accept `line.how` only in `saw`, `heard`, `told` or `did` (and `did` requires `dd.by === 'frank'`), else add "has no way of knowing". harness/README.md: same line. data/letters-and-print.json `letter_mickey_will.goes_in_ledger`: true, trigger "the first read, in the flat".

**Question for the advisor (the record shape is a design choice).** How is a letter or paper Frank reads recorded in the Ledger-line trace, and how is a deed Frank did himself recorded? Recommendation: the game records a paper read as `how: "saw"` (he saw the paper; the deed is the reading or the thing) or as a `did` deed when Frank opens it, and Frank's own deeds as `how: "did"`; the Finish then reads "a deed Frank saw, heard, or did, or was told of"; alternatively a verifier amends the frozen monitor to accept `read` with an audit line, and the Finish names `read`. Either way one of the three texts changes; the advisor picks.

### 3. C4 builds 7.1 but its Finish never names 7.1's bar log or S01's opening bars

**Problem.** C4's Builds names 7.1, and COVERAGE-1.csv's note says C4 builds the bar log, general, logging each 7.1 bar on any run from New game, and holds S01's opening bars (control within 1.5 minutes, the ferry shot skippable, no 60 s without a choice or control, the AI notice once before the first talk). The Finish says "S01 whole twice" and never names the bar log or its opening bars; a build that logs no bars, or whose ferry shot cannot be skipped, passes every clause.

**Evidence.** STAGE-1-PROMPT.md line 388 names 7.1; line 391 Finish has no bar-log clause. COVERAGE-1.csv 7.1 note: "built at C4 as the bar log, general, logging each 7.1 bar on any run from New game, and held on S01's opening bars (control within 1.5 minutes, the ferry shot skippable, no 60 s without a choice or control, the AI notice once before the first talk)". BLUEPRINT-07-shape.md lines 10 and 16 (7.1): "Minute by minute, on the story lane's timing (his decision 15 of 29 Nov): control at 0:20, the first fare with the hands within 3 min, a choice and a deed within 20, Ron's ask on the first night (about real minute 28 to 31), the landing after ten, the debt book on Tuesday morning." Vetting of 7.1's full bars is at D2 by the coverage note; C4's light check is the bar log plus S01's opening bars.

**Mend.** In production/lane/build-plan/STAGE-1-PROMPT.md, C4 Finish (line 391), replace:

> S01 whole twice;

with:

> S01 whole twice; the 7.1 bar log runs on every run from New game and holds S01's opening bars (control within 1.5 minutes, the ferry shot skippable, no 60 s without a choice or control, the AI notice once before the first talk);

**Why.** The block builds 7.1 and its coverage note fixes the stage 1 light at C4 as the bar log and S01's opening bars (COVERAGE-1.csv 7.1 note; BLUEPRINT-07-shape.md line 10).

Final merged C4 Finish under the two text mends (item 2 is a question):

> Finish: S01 whole twice; the 7.1 bar log runs on every run from New game and holds S01's opening bars (control within 1.5 minutes, the ferry shot skippable, no 60 s without a choice or control, the AI notice once before the first talk); the Ledger's four stage 1 pages (Open, People, Day book and Money in words; 6.2's stage line), with Money in words in shape only (6.2.4); every line traces to a deed Frank saw, heard or was told, the cause said. The Ledger-line trace counts from here. From C5 (LOOK-FIRST-1): AX-11's pass over the cues C1 to C4 add (the high-contrast edge on the crowd, the act menu, the Ledger's pages), a fresh reviewer naming each; street to shop settles within 4.5 s into each shop interior C1 to C4 add, and none of those interiors shows a black frame.
