# COVERAGE-1: notes, check results and findings

Written 3 December 2026 for BUILD-METHOD 4.3 (design queue item 14's coverage table), following the method as corrected by REVIEW-BUILD-METHOD-2026-12-03: its five must-fixes and the owner's fixes 1 to 5, so the step list is the 57 steps (A 8.8, B 20.4, C 65.5, D 5.3 shares).

## Shortfalls first

1. The coverage table is complete for STAGES.csv: every one of the 479 stage 1 rows has one line and one building step. But 13 of those rows are not game code and are homed in phase 0, not in a step, so a strict cover_check fails on them (section 2).
2. order_check fails in two kinds of place, both coming from the method's own step table, not from this table's choices: N05 and N03 are called whole before the steps that build what they need, and memory and the Money page are built before what they rest on (section 3).
3. Twenty-four of the 50 stage 1 core verbs cite source parts that STAGES.csv still places in stage 2 or 3 (28 parts). The verb book (1 December) is newer than STAGES.csv (30 November), so those parts must come into stage 1 in light form or the verbs cannot be built as written (section 4).
4. Several inputs were not in the zip: the blueprint chapters, BLUEPRINT-EDITS-13c.md, GUNFIGHT-RULES-2026-12.md with EDITS-GUNFIGHT.md, and OWED-DATA.md and MEASURE-2026-12.md. So the titles of the 15 new rows are inferred, the eleven gunfight ids are taken from the review's step rows, the measure mends M1 to M12 and OWED-DATA's items are not lines, and no part id could be confirmed inside its chapter (sections 1, 5 and 6).
5. The step loads are a proxy (rows weighted by kind), not hours. They say where to look, not what a step will cost (section 7).

## 1. What was made

- STAGES-ADDED-ROWS.csv: the 15 rows of REVIEW-13c open point 3, in STAGES.csv's own nine columns and header, all stage 1: 5.12.1 to 5.12.9 (the browser look) and 6.11.1 to 6.11.6 (the feel labs), with 6.11.6 saying guns reach the town only in stage 3. STAGES.csv holds 464 stage 1 rows (459 placed 1 and the guards S37 to S41 placed 1,2,3); with the 15 it holds 479, as the review expects. The count was checked by script.
- COVERAGE-1.csv: 581 lines, in one file. Lines 2 to 465 are STAGES.csv's stage 1 rows in STAGES order; lines 466 to 480 are the 15 new rows; lines 481 to 582 are the 102 rows 4.3 asks for as "added after STAGES": 29 lab drills, 23 parts, sounds and data rows, and the 50 stage 1 core verbs (ids verb:walk and so on).
- Columns: 4.3's own nine first, in its order (id, kind, built_in_step, proved_by, oracle_folder, driver, hidden_check_family, code_home, status; code_home is empty and status is todo, both filled during the build), then six the job asked for: blueprint_parts, blueprint_home, first_needed_by (the story that first needs the row, used by order_check), check_id, check_kind (oracle, invariant or visual rubric; the hidden twin is in its own column for every row), notes.
- The rule used for each line: the step that builds the row is the one whose capability the step table names; the oracle sits in that step's folder and is run on that step's story or lab; the hidden twin family is the row's first story's twins. Steps that prove no story (A1 to A3, C12, D2, D3) run their oracle from two seeds (must-fix M5), and the line names the story that later plays the row.

The titles of 5.12.1 to 5.12.9 follow the order of the nine look items in DESIGN-QUEUE row 13c (wetness patch, tone map and grade, puddle ground and mirror, rain, grime and variation, soft shadows, presets and dynamic resolution, air with lamp light, what is out), and they agree with every 5.12 reference in REVIEW-13c. BLUEPRINT-EDITS-13c.md was not an input: check each title against BLUEPRINT-05 as edited before committing the rows.

## 2. cover_check

| Test | Result |
|---|---|
| Every stage 1 row of STAGES.csv has exactly one line | Pass: 479 of 479, no duplicates. The eight CS ids that appear twice (CS-08, CS-12, CS-17, CS-25, CS-29, CS-30, CS-31, CS-33) have a line for each kind, both in the same step |
| Every line's building step is one of the 57 | Fail on 13 rows homed in phase 0 (P0), listed in section 5. 568 lines sit in steps |
| Every step builds at least one row | Pass when the added rows count. On STAGES rows alone three steps build nothing: B8b and B8c (their gunfight parts CS-36 to CS-42 are not in STAGES yet) and C21 (its work is suggested-line content, which STAGES has no row for; it carries only verb:talk-insult) |
| Shares sum to 100 over 57 steps | Pass: 100.0; A 8.8, B 20.4, C 65.5, D 5.3 |
| Every proof names a stage 1 story or lab | Pass |
| No row proved only by a rule-piece case | Pass: 458 oracle, 87 invariant, 36 visual rubric |
| The 50 stage 1 core verbs of data/verbs.json each have a line | Pass, 50 of 50 |
| A part placed in stage 1 by the chapters is missing | Not run: the chapters were not in the inputs |
| A door or spawn point in the data is off the whitelist | Not run: needs the data and harness/whitelist.json (phase 0) |

## 3. order_check

| Test | Result |
|---|---|
| The thin slice comes first | Pass. A1 to A6 are the first six steps; walking (1.1.1) is built at A4, the talk screen (6.7) at A5, saving (7.8) at A6; the first step that proves a story is A4, on S01 |
| Records just in time (4.1) | Pass: the save (R23) at A6, the sight and sound map (G12) at B6, the deed record (R22) at C3, cash as a thing (R10) at C8, things with owners (G13) at C11, the ledger of obligations (G04) at C17, ties (G08) and the town's reading (G26) at C19 |
| Phase A builds nothing whole-game ahead of its use | Pass, with 14 rows first named by a later story all part of the slice's plumbing: the save and its settings menus (6.4, 7.8, 8.11.3, TP-04, TP-06.5, AX-04, AX-06, AX-07, AX-09), the clock (7.13), the input layer (6.6), collision (8.10), the jobs data format (TP-03.3) and data/verbs.json |
| Each story is whole after the story it starts from | Pass for all 15 |
| The step table's own order (fight core before the street fight, the typed path before N02, and so on) | Pass |
| No row built after the step that makes its first story whole | Fail, 5 lines |
| No row built before a row it rests on | Fail, 4 lines |

The fails, each with a recommendation:

1. N05 is called whole at C15, but its branches need the lost fight with Lee (CS-15, built at C25), the pushed wash (C20), the felt lift (C34) and a search verb (verb:search, C27); BUILD-PLAN plays N05 fourth because it starts from "S04 yes". Recommendation: let C13 to C15 prove N05's two constable branches only, and prove each other branch at the step that builds it (C20, C25, C34), with N05 whole re-run at C34 or D1. No share moves.
2. N03 is called whole at C24, but its force route fights Lee "with S08's keys" and leaves watchers who read the fight (CS-17, both lines, built at C26). Recommendation: prove N03's talk and cunning routes at C24 and its force route at C26; or move C24 after C26.
3. G08 (ties as data) is a record added at C19, but its stage 1 touch is S03's debtors' ties, and S03 is whole at C18. Recommendation: S03 reads no tie in stage 1 (its oracle checks none), or the ties record moves to C17 with the debt book.
4. 2.3.1 (the per-person memory store), 2.4.1 (transmission) and 2.4.4 (it comes back), all at C19, rest on 2.2.1 (seven slots per act), which the step table puts at C26 with the witnesses. Recommendation: build the seven slots with the deed record at C3, or at C19; C26 keeps the identification ladder and the named witness.
5. 6.2.4 (money in words) is built at C4 with the Ledger's four pages, but money moves only by recorded flows from C8 (2.7.7). Recommendation: C4 builds the Money page's shape; its oracle on what the page says moves to C8, where S02's fare is paid and shown in Money.

## 4. Verbs whose source parts STAGES places later

The verb book marks these 24 verbs stage 1 core, but cites as their source parts that STAGES.csv places in stage 2 or 3:

| Part (STAGES stage) | Verbs |
|---|---|
| 1.1.5 (2) | crouch, hide |
| 1.1.6, 1.2.6, 1.6.11 (2) | follow |
| 1.1.7 (2) | sit, smoke, wait |
| 1.1.8 (2) | vault (its climbing places are not yet written, the verb book says) |
| 1.2.8 (3) | wait |
| 1.2.10 (2) | force, get in |
| 1.3.5 (2) | break, force |
| 1.4.4 (2), 1.6.10 (3) | coat |
| 1.4.8 (2), CS-35 (2) | throw (CS-35 also grab) |
| 1.6.1 (2) | lock, force |
| 1.6.3 (2), CS-32 (2) | buy |
| 1.6.7 (2) | drop |
| 1.6.14 (2) | break |
| 1.7.1, 1.7.4 (3) | order |
| 6.10 (2) | read |
| CS-13 (2) | grab |
| CS-16 (3) | carry |
| CS-28 (2) | hide |
| GV-01 (2) | boot, get in, put |
| RT2-11 (2) | strike |
| RT2-19 (2) | ring |
| WI-P09 (2) | knock |

Recommendation: item 14 gives each of these parts a stage 1 line marked "light in stage 1, full in stage N", as STAGES already does for 1.6.13, homed at the verb's step here. Without it, cover_check passes while the builder meets parts the coverage table says belong to a later stage.

## 5. Rows that fit no step, and what is left out

Homed in phase 0 (P0), outside the 100 shares, because they are not game code:
- 9.5 testing and gates; 9.7 records and guards; 9.7.1 the licence and terms record; TP-08.1 screen() and TP-08.2 mix() (the harness owns both, 4.12); TP-07 the lessons of 20 November (met by the ready-made start): all phase 0 work, each proved on a planted fault.
- 9.10 plan, forecast and spend; 9.14 building in three stages; INV-33 the hours budget; INV-32 what to make ahead: met by the method itself (4.7, phase 0 item 1).
- 9.11 reference studies and re-checks; 5.11.1 and 5.11.2, the craft-standards reading list and teardown table: read by the look steps (C5 to C7), built by none.
Recommendation: let cover_check accept P0 as a home for a row whose proof is a phase 0 planted fault or a method rule, so the strict test passes with these 13 named; or move 9.5, 9.7 and 9.7.1 to D3 and the rest to a "not built" list in the prompt.

Not lines, because their content was not among the inputs:
- The measure mends M1 to M12 and 10b that 4.3 asks for: MEASURE-2026-12.md is not in the zip, so which are stage 1 and where they land cannot be read. Item 14 adds them.
- OWED-DATA.md's stage 1 items, except GUNFIGHT-RULES' two hand-overs (the reload row and the shot's three band keys), which are lines at B8.
- Five stage 1 verbs that are not core (the board, the torch, riding with his driver, getting rid of things, a carried weapon): 4.3 asks only for the 50 core verbs. Recommendation: item 14 decides whether each is a line; the torch at least is a stage 1 row in the verb book.
- CS-43 (War) and CS-44 (the police in a gunfight): GUNFIGHT-RULES places them in stage 3, so no line.

Placed by judgement where the sources disagree (each says so in its notes):
- The horn verb at C8, since the verb book's S02 uses it; part 1.2.11 stays at C23 as the step table says.
- The manners verb at C13, since S05 needs it; part 1.4.7 stays at C18.
- 4.7 (day and night) at C9 with dusk; S01's evening light comes from the ready-made start until C5 and C9.
- 9.3 (one simulation) at C12: the town already runs on one-sim from the ready-made start, and C12 names one owner per fact just before the constable.
- GV1 (going to find a shout) at C18, light, for S03's onlookers.
- 5.2.6 (body language of knowing) at C19, where the memory it shows is built.
- FIT-G8 (prices) at C8 with money as a thing: S01 buys nothing, so its first use is S04's torch.

## 6. Parts the blueprint index cannot find

BLUEPRINT.md indexes chapters, not part ids, so a part can only be traced to its chapter by its number or by STAGES.csv's source column. Without the chapters, no id could be confirmed inside its chapter. What cannot be traced at all:
- MS-01, MS-02, MS-04 and FF-06: cited by N03 and N05's Proves lists, and found in no other input. Recommendation: the story lane names them or drops them from NEW-STORIES.
- "His decision 5" (the count and the wash) and "decision 15" (the story lane's timing), cited by N01, N06, C20 and BUILD-PLAN: STAGES.csv's D05 is "threats carried to a family" and D15 is "court", from BLUEPRINT-12's other numbering. Recommendation: cite these two by date (his decisions of 27 to 29 November) wherever they appear.
- 7.18 (fail-forward rules and EX-01 to EX-10): in the blueprint by the experience pass and cited by C15 and the finish line, but absent from STAGES.csv. Added here as a line at C15.
- CS-36 to CS-42, CS-45 and CS-46: new ids from EDITS-GUNFIGHT.md, which is not yet applied (phase 0 item 2). Lines at B8 to B8c, each noted.
- 5.12.1 to 5.12.9 and 6.11.1 to 6.11.6: owed to the BLUEPRINT.md index and COVERAGE by 13c (open point 3).
- SND-09 (SOUND-PLAN's soft automatic gear dips), replaced by B3's gear changes: SOUND-PLAN.md was not an input.
- Found by the index but with no coverage.json row (BLUEPRINT.md says so): CS-31, CS-33, 7.17 and 9.14 among stage 1's rows, and 1.6.15; the sections 5.11, 8.11 and 9.13.
- Homed outside the blueprint chapters, by STAGES' source column: R01 to R23 (questions/angles/RULES-R01-R23.md), INV rows (INVENTORY.md), TP rows (TECH-PLAN.md), SM rows (hype/SIGNATURE-MOMENTS.md), GV1, GV2, GV5 (the GTA VI brief) and L1 to L8 (Part B's foundation).

## 7. Steps much heavier or lighter than their share

Load is the rows a step builds, weighted by kind (a blueprint or combat part 1, a general rule 0.8, a candidate rule 0.6, a law 0.5, a number row or drill 0.4, an inventory item 0.3, a verb 0.25, a data file read by schema 0.15, an absence 0.1, a story 0), set against the share. A ratio of 2 or more is marked heavy, 0.45 or less light. Planned hours are share times 0.52 to 0.81 (the 52 to 81 band).

| Step | Share | Planned hours | STAGES rows | Added rows | Load against share |
|---|---|---|---|---|---|
| A1 | 1.8 | 0.9 to 1.5 | 16 | 0 | 1.54 |
| A2 | 1.3 | 0.7 to 1.1 | 2 | 0 | 0.20 light |
| A3 | 1.3 | 0.7 to 1.1 | 40 | 1 | 2.46 heavy |
| A4 | 1.8 | 0.9 to 1.5 | 27 | 3 | 3.35 heavy |
| A5 | 1.3 | 0.7 to 1.1 | 15 | 0 | 2.72 heavy |
| A6 | 1.3 | 0.7 to 1.1 | 12 | 0 | 1.54 |
| B1 | 1.8 | 0.9 to 1.5 | 4 | 3 | 0.77 |
| B2 | 1.8 | 0.9 to 1.5 | 5 | 1 | 0.58 |
| B3 | 2.2 | 1.1 to 1.8 | 3 | 8 | 0.80 |
| B4 | 2.2 | 1.1 to 1.8 | 19 | 4 | 2.46 heavy |
| B5 | 1.8 | 0.9 to 1.5 | 13 | 8 | 2.40 heavy |
| B6 | 1.8 | 0.9 to 1.5 | 5 | 2 | 0.83 |
| B7 | 1.3 | 0.7 to 1.1 | 4 | 5 | 1.14 |
| B8 | 2.2 | 1.1 to 1.8 | 1 | 10 | 1.04 |
| B8b | 2.2 | 1.1 to 1.8 | 0 | 7 | 0.63 |
| B8c | 2.2 | 1.1 to 1.8 | 0 | 6 | 0.51 |
| B9 | 0.9 | 0.5 to 0.7 | 1 | 0 | 0.30 light |
| C1 | 2.2 | 1.1 to 1.8 | 28 | 0 | 2.56 heavy |
| C2 | 1.3 | 0.7 to 1.1 | 5 | 3 | 0.75 |
| C2b | 1.8 | 0.9 to 1.5 | 3 | 2 | 0.74 |
| C2c | 1.8 | 0.9 to 1.5 | 2 | 0 | 0.21 light |
| C3 | 2.2 | 1.1 to 1.8 | 15 | 9 | 1.78 |
| C4 | 2.2 | 1.1 to 1.8 | 8 | 0 | 0.65 |
| C5 | 1.8 | 0.9 to 1.5 | 6 | 0 | 0.89 |
| C6 | 1.8 | 0.9 to 1.5 | 7 | 0 | 1.04 |
| C7 | 1.8 | 0.9 to 1.5 | 6 | 0 | 0.81 |
| C8 | 2.2 | 1.1 to 1.8 | 26 | 4 | 2.59 heavy |
| C8b | 1.3 | 0.7 to 1.1 | 2 | 1 | 0.47 |
| C9 | 1.3 | 0.7 to 1.1 | 4 | 0 | 0.47 |
| C10 | 1.8 | 0.9 to 1.5 | 10 | 2 | 1.36 |
| C11 | 1.8 | 0.9 to 1.5 | 8 | 3 | 0.91 |
| C12 | 1.3 | 0.7 to 1.1 | 4 | 0 | 0.53 |
| C13 | 2.2 | 1.1 to 1.8 | 8 | 1 | 0.72 |
| C14 | 1.8 | 0.9 to 1.5 | 9 | 3 | 1.25 |
| C15 | 1.8 | 0.9 to 1.5 | 6 | 2 | 0.73 |
| C16 | 1.8 | 0.9 to 1.5 | 11 | 3 | 1.21 |
| C17 | 2.2 | 1.1 to 1.8 | 11 | 1 | 1.05 |
| C18 | 1.8 | 0.9 to 1.5 | 5 | 0 | 0.56 |
| C19 | 1.8 | 0.9 to 1.5 | 14 | 0 | 1.70 |
| C20 | 1.8 | 0.9 to 1.5 | 5 | 1 | 0.38 light |
| C21 | 1.8 | 0.9 to 1.5 | 0 | 1 | 0.04 light |
| C22 | 1.8 | 0.9 to 1.5 | 2 | 0 | 0.07 light |
| C23 | 1.8 | 0.9 to 1.5 | 7 | 1 | 0.64 |
| C24 | 1.8 | 0.9 to 1.5 | 3 | 0 | 0.21 light |
| C25 | 1.8 | 0.9 to 1.5 | 10 | 3 | 1.40 |
| C26 | 1.8 | 0.9 to 1.5 | 8 | 0 | 0.92 |
| C27 | 1.8 | 0.9 to 1.5 | 7 | 1 | 0.81 |
| C28 | 1.8 | 0.9 to 1.5 | 11 | 0 | 1.12 |
| C29 | 1.8 | 0.9 to 1.5 | 8 | 1 | 0.84 |
| C30 | 1.3 | 0.7 to 1.1 | 4 | 0 | 0.53 |
| C31 | 1.3 | 0.7 to 1.1 | 2 | 0 | 0.41 light |
| C32 | 1.3 | 0.7 to 1.1 | 4 | 0 | 0.61 |
| C33 | 1.8 | 0.9 to 1.5 | 2 | 2 | 0.31 light |
| C34 | 1.8 | 0.9 to 1.5 | 4 | 0 | 0.34 light |
| D1 | 1.8 | 0.9 to 1.5 | 19 | 0 | 0.21 light |
| D2 | 1.3 | 0.7 to 1.1 | 3 | 0 | 0.45 light |
| D3 | 2.2 | 1.1 to 1.8 | 2 | 0 | 0.24 light |

Read with judgement, the ones that matter:
- A4, walking off the ferry (30 rows at 1.8 shares): walking, the camera, doors, the input layer, PlayStation prompts, and also Quay Street, the ferry landing, Mickey's office and the building kits. BUILD-PLAN section 10 says the Hook's 3D town from map.json exists on no branch (the prototype's map is another plan). Recommendation: either the ready-made start (phase 0 item 5) includes Quay Street built from map.json, or a new step A4a builds it before A4 (about 1.8 shares, scaled from the rest).
- C1, the crowd (28 rows at 2.2): the crowd and routines, and also faces, bodies, hair, clothes, idles, shops, props and S01's street lines. Recommendation: split into C1 (the crowd by routine, its counts and lines) and C1b (bodies, faces, hair and clothes, GV2), or give C1 more shares.
- C8, fares by landmark (30 rows at 2.2): fares and money as a thing, and also the rest of the Hook, landmarks, the road plan, Old Basin, the chapel, traffic and the paper map. Recommendation: a C7b before it for the rest of the Hook and traffic (4.1.2, 4.1.3, FIT-G1, 4.2.2, 4.3.6, 4.5.1, GD-01), so C8 is fares and money.
- A5, talking to Sheila (15 rows at 1.3): the talk screen with subtitles, text size, the voice pipeline from his PC and live-talk faces. Recommendation: raise A5 to 1.8 shares or move AX-01 and AX-02 to C3.
- B4 and B5, the fight core and ring (44 rows at 4.0 together): heavy by count, but most rows are golden rows ported from combat_sim.py, so likely lighter than they look. Recommendation: leave them, and read their builder minutes at gate 1.
- A3 is heavy by count only: 30 data files read by schema, which is light work each.
- The light ones carry work that has no STAGES row: A2 (the 217 dead rules, one row), C21 and C22 (suggested lines for every act, N02), C2c (the radio station, a fix of 2 December), C24 and C33 (stories N03 and N06, whose parts are built earlier), D1 to D3 (checks over every story). Recommendation: no change, but C21 should have a content row (the suggested lines owed for stage 1's acts, which BLUEPRINT.md lists as owed by the writing lane) so that cover_check sees what it builds.

## 8. For the recipe notebook

- What was made: a coverage table tracing every row of a stage's plan to the step that builds it, the story that proves it, the oracle that checks it and the hidden twin that checks it off the path; with the plan's 15 new rows, and two scripted checks over it.
- The method, in setting-free words: take the plan's rows and the corrected step list; place each row in the step whose named capability builds it; take the proof from that step's story, and the row's first need from the stories' own lists of what they prove; then check by script that every row has one home and every step has a row, that the slice comes first, that shared records are added only where first used, and that no row is built after the story that first needs it or before a row it rests on.
- The target and the check: 479 plan rows, one home each, with a story proof and no rule-piece-only test; the checks are run by script on every change and give named lists, not a pass mark alone.
- Cost: about half an hour of wall clock for one Opus 5.5 session, reading to checked files (from the files' times; measured, not estimated). Token counts were not readable.
- What failed and why: the strict cover_check fails on 13 machinery rows, because a plan that lists its own process rows beside game parts has nowhere to put them once the harness moves to phase 0; and order_check fails on two stories called whole before the steps they need, because the play order puts N03 and N05 before the fight they branch into. The lesson worth keeping: when stories are proved in play order, a story that branches into later systems must be proved branch by branch, at the steps that build each branch.
