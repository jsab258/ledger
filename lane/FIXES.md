# J28: the plans of C25 to D3, mended before they are built

Written 14 December 2026 by the Flash lane (job J28, slice 1), revised in slice 2 after Claude's check 1.
From a read of stage-1-build's tree in this worktree. Nothing in this file changes a plan, a part, data or a test. Every mend below is a proposal, quoted
against the words it replaces, with its file and step. Every question is for the advisor, with a recommendation
marked; where a mend would need a design or scope decision it is a question instead.

Sources read: the thirteen blocks C25 to D3 in production/lane/build-plan/STAGE-1-PROMPT.md (lines 546 to 648);
COVERAGE-1.csv rows for every Builds and Reads id in those blocks; the blueprint sections those blocks name,
in production/lane/blueprint/BLUEPRINT-01 to 12 and combat/COMBAT-SYSTEM.md; combat/SIM/results.json,
results-print.txt, combat_sim.py and SIM/README.md; FINISH-1.md (items 2, 3, 4, 6 and sections 4, 7, 10);
ONE-SHOT-PROMPT.md (S08, S09); NEW-STORIES.md (N03, N04, N05, N06); hype/SIGNATURE-MOMENTS.md (SM-01);
BUILD-METHOD.md; the data rows data/verbs.json, data/tune.json, data/sounds.json, data/crowd.json,
data/happenings.json, data/routines.json, data/jobs/mind_julie.json and mind_boxing.json,
data/side-stories/night_lodger.json, data/schemas.json, data/lines/frank.json; and J18's FIXES.md with its
three Claude checks and R11's review of J13 for the method. There are no test/oracles/C25 to D3 folders on
this tree (test/oracles holds A1 to A6, C5, C5b, C6, J14 and J16), so none of these mends is already covered
by an oracle.

## Counts

| Step | Problems | Mends proposed | Questions for the advisor | From J08a |
|---|---|---|---|---|
| C25 The first fight in the town | 1 | 1 | 0 | 0 |
| C26 The named witness | 0 | 0 | 0 | 0 |
| C27 Searching a downed man | 2 | 1 | 1 | 0 |
| C28 The town by hour and weather | 1 | 1 | 0 | 0 |
| C29 Happenings | 1 | 0 | 1 | 0 |
| C30 A side story | 1 | 0 | 1 | 0 |
| C31 Minding | 0 | 0 | 0 | 0 |
| C32 Hold-ups, light | 0 | 0 | 0 | 0 |
| C33 The quiet routes | 0 | 0 | 0 | 0 |
| C34 The counter lift and the coat slot | 0 | 0 | 0 | 0 |
| D1 The guards over every story | 1 | 1 | 0 | 0 |
| D2 The first-hour bars | 2 | 0 | 2 | 0 |
| D3 Replay and hand-off | 0 | 0 | 0 | 0 |
| All thirteen | 9 | 4 | 5 | 0 |

One rule: each numbered problem is counted once, as a mend when its answer is exact replacement text or a named
test or data change, and as a question when it needs the advisor's decision. In every row mends plus questions
equal problems. J08a's pre-check covered C6, C7 and B1 to B9 only, so its column is zero throughout. C34
shares C27 item 2 (the same `data/tools/` Reads line) and has no problem of its own.

---

## C25 The first fight in the town

The block: STAGE-1-PROMPT lines 546 to 552. Every Builds id exists and is homed at C25 in COVERAGE-1.csv, every
Reads id exists, and the Finish matches 1.3.9 and CS-15 on "control back within 60 real seconds of a beating".

### 1. Two parts still quote the simulator before its 8 December remake (stale lost shares)

**Problem.** J18's mends were taken into stage-1-build for 1.3.8 and FIT-P18 (BLUEPRINT-01-hands.md lines 367
and 729 now read results.json), but the same stale figures remain in 1.3.9 Standard and in COMBAT-SYSTEM.md
CS-15 Test, both built at C25.

**Evidence.** results.json (revision 1, seed 1990, n 2000, the 8 December remake per SIM/README.md) gives
`1v1 fists patient`: `frank_lost_pct` 3.6 (frank_win_pct 74.3); `2v1 fists patient`: `frank_lost_pct` 41.9
(frank_win_pct 27.4, `frank_win_of_decided_pct` 39.6). The blueprint's own updated CS-11 Test (COMBAT-SYSTEM.md
line 143) quotes the same 27.4% and 41.9%. The "39%" in CS-15 Test matches no lost figure; 39.6 is the 2 v 1 win
share of decided fights, so it is a figure taken from the wrong field.

Mend, in production/lane/blueprint/BLUEPRINT-01-hands.md line 378 (1.3.9 Standard), replace:

> Simulated Frank beaten or out, never dead: 5% of careful one-on-ones, 43% of two against one.

with:

> Simulated Frank beaten or out, never dead (results.json, revision 1, seed 1990, 2,000 fights a scenario):
> lost 3.6% of careful one-on-ones, 41.9% of two against one.

Mend, in production/lane/blueprint/combat/COMBAT-SYSTEM.md line 192 (CS-15 Test), replace:

> (5% of careful one-on-ones, 39% of 2 v 1)

with:

> (3.6% of careful one-on-ones, 41.9% of 2 v 1; results.json, revision 1, seed 1990, 2,000 fights a scenario)

**Why.** results.json is the home of every simulated figure (J18's rule, SIM/README.md's 8 December note), and
the blueprint's own CS-11 Test was mended to it; an oracle built from 5% or 43% or 39% would not match the
revision 1 results the builder runs.

---

## C26 The named witness

The block: STAGE-1-PROMPT lines 554 to 560. Checked with no real problem found: every Builds id (S08 N03 CS-17
2.2.2 GV-06 R03 R07 RT2-10) is homed at C26 in COVERAGE-1.csv; Reads 2.2.1 (C19), G12 (B6) and 2.5.3 (C18) are
all earlier steps; 2.2.2's Standard ("recognition gated by relationship, never by distance and light alone")
is the Finish's wording; CS-17's Standard and S08's Must happen lines match; RT2-10 is marked light for stage 1
and its STAGES.csv stage-2 placement is already recorded in its COVERAGE-1.csv note.

---

## C27 Searching a downed man

The block: STAGE-1-PROMPT lines 562 to 568. Builds ids (N04 CS-33 1.6.2 WI-P05 R05 R11 verb:search) are homed
at C27; Reads G13, R10 and CS-17 are earlier or same-step.

### 1. 1.6.2's Standard says search times are "to be set", though its own How it works and CS-33 set them

**Problem.** 1.6.2 Standard opens "none yet for times: search time per container and the noise of searching to
be set", while the same section's How it works states every one of those times and noises, CS-33 states the
downed-person and belt-kit times, and data/verbs.json's search row already carries them. A builder reading the
Standard can leave them unset and still claim the Standard met.

**Evidence.** BLUEPRINT-01-hands.md line 949 (1.6.2 How it works): "Search times are a drawer 2 s, a desk 4 s, a
wardrobe 5 s ... Searching makes noise (a drawer about 2 m, a forced cupboard about 10 m at night); in a dark
room it takes twice as long without a torch." The torch section's Standard (BLUEPRINT-01-hands.md line 1045)
repeats it: "In the same dark room, a search with the torch takes the table time and without it twice that".
CS-33 Standard (BLUEPRINT-01-hands.md line 552): "searching takes about 4 s (6 s for the belt kit)".
data/verbs.json, verb `search`, preconditions: "times by container (drawer 2 s, desk 4 s, wardrobe 5 s, person
4 s, constable's belt 6 s)".

Mend, in production/lane/blueprint/BLUEPRINT-01-hands.md line 950 (1.6.2 Standard), replace:

> none yet for times: search time per container and the noise of searching to be set.

with:

> search times and noise (data/verbs.json search; CS-33): drawer 2 s, desk 4 s, wardrobe 5 s, a downed person
> about 4 s and a constable's belt kit about 6 s; a drawer heard about 2 m, a forced cupboard about 10 m at
> night; in a dark room a search takes twice as long without a torch.

**Why.** The numbers are already set in the same part and in verbs.json; the Standard contradicts them and
cannot be checked as written. The twice-as-long rule without a torch is 1.6.2 How it works itself
(BLUEPRINT-01-hands.md line 949) and the torch Standard (line 1045), so it needs no new number.

### 2. Neither C27 nor C34 has a data file to read: `data/tools/` holds only map scripts, and the role-kit data N04 needs is not in data/

**Problem.** C27 Reads "data/tools/." and C34 Reads "data/tools/." In this tree (and in
production/lane/blueprint/data) data/tools/ holds six Python scripts only: build_map.py, check_map.py,
make_schemas.py, render_map.py, render_paper_map.py and validate_data.py. There is no game data there. N04's
Must happen ("finds exactly what Lee carries on a Tuesday as his role says") needs the role-kit record
(BLUEPRINT-02-town.md's system pass names `role-kits.json`), which is not in data/ and is listed in
NEW-STORIES.md N04 under DESIGN GAP ("carried inventories by role ... owed by the people pass"). C27's Finish
("held facts are found") cannot be measured without it.

**Evidence.** `ls data/tools` (six .py files); `ls data` (no role-kits.json); NEW-STORIES.md line 101 (N04's
DESIGN GAP) and line 16 ("carried inventories by role ... are owed by the people pass"); BLUEPRINT-02-town.md's
N04 system pass ("A role kit (role-kits.json, B.1's record) lists tracked kinds on the person ...").

**Question for the advisor (recommended: replace the Reads line).** data/tools/ may have been meant as the
place A3 builds data/tools/ (validators and map scripts: build_map.py, check_map.py, make_schemas.py,
render_map.py, render_paper_map.py, validate_data.py), which a builder might read to write new data against
the schemas; if so, say so and leave the line. Otherwise point C27's and C34's Reads at the role-kit data once
it exists (the name the blueprint uses is data/role-kits.json), or confirm that the builder writes the role
kits as first values at C27; that is an inventory decision for the advisor, because N04's Must happen line
names Lee's items and the builder's "never add a story fact" rule may forbid inventing them. Proposed
replacement Reads line at C27 (and the same token at C34), if data/tools/ is replaced:

> Reads: G13 R10 CS-17; data/role-kits.json (owed by the people pass).

**Why.** A Reads line naming a directory that holds no game data cannot be met or refused; the missing role
kits are a design-record gap the blueprint already names, so choosing their home is the advisor's call.

---

## C28 The town by hour and weather

The block: STAGE-1-PROMPT lines 570 to 576. Builds ids (2.1.2 2.1.3 2.1.4 3.2.3 3.6.4 GD-02 CLK-05 D11 INV-03
INV-10 INV-11) are homed at C28; Reads 2.1.1, 2.1.5 and FIT-G9 are earlier steps (C1).

### 1. Finish measures the frame against FIT-G9's stretch band, not the frame band C1 uses

**Problem.** C28 Finish says "people counted on the street every game hour, in rain and dry, inside FIT-G9's
band as at C1." FIT-G9's bands are stretch counts (people over the whole 100 m parade front, both pavements):
busy 12 to 20. C1's Finish and data/crowd.json measure one screen() frame: busy `frame_min` 4, `frame_max` 10.
An oracle written from "FIT-G9's band" would expect 12 to 20 in one frame and could never match, or would pass
the wrong count.

**Evidence.** BLUEPRINT-02-town.md FIT-G9 How it works ("these are stretch counts, more than one camera frame
holds (a frame is 4 to 10, see GD-02)") and 2.1.2's bands (12 to 20 at busy); data/crowd.json
z_parade_quay_street busy_am `frame_min` 4, `frame_max` 10, `stretch_min` 12, `stretch_max` 20; C1's Finish
(STAGE-1-PROMPT line 344) uses "that hour band's frame_min and frame_max when dry and inside half of it in
rain"; GD-02 ("one camera frame at the default field of view (86) on the parade holds 4 to 10 distinct people
at busy bands").

Mend, in production/lane/build-plan/STAGE-1-PROMPT.md line 575 (C28 Finish), replace:

> people counted on the street every game hour, in rain and dry, inside FIT-G9's band as at C1.

with:

> people counted in one screen() frame at Quay Street's parade front (data/crowd.json zone
> z_parade_quay_street), sampled each game hour, inside that hour band's frame_min to frame_max when dry and
> inside half of it in rain (as at C1).

**Why.** The same measure must name the same field as C1 (one home per fact); FIT-G9's stretch band and
crowd.json's frame band differ by 8 to 10 people at busy hours, so the present wording cannot be measured.

---

## C29 Happenings

The block: STAGE-1-PROMPT lines 578 to 584. Builds ids (3.7 FIT-G6 7.6 7.12 FIT-F32 D17 D18 INV-16
SND-BANGERS) are homed at C29; data/happenings.json holds 63 happenings across 8 kinds matching FIT-G6's "at
least 60 across at least 8 kinds"; data/sounds.json banger_pop carries the season (1990-11-02 to 1990-11-11,
evening 17:30 to 22:30).

### 1. Bangers have no reach in tune.json, so "heard by mix()" cannot be measured

**Problem.** C29 Finish requires bangers "heard by mix() from out of sight". The sound row says its reach is
owed and tune.json has no key for it, so the oracle cannot know at what distance mix() must report the banger.

**Evidence.** data/sounds.json banger_pop `rules.reach_note`: "no tune.json figure yet; owed (a banger carries
about as far as CS-45's middle band, to be set)"; `reach_key_owed`: "tune.json key sound.reach.banger (no
tune.json figure yet; add there)". data/tune.json's 57 `sound.reach.*` keys include sound.reach.shot but no
sound.reach.banger. Near tune keys for comparison: gun.sound.middle_day_m.revolver 180 m and
gun.sound.middle_day_m.sawn_off 250 m (CS-45).

**Question for the advisor (recommended: choose a reach and add the row).** What reach does a banger carry for
mix()? Recommendation: add tune.json row `sound.reach.banger` at 180 m, the CS-45 middle-band day figure for a
revolver (gun.sound.middle_day_m.revolver), as the banger's first value; the alternative is to wait for the
reach and test mix() only that the event fires (owner out of sight, nobody drawn) until the row exists.

**Why.** A number with no home cannot be tested or sourced; the sound row itself marks it owed ("to be set"),
which is a first-value choice, and mixing it into the build is the advisor's call.

---

## C30 A side story

The block: STAGE-1-PROMPT lines 586 to 592. The C30 Finish matches FINISH-1.md section 10 (D03 with four
endings; D25 waits on the watchman's routine and van, neither in data; D01 not in week one), and
data/side-stories/night_lodger.json holds the four endings (throw him out; night eye paid by the night; the yard
with a wage; new lock).

### 1. Builds names D32 (an old gang's locked door), which has no card or data in the tree

**Problem.** C30 Builds lists "D32" (BLUEPRINT-12-general-rules.md line 520, decision 32: "An old gang's locked
door | one small side story"), but no side-story data or card exists for it, and the adopted stage 1 list in
FINISH-1.md section 10 names only D02, D03, D06, D09 and D25. A builder told to build D32 has nothing to build
and no test for it.

**Evidence.** BLUEPRINT-12-general-rules.md line 520 (decision 32); production/lane/blueprint/questions/
measure-2026-12/step1/B05-judge-b.csv ("His decision 32 (an old gang's locked door, one small side story) is
not yet carded"); FINISH-1.md line 255 ("The side stories stage 1 can offer are D02, D03, D06, D09 and D25");
`ls data/side-stories` (32 files, none for it); COVERAGE-1.csv line 325 (D32 built at C30, no note).

**Question for the advisor (recommended: drop D32 from C30 Builds).** Remove D32 from C30's Builds line (leave
it as a design decision for a later stage or a story-lane card), or have the story lane card it and add it to
FINISH-1.md section 10. Dropping it from Builds also needs COVERAGE-1.csv line 325 (D32, built_in_step C30)
changed to a later stage or none, which the builder cannot do (STAGE-1-PROMPT line 87 bars builders from
editing COVERAGE-1.csv); and STAGE-1-PROMPT line 81 (heading 2, binding rules) still lists D32 among the
decisions "as answered there, at the steps listing them", so that line needs the same change. If dropped:

> Builds: 3.3 GD-05 INV-15.

**Why.** The 7 December adoption in FINISH-1.md section 10 is later than decision 32 (25 November) and bounds
the side stories stage 1 offers; keeping D32 in Builds asks the builder to implement an uncarded story.

---

## C31 Minding

The block: STAGE-1-PROMPT lines 594 to 600. Checked with no real problem found: Builds 1.6.5 and 3.5.4 are
homed at C31; Reads 3.5.7 (C10) is earlier; data/jobs/mind_julie.json exists with offer, window, three ways
(watch, route, choice) and returns; its pay pence 0 matches mind_boxing.json (minding pays by the note "the
town records who stood with whom", 3.5.4); the Finish's "its failure opens something" rests on law 6 and N05,
not on a per-job fail row (every job step carries `fail: null`).

---

## C32 Hold-ups, light

The block: STAGE-1-PROMPT lines 602 to 608. Checked with no real problem found: Builds S09 1.6.15 WI-P12 7.2
are homed at C32; Reads CS-10 (C25) and 1.3.1 (B4) are earlier; S09's three runs in ONE-SHOT-PROMPT.md match
the Finish's "keys, pad alone, sleeping through the day"; WI-P12 and 1.6.15 agree on the bank ("waits on Q21"
/ "out of scope ... pending his answer") and on a weapon at a counter in hour one; "no gun" matches the stage
1 gun ruling.

---

## C33 The quiet routes

The block: STAGE-1-PROMPT lines 610 to 616. Checked with no real problem found: Builds 1.6.1 G27 G29 verb:lock
verb:force 3.5.8 are homed at C33; verbs.json has lock and force at stage 1; Reads G25 (C16), G26 (C19), 7.17
(C16) and 1.4.1 are earlier; 3.5.8's Standard (ghost, talker and schemer ways for the span; the ghost bot N06
finishes it) matches the Finish's "quiet route the ghost finds by pad".

---

## C34 The counter lift and the coat slot

The block: STAGE-1-PROMPT lines 618 to 624. Checked with no real problem found of its own: Builds N05 N06
1.6.13 GV-02 G28 SM-01 are homed at C34; Reads 1.6.9 (C11) and G13 (C11) are earlier; SM-01's counter lift
uses verb:take and verb:put (both stage 1 in verbs.json, verb:take's source names "SM-01 counter lift"), and
SM-01's "at least 9 of 10 seeds" matches FINISH-1.md item 3. C34 Reads also carries `data/tools/`, the same
unmatched path as C27 item 2 above, which covers it.

---

## D1 The guards over every story

The block: STAGE-1-PROMPT lines 626 to 632. Builds S37 to S41, OUT-01 to OUT-13 and CS-OUT are all homed at
D1; "CS-OUT" is the unnumbered heading "## Out on purpose" in combat/COMBAT-SYSTEM.md line 559; Reads 7.9
(C15), 6.1.1 (A4), 7.12 (C29) and data/content-words.json exist.

### 1. S41's Finish omits the skip and wait exception that FINISH-1.md item 2 sets

**Problem.** D1 Finish says "never five real minutes with nothing new." FINISH-1.md item 2's S41 pass column
says "no such stretch outside a skip or a wait the player chose". A guard oracle written from D1 Finish alone
would fail a run on a skip or wait the player chose, which the judging plan allows.

**Evidence.** FINISH-1.md line 67: "| S41 | five real minutes with nothing new | the screen log and mix(), new
things as 'Stuck A' lists them | no such stretch outside a skip or a wait the player chose |";
BUILD-METHOD.md / EXPERIENCE-BOTS-v2's Stuck A definition carries the same exception.

Mend, in production/lane/build-plan/STAGE-1-PROMPT.md line 631 (D1 Finish), replace:

> never five real minutes with nothing new.

with:

> never five real minutes with nothing new outside a skip or a wait the player chose (FINISH-1.md item 2, S41).

**Why.** The finish test must measure the same bar as FINISH-1.md item 2; without the exception the guard fails
legitimate chosen skips and waits.

---

## D2 The first-hour bars

The block: STAGE-1-PROMPT lines 634 to 640. CLK-01 is homed at D2; Reads 7.1 (C4), G28 (C34) and
FINISH-1.md item 4 exist.

### 1. "every 7.1 bar" names two different bar lists and two control limits, and the three extra bars need the advisor's yes or no

**Problem.** D2 Finish says the run "logs every 7.1 bar inside its limit". BLUEPRINT-07-shape.md 7.1 How it
works gives ten bars, while FINISH-1.md item 4's table gives seven (it drops "under 5% watched", "every scene
skippable and 60 s at most" and "a search, lost fight or arrest each under 2 min", and adds nothing) and 7.18
EX-02's pass list gives the same seven. An oracle cannot tell which list is meant, and whether D2's log must
include the other three is undecided. The control limit also differs: FINISH-1.md item 4 says "within 1.5 real
minutes of New game", while 7.1 says "control within 1.5 min (here 20 s)".

**Evidence.** BLUEPRINT-07-shape.md line 20 (7.1 How it works: "Bars (all kept): control within 1.5 min (here
20 s), a verb with the hands within 3, a choice and a deed within 20, no 60 s without a choice or control,
under 5% watched, every scene skippable and 60 s at most, something new every 3 min, 13 distinct activities by
minute 30, a deed said to his face by minute 30, a search, lost fight or arrest each under 2 min");
FINISH-1.md item 4's table: Control "within 1.5 real minutes of New game", A verb with the hands "within 3 real
minutes", A choice and a deed "within 20 real minutes", No stretch without a choice or control "never 60 real
seconds", Something new "every 3 real minutes", Distinct activities "13 by real minute 30", A deed said to his
face "by real minute 30"; BLUEPRINT-07-shape.md line 464 (EX-02 lists the same seven).

**Question for the advisor (recommended: keep FINISH-1.md item 4's seven as D2's pass list, log the other
three as reported figures, and check control against FINISH-1.md item 4's own limit of 1.5 real minutes of New
game, with 20 s as the measured time here).** If the three 7.1 bars are also pass/fail bars, 7.1 and FINISH-1.md
item 4 must be brought into line first; otherwise D2's oracle checks only the seven. If the advisor chooses
FINISH-1.md item 4's seven, replace "logs every 7.1 bar inside its limit" in production/lane/build-plan/STAGE-1-PROMPT.md
line 639 (D2 Finish) with:

> logs the seven bars of FINISH-1.md item 4 at its thresholds (control within 1.5 real minutes of New game, a
> verb with the hands within 3 real minutes, a choice and a deed within 20 real minutes, never 60 real seconds
> without a choice or control, something new every 3 real minutes, 13 distinct activities by real minute 30, a
> deed said to his face by real minute 30), each inside its limit

**Why.** FINISH-1.md item 4 is the judging plan's own table and is cited by the block; naming it gives the
oracle one list instead of two. Adding bars to a check or dropping them is a threshold choice with two homes in
conflict, so the advisor owns it.

### 2. CLK-01 says the start hour is not stated, which the lint and the first-hour log both need

**Problem.** D2 Finish requires "the lint finds no unreachable scene time", and FINISH-1.md item 4 defines the
lint as "no clock time named in an authored scene or card is unreachable at 120 real seconds a game hour from
its waking state". CLK-01's last sentence says "the start hour is not stated (gap)". Without the waking hour the
lint's reachable times and the first-hour run's clock cannot be computed.

**Evidence.** BLUEPRINT-07-shape.md line 326 (CLK-01 How it works: "these clock readings fall about half as far
along; they are not recomputed here because the start hour is not stated (gap)"); FINISH-1.md item 4 "The lint:
no clock time named in an authored scene or card is unreachable at 120 real seconds a game hour from its waking
state."

**Question for the advisor (recommended: state the waking hour).** What clock time is the hand-over at the
landing on Monday night (the waking state for the first-hour lint)? Recommendation: give the opening card's
start time in the story lane's own data (or tune.json) and quote it in CLK-01, so the lint and the first-hour
log read one hour.

**Why.** A clock lint cannot run without its starting clock; the blueprint names the gap itself, and the hour
is a story/canon choice, not the builder's.

---

## D3 Replay and hand-off

The block: STAGE-1-PROMPT lines 642 to 648. Checked with no real problem found: Builds 9.7.2 and 9.12 are
homed at D3; stage 1 has 15 stories (S01 to S09 plus N01 to N06, FINISH-1.md item 1); the three finish
pictures match FINISH-1.md section 4 (a grey day, bright spell after rain, a night); the reverse trace and the
report match prompt section 9; the finish run follows D3 (prompt line 150).
