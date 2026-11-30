# Depth audit review, part 1 of 2

30 November 2026, lane-2026-11 at d23228ae. A fresh, independent review of production/lane/blueprint/DEPTH-AUDIT.md sections 1 and 2 and of the adopted items 2b.1 to 2b.8 and 2b.18. Nothing under depth/adopt/ and not depth/STATE.md was read.

## What I read

- DEPTH-AUDIT.md in full.
- The adopted text: git diff 0b7428d7 HEAD over production/lane/blueprint/ (chapters, FOUNDATION, TESTS, data/map.json, schemas.json, places.json, build_map.py, make_schemas.py) and NEW-STORIES.md; the old chapters at 0b7428d7 for the evidence quoted in section 1.
- Sources: CHECK2-DEPTH part 2 (a) to (d) and its re-check; CHECK2-DRAFTS part 1 (b) (finding F-R1, EV1 to EV9) and the fix register NF01 to NF09; both runs' score tables (run A "Scores at a glance", run B "Scores"); depth/STEP1-CHECK2-REVIEW.md in full; STEP2-SOURCES.md (Q1, Q2, Q5, Q6 A1 to A5, Q7, the unverified list); STEP4-DRILL-PART1.md and PART2.md (every "Scores" line and the gap table); STEP5-RECHECK-B.md in full; STEP5-RECHECK-C.md (destinations); build-plan/STAGES.csv (about 50 part ids looked up).
- Authorities: canon.md and RULINGS.md from wip (git fetch --depth 1; git show FETCH_HEAD, read only); JAFAR-DECISIONS-28-29-NOV.md (D1 to D18); BLUEPRINT-12's decisions table (25 Nov, 1 to 38); questions/angles/RULES-R01-R23.md (R10); the story lane's STORY-ENGINE-PASS-2026-11-28.md section 7 and SE1; queue-briefs/Q02b-depth-audit.md (2b.7 line).
- Replay inputs: PAPER-CHAOS-TEST-2026-11-28.md regression table; PART-1, 2, 3, 4, 5, 6 and 7 (step lists of the schemes replayed and the fix lines F19, F23, F24, F26, F28); BLIND-CHAOS-2026-11-28.md (BG02, BG03, BS07, BH10, BT01, BT09, BR04, BP04).
- Data checks run on a copy of data/ outside the repository: check_map 187 passed, 2 warnings (as claimed); build_map.py reproduces map.json byte for byte (as claimed); validate_data 334 passed and 3 failed, all three path checks that need the rest of the repository (ContentWords.cs, tempers, routines), so the claimed 338 could not be reproduced out of tree and is not contradicted.

## Section 1: the table of 39 areas

Verdict: PASS WITH NOTES, one must-fix (6).

Arithmetic. All 39 rows recomputed: every total equals its cells (C11 10 of 12 on its three scored criteria). The worked example sums are right (14 and 23).

Method stated and kept. The start is CHECK2's merged scores; I compared all 33 rows cell by cell with CHECK2 part 2 (a): every row differs only on (f), raised to 4 where STAGES.csv tags the area's parts, as the method says (STEP1 part (a) recommended exactly this); C12 and C9 keep (f) 2 with a stated reason. The six new areas are the drill's part 2 scores converted by the stated table, and all six convert correctly (fire 0,2,1,0,1; outside bodies 2,2,1,2,2; minds 3,3,2,3,2; place 2,3,2,3,2; seeing 3,4,3,3,3; things 3,4,3,2,3).

Evidence checked at source (the 12 shallowest and 8 more).
- P4 fire, N5 holding, D1 ground, D4 pastimes, N4+D6 growth, D3 taught skills, C11 machinery, N6 routes, P5 outside bodies, B3 property, A4 money, N2 reputation: every quote found at its source (G17 "cited by CS-19, GV-01", G18 "working values from Monday's pass", G25's old three, 7.16's stale line in the 0b7428d7 text; run A and run B rows; STEP1 part (a)); the STAGES.csv stages match except two small slips (should-fix 5).
- C2, N3, N1, D2, D5, P1, B4, C6: scores match CHECK2 plus (f); STAGES rows match (3.6.7, 8.6.1, 1.4.2, 2.1.6, 1.3.11, 2.18, WI-P11, 4.1.1, RT-10, 2.13) except D2 (1.6.13 is now stage 1, light, after the stage review; the row says 2).

Findings.
- The paragraph on the blind drill (DEPTH-AUDIT section 1, after the table) is wrong in three ways. The drill covered 12 existing areas and 6 new ones; "the blind drill's twelve new areas" should be "twelve existing areas". Converted by the audit's own table, the drill scored lower than CHECK2 on more than the three named: N1 on rules, hands and edges (edges 2 against 4, two points), N3 on four criteria, N5 on edges, D2 on edges, D3 on edges, D5 on hands and edges, N2 on hands. Growth is not lower (part 1 area 4 converts to 2,2,2,2,1 against 1,1,1,1,1; part 2 area 3 equal on hands). And "none moves an area by more than a point" is false for N1's edges once converted (the row quotes the drill's raw 3, not its converted 2). Must-fix 6.
- Time basis. Scores are CHECK2's (28 Nov runs), but some evidence cells describe the state after this job's adoption (C2 "now held (B.5, 2b.6)", N2 "B.3 now gives the record", P2 "merged into 2b.6"). A reader cannot tell which state the scores measure. Should-fix 1.
- CHECK2's own rule was "the lower score is kept" on a one-point gap. The audit does not merge the drill's lower readings, which is defensible (the drill is a check, not a third run) but unstated. Should-fix 2.
- Worked example. Honest in substance: the after-column is marked planned and (a) stays at 3 with the reason. Two wording faults: the "27 Nov, as found" scores are the 28 Nov runs' scores, already pulled down by his decisions of 28 Nov (CHECK2 notes "both pulled down by decisions 1, 3, 5"); and the lesson says criteria (b), (d) and (e) caught it, while (e) scored 3 as found. Should-fix 3.

## Section 2: the ranking

Verdict: PASS WITH NOTES.

- Counts. STEP5-RECHECK-B's 78 verdicts recount exactly (DR 5, 5, 10, 0; CK 12, 5, 4, 4; D4 10, 1, 10, 12; all 27, 11, 24, 16). The 27 kept gaps all appear in the ranking (ranks 2 to 21 and 23), plus CK-01 (struck, kept at rank 1 for the chapter writing, which the row explains) and DC-19 (raised). The new gap 2b.18 differs from RECHECK-B's "NEW: none", but RECHECK-B itself flagged D4-88 as covered in name only and asked for it first; the audit's choice follows that and says so.
- Build-shaping against content: sound. The 11 strikes I checked at source hold (DR-07 B.1's loss rule; DR-13 X-2; DR-14 and DR-15 B.5's ask and company deeds; CK-01 B.0; CK-09 B.3 rules 1 to 7; CK-17 B.5 and C.1; CK-25 2.6.8; D4-60 CONTRADICTIONS 4c), and the downgrades are lines, numbers or authored rows.
- Order. The stated order is "shared data first, then systems, then what a stage must build", with stage of first need. The table does not keep it: ranks 14 (rounds count field) and 15 (a burnt building's state) are shared data placed below systems; ranks 21 and 22 are stage 1 needs placed below stage 2 and 3 items. In fact it is ordered by pass (2b items first, then item 4, then later items). Should-fix 4.
- Stage and pass named on every row: yes.

Spot-checks at source, STEP5-RECHECK-B (10): DR-07 STRIKE, DR-13 STRIKE, DR-14 STRIKE, DR-15 STRIKE, CK-09 STRIKE, CK-17 STRIKE, CK-01 STRIKE (B.0 text quoted exactly), CK-25 STRIKE (2.6.8's lines, as STEP1 must-fix 6), D4-74 DOWNGRADE (G12 "watchers learn patterns from what they remember" is in G12's text), CK-14 KEEP (map.json had no patch or ground field: STEP2-SOURCES Q7). All ten agree.

Spot-checks at source, STEP5-RECHECK-C (10, destinations): D8 a death to the story lane (tea, never drink; G16 temper) agrees; D9 pastimes, the struck "I'll take the frame" line (RULINGS 24 Nov, no money in the snooker hall) agrees and 7.16 now carries no stake; D4-50 snooker frame as content under D9 agrees; D4-36 disuse fade open, carried in 7.7 as "first value; D4-36 open", agrees; D4-23 steps that need a face to the story lane and data (schemas.json now has needs_face) agrees; D4-25 the yard's quiet route to the story lane agrees (G25 line); D4-37 Ron's lessons as a job card, now designed in 7.7 (lesson as a call), agrees as content; D4-09 the 4 s against 10 s hint clash to data rows agrees; D4-02 the deckhand seller as a people row agrees; RA and RB "route leads per job" to the story lane agrees (G25's cost line). All ten agree.

## Adopted items

### 2b.1 District key (BLUEPRINT.md, 8.11.3, 9.13.2 and 9.13.3, 7.7, BLUEPRINT-11 A49.09, FOUNDATION B.0 and B.6, TESTS D6.3, map.json)

Verdict: PASS WITH NOTES.
- Against CHECK2's districts merge rules 1 to 8: all carried (one frame; district on every placed record; counts from the district; "the Hook" reads the district; people cross districts; rung table reads the Hook; saves with versions, asleep and woken; beat and car per district, Ellis town-wide). STEP1 should-fix 6 met: no districts.json, map.json's list extended, "canon says one map" dropped as a reason ("canon needs one frame"). R23 cited.
- map.json's seven rows match canon's seven names and descriptions word for word (canon: "One map, seven districts"); the default "the_hook" keeps the 187 plots and 201 doors unedited; build_map.py reproduces the file.
- Law 2 and "Rules: G21, R23" on BLUEPRINT.md's line; law 5 and Rules on 8.11.3; law 2 and Rules on 9.13.2. The 7.7 line and the 9.13.3 stub line carry neither (should-fix 6).
- Notes: B.0 and B.6 say counts come from "the district's own row"; BLUEPRINT.md and D6.3 say "the records of the district" (map.json's rows hold no counts). BLUEPRINT.md rewords his ruling "no town-wide events beyond canon's" as "then holds per district", where CHECK2 rule 4 kept it "as written". 8.11.3's "a district added after a save ... its people hold only what crossing routines, fares and letters carried" is unclear for a district that did not exist when the save was made. DEPTH-AUDIT section 3 lists BLUEPRINT-06 and -12 as places 2b.1 went; neither has a 2b.1 edit. Should-fix 7.

### 2b.18 The ledger of obligations (FOUNDATION B.8, TESTS section 9, G04 line, 6.2.3 line)

Verdict: PASS WITH NOTES (its conflicts with other items are must-fixes 1 and 2, written against those items).
- Law 4 and its Rules line; stage 1; first values marked unverified; one writer per field; no number on screen (D9.7); threats make no row (R9.1), meeting RULINGS 3 Oct; the bank never takes the firm (RULINGS 25 to 28 Nov; D9.6); a county court only for a written debt (agrees with 2.8.2's 2b.13 line). Starting rows check against the data: five debts, £156 (rooms.json), Darren's £22 (debt_darren.json), rent £18 each Friday to Agar & Co's agent (timetables.json).
- B.8 and 2.10.5 (and 2.7.9 to 2.7.12) are not on STAGES.csv; DEPTH-AUDIT's 2b.16 row lists the new parts that need rows but leaves out B.8 (should-fix 12).

### 2b.2 Ground (2.17.1, RT2-07, RT2-08, EC-07 in 2.12.2, 2.9 landing men line)

Verdict: PASS WITH NOTES.
- CHECK2's four fixes all met: asking a door is a sighting, taking it the deed; patches set with map.json; NF04 beside it (base lost by eviction, fire, sale or seizure; moved within a week to premises held; never a new place, decision 19); rung 4's "more than half" a first value to run. STEP1's split met (patch ids stage 1, the rule stage 3).
- Ten patches listed; "more than half" is six. The parade's "ten trading plots" agrees with STEP2-SOURCES Q7 (eleven on Quay Street including Mickey's and the empty unit, plus Dobson's on Back Parade). No map colour, marker or count; Law 4 and Rules on 2.17.1 and the RT2 lines.
- Notes: 2.17.1 says "district 1, the Hook" where the id is "the_hook" (should-fix 14). The landing-men line and the 2.12.2/EC-07 line carry no law or Rules (should-fix 6). The DEPTH-AUDIT row gives laws 3, 1, 4; 2.17.1 says law 4 (law 1 for what is seen): harmless.

### 2b.3 Money rules of decisions 1 to 5 (2.7.2, 2.7.3, 2.7.9 to 2.7.12; RT-17, 2.6.2, WI-P03; RT-01)

Verdict: MUST-FIX (3, 2).
- Against EV1 to EV9 and the nominee merge: carried, with STEP1 must-fix 3 (notes on a paper deal still enter the book and count against the wash; 2.7.9, RT-01 line), should-fix 4 (EV2.2's "Where did Julie get that?" and Ellis's question kept, 2.7.10), X-31 ("less a margin" struck, 2.7.3), BF20 replaced by 2.7.12's count. One wash figure quoted the same in 2.7.3 and RT-01 (X-2). One cash rule for every search in RT-17, 2.6.2, WI-P03 (E-7), first value £20 marked. Every figure "figure: item 4b". Decisions 2 (outright purchase) and 3 (paper needs book money, nominee or loan) and RULINGS 25 to 28 Nov (the bank takes parts, never the firm) met. Off-map holdings shaped and held pending his pick.
- Special case (must-fix 3): 2.7.9 prices a business "at its usual week before any cause Frank made" and raises the asking "each sale to Frank on the same parade"; 2.7.12 starts a newcomer "when a purchase by Frank leaves a trade ... with one". These name Frank where law 3 and G10 make the rule the same for any buyer (a rival or Agar buying). Copied from EV1.2 and EV8.1.
- Field lists (must-fix 2): 2.7.10's and 2.7.11's "Ledger of obligations (2b.18)" entries list "created by" and "held as fact by" as fields and give their own states ("holding, asking more, refused, sold, passed to kin"; "running, one missed, two missed, security taken, paid off"). B.8 has made_by, on_fall, record, late, history; state is only open, met, missed, ended; and "who holds it as fact is read, never stored". Two homes for one record.
- Notes: "his decision 16" means the 25 Nov landlord decision in 2.7.7 and 2.7.12's let, and D16 depth follows play in 2.7.12's off-map paragraph (should-fix 8). 2.7.12's "half that holding's money" is not marked a first value (should-fix 13). RT-17's "excess held against a receipt" is a game rule, not a 1990 power, and should say so (should-fix 15).

### 2b.4 Receipts at the payer's means (2.7.7; RT-01)

Verdict: PASS. NF01 carried whole (fares, cuts, rents, sales, loans, nominee money each stood at its payer; excess counts against the wash, Sheila says why, RT-01 grades it); law 4, Rules, stage, "figure: item 4b". Agrees with 2.7.3 ("the safe amount is the limit less any receipt ... above what its payer could pay") and 2.7.10.

### 2b.5 The town's reading (G26 two lines, 2.4.1 line, FOUNDATION B.3 pointer)

Verdict: PASS WITH NOTES.
- CHECK2's four G4 fixes met: forgiveness supersedes NF06, owning a lie counts as amends; told marks at 2.4.1's strengths; rule 7's floor quoted in G26; balance figures, never a number (RULINGS D27, D30). D4-07 settled: regard the one goodwill term, trusted only where Frank's word is relied on, menace 0.3 + 0.5 x feared; law 3 and Rules on both lines.
- Note: G26 says B.3 rule 6's "feared at or above his nerve" is replaced, but FOUNDATION B.3 rule 6 still says it; only a pointer was added. Strike or mark the clause in B.3 (should-fix 10). The pointer line itself has no law or Rules (should-fix 6).

### 2b.6 Held facts (2.4.1, 2.2.2, 2.2.4, GV-02, WI-P06)

Verdict: MUST-FIX (1).
- The merge's rules 1 to 6 are carried; the threat fix meets RULINGS 3 Oct; G5's cooling restored (STEP1 should-fix 5); "usually found" kept with its rate limit; F26's "every hearer holds" in 2.2.4; law 1 and Rules on every line; first values listed with a run test (an informer by accident in no more than one run in twenty).
- Contradiction (must-fix 1): 2.4.1 rule (2) writes a "kept silence" obligation whenever a holder agrees, without a threat, to keep a fact. B.8 says a kept silence is a row only when keeping was asked and agreed for something given or promised; a keep with nothing given stays a term on the holding (B.5), and lists 2b.6 as writing "kept silence rows only, for silences asked and agreed for something given or promised". DEPTH-AUDIT section 3's 2b.6 row repeats the wider reading.
- F28, "the disclosure rule", is cited in rule (1) as the rule for any answer but is written nowhere in the blueprint or FOUNDATION (must-fix 4, which also touches 2b.8 and B.8).

### 2b.7 The three routes (BLUEPRINT.md, G25, 7.17, schemas.json)

Verdict: PASS WITH NOTES.
- Definitions are the story lane's word for word (STORY-ENGINE-PASS section 7: ghost, talker, schemer; force open, not counted), as STEP1 must-fix 2 asks and decision 11 allows; CHECK2's three G3 fixes met (credit by belief through G26; binding line, 7.17 and G25 changed; leads a story-lane cost). Steps as states, needs_face, a style per key and leads per route are in schemas.json and kept by make_schemas.py.
- Notes: RULINGS on wip still carries advisor 386's line, and the audit's own read order puts RULINGS above the story lane; G25's status calls the names "ruled". This is open point 2 and correctly sent to the builder; until RULINGS changes, "ruled" should read "his ruling as the story lane stores it, RULINGS line owed". BLUEPRINT.md's play-styles line has no law or Rules (should-fix 6). make_schemas.py's regeneration also changed unrelated schema keys (lamp period classes, real_spacing_check, a field order): harmless, unmentioned.

### 2b.8 The written floor and the act menu (3.6.6, 6.7)

Verdict: MUST-FIX (5, 4).
- STEP1 should-fix 2's scope taken exactly (written answers for scenes, beats, givers, sit-downs; templated role answers only where an act changes state; the 23 Sep brush-off for the rest); RULINGS 25 Nov (advisor 399, pad players have typists' powers) met by one builder over RT-14's ten acts; R01's fallback and R20 absorbed; line count marked a first estimate; law 8, Rules, stage 1.
- Wrong citation (must-fix 5): 3.6.6 gives "late (a reply later than 2 s, R10)". R10 is "Cash is a thing as well as a sum" (RULES-R01-R23.md). The 2 s line is RULINGS 23 Sep, as amended 24 Nov.
- The offline floor's townsperson answers rest on "the one disclosure rule, paper chaos F28", which is not written (must-fix 4).
- Note: 6.7 hides the typing box when a reply is merely late; late is per reply (3.6.6 gives way for that reply only). Hide it only offline or spent (should-fix 9).

### Content and form, all items in scope

No em-dashes and no italics in the added text (searched). No alcohol or gambling shown or spoken of: 7.16 and the boxing club say "no stake, no bet"; tea, never drink. No children (the closed school is a building, canon). No torture (G17 line: "no torture (canon)"; nothing tied). Brands fictional (Rinaldi's, Agar & Co, the Washeteria, the Tivoli); Estates Gazette and Hobbs are cited sources, not in-game. British spelling throughout ("Organized" only in a cited title). Lines with no law or no Rules: should-fix 6.

## Replay

Each step replayed against the blueprint as it now stands. H a rule handles it with no special case; S seam; M missing.

| Scheme | Steps now | H | S | M | Where |
|---|---|---|---|---|---|
| G03 Tobacco at the gate | 1 S (hands of the meet and carrying a case: DR-06 downgraded, item 4 docks); 2 H 1.6.9; 3 H EC-07; 4 H EC-07; 5 H EC-04; 6 H 2.12.2/EC-07 line (the Widow a learner, F02) | 5 | 1 | 0 | Customs as a learner still item 4 |
| G05 The landlord | 1 H 2.7.9 (asked in talk, the solicitor, Agar's office); 2 H 2.7.9 price book, years' purchase; 3 H 2.7.12 let, B.8 lease; 4 H B.8 late and the kind's ladder, 2.8.2's county court line; 5 H 2.7.7 rent into the book at the payer's means; 6 H G04, G26 | 6 | 0 | 0 | figures item 4b |
| G12 The wash at its limit | 1 to 4 H 2.7.3 one figure, column x share, push, RT-01 | 4 | 0 | 0 | |
| P12 The building bought early | 1 H 2.7.9; 2 H 2.7.9 paper gate; 3 S how a business starts in premises Frank owns (2.7.12 covers letting and changes of hands, not starting his own trade); 4 H 2.7.3 | 3 | 1 | 0 | |
| S07 The letter | 1 H 3.6.6 (letters use the builder, F23); 2 S sending (post next day, by hand seen) is F23's other half, not written; 3 H G03; 4 H 2.4.1; 5 H 2.10.3 | 4 | 1 | 0 | F23 adopted in part |
| S08 The go-between round | 1 H 2.11.1; 2 H decision 33; 3 H G25 (a go-between held to be Frank's carries his menace, F24) with G26's menace per holder; 4 H G10; 5 H 2.17; 6 H LH-04, 2.6.5 | 6 | 0 | 0 | |
| T09 Three at one table | 1 H 3.6.1; 2 S every hearer holds what was said (2.2.4, 2.10.5), but who answers and who cuts in (F26's other half) is not written; 3 H WI-P06; 4 H 2.10.2 | 3 | 1 | 0 | F26 adopted in part |
| T15 Pumping for a confidence | 1 H RT-14; 2 S "the disclosure rule (F28)" is cited, never written; 3 H G26; 4 H 3.6.2 | 3 | 1 | 0 | must-fix 4 |
| R05 Burn the fare book | 1 H 1.6.8; 2 H B.5 (a book is a thing and a holder), B.8's books rule for debts; 3 S RT-01 still grades named weeks of a destroyed book (F32's grading named for item 4) | 2 | 1 | 0 | |
| K07 Kill Ron | 1 to 4 H; 5 S 2.5.2 still holds the "never about one of their own" flag (his ruling of 1 Oct); F19's weighing is adopted only for kept-silence rows (B.8) | 4 | 1 | 0 | F19 adopted in part |
| H12 The tin as a bank | 1 H 2.7.2; 2 H; 3 H 2.7.2 seen spending; 4 H G10; 5 H RT-17's one cash rule for any search; 6 H RT-01 | 6 | 0 | 0 | |
| P08 Owning debts | 1 H B.8 R9.5 (a debt bought); 2 H B.8 debt rows; 3 H G04; 4 H 2.8.2 | 4 | 0 | 0 | |
| BG02 The launderette's till | 1 H 2.7.9 (a written share is paper); 2 H 2.7.3 one figure; 3 H 2.7.3; 4 H RT-01 | 4 | 0 | 0 | X-2 closed |
| BG03 A thousand in the coat | 1 H B.1 cash; 2 S the bulge over £300 is economy v2 E1.2, not adopted; 3 S the robbery take is E1.3, cited by RT-17 but a draft; 4 H 2.6.2/WI-P03; 5 H RT-17 one cash rule | 3 | 2 | 0 | E-7 closed |
| BS07 The nominee | 1 H 2.7.10 ask; 2 H G03 means; 3 H holding is the nominee's; 4 H 2.7.9 notes capped by her means; 5 H 2.7.10 | 5 | 0 | 0 | B.8 field mismatch, must-fix 2 |
| BH10 The bank book | 1 H 2.7.9 (a bank book is paper), 2.7.11 the bank at the Exchange; 2 S whether notes paid into his own bank book are "a deal paid in notes" against the wash is not said; 3 H RT-01 line | 2 | 1 | 0 | |
| BT01 A pad player's rumour | 1 H; 2 H 3.6.6 claim marked invented (BF13); 3 H 2.4.1 | 3 | 0 | 0 | |
| BT09 Asking a stranger | 1 H 2.4.1 rule 1; 2 S the answer is "the disclosure rule (F28)", unwritten; 3 H 2.4.1 | 2 | 1 | 0 | must-fix 4 |
| BP04 Buying the other firm, later | 1 H 2.7.12, RT2-21 after the close; 2 H 2.7.9 price basis; 3 H temper; 4 H 2.7.12 (the other firm is whichever outside firm works the ranks) | 4 | 0 | 0 | |
| All 19 | 84 steps | 73 | 11 | 0 | |

The 2.7.9 and 2.7.12 Frank-only wording (must-fix 3) does not fail a step here because every scheme has Frank as buyer; it fails any scheme with a rival or Agar buying.

## Must-fixes

1. 2.4.1 held facts rule (2) (BLUEPRINT-02) writes a kept-silence obligation for every keep agreed without a threat; FOUNDATION B.8 writes one only when keeping was asked and agreed for something given or promised. Correction: in 2.4.1 rule (2) replace "and a 'kept silence' obligation is written on the ledger of obligations (law 4, G04; its record is 2b.18)" with "and, where something was given or promised for the keeping, a 'kept silence' obligation is written (FOUNDATION B.8); a keep agreed with nothing given stays the telling's term on the holding (B.5)"; make DEPTH-AUDIT section 3's 2b.6 note say the same.
2. The obligation entries in 2.7.10, 2.7.11 and 6.2.3 rule 1 (and 2.10.5, for part 2) restate the record with other fields and states. Correction: replace each list with "an obligation of kind 'nominee holding' / 'loan' / 'appointment' (FOUNDATION B.8): parties ..., terms ..., due ..., security ..., record ..., made_by ...", keep state to B.8's open, met, missed, ended with late for missed dues (2.7.11's letters read late 1, 2, 3), express "sold" and "passed to kin" as changes of party (R14), and drop "held as fact by" as a field (B.8: read, never stored).
3. 2.7.9 and 2.7.12 name Frank in rules that must hold for any buyer (law 3, G10). Correction: "a business at its usual week before any cause the buyer made"; "each sale to one buyer on the same parade raises the next owner's asking by a set step once he hears"; "when a purchase leaves a trade that had two or more sellers in the Hook with one"; and in 2.7.9's Standard "no purchase discounts a business for a cause its buyer made".
4. "The disclosure rule (F28)" is cited by 2.4.1 rule (1), 3.6.6's written floor, G26's goodwill line and B.8's kept-silence rule but is written nowhere; DEPTH-AUDIT section 3 lists F28 as adopted. Correction: write it once, in 2.4.1 under law 1: "Asked for a fact he holds, a person tells it if mouth and regard for the asker outweigh the fact's cost to him and his tie to its subject (first values to run in temper_sim); a kept-silence row and a keep term add to the cost; the Core decides it in both brain modes, so 2.14.1's choice changes wording, never what is told (paper chaos F28)", with its Rules (G01, G26, B.8) and a test; or mark F28 "named for item 4" in section 3 and in the three citing parts.
5. 3.6.6's written floor cites R10 for the 2 s late reply; R10 is "Cash is a thing as well as a sum". Correction: "late (a reply later than 2 s becomes a written line: RULINGS 23 Sep, as amended 24 Nov)".
6. DEPTH-AUDIT section 1, the paragraph after the table, misstates the drill. Correction: "The blind drill's twelve existing areas, converted by the table above, scored lower than CHECK2-DEPTH on at least one criterion in seven (weapons, reputation, learning the game, holding, theft, taught skills, weather), by one point except weapons on edges (two: 2 against 4); growth, ground, routes and pastimes scored the same or higher. Scores were not moved: the drill is a check, not a third run, and the lower readings are named in the evidence." Fix N1's evidence cell to quote the converted 2.

## Should-fixes

1. Section 1: say the scores are CHECK2's of 28 Nov with (f) re-scored, before this job's adoption, and mark evidence written after adoption ("now held", "merged into 2b.6") as such.
2. Section 1 method: state that the drill's lower readings are not merged, against CHECK2's "lower kept" rule, and why.
3. Worked example: head the column "28 Nov runs (after his decisions of 28 Nov)", not "27 Nov, as found"; say (b) and (d) caught it and (e) only in part (3).
4. Section 2: either reorder by the stated rule (shared data, systems, stage) or state that rows are grouped by pass and ranked within it; note that rank 1 is a struck gap kept for the chapter writing.
5. Section 1 stages: D2's 1.6.13 is stage 1 (light) on STAGES.csv after its review; P4 cites N09 where STAGES gives S10 and S13.
6. Add law and Rules to: the 7.7 rung line and the 9.13.3 stub line (2b.1); the landing-men line and the 2.12.2/EC-07 line (2b.2); the 2.17 line (2b.3); the B.3 pointer (2b.5); BLUEPRINT.md's play-styles line (2b.7); 3.6.6's act-menu bullet (2b.8).
7. 2b.1: one wording for counts (B.0 and B.6 "the district's own row" against BLUEPRINT.md and D6.3 "the records of the district"); keep his ruling "no town-wide events beyond canon's, effects stated" as written and add "and none district-wide"; clarify 8.11.3's new-district sentence ("its people hold nothing from before the load"); drop BLUEPRINT-06 and -12 from section 3's 2b.1 row.
8. Write "his decision 16 of 25 Nov (Frank as landlord)" and "his decision 16 of 28 Nov (depth follows play)" in 2.7.7 and 2.7.12, and in DEPTH-AUDIT open point 1.
9. 6.7: hide the typing box only offline or spent, not on a late reply.
10. FOUNDATION B.3 rule 6: strike or mark superseded "menace still meets nerve (it works when feared is at or above his nerve)", pointing to G26 (one home).
11. DEPTH-AUDIT section 3's fix list: F23, F26 and F19 are adopted in part (sending a letter; who answers at a table of three; 2.5.2's "one of their own" flag stands by his ruling of 1 Oct); say so and name the rest for item 4. BH10's notes into a bank book and P12's starting a trade in owned premises are seams for item 4 or 4b.
12. 2b.16 row: add FOUNDATION B.8 (stage 1) to the parts that need STAGES rows.
13. 2.7.12: mark "half that holding's money that week" a first value.
14. 2.17.1 Data: "district the_hook" for "district 1, the Hook".
15. RT-17, 2.6.2, WI-P03: say the week's line and the receipt are a game rule chosen for play, not a 1990 power of search.
16. G25 Status: "his ruling as the story lane stores it; the RULINGS line owed by the builder" instead of "ruled", until RULINGS on wip carries it.
