# STAGE2-READINESS-1: is stage 2's design complete enough to write its prompt? (8 Dec 2026)

Written by the second account's sixth run (ACCT2-NIGHT-6, job O), on branch pc2/stage2-readiness from lane-2026-11 (22ae39f6d). Facts only, each with its file. No recommendation and no story decision: story calls go to the advisor.

The rule being tested. RULINGS.md (25 to 27 Nov, the line beginning "18-19 Nov, prototype"): three stages in playing order, stage 2 being "a week (S10-S24)"; each stage has its "own prompt"; "design complete per stage first"; "design and blueprint first, then per stage prompt, build, check, fix". The same line, 30 Nov: "each stage's lines written once its story settles, beside building"; "its finish check and prompt by Fable at max, Opus reviewing". For stage 1 the design was declared complete by a list and a measure: DESIGN-QUEUE.md "the only list before stage 1, whose prompt waits until all above is ticked and the measure passes" (closed 1 Dec at the second sealed 40, 7.5% strict).

What a step block needs (BUILD-METHOD.md section 5, heading 5 of the skeleton): id, share, mark and any scout note, planned hours, builds (part and row ids), reads (part ids, data files), proves (story or lab), finish test, second routes, records it adds. Opening a step (STAGE-1-PROMPT.md heading 4) writes oracles "from the step block, the parts' standards, the story's 'Must happen' lines and FINISH-1.md, each naming its source line". This audit uses five tests for each item: standards (each part has a pass-or-fail standard), data (the files it reads exist with their words), lines (what people say is written), finish test (its Must happen lines are current and a FINISH file holds it), oracle sources (the figures an oracle compares against exist, or the first-value rule covers them).

## Shortfalls first

1. Read in this run: RULINGS.md's stage lines, BUILD-PLAN.md sections 3 and 11, BUILD-METHOD.md 4.1 and 5, STAGES.csv (every stage 2 row), ONE-SHOT-PROMPT.md S10 to S24, NEW-STORIES.md (N07 to N15 and its gap list), BLUEPRINT-STATUS.json, BLUEPRINT-11's gap section (by search for stage 2's ids, not line by line), BLUEPRINT-12's decisions table (by search), design-proof/coverage.json, the blueprint data folder and DATA-BUILD-STATUS.md, the story lane's HEADERS.md and SPINE-CARDS.md (by search for weeks 1 and 2), STAGE-1-PROMPT.md and FINISH-1.md as the pattern, GATE2-SIZING-1.md (pc2/gate2-sizing). Not read whole: canon.md (searched only), the blueprint chapters (read only at the lines cited), the side cards, the story rounds' files.
2. coverage.json, the only per-part status file, was last updated 23 Nov (run 5, its own "as_of"); BLUEPRINT-11 line 462 says it "carries stale standard lines". Its statuses below are evidence of a defined standard as of 23 Nov, not of today.
3. BLUEPRINT-11's gap lines are not marked when closed: of the 167 gap lines that name a stage 2 part, a stage 2 story or "stage 2", one carries "closed". Some are superseded by later work (for example the fire and holding lines, 1200 and 1201, against G17 and G18 being "designed by the system passes (30 Nov, item 4)" in BLUEPRINT-STATUS.json). Counts of open gaps below are therefore upper bounds.

## 1. Item by item

Key: yes, part, no. "First value" means the story rule allows a builder's first value in the tuning table where the design gives no figure (ONE-SHOT-PROMPT.md, "How every story is played and judged", rule 7), so a missing figure does not by itself stop a step block.

### The stories S10 to S24 (ONE-SHOT-PROMPT.md lines 214 to 445)

Common to all fifteen:
- Finish test, part. Each has Start, Does, Must happen and Proves lines, written 20 Nov. They name the lead "Tom" 23 times (STAGE-1-PROMPT.md line 57: "any 'Tom' is stale") and were written before the story frame (26 Nov), the story on paper and the rounds of 2 and 7 Dec. Stage 1's own stories were re-derived for rounds 2 and 3 in FINISH-1.md section 10; no such re-derivation exists for S10 to S24. Every proper name in them resolves to today's people, places or canon (checked by search, this run).
- Lines, part. production/lane/writing/ holds stage1/ only. blueprint/data/lines/README.md (24 Nov): the street's shared lines (1,322, converted from the cloud week's bank), the direction lines and Frank's lines are written; own lines 384 written for four people and 1,800 TO WRITE over 51 people; 12 story banks TO WRITE (190 "TO WRITE" records in lines/, counted this run). DATA-BUILD-STATUS.md, wave 2, file 10, says the same.
- No FINISH-2.md and no COVERAGE-2.csv exist; stage 2 is not cut into steps or shares (GATE2-SIZING-1, shortfall 1).

| Story | Standards (its STAGES.csv rows; coverage.json status) | Data | Finish test, beyond the common point | Oracle sources |
|---|---|---|---|---|
| S10 The witness's walk | part: 18 rows; 7 measured, 4 decided, 1 with no coverage row (CS-22), 2 of his decisions (D01, D37, both answered 25 Nov), 3 general rules (G17, G18 designed 30 Nov; G30) | people, routines (exist) | written | the 30 real second walk and walk-to-tell times have no reference measurement (BLUEPRINT-11 line 1139); witness price none (506, 547): first values |
| S11 Statement, arrest and the officer at the spot | part: 18 rows; 7 with no coverage row (CS-19, WI-P07, WI-P08, 2.6.11, WI-P04, CS-HO), 4.3.7 the station OUTSIDE; 4 of his decisions (D13, D14, D15, D24) | police.json exists (custody rows, Ellis bought) | part: S11 has no interview; RULINGS 25 Nov rules "a short played live-talk interview", carried by N11 | custody hours are play numbers inside PACE 1984 (1138); the station is not placed on the road plan and has no interior (640) |
| S12 Break-ins three ways | part: 15 rows; 7 decided, 2 measured, 2 unmeasured (2.2.6, 3.5.3), 2 with no row; D25 | rooms.json: 17 break-in rooms (DATA-BUILD-STATUS) | written | drawer, desk and wardrobe times are in the story; torch reach, force reach, bark reach none (526, 528, 652): first values |
| S13 An unseen deed is found | part: 6 rows; 3 measured, 1 no row; SM-03; run 3 moves to stage 3 (BUILD-PLAN 3) | routines (finders) | written | how long before a missing man is the question: none (550) |
| S14 Lifts and the fence | part: 7 rows; 1 unmeasured, 1 outside, 2 no row; D12 | no fence list file in blueprint/data (this run's listing) | written | Rita's 0.4 is in the story; fence drop per piece and hot-mark fade none (562, 521); purse sizes none (561) |
| S15 Tails on foot and by car | part: 2 rows, both unmeasured (1.1.6, 1.2.6) | routines | written | following distances and "made" points not set (470, 479), PC measuring rows |
| S16 Fists, the ladder and the street as a weapon | part: 15 rows; 8 with no coverage row (the combat parts CS-06, CS-07, CS-34 and others), 3 decided, 2 measured, 1 unmeasured; D06 | tune.json, combat/SIM (results.json) | written | combat_sim.py's results.json (remade 8 Dec on pc2/tools-b4); out-of-fight times only for railings (489) |
| S17 Beaten, marked and mended | part: 10 rows; 6 with no row (CS-18, CS-20, 1.3.11 and others), 2 decided, 1 unmeasured; D07 | no hospital-days table (590) | written | a knife wound's 5 game days only (590) |
| S18 Moving, hiding and being seen | part: 13 rows; 1 pending, 1 unmeasured, 4 no row, 3 decided, 3 measured; SM-07 | crowd.json (bands provisional) | written | being seen is one of the ruled measuring areas; BLUEPRINT-STATUS.json `deciding_measuring_rows_run9`: solid on two games |
| S19 A taken car, a police car and a chase | part: 11 rows; 3 pending (1.5.3 and others), 6 decided, 2 no row | vehicles.json, police.json | written | car chase band a judgement until five samples (512, 515) |
| S20 A car hurts, never kills | part: 11 rows; 2 pending, 2 measured, 4 decided, 1 no row; D21; one general rule | vehicles.json | written | the fares' days away a placeholder (478, 586) |
| S21 Two lives on one night | part: 4 rows; 2 measured, 1 unmeasured; D27 | routines, people | part: S21 has Ada's tea "at nine"; SPINE-CARDS.md S07 puts it "Wednesday or Thursday afternoon" and adds "Ada saw car three" | name ladder: who calls him Frankie not decided (577) |
| S22 Calling on people | part: 6 rows; 2 measured, 1 no row; D09, D20 | routines | part: names Philip Danby as one "worth being honest for"; canon now says a friend (BLUEPRINT-11 line 1224, C-559); Danby's scenes "still to write" (606) | the set gap's length not given (608) |
| S23 The week's end | part: 15 rows; 7 measured, 4 decided, 1 pending; D16 | letters-and-print.json (complete), timetables.json | written | cooling days missing for some kinds (543); running costs not recomputed at the new tariff (1149) |
| S24 DS Ellis and her four stages | part: 4 rows; 2 decided, 1 no row (CS-27); D31 answered against the recommendation, "courtable by the romance rule" (BLUEPRINT-12 line 519) | police.json | part: whether a witnessed killing goes straight to a manhunt is open (553); what a bought Ellis does to her stages is not ruled (1041); story round 2 changed what Ellis says from the shut pocketbook (HEADERS.md, L13) | RT-13's case model (decided) |

### The new stories N07 to N15 (NEW-STORIES.md, 30 Nov)

All nine are written in the story form with Must happen lines (21 "Must happen" lines in the file, one "Tom"). None has a STAGES.csv row linking parts to it beyond its own row, and none has written lines. NEW-STORIES.md lists its own design gaps (its top, gaps 2 to 15); BLUEPRINT-STATUS.json says the system passes of 30 Nov designed G03, G08, G10 to G18, G21, G22, G25 and G26, and that the rest of the general rules are "proposed". No record says which of NEW-STORIES's gaps those passes closed.

| Story | Rests on (its own Proves and Rests on lines) | State of that design, by the records above |
|---|---|---|
| N07 Where the blow lands, and the seed | COMBAT-SYSTEM revision 1, R18 (candidate) | arm, leg and gun figures are judgement (NEW-STORIES gap 7; BLUEPRINT-11 line 1220) |
| N08 The constable's kit and the tunic | CS-33, G11, G16 | 1990 beat kit partly unverified; impersonation's 1990 charge not researched (gap 5) |
| N09 Fire | G18, CS-22 | G18 designed 30 Nov (BLUEPRINT-12, the spread states per room); NEW-STORIES gap 10 ("thin", 30 Nov) predates it |
| N10 Holding a man overnight | G17, decision 1 | G17 designed 30 Nov; R12 a candidate rule |
| N11 The interview | 2.6.11, decision 14, 2.6.4 | "the solicitor's advice, alibis checked against witnesses and a crewman's confession have no designed steps yet" (BLUEPRINT-11 line 1222); 2.6.4's "under 2 real minutes" clashes with a played interview (gap 4) |
| N12 Two readings of one deed | G26, 2.12.4 | G26 designed 30 Nov; 2.12.4's greeting count not set (579) |
| N13 Courting Alison | G06, 3.2.8 | G06 "proposed"; 3.2.8's thresholds set 30 Nov as first values (BLUEPRINT-11 line 1223); his ruling of 25 Nov (romance by her dials) |
| N14 The cause is said | R08 | R08 a candidate rule; "the Ledger has no place or line shape for a cause" (its own Rests on line) |
| N15 The talker, by pad alone | G29, G25, G27, G28, 7.17 | G25 designed; G27, G28, G29 "proposed"; stage 2's force-only steps not listed (its own line) |

### The guards S37 to S41

Standards and finish test, yes: ONE-SHOT-PROMPT.md lines 609 to 637 and FINISH-1.md item 2 give the pattern, run "over every stage's stories" (STAGES.csv). For stage 2 they run over S10 to S24 and N07 to N15. S41 ("never five minutes with nothing new") needs stage 2's happenings, whose words are TO WRITE (below); whether its 30% talk bar holds for a pure talker is unsettled (NEW-STORIES N15).

### The signature moments placed in stage 2

STAGES.csv: SM-02 (the walk to the phone box), SM-03 ("Nobody saw." then "Ada knows."), SM-05 (the bench talks: "BUILD-owed"), SM-07 (the morning after), SM-10 (talk that holds: "BUILD-owed: decision layer, claim check, replay guard, the meta-line reply"). blueprint/hype/SIGNATURE-MOMENTS.md holds their Must happen lines (found by search; not read whole). BUILD-PLAN 3's finish line: "10 seeds, 9 to pass".

### The fifteen systems stage 2 deepens (BUILD-PLAN section 3)

| System | Design record | State |
|---|---|---|
| The reaction chain in full | 1.4.5, 2.2.5, 2.3.2, 2.5.1, 2.5.2, RT2-10 | measured or decided in coverage.json; witness contamination not ruled (BLUEPRINT-11 line 1179) |
| Police and custody | 2.6.x, CS-19, RT-13, police.json | interview steps not designed (1222); station not placed (640); remand hearing has no part (1103) |
| The combat system | COMBAT-SYSTEM, combat_sim.py, results.json | CS parts have no coverage rows; the simulator reproduces byte for byte (checked this run on the three-branch merge) |
| Break-ins, lifts and the fence | 1.6.x, 2.7.5, 2.7.6, rooms.json | buyback has no part (1049); no fence list file |
| Tails | 1.1.6, 1.2.6 | both unmeasured |
| Injury and mending | 1.3.11, CS-18, 2.18 | no hospital-days table (590) |
| Hiding and being seen | 1.1.5, 1.4.x | ruled measuring area; partly solid |
| Car chases and car harm | 1.5.3, FIT-F04, FIT-G3, 1.2.4 | chase band a judgement (512); working vehicles have no design, count or look (647) |
| Holding a person (G17) | BLUEPRINT-12 | designed 30 Nov; Unreal need "expensive" (STAGES.csv) |
| Fire (G18) | BLUEPRINT-12 | designed 30 Nov; Unreal need "expensive" |
| Courting (G06) | 3.2.8, his ruling of 25 Nov | G06 proposed; first values only |
| The town's reading in price and greeting (G26) | BLUEPRINT-12 | designed 30 Nov; greeting count unset (579) |
| The brain switch | ai-brain/ (STAGES.csv data rows: complete study) | not checked further in this run |
| Outside bodies acting on their own (R13) | candidate rule | a candidate (NEW-STORIES N09) |
| Town-wide states (R16) | candidate rule | listed open in BLUEPRINT-STATUS.json `rulings_to_revisit_open` (R15 to R20, R22); Unreal need "expensive" |

### The story's own scenes in stage 2's span

Stage 2's span is "Wednesday night of week one to the end of week two" (BUILD-PLAN 3). SPINE-CARDS.md places these spine cards there: S05 Five debts (Tuesday to Thursday), S06 Car three (Thursday, scene 05), S07 Ada's tea, S08 Alison's fare to the warehouse row, S09 Friday's rent, S10 Sunday's question, S11 The old firm's end (week 2), S12 Lesson one (scene 07), S12b The biting point (scene 07a), S13 A first man, S14 Danny's six minutes and the offer (scene 06), F2 Four pound ten, S15 The ferry rank, S16 The Widow's first look, S17 Agar's first look, S18 Sheila opens Mickey's office (week 2 or 3). The scenes are written (story/paper/scenes/05, 06, 07, 07a with headers in HEADERS.md). BUILD-PLAN section 3 lists only S10 to S24 and N07 to N15, and STAGE-1-PROMPT.md's Proves lines stop at S09's evening; no record says which stage 2 story or step proves these cards and scenes (GATE2-SIZING-1 section 3 found the same).

### His decisions and open questions placed in stage 2

STAGES.csv places 16 of his decisions in stage 2: D01, D06, D07, D09, D12, D13, D14, D15, D16, D20, D21, D24, D25, D27, D31, D37. BLUEPRINT-STATUS.json: decisions 1 to 38 "answered 25 Nov ... as recommended except 22 and 31"; D31's answer is in BLUEPRINT-12 line 519. Open in BLUEPRINT-STATUS.json: Q21 (a bank robbery at release), P1, P2, P3 and P6 (the outside readings' fold), one conflict C-566 (stage 3's gun dial). Open in BLUEPRINT-11 and bearing on stage 2: a witnessed killing straight to a manhunt (553, "the design works under either answer"); what a bought Ellis does to her stages (1041).

### Data for stage 2 (BUILD-PLAN 3, "Data and content")

| Named there | Where it stands |
|---|---|
| the second-group jobs | data/jobs/ (54 files); STAGES.csv: "Structure complete; words TO WRITE" |
| the happenings of weeks one and two | happenings.json: 63 happenings and 9 rival moves, "words TO WRITE" (136 "TO WRITE" marks counted this run) |
| the side stories | side-stories/ (32 files): "Structure only; words TO WRITE"; "the story lane cuts the side stories to 22 to 28" (DATA-BUILD-STATUS wave 2) |
| the police people and kit | police.json (custody, routes, Ellis bought); the 1990 kit partly unverified (NEW-STORIES gap 5) |
| the second-week routines | routines.json holds "a week each" (DATA-BUILD-STATUS wave 2); no second-week file |
| courting lines | not written (lines TO WRITE) |
| the fence's lists | no file found in blueprint/data |
| the hospital and the Infirmary's people | the Infirmary is in places.json and routines.json; no hospital-days table (BLUEPRINT-11 line 590) |

### Left to Unreal

STAGES.csv gives 11 stage 2 rows an Unreal need, three "expensive": G17 (a held man walked beside Frank, a locked room), G18 (fire and smoke that spread, burnt states) and R16 (market day, match, Bonfire Night, Remembrance Sunday, the lights, a power cut). RULINGS (25 Nov line): "nothing browser-only".

## 2. The gaps, ranked by how much they would hold stage 2 up

Each with the kind of job that would close it and a rough size (small: one session; medium: a few sessions or one large job; large: several jobs with reviews). Sizes are estimates.

1. No list and no measure say when stage 2's design is complete. Stage 1's prompt waited on DESIGN-QUEUE.md being ticked and a sealed measure passing; DESIGN-QUEUE.md names stage 2 only in item 14's chaos-play count. Kind: a decision of his (what "design complete" means for stage 2, and its bar), then writing (the list). Size: small to write; the measure, if it is a sealed 40 again, medium.
2. Stage 2's spine is not placed. Sixteen spine cards and four written key scenes fall in stage 2's span, and no record ties them to a stage 2 story or step, so no step block can name "the story prose it proves" (build.md step 3). Kind: writing (a placement, as FINISH-1 section 10 did for rounds 2 and 3), with the story calls it raises sent to the advisor. Size: medium.
3. The stage 2 stories are the 20 Nov text. They name Tom, predate the frame, the paper and both rounds, and at least two lines differ from the story of record (S21's tea at nine against spine card S07's afternoon; S22's Danby against canon's friend). Kind: writing (a re-derivation of S10 to S24's Must happen lines against the cards, scenes and canon, as FINISH-1 section 10), then a fresh review. Size: medium to large.
4. Most lines are not written. RULINGS (30 Nov): "each stage's lines written once its story settles". Stage 2's people's own lines (1,800 over 51 people), the happenings' and jobs' words, the side stories' words, courting lines and the story banks are TO WRITE. Kind: writing (the writing lane, as W1 and W1B for stage 1). Size: large. It depends on gaps 2 and 3.
5. FINISH-2.md and COVERAGE-2.csv do not exist, and stage 2 is not cut into steps. BUILD-PLAN 3 fixes the finish line's outline only. RULINGS (30 Nov): "its finish check and prompt by Fable at max, Opus reviewing". Kind: writing (item 14's equivalent for stage 2), then review. Size: large.
6. Designs still missing that are mechanics, not figures: the arrest interview's steps (BLUEPRINT-11 line 1222, N11); the police station's place and interior (640, decision 14 sets "a front counter, one interview room, one cell"); working vehicles (647); buyback (1034, 1049); masks (1205); the remand hearing (1103); the returning-people pool (1105); the cause's place in the Ledger (N14); courting's steps beyond first values (G06 proposed); candidate rules R08, R12, R13, R16, R19 (`rulings_to_revisit_open` lists R15 to R20 and R22). Kind: writing (design passes on the blueprint), each with a fresh review; any that his rulings do not settle go to him. Size: each small to medium; about ten in all.
7. The per-part record is stale. coverage.json is of 23 Nov; 35 of stage 2's 123 blueprint and combat parts have no row (the combat parts among them); BLUEPRINT-11's gap lines are not closed when work closes them. A step block's "parts' standards" cannot be read from a current file. Kind: writing (a design-proof pass bringing coverage.json and the gap section current for stage 2's parts). Size: medium.
8. Data words and a few files. Jobs, happenings and side stories have structure without words; no fence list; no second-week routines; no hospital-days table. Kind: data jobs, after gap 4's writing for the words. Size: medium.
9. Figures that are research, not first values: the arm, leg and gun figures (1220, N07); the 1990 beat kit and impersonation charge (N08); witness contamination's source (798, 1179); 1990 custody durations (1138); duty and trust in the police (1171). Kind: research (primary sources, licence allowlist). Size: small to medium each.
10. Two open questions bearing on stage 2: a witnessed killing straight to a manhunt (553) and what a bought Ellis does to her stages (1041). Kind: a decision of his, or the advisor's within his rulings. Size: small.
11. The three expensive Unreal needs (G17, G18, R16) are outside the browser build and do not hold up stage 2's browser prompt; they are listed so they are not lost.

## 3. What stage 1 must prove before stage 2's prompt can be written

From the records, not judged here:
- The foundation data at the whole game's shape, built just in time by stage 1's steps (BUILD-METHOD 4.1): the save with content versions and the seed (A6), the sight and sound map (B6), the deed record (C3), cash as a thing (C8), things with owners (C11), the ledger of obligations (C17), ties (C18), the town's reading per person and the seven slots (C19). BUILD-PLAN 11: stage 2 needs these, "the talk reader with every act", "the Ledger's pages" and "one seed in the save".
- The saves stage 2's stories start from: S08 ("S08 after"), S09 and "S09 day" (BUILD-PLAN 3 and 11), made by the game itself (story rule 1), and FINISH-1's item 1 passing on them.
- The 31 rows built light in stage 1 and deepened in stage 2 (GATE2-SIZING-1 table; STAGES.csv stage "1,2"), among them the 28 parts under 24 of the 50 core verbs (his ruling of 3 Dec).
- The labs reused in stage 2: the fight ring's knife ("lab only, town in stage 2", LAB-RING-KNIFE, CS-06, 1.3.6 at B5) and the combat simulator's port held to results.json (B5's finish); stealth (B6, B7: being seen, the foot tail); driving (B2, B3: the chase drill); his lab notes and gate 1.
- The method's figures GATE2-SIZING-1 section 3 lists as unknown: points (and, from A4a, DeepSeek dollars) per green share over more steps; the Opus trial's verdict at A4; the first full story at C4 and its forecast; the size of a fix round. Stage 2's shares and weeks rest on them.
- Gate 2's decision (after C16; RUNWAY.md, gate 2 row): option A (stages 2 and 3 built in the browser in full) or option B (only what is new). It decides which of stage 2's 24 stories the prompt covers, and so the scope of gaps 2 to 5.
- RULINGS (25 Nov): each stage "ends playable from the ferry ... then automatic go or no-go". No record says whether stage 2's prompt may be written before stage 1's go; RULINGS (30 Nov) says the lines are written "beside building".
