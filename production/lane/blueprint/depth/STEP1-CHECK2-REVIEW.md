# Step 1: fresh review of CHECK2-DEPTH (the two depth audits, merged)

30 November 2026. A fresh, independent check of production/lane/helper/check-2/CHECK2-DEPTH-2026-11-28.md (called CHECK2 below). Nothing in this folder other than this file was read.

## What I read

- CHECK2 in full.
- Both runs in full where CHECK2 relies on them: run A and run B DEPTH-AUDIT-2026-11-28.md (score tables, the evidence of every area I re-checked, run B's ranked gap list) and both DEPTH-GAP-DESIGNS-2026-11-28.md files (G1 to G10, D1 to D9) in full.
- Part 1: production/lane/helper/check-2/CHECK2-DRAFTS-2026-11-28.md, part (b) (the 19 strained rules, finding F-R1, EV1 to EV9) and the fix register NF01 to NF09.
- Version 2 drafts, at the rules CHECK2 cites: property v2 P2, P6, P7; economy v2 E7, E8, E10; justice v2 J8, J9 and its build stages (f); crew and rivals v2 R2.
- Blueprint parts opened at source: 2.2.2, 2.4.1, 2.6.5, 2.6.8 (its economy line), 2.12.2, RT2-05, RT2-07, RT2-08, RT2-09 (BLUEPRINT-02); CS-24, CS-27 (BLUEPRINT-01); 3.6.3, 3.6.6, 3.6.7 (BLUEPRINT-03); 4.3.3 pastimes line (BLUEPRINT-04); 6.5, RT-14 (BLUEPRINT-06); 7.7, CLK-06, 7.15, RT2-21, 7.16, 7.17 (BLUEPRINT-07); 9.14 (BLUEPRINT-09); G08, G17, G25, G26, G27 (BLUEPRINT-12); BLUEPRINT-11 lines on C-263, RT2-05 and A49.09; BLUEPRINT.md's map line.
- Authority: canon.md and RULINGS.md from the wip branch (read with git show, not checked out); production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md (D1 to D18); production/lane/build-plan/work/CONTRADICTIONS.md (sections on the hospital, X-7 pad players, 4c the freeze after the ending).
- New since CHECK2: production/lane/build-plan/STAGES.csv (790 rows, 462 blueprint parts tagged by stage), production/lane/build-plan/NEW-STORIES.md (N01 to N20), production/lane/blueprint/questions/angles/RULES-R01-R23.md (candidate rules, rebuilt 30 Nov), and the data files now in the repository (production/lane/blueprint/data/map.json, places.json).
- Traced the three-routes ruling (ghost, talker, schemer): helper/story/STORY-ENGINE-PASS-2026-11-28.md section 7 and SE1, queue-briefs/Q02b-depth-audit.md, build-plan/work/HELPER-STATE.md.

Not checked again: the web sources either run or CHECK2 cites (including SI 1990/1359), and the content-only gap lists of both runs.

## Two facts that change several verdicts

1. The three routes. RULINGS.md on wip still says (25 Nov, advisor 386) "three or more routes (talk or menace, stealth or cunning, force)". The ghost, talker, schemer ruling is not in RULINGS.md, not in JAFAR-DECISIONS-28-29-NOV.md and not in CONTRADICTIONS.md; its written sources are the depth audit's job brief and the story lane (STORY-ENGINE-PASS section 7: "ghost (unseen: stealth, absence, a go-between), talker (talk, promise, menace in words), schemer (cunning: a setup, a plant, playing one side off). Force is always there too and is not counted"). I treat it as his ruling, as this review's brief says. By his decision 11 (JAFAR-DECISIONS), the story lane's wording wins over any helper file, run A's G3 and CHECK2 included.
2. The stage list exists. STAGES.csv tags 462 blueprint parts by stage. Run B's top mark on (f), "tagged on the stage list", is now reachable; CHECK2's cap of (f) at 3, C11's (f) of 1, gap 7 of (b) and item 16 of (d) were right when written and are now overtaken. Details under each part.

## Part (a): the 33-area score table

Arithmetic. I recomputed every merged row from the two runs' "Scores" tables (run A's "Scores at a glance", run B's "Scores") with CHECK2's stated rule: run A's (f) capped at 3, then the lower score kept on a one-point gap. Every row's sum matches its cells, and 31 of 33 rows match the rule. The "run A total" and "run B total" columns match both runs.

The two that do not match the rule are the two "settled" rows. CHECK2 says it capped run A's (f) at 3 "before comparing" (CHECK2, part 2 (a), Scales) and then calls B4 and C10 gaps of "more than one point". After the cap they are one-point gaps (A 3, B 2), so its own floor rule gives 2, and totals of 15, not 16. The settlement to 3 is defensible on evidence: justice v2 (f) puts J8 in stage 2, which is a draft's build stage, a 3 on run B's own scale (run B audit, Scales (f)); 3.6.7 places the AI notice "once, before the first talk", and 7.1 places the first talk at minute 1:30. So the scores can stand at 16, but the method must say that a one-point gap is opened at the evidence when the lower run missed a source, not call these two-point gaps.

| Area | Verdict | Note |
|---|---|---|
| N5, D1, D4, N4+D6, D3, N6, B3, A4 (the eight shallowest) | AGREE | evidence checked at source, below |
| C2, N2, C7, C12, B6, C9, D5, A3, C1, C3, N3, A1, C5, C8, D2, A2, B2, C4, N1, B5, B1 | AGREE | arithmetic and rule check out |
| C6 Jobs | AGREE | 3 on (b) is the floor rule's result anyway; the reason given (G25 names the old routes) is true (BLUEPRINT-12 G25) |
| B4 Health | AGREE WITH CORRECTION | 16 stands only if the method text is corrected as above; under the rule as written it is 15. With STAGES.csv, 1.3.11, 2.18 and WI-P11 are tagged stage 2, so (f) is now 4 on run B's scale |
| C10 Technical | AGREE WITH CORRECTION | same method correction; 3.6.7 and 8.6.1 are now tagged stage 1 (STAGES.csv), so (f) is now 4 |
| C11 Machinery | AGREE WITH CORRECTION | (f) 1 was right on 28 Nov; 9.14 is now tagged stage 1 and the list it asked for exists, so (f) should be re-scored (at least 3) |

The eight shallowest, checked at source:
- N5 Holding a person, 5: G17 is "proposed ... working values from Monday's pass", cited by CS-19 and GV-01 only (BLUEPRINT-12 G17). Supported.
- D1 Ground, 6: "that rival's ground" in RT2-07 is undefined; only the three posts are places (RT2-09). Supported.
- D4 Pastimes, 6: 4.3.3 places the snooker hall, fishing spots and loft; 7.16 still says "no place, hours or design yet (gap)" (BLUEPRINT-07 7.16), a stale line. No hours or act anywhere. Supported.
- N4+D6 Growth and after the ending, 7: 2.12.2 rung 4 "across the Hook"; RT2-21 and 7.15 as quoted. Supported.
- D3 Taught skills, 7: 7.7 "the taught skills and the quarter cap are owed a design (gap, run 4)"; CS-24 names only Ron's and the club's lessons. Supported.
- N6 The three routes, 11: G25 and 7.17 name the old three; 7.17 "the schemer does not" work. Supported.
- B3 Property, 13, and A4 Money, 14: property v2 P2's heading "Two ways to hold premises in the story: a lease and a share" and economy E9.1 are overturned by his decisions 2 and 3 (JAFAR-DECISIONS 2, 3). Supported.

Where STAGES.csv changes (a). On run B's scale every area whose parts are now tagged reaches (f) 4. For the shallowest: G17 stage 2; RT2-07, RT2-08, RT2-09 stage 3; 7.16 stage 3; 7.15, RT2-21, 2.12.2 stage 3; CS-24, 7.7 stage 3; G25, 7.17 stage 1. Re-scored on (f) alone: holding 8, ground 8, pastimes 9, growth 9, taught skills 10, routes 12, property 14, money 15. The order of the shallowest barely moves (holding and ground now tie), so no queue verdict rests on it; but the cap rule should be dropped in any re-issue, and (f) now measures placement only, not depth (a tagged part can still have no design).

## Part (b): the 25 build-shaping gaps

### Found by both (7)

| Gap | Verdict | At source |
|---|---|---|
| District key; saves and content versions | AGREE | BLUEPRINT.md map line; 2.12.2; BLUEPRINT-11 A49.09. Note: map.json and places.json in the repository already carry a district key and a districts list for soft-edge places (map.json "districts", places.json "district": "the_exchange"); the gap is that the Hook's own records carry none |
| Money past rung 4 and after the ending | AGREE | RT2-21; JAFAR-DECISIONS 1 and 4 |
| No general seen-with fact | AGREE | courting v2 C6 and crew R1.3 only |
| Frank's questions held by nobody | AGREE | 2.4.1 has no such term |
| Paper gate and nominee | AGREE | JAFAR-DECISIONS 3; part 1 EV1, EV2 |
| Purchase, the curve, the count | AGREE | JAFAR-DECISIONS 1, 2, 5; part 1 EV1 to EV9 |
| The stage list S01 to S41 | AGREE WITH CORRECTION | real on 28 Nov (9.14's gap line); now STAGES.csv exists. What is left is checking that each adopted design below lands on a stage row, not writing the list |

### Found by run A alone (6)

| Gap | Verdict | At source |
|---|---|---|
| G3 the three routes | AGREE WITH CORRECTION | real (G25, 7.17), but CHECK2 cites "his ruling" without a stored source; RULINGS on wip still has the old three (RULINGS, 25 Nov, advisor 386). Cite the story lane (STORY-ENGINE-PASS section 7) and the job brief, and send the RULINGS line to the builder to replace from his stored answer |
| G4 the town's reading | AGREE | G26 "no floor and no ceiling", status proposed |
| G7 holding as a state | AGREE | G17 rule only. Now overlaps candidate rule R12 ("in one stated condition ... held") |
| G8 appointments | AGREE | 7.11 and 6.2.3 assume appointments nobody creates. Now overlaps candidate rule R17 ("every expected act has a due time") |
| G9 teaching after the first hour, light | AGREE | 6.5's hint rule is general as CHECK2 says (BLUEPRINT-06 6.5) |
| G10 story length, a simple fact | AGREE | CLK-06 "its replacement is not written (gap)" |

### Found by run B alone (6)

| Gap | Verdict | At source |
|---|---|---|
| GB2 ground | AGREE | RT2-07, RT2-09 |
| GB6 written floor | AGREE | 3.6.6 "the small model's otherwise"; 3.6.7 offline as an equal choice; the 22:21 pad ruling (CONTRADICTIONS X-7). See (c) D5 for the scope point |
| GB4 taught skills | AGREE | 7.7; BLUEPRINT-11 C-263 |
| GB5's keep-quiet half | AGREE | 2.4.1 |
| GB7 a death, content | AGREE | G08 names who gathers; his decision 14 already keeps a funeral and tea in the story (JAFAR-DECISIONS 14) |
| GB9 pastimes, content | AGREE | 4.3.3 places them |

### Missed by both (6)

| Gap | Verdict | At source |
|---|---|---|
| Receipts never stood at the payer's means (NF01) | AGREE | property v2 P7.1 "Rent from Frank's tenant is book money" with no reading of who pays |
| Insurer with no learner (NF02) | AGREE WITH CORRECTION | narrower than said: property v2 P6.2 already reads the owner's purse, debts and "whether the cover was raised lately", and P6.4 keeps the claim file "and the next man reads it". What is missing is the row in economy v2 E7's learner table that E7.3 requires ("a source with no learner may not be built"). Light, one row |
| Inquiries never ask who gains (NF03) | AGREE | justice v2 J9.3 reads "whom he owed, who had threatened him"; CS-27 reads "the dead man's ties"; no heir, trade rival or next holder |
| A rival's base cannot be lost (NF04) | AGREE | RT2-08 fixes three bases; crew v2 R2.2 counts "its base and a sit-down" |
| The county court decides nothing (NF07) | AGREE | property v2 P7.3, economy v2 E10.2 send claims there with no rule. Light; the 1990 law is own knowledge (part 1 NF07) |
| What a bought Ellis does to her stages | AGREE WITH CORRECTION | 2.6.5 does say "(gap)", but the same part's economy line and 2.6.8 already answer most of it: "While bought her case cools twice as fast and she loses her best line once"; "a missed week ends it for good, her case jumps and she remembers; never bought twice" (BLUEPRINT-02 2.6.5 and 2.6.8 economy lines); CS-27: a bought Ellis "slows it, steers it to another suspect if one fits, and stops short of covering a killing the town saw". CHECK2's rule ("holds her stage while paid") contradicts "cools twice as fast". See must-fix 6 |

Missed by CHECK2 too, now visible: the candidate rules R01 to R23 (RULES-R01-R23.md, rebuilt 30 Nov from the 25 Nov hunt) are build-class and overlap five items here: R01 (a failed reply gives way to "the written line for the same act") with D5; R12 (stated conditions, including held and in hospital) with G7 and with both runs' content gap on where an injured man is (run A B4 drill; run B GC12), which R12 makes build-shaping; R17 with G8; R19 (every holding has a floor and a way back) with NF04; R23 (saves carry held state across versions) with the districts merge rule 7.

## Part (c): the 19 design verdicts

| Design | CHECK2 verdict | My verdict | Reason and source |
|---|---|---|---|
| A G1 districts | merged with D1 | AGREE | dropping per-district rungs is right: canon's rung names are one standing for the town (canon, "What the town calls you") |
| A G2 growth | merged with D7, drop the rivals' freeze | AGREE WITH CORRECTION | the merge is right; dropping the freeze is not. See must-fix 1 |
| A G3 routes | adopt with fixes | AGREE WITH CORRECTION | G3 rule 1 puts "cunning" and "a borrowed coat" in the ghost and makes the schemer "through others"; the story lane puts cunning in the schemer and "a go-between" in the ghost (STORY-ENGINE-PASS section 7). Decision 11 makes the lane win. Fix (2) must change RULINGS (builder), 7.17 and G25 as well as BLUEPRINT.md. See must-fix 2 |
| A G4 the reading | adopt with fixes | AGREE | fits G26's ruled core, D27 and D30 (no reputation numbers; the 0 to 1 values are never shown) and decision 7; rule 7's floor fits his 25 Nov ruling that nothing ends a playthrough halfway (RULINGS 25 Nov, advisors 374, 375) |
| A G5 held facts | merged | AGREE | |
| A G6 nominee | merged with EV1, EV2 | AGREE WITH CORRECTION | see must-fix 3 (notes on a paper deal) and should-fix 4 (EV2.2's lines lost) |
| A G7 holding | adopt with fixes | AGREE WITH CORRECTION | fix (1) makes it worse: "until the next dawn" lets a man taken at 07:00 be held about 23 hours, more than "one night" (RULINGS D27/D30 line: "one night, a locked room"); G7's own "dawn or 12 game hours, whichever first" keeps the ruling and should stay. Missed: G7 rule 2 reads decision 1 as "never the boot unless he agrees"; decision 1 (questions/DECISIONS-FOR-HIM.md 1, answered as recommended) said yes to "a man in the boot"; G17's "a boot only if he says yes" meant his yes, which he gave. The boot is allowed for carrying; the night is spent in a locked room |
| A G8 appointments | adopt as written | AGREE | Core records, model classifies (canon, the moat). Merge with R17 when designed |
| A G9 teaching | adopt with fixes | AGREE | fix (1) matches 6.5's text |
| A G10 story length | adopt as written | AGREE | |
| B D1 districts | merged | AGREE WITH CORRECTION | rejecting a map file per district rests on "canon says one map"; canon's "One map, seven districts" is met by one coordinate frame, and the ruling of 24 Nov names only "the Hook one map file" (RULINGS 24 Nov). How files are split is a technical choice for the tech plan; keep merge rule 2 (one frame) and drop the reason |
| B D2 ground | adopt with fixes | AGREE WITH CORRECTION | fix (1) is right: under RT2-07 "a deed against a rival lifts him one rung at once", so a question as a deed would lift him each time. Fix (2) is overtaken: map.json is now in the repository, so patches can be set now. STAGES.csv puts RT2-07 to RT2-09 in stage 3: patch ids are stage 1 data, the rule stage 3 |
| B D3 company | merged | AGREE | "can name both" matches 2.2.2's recognition rung |
| B D4 confidences | part one adopted with one fix | AGREE | the threat fix matches RULINGS 3 Oct ("a threat can stop a report to the police, never the street's talk"); a polite request may also stop a police report (RULINGS 1 Oct), which D4 does not contradict |
| B D5 written floor | adopt with fixes | AGREE WITH CORRECTION | fix (2) widens written answers to every ordinary townsperson by act and state. His 23 Sep ruling sets the offline floor for ordinary talk as "the authored street carries on, an in-character brush-off and a small sign" (RULINGS 23 Sep), while 3.6.7 offers offline play "as an equal choice". CHECK2 resolves that tension by adding a large line set without naming it. See should-fix 2 |
| B D6 taught skills | adopt with fixes | AGREE WITH CORRECTION | D6 lets a teacher teach for "money or a favour ... or fear", and its combination test has Frank frighten Ron into teaching. His ruling of 23 Nov: "skills taught by those who trust him" (RULINGS 23 Sep genre line, 23 Nov growth; 7.7; CS-24). CHECK2 missed it. See must-fix 4 |
| B D7 after the close | merged, never a fourth power | AGREE WITH CORRECTION | the newcomer fix is right (canon: three rival organisations; crew v2 R2.2 and R2.3: a beaten firm returns under its generic holder; the first side to put a man on a post holds it). Keep economy v2 E2.5 and part 1 EV8's business newcomers, which are not crime powers. The freeze part: must-fix 1 |
| B D8 a death | content | AGREE | fixes right (G16 temper; tea, never drink, canon content rule). Decision 14 keeps one authored funeral and tea, which supports content, not a system |
| B D9 pastimes | content | AGREE WITH CORRECTION | D9's sample line "you owe me nothing, I'll take the frame" speaks of a stake at snooker; canon bans gambling "spoken of" and his ruling says the snooker hall has "no money" (RULINGS 24 Nov). Strike the line |

### The four merges' rule lists

Districts. AGREE WITH CORRECTION. Rule 1's districts.json duplicates the districts list map.json already holds; one home per fact means extending that list. Rule 7 should cite candidate rule R23. Nothing contradicts canon or a ruling.

Held facts. AGREE WITH CORRECTION. Rules 1 to 6 match D3, D4 part one, G5 and RULINGS 3 Oct. The merge drops G5's cooling ("asked facts cool as the lightest deed band"; seen-with does not cool for the two people or their ties), which a fact kind needs; restore it.

After the close. AGREE WITH CORRECTION, with rule 1 reversed in part. Rule 1 drops RT2-21's freeze of the rival ladders. The lane has already settled this the other way: CONTRADICTIONS 4c's wording "Rivals stay on their rungs and no new main beats fire, but the town keeps learning (G27): each rival keeps its weekly pressure, owners re-test the fold rule each fortnight ..., and Ellis's case still moves on deeds told to her", and the story lane's D4 (STORY-ENGINE-PASS: "adopt F01 as widened"). 7.15 (status ruled) also says "rivals stay where they were". Decision 11 puts the lane above helper files. The Ellis half of rule 1 agrees with the lane and stands. Decision 4 (sightings lift rivals) could be read against the freeze, but weekly pressure, holdings as targets and matters, the inspector and Ellis all still run, which meets "trouble grows with holdings"; if CHECK2's authors think decision 4 needs ladders after the end, that is a question for him, not a helper's override. Rules 2 to 5 stand (with must-fix 1's wording).

The nominee. AGREE WITH CORRECTION. Rule 2 lets a seller with law under 0.4 take notes for a paper deal. Decision 3: "anything with paper ... needs book money, a nominee or a bank loan" (JAFAR-DECISIONS 3). As written the gate has a hole the first crooked seller opens. See must-fix 3. Rule 5 and rule 4 match part 1 EV2.3 and EV2.4. "This replaces part 1's EV2.2" drops EV2.2's town talk ("Where did Julie get that?") and G6.4's "a nominee whose means do not fit his holdings is a question Ellis can ask"; keep both.

## Part (d): the 16 ordered items

CHECK2 orders by how much of the build each shapes. With STAGES.csv the stage of first need is now known, and it should break ties: a stage 1 need cannot wait behind a stage 3 rule.

| Order | Item | Verdict | Note |
|---|---|---|---|
| 1 | District key | AGREE | stage 1; reuse map.json's list; R23 |
| 2 | Ground, base lost | AGREE WITH CORRECTION | split: patch ids go with item 1 (stage 1 data); the ground rule is stage 3 (RT2-07 to RT2-09 tagged 3), so it moves below the stage 1 and 2 items |
| 3 | Money rules of decisions 1 to 5 | AGREE | the count scene is stage 1 (S06 "the count"; NEW-STORIES N01) |
| 4 | Receipts at the payer's means | AGREE | |
| 5 | The town's reading | AGREE | G26 tagged stage 1 |
| 6 | Held facts | AGREE | 2.4.1 stage 1 |
| 7 | Three routes | AGREE WITH CORRECTION | stage 1 (G25 and 7.17 tagged 1: "S05 first carry needs 3 routes"); route definitions from the story lane (must-fix 2); move up beside items 5 and 6 |
| 8 | Written floor and act menu | AGREE WITH CORRECTION | stage 1 (8.6.1 tagged 1: "S01 talk must work with written lines"; NEW-STORIES N02 every act by pad alone); merge with R01; move up |
| 9 | After the close | AGREE WITH CORRECTION | lane wording on the freeze (must-fix 1); stage 3 |
| 10 | Holding a person | AGREE | stage 2 (G17); merge with R12 |
| 11 | Taught skills | AGREE WITH CORRECTION | trust only (must-fix 4); stage 3 (CS-24, 7.7) |
| 12 | Appointments | AGREE | stage 1 for the talk output; merge with R17 |
| 13 | Who gains, county court, insurer, bought Ellis | AGREE WITH CORRECTION | Ellis rule to agree with 2.6.8 (must-fix 6); insurer is one E7 row |
| 14 | Teaching person | AGREE | every stage |
| 15 | Story length | AGREE | |
| 16 | The stage list | AGREE WITH CORRECTION | overtaken: STAGES.csv exists. Replace with "place each adopted design on a stage row and its new story" (N01 count, N02 pad, N03 and N16 routes, N06, N15, N18 ghost, talker, schemer, N10 holding, N12 reading) |

Missing from (d):
- Dedupe against candidate rules R01, R12, R17, R19, R23 before any of items 1, 8, 10, 12 or the NF04 half of 2 is written (RULES-R01-R23.md).
- The keeper's list (CHECK2 part 2 (d), last paragraph) lacks the hospital bill line in 1.3.9 and CS-15 against his pick of 25 Nov 20:19, "a hospital stay costs days, never money" (CONTRADICTIONS section 5), and the RULINGS routes line (builder).

Suggested order: 1 districts with patch ids; 3 money rules; 4 receipts; 6 held facts; 5 reading; 7 routes; 8 written floor; 12 appointments; 15 story length (a fact, any time); then stage 2: 10 holding; 13 inquiries, court, insurer, Ellis; then stage 3: 2 ground rule; 11 taught skills; 9 after the close; 14 runs with each stage; 16 as replaced.

## Must-fixes (wrong to adopt as CHECK2 states them)

1. After the close, merge rule 1 and the G2 verdict: do not drop the rivals' rung freeze. Use the lane's settled wording (CONTRADICTIONS 4c; STORY-ENGINE-PASS D4): rivals stay on their rungs and no new main beats fire; weekly pressure, the fold rule's re-tests, G27 and Ellis's case on told deeds run on. Ask him only if decision 4 is meant to lift ladders after the end.
2. G3: take the route definitions from the story lane (ghost: stealth, absence, a go-between; talker: talk, promise, menace in words; schemer: cunning, a setup, a plant, playing one side off; force always open, not counted), not G3 rule 1; cite where his ruling is stored, and change RULINGS (builder), 7.17 and G25 with BLUEPRINT.md.
3. Nominee merge rule 2: a paper deal paid in notes breaks decision 3. Recommended: a seller under law 0.4 may take notes, but the deal is still entered against Frank's (or the nominee's) book and the sum counts against the wash limit as tin money does (part 1 EV2.4, NF01), with "paid in notes" held by the seller. The gate then still binds.
4. D6: teaching only by those who trust him (RULINGS 23 Nov; 7.7; CS-24). Strike money, favour and fear as ways to be taught, and replace the combination test (fear can make Ron refuse, never teach).
5. G7 fix (1): keep G7's "dawn or 12 game hours, whichever first". And strike G7's "never the boot unless he agrees": decision 1 allowed a man in the boot; the overnight hold is in a locked room.
6. The bought Ellis rule: rewrite to agree with 2.6.8 and CS-27: while paid her case cools twice as fast (2.6.8) and never climbs on talk alone; it still climbs on a reported deed or charge, and she stops short of covering a killing the town saw (CS-27); a missed week ends it for good, her case jumps and she remembers; never bought twice.

## Should-fixes

1. Part (a) method: say that one-point gaps on (f) were opened at evidence for B4 and C10, not that they were two-point gaps; drop the (f) cap now that STAGES.csv exists and re-score (f) for tagged areas, C11 included.
2. D5 fix (2): name the tension between the 23 Sep brush-off ruling and 3.6.7's equal offline choice. Recommended within the rulings: written answers by act and state for every scene, beat, job giver and sit-down, plus templated answers for ordinary townspeople only where an act changes state (a question answered from what they hold, a yes or no to an offer or threat), built from the facts table and shared by role, with the brush-off for the rest. If the story lane's count shows that is still large, it is a scope question for him (CLAUDE.md, ask about scope).
3. D9: strike "you owe me nothing, I'll take the frame" (canon content rule; RULINGS 24 Nov, no money in the snooker hall).
4. Nominee merge: keep EV2.2's town talk and G6.4's line that Ellis can ask about a nominee whose means do not fit.
5. Held-facts merge: restore G5's cooling for asked and seen-with facts.
6. Districts merge: extend map.json's districts list instead of a new districts.json; drop "canon says one map" as the reason against per-district files (one frame is what canon needs).
7. NF02: state it as one row in economy v2 E7's learner table, since P6.2 to P6.4 already read the file.
8. Gap 7 and item 16: mark as overtaken by STAGES.csv; D2 fix (2): map.json is now in the repository.
9. Dedupe the queue against candidate rules R01, R12, R17, R19, R23; R12 makes the injured man's whereabouts (run A B4 drill, run B GC12) build-shaping.
10. Keeper list: add 1.3.9 and CS-15's hospital bill (his pick of 25 Nov 20:19, CONTRADICTIONS section 5) and the RULINGS routes line.

## Counts

| Section | Agree | Agree with correction | Disagree |
|---|---|---|---|
| (a) 33 areas | 30 | 3 (B4, C10, C11) | 0 |
| (b) 25 gaps | 21 | 4 (stage list, G3, NF02, bought Ellis) | 0 |
| (c) 19 designs | 9 | 10 (G2, G3, G6, G7, D1, D2, D5, D6, D7, D9) | 0 |
| (c) 4 merges | 0 | 4 (after the close reverses part of rule 1) | 0 |
| (d) 16 items | 9 | 7 (2, 7, 8, 9, 11, 13, 16) | 0 |
