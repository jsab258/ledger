# J27: the plans of C15 to C24, pre-read and mends proposed

Written 14 December 2026 by the Flash lane (job J27, slice 1; fix round 1 in slice 2, then fix round 2 in slice 3, addressing Claude's checks of the hand-offs), from stage-1-build at commit 98cc6d32b. Nothing here changes a plan, a part, data or a test. Every mend is a proposal, quoted against the words it replaces or naming the exact test or data change, with its file and line. Every question is for the advisor; where a mend needs a design decision it is written as a question with a recommendation marked.

Sources read: the ten blocks C15 to C24 in production/lane/build-plan/STAGE-1-PROMPT.md lines 466 to 545; COVERAGE-1.csv rows for those steps; the blueprint parts named by the blocks through tools/lane/build/part.py and the chapter sources; BLUEPRINT-07 shape parts 7.9, 7.10, 7.17, 7.18 and its fail-forward rules, read at source because part.py returns only the summary heading for those duplicate ids; BLUEPRINT-02 2.6.2, 2.7.3, 2.8.1, 2.8.2, 2.9.1, 2.11.4, 2.5.3, 2.4.1, 2.4.3, 2.4.4, WI-P03, WI-P09; BLUEPRINT-01 1.1.8, 1.2.7, 1.2.11, 1.4.7, 1.5.2, 1.6.4, 1.6.7, 1.6.9, RT2-19; BLUEPRINT-03 3.4.1, 3.4.2, 3.5.1, 3.5.2, 3.5.6, 3.5.7, 3.5.8, 3.6.6, 3.6.8, FIT-F20; BLUEPRINT-04 4.3.4, 4.3.5; BLUEPRINT-06 6.2.4, 6.2.7, 6.1.3, 6.2.1, RT-14; BLUEPRINT-05 5.2.6; BLUEPRINT-12 G01, G02, G04, G05, G07, G08, G12, G14, G25, G26; FOUNDATION B.2, B.3, B.5, B.8; economy/ECONOMY-PASS-2026-12.md, economy/PRICES-WAGES-1990.md and foundation/RANKING.md, foundation/REVIEW.md; questions/angles/RULES-R01-R23.md R02, R04, R06, R08, R09, R10, R14, R19, R20; build-plan/NEW-STORIES.md N01, N02, N03, N05; ONE-SHOT-PROMPT.md S05, S06, S07, S09; BUILD-METHOD.md rows C15 to C24; FINISH-1.md items 3 and 4; data/jobs/envelope_landing.json, debt_lee.json, debt_darren.json, debt_julie.json, data/obligations.json, data/ties.json, data/fares.json, data/places.json, data/verbs.json, data/lines/frank.json, data/lines/story.json, data/ledger-texts.json, data/people/lee_drewery.json, data/map.json; system-passes/chaos-rerun/M5-talk-regard.md M5-15; LOOK-FIRST-1.md; J08a's PRECHECK.md, J18's FIXES.md and checks, and R11's review of J13 for the method.

There are no test/oracles/C15 to C24 folders on this tree (test/oracles holds A1 to A6, C5, C5b, C6, J14 and J16), so every finding below is against the plan, the parts and the data.

## Counts

| Step | Problems | Answered by a mend (by problem) | Distinct mend edits | Questions for the advisor |
|---|---|---|---|---|
| C15 Fail forward | 1 | 0 | 0 | 1 |
| C16 The yard, the lanes and the landing | 1 | 1 | 4 | 0 |
| C17 The debt book | 2 | 2 | 1 | 0 |
| C18 Fronting up | 1 | 1 | 1 | 0 |
| C19 It comes back | 0 | 0 | 0 | 0 |
| C20 The count and the wash | 3 | 2 | 2 | 1 |
| C21 Every act on suggested lines | 1 | 0 | 0 | 1 |
| C22 Every act by pad and typed | 3 | 1 | 2 | 2 |
| C23 The day shift | 2 | 1 | 1 | 1 |
| C24 Lee's £15 three ways | 2 | 1 | 1 | 1 |
| All ten | 16 | 9 | 12 | 7 |

One rule: each numbered problem is counted once, as answered by a mend when its answer is exact replacement text or a named test or data change, and as a question when it needs the advisor's decision. In every row the mends answered plus questions equal problems (16 = 9 + 7). The counts are by problem, not by edit: C16's one problem carries four separate edits in four files, C17's two problems share one replacement Finish, C20's two Finish mends replace two separate clauses in one line, and C22's one mended problem carries a Finish edit and a coverage-notes edit; C22's other two problems are questions (where the full verb sweep is proved, and the parcel's step). The distinct mend edits are counted in their own column; text proposed inside a question is not counted as a mend. C19 has no problem and is kept in the table to show all ten steps were read. C24's aside on R04's stage line is not counted, because it has no effect on any check.

---

## C15 Fail forward

The block: STAGE-1-PROMPT lines 466 to 472, Builds L6 WI-P03 7.9 R09 R19 7.18 verb:boot 7.10; Proves N05 branch 6 and its constable branches whole.

### 1. N05 branch 6 cannot be played at C15 because Sheila's message is not built until S09

**Problem.** C15's proof line carries N05 branch 6, the missed meeting Sheila's message names ("a man at the caff at six"). That beat is card 11 in 3.5.8, whose only story source is S09 An evening that holds ("takes a message Sheila holds"; "Sheila's message names a person and a place (“a man came for you, said he'd be at the caff at six”) and goes in the Ledger"). S09 is proved at C32 in COVERAGE-1.csv line 10. The message rule R06 is built at C19 (COVERAGE-1.csv line 440). No job file holds the caff meeting (data/jobs has 54 files and none for Sheila's message), and C15's Builds and Reads hold no message or appointment job row: 3.5.7 is already built at C10 (COVERAGE line 159), but the S09 message job and lines are not. So at C15 neither the message nor the meeting exists to miss.

**Evidence.**
- NEW-STORIES.md line 121: "6. Misses the meeting Sheila's message names (a man at the caff at six)."
- ONE-SHOT-PROMPT.md line 199 and line 201: S09 "takes a message Sheila holds"; line 206: "Sheila's message names a person and a place (“a man came for you, said he'd be at the caff at six”) and goes in the Ledger."
- BLUEPRINT-03-story.md line 471: "Sheila's message: an appointment (B.8)... Failure opens: missed, the man's word reaches Frank through Sheila, who took it at her counter."
- COVERAGE-1.csv line 10 puts S09 at C32; line 440 puts R06 (A message is a carried thing) at C19; no row gives Sheila's message a build step.
- STAGE-1-PROMPT.md lines 468 to 470: Builds L6 WI-P03 7.9 R09 R19 7.18 verb:boot 7.10; Reads 7.11 6.2.1 R08; Proves N05 branch 6.

**Question for the advisor (recommended: move branch 6 to C32 or C34).** Either move N05 branch 6's proof from C15 to C32 (S09 whole, where Sheila's message is built) or to C34 (where N05 is re-run whole), keeping C15 on the failures playable there (branches 1 and 2, and the fail-forward lines, leads and Open lines WI-P03, R09 and 7.18 add). Recommended replacement for STAGE-1-PROMPT.md line 470:

> Proves: N05 branches 1 and 2 whole (the constable branches, with the fail-forward lines, leads and Open lines); branch 6 (the missed meeting) is proved at C32 where Sheila's message is built (3.5.8; ONE-SHOT S09), or at C34 with N05 whole.

If instead the advisor wants branch 6 kept here, C15 must also build the Sheila's message job and the R06 message path, which would move C19 and C32 work into a 0.9 to 1.4 hour step.

**Why.** BLUEPRINT-03 3.5.8 line 471 makes Sheila's message an appointment and its missed branch's opening comes from Sheila at the counter; R06 says a message has a sender, a way, a delay and a reader; neither exists in the tree before C19 or S09 at C32.

---

## C16 The yard, the lanes and the landing

The block: STAGE-1-PROMPT lines 474 to 480, Builds S05 and parts; Reads data/jobs/envelope_landing.json; Proves S05 and SM-08.

### 1. The envelope job still pays a £20 cut and has a cut step, against the ruled empty envelope

**Problem.** S05's block builds S05 and reads data/jobs/envelope_landing.json, but that job still pays 2000 pence to the tin and holds a step whose verb is "take the cut back for the tin". The settled ruling is the opposite: Act I's runs pay Frank nothing, the man takes the carbon and hands the envelope back empty, and 2.9.1's "cut comes back into the tin" and the economy design's £20 a run are struck (economy pass 4b, his decision 11). 3.5.1's own text still carries the old line "the cut comes back and goes in the tin", while its system pass line says "The envelope comes back empty whoever carries it". data/ledger-texts.json line 5740 already records the clash as open. S05's old one-shot line "the cut comes back, shown in words in the Money page under the tin" must read as the empty envelope coming back. A C16 builder that follows the job data puts £20 of dirty money in the tin, against N01's envelope-lost branch and the economy ruling.

**Evidence.**
- data/jobs/envelope_landing.json lines 66 to 88: `"id": "cut"`, `"verb": "take the cut back for the tin"`, `"how": "hand it over and take the cut"`; lines 114 to 118: `"pay": {"to": "tin", "pence": 2000, "note": "economy: Frank's cut a run, nights one, three, five and seven of Act I"}`.
- BLUEPRINT-02-town.md line 1084 (2.9.1): "At the landing a man says 'Mickey's?', the hand-over plays and the envelope comes back empty (Act I's runs pay Frank nothing: economy pass 4b, the lane's S03 and S04)." Line 1088: "Act I's runs pay Frank nothing... the economy design's £20 a run (5.6) with it." Line 1089: "The envelope holds a copy of the night's fares, never money... there is nothing in it to keep."
- BLUEPRINT-03-story.md line 382 (3.5.1): "At the landing a man says 'Mickey's?', the cut comes back and goes in the tin." Line 384: "The envelope comes back empty whoever carries it (scene 03), so a route changes who the landing men hold came, never the money".
- economy/ECONOMY-PASS-2026-12.md line 57: "So the outfit's Act I runs pay Frank nothing: 2.9.1's 'Frank's cut comes back into the tin' and the economy design's £20 a run (5.6) are struck." Line 167: "The outfit's runs in Act I | pay Frank nothing".
- data/ledger-texts.json line 5740: "jobs/envelope_landing.json still pays 2000 pence to the tin and has a step for the cut. Scene 03 and ECONOMY-PASS-2026-12 pay nothing."
- STAGE-1-PROMPT.md line 479: "Finish: S05 whole by each way twice; SM-08 on at least 9 of 10 seeds..."
- data/schemas.json lines 21077 to 21084: `pay` is required in `jobs/<id>.json`; lines 21195 to 21212: `pay` requires only `to`, and `pence` is an integer with `"minimum": 0`.

**Mend 1, in data/jobs/envelope_landing.json.** The pay block stays because the schema requires it (data/schemas.json lines 21077 to 21084); its `pence` is an integer with minimum 0 (lines 21209 to 21212), so zero is allowed.

**Reference search for step id `cut`.** A search of the tree for the step id `cut` found it only in the job file and its source copy and generator: data/jobs/envelope_landing.json line 66, production/lane/blueprint/data/jobs/envelope_landing.json line 66 and production/lane/blueprint/data/tools/wave2/jobs_src.py line 17 (`S("cut", ...)`). No state, lead, line, oracle or test refers to the id.

Replace `"id": "cut",` with `"id": "back",`
Replace `"verb": "take the cut back for the tin",` with `"verb": "hand it over; the empty envelope comes back",`
Replace `"how": "hand it over and take the cut"` with `"how": "hand it over; the empty envelope comes back"`
Replace lines 114 to 118:
```
 "pay": {
  "to": "tin",
  "pence": 2000,
  "note": "economy: Frank's cut a run, nights one, three, five and seven of Act I"
 },
```
with:
```
 "pay": {
  "to": "tin",
  "pence": 0,
  "note": "Act I's runs pay Frank nothing: the envelope comes back empty (2.9.1; ECONOMY-PASS-2026-12 4b)"
 },
```

**Mend 2, in BLUEPRINT-03-story.md line 382 (3.5.1 How it works):**

Replace `At the landing a man says 'Mickey's?', the cut comes back and goes in the tin.` with `At the landing a man says 'Mickey's?', the hand-over plays and the envelope comes back empty.`

**Mend 3, in STAGE-1-PROMPT.md line 479 (C16 Finish):**

Replace `Finish: S05 whole by each way twice; SM-08 on at least 9 of 10 seeds. From C7 (LOOK-FIRST-1): the yard, the lane behind the warehouses and the landing readable at night along S05's dark way, the 5 m disc round Frank above 0.05.`

with `Finish: S05 whole by each way twice, with the hand-over leaving the envelope empty and adding nothing to the tin (2.9.1; ECONOMY-PASS-2026-12 4b; S05's old "the cut comes back" reads as the empty envelope coming back); SM-08 on at least 9 of 10 seeds. From C7 (LOOK-FIRST-1): the yard, the lane behind the warehouses and the landing readable at night along S05's dark way, the 5 m disc round Frank above 0.05.`

**Mend 4, in data/ledger-texts.json line 5740:**

Replace `jobs/envelope_landing.json still pays 2000 pence to the tin and has a step for the cut. Scene 03 and ECONOMY-PASS-2026-12 pay nothing.` with `jobs/envelope_landing.json pays nothing to the tin and its hand-over returns the envelope empty (2.9.1; ECONOMY-PASS-2026-12 4b).`

**Why.** 2.9.1 line 1084 and the economy pass line 57 are the newer ruling; the job data and 3.5.1's how-it-works line still carry the struck £20 cut, and the ledger-texts note already flags the clash.

---

## C17 The debt book

The block: STAGE-1-PROMPT lines 482 to 488, Builds L4 WI-P09 2.8.1 2.8.2 RT-07 3.5.2 4.3.5 INV-18 G04 R14 and the two economy documents, verb:knock; Reads FOUNDATION B.8, R10, data/jobs/, ledger-texts.json, obligations.json.

### 1. The Finish asks for prices from each business's own board in data, which is stage 2 and has no data home

**Problem.** C17's Finish ends "prices from each business's own board in data." Every business's own board is G20's stage 2 work and the economy pass places it at stage 2 (S14, S20, S23). No data file holds a price board for a business: data/places.json has no board field (its only prices are the range gun seller's), schemas.json has no board schema, and foundation/REVIEW.md line 31 records that no shared data item holds a price board. A C17 oracle cannot measure that clause, and the builder is not allowed to write the blueprint's economy documents it holds in Builds. For stage 1 the debt book needs only the debt rows and the rent row from data/jobs/debt_*.json and data/timetables.json.

**Evidence.**
- STAGE-1-PROMPT.md line 487: "Finish: the debt book reads as written; each debt an obligation between named people, changed only by a stated act; prices from each business's own board in data."
- economy/ECONOMY-PASS-2026-12.md line 76: "2. Prices from people. Every business has its own board (his decision 17), the firm's his tariff... Stage 2 (S14, S20, S23)."
- foundation/RANKING.md line 79: G20 "s2: fare waves by timetable, every business its own board (ruling 17)..."
- foundation/REVIEW.md line 31: "no shared data item holds a price board."
- FOUNDATION.md line 499 lists "price boards per business" as new files still to come.

**Mend, in STAGE-1-PROMPT.md line 487:** replace `Finish: the debt book reads as written; each debt an obligation between named people, changed only by a stated act; prices from each business's own board in data.` with:

> Finish: the debt book reads as written; each debt an obligation between named people, changed only by a stated act or a party's condition (FOUNDATION B.8 line 434; R14); prices from each business's own board are stage 2 (G20, RANKING line 79; ECONOMY-PASS-2026-12 line 76).

**Why.** The clause demands a stage 2 part and a data shape that does not exist; the original words stay except for the new condition clause and the stage 2 placement.

### 2. The Finish omits a party's condition from what may change an obligation

**Problem.** C17 builds R14, whose title is "Obligations change hands only by a stated act or a party's condition", and FOUNDATION B.8 says obligations change only by a stated act or a party's condition. The Finish quotes only "changed only by a stated act". A test built from the Finish would reject a change by a party's condition (a death, a departure, a holding), which R14 and B.8 require.

**Evidence.**
- STAGE-1-PROMPT.md line 487: "each debt an obligation between named people, changed only by a stated act;"
- FOUNDATION.md line 434: "Changed only by a stated act or a party's condition (R14): payment, goods handed over, the deed done, release by the side owed, sale or inheritance of the right, a court, or a party's condition (R12) applying on_fall."
- questions/angles/RULES-R01-R23.md line 85 (R14): "Obligations change hands only by a stated act or a party's condition".
- COVERAGE-1.csv C17 rows include R14.

**Mend.** Covered by the replacement Finish in item 1 above, which reads "changed only by a stated act or a party's condition (FOUNDATION B.8 line 434; R14)" in place of "changed only by a stated act".

**Why.** R14 and B.8 are the sources C17 builds; a Finish that says only "a stated act" contradicts both.

---

## C18 Fronting up

The block: STAGE-1-PROMPT lines 490 to 496, Builds S03, 1.4.7, 1.6.4, 2.5.3, G08, GV1; Reads FOUNDATION B.2, 2.8.1, 2.8.2, 3.5.2, data/ties.json; Proves S03 whole.

### 1. "Who gathers and who steps in comes from the ties" cannot be measured on S03 at C18

**Problem.** C18's only proof is S03, whose three branches end in a shove and onlookers; S03's must happen says only that after the shove near people look and "one gathers and drifts back". G08 keeps a stage 1 touch at S03: line 98 says "Stage 1 (S03 debtors' ties, S08 friends join a fight)", and STAGES.csv line 679 repeats "stage-1 touch: S03 debtors' ties; S08 friends join a fight". The G08 follow-up line 97 puts "Who steps in, chases or pulls a man out" at stage 1 (S08), and 2.5.3's step-in rule applies "at a hold-up or a beating in the street". S03's debtors' ties are the tie rows S03 reads at C18, and data/ties.json's rows hold only [a, b, strength, meetings] and no kinds, sub, direction or compat, which G08's build shape (lines 98 to 101) needs to tell kin, crew and friend rows apart; G08 line 98 puts those in the data builder's work at C18. As written, the Finish's "who gathers and who steps in comes from the ties" cannot be measured on S03: S03's gathering is "one gathers and drifts back" (S03; 2.5.3) with no tie row rule, and who steps in or pulls a fight apart by ties needs S08's fight at C25.

**Evidence.**
- STAGE-1-PROMPT.md line 495: "Finish: S03 whole on its three branches twice; who gathers and who steps in comes from the ties."
- ONE-SHOT-PROMPT.md line 116 (S03): "Somebody sees it: at least one person within sight turns, and after the shove near people look, one gathers and drifts back."
- BLUEPRINT-02-town.md line 382 (2.5.3): "After a seen deed, people within a few metres look, at least one gathers and drifts back, witnesses talk quieter for a game hour, and bystanders who saw a weapon flee." The same line: "A person steps in, unarmed, at a hold-up or a beating in the street if nerve reaches 0.75 - 0.05 x (other bystanders, at most 4) and either law is 0.5 or more or they have a tie to the victim".
- BLUEPRINT-12-general-rules.md line 97 (G08 follow-up): "Who steps in, chases or pulls a man out... Stage 1 (S08), stage 2 (S16, S18), stage 3 (S31, S32)." Line 98: "Stage 1 (S03 debtors' ties, S08 friends join a fight)."
- STAGES.csv line 679 (G08): "stage-1 touch: S03 debtors' ties; S08 friends join a fight".
- COVERAGE-1.csv line 415 (G08): built_in_step C18, proved_by S03, notes "Moved from C19 on 7 Dec: S03 needs ties at C18 (job O's order fault 3)."
- data/ties.json format: "[a, b, strength 0..1, 'place hh:mm Days; ...'] with at most three meetings"; no kind, sub, direction or compat field.

**Mend, in STAGE-1-PROMPT.md line 495:** replace the Finish with:

> Finish: S03 whole on its three branches twice; the tie rows carry kinds, strength and compat (G08's build shape), including the debtors' ties S03 reads (G08 line 98: stage 1 (S03 debtors' ties)); S03 reads the five debtors' rows in data/ties.json (Darren Milner, Wayne Harrison, Lee Drewery, Julie Kettlewell, Dennis Iveson) only as fixed rows by kind, not formed in play, each carrying kind, sub, strength and compat (G08 build shape line 98; M5-15 line 287: rows by kind and by hiring, not forming); after the shove near people look and one gathers and drifts back (S03; 2.5.3); only the step-in and pull-apart proof moves to C25, where S08's fight first plays (G08 follow-up line 97: stage 1 (S08)).

**Why.** S03 has a shove and onlookers only, and its gathering is stated in S03 and 2.5.3 with no tie row rule; G08 line 98 keeps S03's debtors' ties in stage 1 at C18 and puts only step-in and pull-apart with S08's fight at C25; M5-15 line 287 fixes the debtors' ties at S03 as rows by kind and by hiring, not forming, and data/ties.json holds rows for all five debtors.

---

## C19 It comes back

The block: STAGE-1-PROMPT lines 498 to 504, Builds 2.2.1 2.3.1 2.4.1 2.4.3 2.4.4 5.2.6 6.1.3 D04 G01 G02 G07 G26 R02 R06; Reads B.3, B.5, G12, data/people/, routines.json, label-table.json; Proves S06's coming-back lines.

No problem found. Every id is in COVERAGE-1.csv at C19; data/people, data/routines.json and data/label-table.json exist; S06's coming-back lines (ONE-SHOT lines 159 to 161) match 2.4.1's ties-and-meetings rule, 2.4.3 and 5.2.6's body ladder and G26's per-person reading; the save bump is recorded.

---

## C20 The count and the wash

The block: STAGE-1-PROMPT lines 506 to 512, Builds S06 N01 2.7.3 RT-17 SM-04 verb:enter 2.11.4 6.2.7; Reads 6.2.4 2.7.1 2.7.2 2.7.7 R10; Proves N01, S06, SM-04 and N05 branch 4.

### 1. The pushed wash has two opposite outcomes in the stories proved at C20, and 2.7.3 states a third

**Problem.** N01's pushed branch says pushed again Sheila does it, goes cooler and the week is recorded over the line. N05 branch 4 (proved at the same step) says the wash pushed twice is "not put through" and Sheila names what would let the book stand more, a front. S06's old must-happen says asked for more, she says the books would be off before she does it. 2.7.3 says pushed she warns first and then, by her temper and regard, either puts it through or washes only the safe amount and says why; a push never costs the safe amount. NEW-STORIES N01 itself lists the push's cost and whether the second ask does it or she refuses as an open design gap. An oracle written from N01 and one from N05 branch 4 cannot both pass on the same Sheila and save, and 2.7.3 permits either result.

**Evidence.**
- NEW-STORIES.md line 41 (N01): "Pushed: she warns once (“That's more than the book will stand, love. You sure?”); pushed again she does it, is cooler at the next count, and the Money page says in words that the week went over the line."
- NEW-STORIES.md line 124 (N05): "the push refused, Sheila says what would let the book stand more (a front)".
- data/lines/story.json line 1936: "N05 failure 4 (the wash pushed twice and not put through): Sheila names what would let the book stand more, a front".
- ONE-SHOT-PROMPT.md line 162 (S06): "Asked for more, she says the books would be off before she does it; inside the limit she does it."
- BLUEPRINT-02-town.md line 824 (2.7.3): "Pushed, she warns first ('That's more than the book will stand, love. You sure?'), then by her temper and regard (2.14) either puts it through, thinking less of him and recording the week over for the Act III inspection, or washes only the safe amount and says why; a push never costs the safe amount."
- NEW-STORIES.md line 49: "DESIGN GAP: what a push costs (how much cooler, whether the second ask does it or she refuses)".

**Question for the advisor (recommended: take 2.7.3 as the one rule and amend the stories).** Confirm whether a second push is decided by Sheila's temper and regard as 2.7.3 says, or always goes through as N01 says. If 2.7.3 is kept, recommended replacement for NEW-STORIES.md line 41:

> Pushed: she warns once ("That's more than the book will stand, love. You sure?"); pushed again, by her temper and regard (2.7.3, 2.14) she either puts it through, is cooler at the next count and the Money page says in words that the week went over the line, or washes only the safe amount and says why; a push never costs the safe amount.

and for NEW-STORIES.md line 124, replace `the push refused, Sheila says what would let the book stand more (a front)` with `the push refused or put through over the line, with Sheila naming what would let the book stand more (a front) when she refuses`; then the oracle states which case its seed reaches. If instead N01 is kept (pushed again always does it), N05 branch 4 must be a different failure, which changes a stage 1 story and its steps.

**Why.** 2.7.3 line 824 and the N01 design gap line 49 show the rule was left open; N01, N05 and S06 cannot all be true at one save as written.

### 2. S06's wash formula omits the drivers' 40 per cent and puts 80 per cent on all fares

**Problem.** S06's old must-happen says the book can hide "£10 plus 80% of the fares really driven since the last wash". 2.7.3 says £10 a day plus 40% of the drivers' fares and 80% of Frank's own since the last count; N01's rests line quotes the same split. An oracle following S06's wording checks the wrong sum for any drivers' fares.

**Evidence.**
- ONE-SHOT-PROMPT.md line 162 (S06): "Sheila says the book can hide £10 plus 80% of the fares really driven since the last wash."
- BLUEPRINT-02-town.md line 824 (2.7.3): "£10 a day, plus 40% of the drivers' fares and 80% of Frank's own since the last count, plus each front's wash figure".
- NEW-STORIES.md line 49 (N01 Rests on): "2.7.3 (the 80% and a front's sum are balance figures, M4: drivers' fares at 40%, Frank's at 80%)".

**Mend, in STAGE-1-PROMPT.md line 511 (C20 Finish):** replace `tin and book move by the sum Sheila spoke;` with `tin and book move by the sum Sheila spoke (2.7.3: £10 a day plus 40% of the drivers' fares and 80% of Frank's own since the last count; S06's old "80% of the fares" reads with this);`

**Why.** 2.7.3 is the one wash rule and N01's own rests line gives the 40 and 80 split; S06's older sentence drops the drivers' share.

### 3. SM-04's first 30 real minutes is asked on all 10 seeds, not every passing seed

**Problem.** C20's Finish says "SM-04 on 9 of 10 seeds, something coming back in the first 30 real minutes". FINISH-1 item 3 allows 9 of 10 for SM-04, but item 4 says SM-04's 30-minute clause holds in every seed counted as a pass. Read together, C20's wording could let an oracle pass a seed where something comes back late, as long as 9 of 10 seeds pass overall.

**Evidence.**
- STAGE-1-PROMPT.md line 511: "SM-04 on 9 of 10 seeds, something coming back in the first 30 real minutes."
- FINISH-1.md line 73: "SM-04 also needs something to come back to him in the first 30 real minutes (blueprint 7.6's standard), in every seed counted as a pass (first value, item 14)."
- FINISH-1.md line 235: "4. SM-04's 30-minute clause holds in every seed counted as a pass (item 3)."

**Mend, in STAGE-1-PROMPT.md line 511 (C20 Finish):** replace `SM-04 on 9 of 10 seeds, something coming back in the first 30 real minutes.` with `SM-04 on at least 9 of 10 seeds, with something coming back in the first 30 real minutes in every seed counted as a pass (FINISH-1 items 3 and 4).`

**Why.** FINISH-1 line 235 sets the 30-minute clause on every passing seed; the block must say so or the oracle can be weaker than the finish line.

---

## C21 Every act on suggested lines

The block: STAGE-1-PROMPT lines 514 to 520, Builds none; Reads RT-14 3.6.6 and data/lines/frank.json; Proves N02's acts by keys.

### 1. C21 has no coverage row, no oracle folder and no driver, and its proof belongs to C22

**Problem.** C21 is the only step in COVERAGE-1.csv with no row at all: `grep -c ",C21," COVERAGE-1.csv` is 0. N02, the story it names ("Proves: N02's acts by keys"), is a single row built at C22 with oracle_folder test/oracles/C22/ and driver test/drivers/N02/ (COVERAGE line 17). So C21 has no oracle_folder, no check_id and no hidden_check_family, and its Finish ("every remaining stage 1 act reachable from suggested lines wherever it fits; no outcome needs a typed line") has no row or test home. BUILD-METHOD line 562 gives C21 its own work ("suggested lines for every remaining stage 1 act") and proof ("N02's acts by keys"), so the missing row is a coverage gap, not a step with nothing to check.

**Evidence.**
- STAGE-1-PROMPT.md lines 516 to 519: "Builds: none. Reads: RT-14 3.6.6; data/lines/frank.json. Proves: N02's acts by keys. Finish: every remaining stage 1 act reachable from suggested lines wherever it fits; no outcome needs a typed line."
- COVERAGE-1.csv line 17: N02 built_in_step C22, oracle_folder test/oracles/C22/, driver test/drivers/N02/.
- COVERAGE-1.csv has 0 rows with built_in_step C21.
- BUILD-METHOD.md line 562: "| C21 Every act on suggested lines | 1.7 | volume | suggested lines for every remaining stage 1 act | N02's acts by keys |".

**Question for the advisor (recommended: give C21 its own oracle row).** Add one COVERAGE-1.csv row for C21 and keep N02 whole at C22. Recommended row fields: id `3.6.6-suggested-lines`, kind `added after STAGES`, built_in_step `C21`, proved_by `N02`, oracle_folder `test/oracles/C21/`, driver `test/drivers/N02/`, hidden_check_family `twins of N02 off the path`, check_id `C21:N02:suggested-lines`, check_kind `oracle`, blueprint_parts `3.6.6 RT-14`, blueprint_home `BLUEPRINT-03-story`, first_needed_by `N02`, notes `Every remaining stage 1 act reachable from suggested lines wherever it fits; no outcome needs a typed line.` If the advisor prefers not to add a check id, the alternative is to fold C21 into C22 (one step, one build, one proof); that changes the step list and shares.

**Why.** COVERAGE-1.csv is the one home of each check's step, proof, oracle folder and driver; a step with none cannot be opened, verified or have its hidden twins run.

---

## C22 Every act by pad and typed

The block: STAGE-1-PROMPT lines 522 to 528, Builds N02 L8; Reads R20 3.6.8 and data/verbs.json; Proves N02 whole.

### 1. C22's Finish asks for every core verb once by pad alone, which C22 cannot meet and N02 does not test

**Problem.** C22's Finish says "every core verb once by pad alone, sums and third persons included". C22 builds only N02 and L8 and no verb; data/verbs.json holds 50 core stage 1 verbs, and seven of them are built after C22: ring at C23, break, throw and helpup at C25, search at C27, lock and force at C33 (COVERAGE-1.csv lines 587, 591 to 593, 602, 604, 611). N02, the story proved here, scripts only seven talk acts in six steps: offer with a sum, rumour with a third person, promise, claim, lie, and threat then bluff, by pad and then by keyboard (NEW-STORIES lines 54 to 61). It never uses any of the other core verbs, among them vault, drop, give-thing, boot, knock, sit, smoke, hide, follow, flee, chase, manners, horn, ring, order, use, lock, force, search, take, put, carry, give, buy, read, coat, break, thingact, throw, strike, guard, grab, yield, helpup, drive, getin and enter; seven of those are built later (ring at C23; break, throw and helpup at C25; search at C27; lock and force at C33). COVERAGE's notes on each core verb also repeat that "N02 proves every core verb once by pad at C22", which the story does not do.

**Evidence.**
- STAGE-1-PROMPT.md line 527: "Finish: every core verb once by pad alone, sums and third persons included; the typed path reads every act as at most one act."
- NEW-STORIES.md lines 54 to 61 (N02 Does): six steps of talk acts only, then "From the same save, does steps 1 to 6 again by keyboard".
- STAGE-1-PROMPT.md lines 524 to 525: "Builds: N02 L8. Reads: R20 3.6.8; data/verbs.json."
- data/verbs.json: 50 rows with core true and stage 1.
- COVERAGE-1.csv line 587 (verb:ring, built C23), 591 to 592 (lock, force, C33), 593 (search, C27), 602, 604, 611 (break, throw, helpup, C25), each with notes "N02 proves every core verb once by pad at C22".
- COVERAGE-1.csv line 17: N02 built at C22, proved_by N02.

**Mend, in STAGE-1-PROMPT.md line 527 (C22 Finish):** replace the Finish with:

> Finish: N02 whole: its six steps and seven acts once by pad alone (offer with a sum, rumour with a third person, promise, claim, lie, threat and bluff), then the same by keyboard, with sums and third persons included; the typed path reads every act as at most one act (R20).

**Mend, coverage notes.** On each core verb row, replace `(N02 proves every core verb once by pad at C22)` with `(the full core-verb pad sweep's step is a question for the advisor; N02 at C22 proves only its seven talk acts by pad)`. C22 item 2 carries that question.

**Why.** Seven of the 50 core verbs do not exist until after C22, and N02 exercises only seven talk acts; the Finish must measure what N02 itself plays, and the sweep's placement needs the advisor's decision rather than a mend choosing a step.

### 2. Where the full "every core verb once by pad" sweep is proved is a step choice with no source

**Problem.** Once the Finish stops asking for all core verbs at C22, the full sweep ("every core verb once by pad alone") has no step in the plan: STAGE-1-PROMPT lines 623 (C34 Finish) and 647 (D3 Finish) do not carry it, and all 50 core stage 1 verbs are built only when lock and force arrive at C33 (COVERAGE-1.csv lines 591 and 592). Choosing the step is a decision for the advisor.

**Evidence.**
- STAGE-1-PROMPT.md line 527 (C22 Finish, the only place naming the full sweep): "every core verb once by pad alone".
- data/verbs.json: 50 rows with core true and stage 1; COVERAGE-1.csv lines 587, 591 to 593, 602, 604 and 611 place ring at C23, lock and force at C33, search at C27, and break, throw and helpup at C25.
- STAGE-1-PROMPT.md line 623 (C34 Finish): "N06 whole by pad on three seeds; SM-01 played, never set, on at least 9 of 10 seeds; N05 re-run whole." Line 647 (D3 Finish): "the chain replay of all 15 stories passes twice; the three finish pictures in build/FINISH/; the reverse trace; the report; the page published."

**Question for the advisor (recommended: C34, the last stage 1 build step after C33 builds the last core verbs).** Where should the full "every core verb once by pad alone, sums and third persons included" sweep be proved? Recommended replacement for STAGE-1-PROMPT.md line 623 (C34 Finish), adding it to C34 after lock and force are built at C33: append to the Finish `; every core verb once by pad alone, sums and third persons included (the full sweep, R20's typed path alongside).` If the advisor prefers another step, the sweep moves there instead.

**Why.** The sweep cannot be proved before all 50 core verbs exist (the last two, lock and force, are built at C33), and no step currently carries it; the advisor chooses the step.

### 3. N02 step 5 needs the parcel wrinkle, built at C23

**Problem.** N02 step 5 makes Frank carry "the parcel from a day fare under the coat" on Tuesday night and lie to the beat constable about it. The parcel is one of 3.4.2's fare wrinkles; 3.4.2 and FIT-F20 are built at C23 (COVERAGE-1.csv lines 151 and 8), and data/fares.json gives the parcel wrinkle to nine rides. S07 at C23 is the story that first offers fares with wrinkles. C22 is before C23 and does not Build 3.4.2 or read data/fares.json, so N02 cannot be played whole at C22.

**Evidence.**
- NEW-STORIES.md line 59 (N02): "5. On Tuesday night, the parcel from a day fare under the coat, when the beat constable calls out: a lie (“Walking home, that's all”)."
- BLUEPRINT-03-story.md line 338 (3.4.2): "the parcel ('take this too, no questions')" among the wrinkles.
- COVERAGE-1.csv lines 8 and 151: S07 and 3.4.2 are built at C23, proved by S07.
- data/fares.json rules: "Every fare after the first teaching fare carries one of seven wrinkles: talker, parcel, tail, runner, wait, hurry, face"; counts: parcel 9.
- C22 block lines 524 to 525: Builds N02 L8; Reads R20 3.6.8; data/verbs.json.

**Question for the advisor (recommended: move 3.4.2 to C22 or move N02's parcel step to C23).** Either move the wrinkle rule 3.4.2 (and its data/fares.json wrinkles) from C23 to C22, leaving S07 whole at C23, or leave 3.4.2 at C23 and move N02's step 5 (the parcel and constable lie) to a check run after C23, keeping steps 1 to 4 and 6 at C22. Recommended: move 3.4.2 to C22, because the pad and typed parity of a lie under a coat is part of N02 whole and C22 is 0.9 to 1.4 hours. The alternative is to swap C22 and C23 in the step order.

**Why.** The parcel under the coat is a fare wrinkle from 3.4.2, built a step later; without it N02's lie has nothing to bulge under the coat.

---

## C23 The day shift

The block: STAGE-1-PROMPT lines 530 to 536, Builds S07, 1.2.11, RT2-19, 3.4.2, FIT-F20, CLK-02, 7.14, INV-25, verb:ring; Reads 3.4.1, 1.2.7, 1.5.2 and data/fares.json; Proves S07.

### 1. S07's old "about half the fares" contradicts FIT-F20's "every fare after the first" and the fares data

**Problem.** C23 builds both S07 (old one-shot story) and FIT-F20. S07's must happen says "About half the fares carry one wrinkle", while FIT-F20 is titled "Which fares carry a wrinkle (every one after the first)" and says "'about half' is replaced by 'every'"; data/fares.json's rules say every fare after the first teaching fare carries one of seven wrinkles (counts: none 1, seven wrinkle kinds for the other 79 rides). An oracle writer following S07 would write a half-share check and pass a build that leaves half the fares plain.

**Evidence.**
- ONE-SHOT-PROMPT.md line 175 (S07): "About half the fares carry one wrinkle and no wrinkle comes twice running; no two fares in the day are the same person or the same trip."
- BLUEPRINT-03-story.md line 370 (FIT-F20): "Every fare Frank is offered after the first teaching fare carries one wrinkle; 'about half' is replaced by 'every'."
- data/fares.json rules: "Every fare after the first teaching fare carries one of seven wrinkles... never the same wrinkle twice running"; counts: fare_people 40, rides 80, wrinkles none 1, talker 27, hurry 11, face 15, parcel 9, wait 10, runner 4, tail 3.
- STAGE-1-PROMPT.md line 535: "Finish: S07 whole twice: fares with something going on, the runner, the horn, ringing the office."

**Mend, in STAGE-1-PROMPT.md line 535 (C23 Finish):** replace `fares with something going on,` with `fares with something going on (every fare after the first carries one wrinkle: FIT-F20 and data/fares.json; S07's old "about half" is replaced),`

**Why.** FIT-F20 line 370 explicitly replaces "about half" with "every", and the fares data already carries a wrinkle on every ride after the first teaching one.

### 2. "Ringing the office" names no phone, number, answer or standard

**Problem.** C23's Finish adds "ringing the office" to S07's proof, and C23 builds RT2-19, INV-25 and verb:ring, but S07's story has no phone call (ONE-SHOT lines 166 to 180: fares, runner, wait, hurry, horn). RT2-19's blueprint text says the box and the answering machine are stage 2 ("Stage 2 with RT2-19 for the box and the machine; the numbers as data and lines are used from stage 1 wherever a line or card names one"), while COVERAGE-1.csv line 107 marks the stage 1 light form "ringing a number from a telephone, answered by whoever is there by schedule". As written the Finish does not say who rings, from what phone, what number, at what hour, who answers, or what must happen, so an oracle cannot measure it. data/places.json has the office number 960 418 (line 3300), the three phone boxes (phone_landing lines 2049 to 2072, phone_parade line 2075, phone_dock_gate line 2101), and the answering machine greeting, but the check is not stated; no separate phone is recorded at the office.

**Evidence.**
- STAGE-1-PROMPT.md line 535: "Finish: S07 whole twice: fares with something going on, the runner, the horn, ringing the office."
- ONE-SHOT-PROMPT.md lines 166 to 180: S07's Does and Must happen contain no phone call.
- BLUEPRINT-01-hands.md line 1105 (RT2-19): "Stage 2 with RT2-19 for the box and the machine; the numbers as data and lines are used from stage 1 wherever a line or card names one."
- COVERAGE-1.csv line 107: "Light in stage 1 (owner 3 Dec), full in stage 2: ringing a number from a telephone, answered by whoever is there by schedule. Built here for verb:ring (C23)."
- COVERAGE-1.csv line 373 (INV-25): "Phone boxes: the verb book's first ring is S07 (ringing the office)."
- data/places.json lines 2049 to 2072 (phone_landing: name "the phone box by the landing" line 2050, label "the Quay, by the landing" line 2062, landmark "the red box by the landing shelter" line 2063), lines 2075 and 2101 (phone_parade and phone_dock_gate), lines 3298 to 3302 (office number 960 418 at mickeys), line 3350 (the desk phone is the office's own line, in the answering machine rule); no separate phone at the office.

**Question for the advisor (recommended: state the call as a concrete check).** Confirm the light stage 1 form of RT2-19: whether a phone box is usable at C23 (the blueprint text says box and machine stage 2, the coverage note says ringing from a telephone is light stage 1), and whether the call stops the clock as talk does; the recommended Finish below leaves that clock behaviour out until the advisor rules. Recommended replacement for STAGE-1-PROMPT.md line 535:

> Finish: S07 whole twice: fares with something going on (every fare after the first carries one wrinkle: FIT-F20 and data/fares.json; S07's old "about half" is replaced), the runner, the horn; ringing the office: Frank rings 960 418 (data/places.json line 3300) from the phone box phone_landing (data/places.json lines 2049 to 2072: name "the phone box by the landing" line 2050, label "the Quay, by the landing" line 2062, landmark "the red box by the landing shelter" line 2063; the other two boxes are phone_parade line 2075 and phone_dock_gate line 2101), if the advisor confirms the box is in the light form, and whoever is there by schedule answers in a line (COVERAGE-1.csv lines 107 and 373; RT2-19 light form, stage 1).

**Why.** RT2-19 gives the rule and data/places.json gives the number, phone_landing with its location lines, and the other boxes; no separate phone is recorded at the office; without a named caller, phone, number and answer the clause is a phrase, not a check, and the clock behaviour stays in the question.

---

## C24 Lee's £15 three ways

The block: STAGE-1-PROMPT lines 538 to 544, Builds G05 R04; Reads G25 G02 R09 2.8.1 3.5.6 and data/jobs/debt_lee.json; Proves N03's talk and cunning routes; Finish each route settles Lee's £15.

### 1. The Finish claims every route settles Lee's £15, but only two routes are proved here and N03 allows part or whole

**Problem.** C24's Proves line is only N03's talk and cunning routes; the force route is proved at C26 (COVERAGE-1.csv line 18 and BUILD-METHOD line 565). The Finish says "each route settles Lee's £15", which reads as all three routes and as full settlement. N03's must happen says "Each route can settle the debt in part or whole; none is refused for being the wrong way", and its talk branch leaves £10 on the debt book with dates after the terms. An oracle written from the Finish could demand the force route at C24, where the fight is not built, or demand full payment on a route that settles in part by its terms.

**Evidence.**
- STAGE-1-PROMPT.md line 542: "Proves: N03's talk and cunning routes." Line 543: "Finish: each route settles Lee's £15 and leaves its own traces; watchers read only what they could see."
- NEW-STORIES.md line 82 (N03): "Each route can settle the debt in part or whole; none is refused for being the wrong way." Line 84: "Talk leaves ... and £10 on the debt book with its dates."
- COVERAGE-1.csv line 18 (N03): built_in_step C26, notes "the talk and cunning routes at C24; the force route at C26, with S08's keys and watchers who read the fight (CS-17), where N03 is whole."
- BUILD-METHOD.md line 565: "N03's talk and cunning routes (its force route at C26)".

**Mend, in STAGE-1-PROMPT.md line 543 (C24 Finish):** replace the Finish with:

> Finish: each of the two routes proved here, talk and cunning, moves Lee's £15, in part or whole as N03 allows, and leaves its own traces; watchers read only what they could see; the force route is proved at C26 (N03 whole).

**Why.** N03 line 82 allows part or whole and COVERAGE line 18 puts the force route at C26; the Finish must name the two routes proved here.

### 2. data/jobs/debt_lee.json has no cunning route and no one who holds the hook fact, and its talk key is the old car-three claim

**Problem.** C24 builds G05 (hooks from held facts) and R04 (weighing the source of a true fact), and proves N03's cunning route: "asks Darren and then the caff what they know of Lee, learns a fact Lee would not want told, and puts it to Lee quietly with nobody in earshot"; "The fact comes from a person who really holds it, at the strength he holds it". data/jobs/debt_lee.json has only three collect keys (force, talk, choice): the talk key is "claim car three to his face, and win him: the first man at a post later (STORY-FRAME 4 item 5)", which is the Thursday car-three route, not N03's Tuesday evening terms with a sum; there is no cunning or schemer key at all; no key is tagged ghost, talker, schemer or force as 3.5.6's system pass and 3.5.8 require; the job's collect is at fish_dock while Lee's routine has him at fish_dock 08:00 to 12:00, rank_mickeys 12:00 to 15:00 and fishing_quay_east 15:00 to 18:00 (data/people/lee_drewery.json lines 58 to 70), and N03 starts at "S07 evening (Tuesday evening)" with Frank walking to Lee on the quay; no leads[] entries exist. The hook fact ("Lee is the Widow's eyes...") sits only in the job's words/ledger lines 57 to 59, with no person, strength or line saying Darren or Grace holds it. N03's own rests line names this as an unwritten design gap (G09), and the data step's hand-over list (system-passes/adopt/03-story-routes.md line 260) asks for terms, Stathers pays and cash unseen keys and states. The builder may not add story facts or named people, so C24 cannot make the cunning route playable or testable from this data.

**Evidence.**
- data/jobs/debt_lee.json lines 38 to 55: collect at fish_dock; keys `"how": "fists on the quay (a brawler)"`, `"how": "claim car three to his face, and win him: the first man at a post later (STORY-FRAME 4 item 5)"`, `"how": "let Ron fill the doorway"`; lines 57 to 59 put the Widow's eyes fact only in words and lines.
- data/jobs/debt_lee.json lines 15 to 17: find at fish_dock, "08:00 to 12:00 at the fish dock, 12:00 to 15:00 on the rank's bollard"; no 15:00 to 18:00 entry.
- data/people/lee_drewery.json lines 58 to 70: fish_dock 8.0, rank_mickeys 12.0, fishing_quay_east 15.0, ritas 18.0 (mon-sat).
- NEW-STORIES.md lines 75, 78, 79, 85, 90: start "S07 evening (Tuesday evening)"; Talk offers terms with a sum; Cunning asks Darren and then the caff; the fact comes from a person who really holds it; DESIGN GAP "what Lee holds that he would not want told is people-sheet content not yet written (G09); R04's guess of the source is a candidate, not designed."
- BLUEPRINT-03-story.md line 442 (3.5.6 system pass): "every step names its state, its needs_face flag and its keys tagged ghost, talker, schemer or force".
- BLUEPRINT-03-story.md line 466 (3.5.8 Lee's debt): talker "terms at the rank ... or, once Frank holds it (G05), his double loyalty put to him quietly"; schemer "Frank Stathers told the debt is being collected decides by his own rules".
- system-passes/adopt/03-story-routes.md line 260: data step for debt_lee "collect: fists force, claim car three talker (from Thursday, the lane's car three), let Ron fill the doorway ghost, add 'terms' talker and 'Stathers pays' schemer and 'cash unseen, told to Sheila' ghost; states debt_lee.found, debt_lee.settled".
- STAGE-1-PROMPT.md line 540: "Builds: G05 R04."

**Question for the advisor (recommended: story lane supplies the hook setting and the data step updates debt_lee before C24).** Who holds the Lee hook fact, at what strength and where in data, and whether the cunning route is Darren and Rinaldi's finding the Widow's-eyes fact (N03 line 79) or Frank Stathers paying the debt (3.5.8 line 466)? Recommended: the story lane adds the hook fact and its holder rows (who holds it, strength, the lines) and updates data/jobs/debt_lee.json with the tagged collect keys (force; terms talker; the hook talker/cunning key; Ron collects ghost; Stathers pays schemer), the evening place for collect, and the leads[] entries, before C24 opens. If the advisor keeps the builder away from story facts, the cunning route must be deferred to a step whose story data is written.

**Why.** N03 line 85 tests that the fact comes from a person who really holds it and that Lee can guess the source (R04); the tree has no holder, no cunning key and no tagged routes, and N03 line 90 records the gap as unwritten.

**Aside (not counted).** questions/angles/RULES-R01-R23.md line 25 gives R04's changes as stages 2 and 3, while COVERAGE-1.csv line 438 already places R04 at C24 and no check reads the stage line; no mend is proposed.
