# J19 report: B5 to B9 plan mends applied

## Mends and answers

| Step | FIXES.md item | Answer used | File | What changed |
|---|---|---|---|---|
| B2 | J17-C3 review notes 1 to 3 | Brief task 2 | production/lane/build-plan/STAGE-1-PROMPT.md | Added one Finish sentence: door check covers a 144 fps frames call with a true step accumulator, a frames call when untilSteps is already met, and a frames call that also carries steps. Nothing else in B2 changed. |
| B5 | item 1 | Mend as given | production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/blueprint/combat/COMBAT-SYSTEM.md, production/lane/blueprint/BLUEPRINT-01-hands.md | Rewrote 6.11.4 Standard, CS-11 Test, FIT-P18 How and Standard, 1.3.8 How and Standard to results.json revision 1 figures. |
| B5 | item 2 | Recommended six drills and row mapping | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv, production/lane/blueprint/BLUEPRINT-06-interface.md | B5 Builds names LAB-RING-FISTS in place of LAB-RING-TEMPERS; added the LAB-RING-FISTS coverage row; deleted the stale LAB-RING-TEMPERS coverage row (it is the temper switch, not a drill; CS-09 keeps its own B5 row); 6.11.4 Standard maps the six drills to results.json rows and logs the other temper. |
| B5, B6, B8 | item 3 | Recommended one stated allowance | production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/build-plan/STAGE-1-PROMPT.md | 6.11.1 Lab bots bullet states the single allowance "10 points (a first value, tuned in play)"; no data row added. 6.11.4, 6.11.5 and 6.11.6 Standards and B5, B6 and B8 Finish lines keep 5 points and point to 6.11.1's stated allowance. |
| B6 | item 1 | Recommended: move 6.11.5 and CS-12 to B6 | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv, production/lane/build-plan/BUILD-METHOD.md | B6 Builds adds 6.11.5 and CS-12; B7 Builds and Reads updated to the merged final texts; coverage rows for 6.11.5 and both CS-12 rows move to B6 with B6 oracle folder and check id. STAGE-1-PROMPT headings: B6 hours 1.2 to 1.8 h and B7 hours 0.5 to 0.8 h. BUILD-METHOD step table: B6 share 1.7 to 2.1, carries 6.11.5, CS-12 and CS-12's share check; B7 share 1.3 to 0.9, with 6.11.5, CS-12 and the share check removed (total share kept at 3.0). |
| B6 | item 2 | Mend as given | production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/blueprint/combat/COMBAT-SYSTEM.md, production/lane/build-plan/STAGE-1-PROMPT.md | 6.11.5 Standard, CS-12 Test and B6 Finish figures now match results.json revision 1. |
| B7 | item 1 | Recommended: move 1.2.6 to C7b | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv | Removed 1.2.6 from B7 Builds; C7b Builds adds 1.2.6 and C7b Finish adds the car-tail line; coverage row 1.2.6 moved to C7b, lab-driving, test/oracles/C7b/, driver test/drivers/lab-driving/, check id C7b:lab-driving:1.2.6, its note reworded to "Built at C7b for the car tail." |
| B7 | item 2 | Mend as given | production/lane/blueprint/BLUEPRINT-01-hands.md | 1.1.5 Standard now gives the results.json revision 1 figures for the dark doorway crouch and the day walk on wet cobbles. |
| B7 | item 3 | Mend as given | production/lane/blueprint/BLUEPRINT-01-hands.md | 1.1.6 Standard states G12 item 10d and the across-days sighting rule; 1.2.6 Standard states G12's car line. |
| B8 | item 1 | Recommended lab_stage | data/schemas.json, data/verbs.json, production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv, production/lane/blueprint/BLUEPRINT-06-interface.md | Added integer lab_stage to the verbs schema; added lab_stage 1 to shoot and reload; updated GF-RELOAD note; B8 Finish adds the lab_stage clause; 6.11.6 states shoot and reload carry stage 3 and lab_stage 1. |
| B8 | item 2 | Recommended: builder adds the band rows as first values | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/combat/COMBAT-SYSTEM.md | B8 Finish names the data/sounds.json row the builder adds as its first value; CS-45 Hand-over names the six tune:gun.sound.* band keys. No sound ids, recipes or levels added. |
| B8 | item 3 | Recommended: builder adds the empty-click row as a first value | production/lane/build-plan/STAGE-1-PROMPT.md | B8 Finish asks for the click heard by mix() as the empty-click row the builder adds as its first value. No sound id, recipe or level added. |
| B8 | item 4 | Mend as given | production/lane/blueprint/BLUEPRINT-06-interface.md | 6.11.6 How it works gives the four revolver 15 m rows and moves moving targets to design values. |
| B8 | item 5 | Recommended four cases, 2,000 shots | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/blueprint/combat/COMBAT-SYSTEM.md | B8 Finish lists three revolver cases and the sawn-off case with results.json shares; 6.11.6 Standard checks B8's four listed cases; CS-46 Test says 2,000 shots. |
| B8 | item 6 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/blueprint/combat/COMBAT-SYSTEM.md, production/lane/blueprint/BLUEPRINT-01-hands.md | B8 Finish, 6.11.6 first values, CS-23 Test and RT-10 How now quote results.json figures (64.1%, 47.2%, 76.5%, 49.5%, 16.2%, 0.9%, and the supporting shares; 6.11.6 now gives 54.1% drop the weapon and 35.8% body, matching CS-23). |
| B8b | item 1 | Mend as given | production/lane/blueprint/combat/COVER-PENETRATION-2026-12.md, production/lane/build-plan/STAGE-1-PROMPT.md | Section 6 Standard says 2,000 revolver shots a class and 0 of 2,000; B8b Finish checks the test at its Standard's counts and angles against data/cover.json. |
| B8b | item 2 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv | B8b Reads adds blueprint/combat/COVER-PENETRATION-2026-12.md; CS-37 coverage blueprint_home changed to it. |
| B8b | item 3 | Recommended: prop_kinds in data/cover.json, rows the builder's first values | production/lane/build-plan/STAGE-1-PROMPT.md | B8b Finish carries the class-or-no-cover clause and states the prop_kinds home, key shape and builder first values. |
| B8b | item 4 | Recommended: 13 cover sound rows are B8b's work, added by the builder | production/lane/build-plan/STAGE-1-PROMPT.md | B8b Finish asks for all impact and punch-through sounds heard by mix() under data/cover.json's names, named by rows the builder adds as its first values (13 rows). No sound ids, recipes or levels added. |
| B8c | item 1 | Mend as given | data/verbs.json, production/lane/build-plan/STAGE-1-PROMPT.md | Order verb row adds the four gun orders and its source and src name CS-40 and GUNFIGHT-RULES; B8c Reads adds verbs.json. |
| B9 | item 1 | Recommended: labs page is B9's built part | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv | B9 Builds now names 6.11.1's labs page and says 9.9 is machinery with no coverage row; removed the 9.9 B9 coverage row and added a labs-page row under 6.11.1, built at B9. |
| B9 | item 2 | Mend as given | production/lane/blueprint/BLUEPRINT-06-interface.md | 6.11.1 publishing sentence now puts publication at B9 after the look and labs steps. |
| B9 | item 3 | Recommended: each lab's check at the step that builds it, B9 read-only sweep | production/lane/blueprint/BLUEPRINT-06-interface.md, production/lane/build-plan/STAGE-1-PROMPT.md | 6.11.1 states the grime and wet-row measure once as a sub-bullet under How it works (surfacesWithout on the lab's own root; 5.12.1 wet row ranges; every lab material treated as outdoor for this check). Added the check clause to B5, B6, B7, B8, B8b and B8c Finish lines. B9 Finish keeps the read-only sweep with no fixes. B1 and B3 blocks were not touched because the brief bars steps outside B2 and B5 to B9. |
| B9 | item 4 | Mend as given, with J18-C3's source | production/lane/build-plan/STAGE-1-PROMPT.md | B9 Finish gives the 160 by 90 decode, near-black share at or under 0.9 and black_level 24. |
| B9 | item 5 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md | B9 Reads adds 5.12.5 5.12.1. |
| B9 | item 6 | Recommended | production/lane/build-plan/STAGE-1-PROMPT.md | B9 Finish asks for the notes row open in production/approvals/needs-you/items.json (BUILD-METHOD 4.5), its text naming the labs page link. |

### Claude check 1 fixes (slice 2)

- MUST 1 (6.11.6 first values): corrected the arm bullet to "hits it 64.1% (54.1% drop the weapon); strays into the body 35.8%", matching results.json and CS-23.
- NOTE 4 (BUILD-METHOD step table): B6 row now carries 6.11.5, CS-12 and CS-12's share check; B7 row no longer carries them. The report's earlier claim that the step table has an hours column was corrected: hours are in the STAGE-1-PROMPT headings only.
- NOTE 3 (LAB-RING-TEMPERS row): deleted the coverage row, because the advisor's answer 1 makes it the temper switch on every drill, not a seventh drill; CS-09 keeps its own B5 row.
- NOTE 5 (6.11.1 layout): indented "Lab grime and wet-row measure" as a sub-bullet under How it works, beside the Lab bots sub-bullets.
- NOTE 7 (1.2.6 coverage note): reworded "Built here for verb:follow (B7)." to "Built at C7b for the car tail."
- NOTE 6 (report stat): regenerated `git diff --stat origin/stage-1-build...HEAD` from the actual change.
- NOTE 2 (B1 and B3 grime clause): not changed, because the brief forbids touching steps outside B2 and B5 to B9; the advisor should add the clause to B1 and B3 when taking the work in.

### Smallest texts written where FIXES.md gave no full replacement text

- B2 door check sentence (brief task 2 gave the three cases only).
- 6.11.1 Lab bots allowance sentence (composed around the answer's exact phrase "10 points (a first value, tuned in play)" and the recommended pointer wording).
- 6.11.1 grime and wet-row measure bullet (the recommended option's definition, placed once as a How it works sub-bullet in 6.11.1).
- 6.11.6 sentence naming data/verbs.json's lab_stage 1 for shoot and reload.
- B8b Finish prop_kinds sentence (from the recommended option's shape and builder-first-value rule).
- Step table shares and hours for B6 and B7 (FIXES.md gave the direction only; shares 2.1/1.3 to 0.9 keep the pair at 3.0, and the STAGE-1-PROMPT headings' hours 1.2 to 1.8 h and 0.5 to 0.8 h follow the table's standard bands).
- BUILD-METHOD step table B6 and B7 row wording for the moved 6.11.5 and CS-12 (shares moved as FIXES.md gives them; the text follows the moved Builds and Proves).
- labs-page coverage row fields (id, kind, oracle folder, driver and home are from the recommended option; the remaining fields follow the neighbouring 6.11.1 row).

### B9 item 4 evidence line

harness/keyframe-rubric.json, "thresholds":
`"thresholds": {"black_level": 24, "near_black_max": 0.9, "luma_std_min": 6, "edge_px": 1, "font_px_min": 12, "contrast_min": 3.0}`

The figure black_level 24 is kept in B9's Finish.

## Checks

- Every quoted old string replaced was found exactly once in its file (asserted in the apply scripts; any count other than 1 stopped the run). The slice 2 edits each replaced one exact occurrence (the 1.2.6 note was matched within its own row).
- Data check: `python3 harness/data_validator.py --data data` gave `DATA VALIDATOR: 0 failures in 290 files (0 of 9687 records without src)` (exit 0). data/schemas.json and data/verbs.json parse as JSON.
- No sound id, recipe or level was added; no data row was added for the bot allowance; no step outside B2 and B5 to B9 was touched (C7b only for 1.2.6's row and check).

## git diff --stat origin/stage-1-build...HEAD

```
 data/schemas.json                                  |  4 ++
 data/verbs.json                                    |  8 ++-
 lane/CRITIQUE.md                                   | 22 +++++++
 lane/HANDOFF.md                                    |  6 ++
 lane/REPORT.md                                     | 72 ++++++++++++++++++++++
 lane/STATE.json                                    | 26 ++++++++
 lane/TASKS.md                                      |  7 +++
 production/lane/blueprint/BLUEPRINT-01-hands.md    | 16 ++---
 .../lane/blueprint/BLUEPRINT-06-interface.md       | 23 +++----
 production/lane/blueprint/combat/COMBAT-SYSTEM.md  | 10 +--
 .../blueprint/combat/COVER-PENETRATION-2026-12.md  |  2 +-
 production/lane/build-plan/BUILD-METHOD.md         |  4 +-
 production/lane/build-plan/COVERAGE-1.csv          | 16 ++---
 production/lane/build-plan/STAGE-1-PROMPT.md       | 40 ++++++------
 14 files changed, 198 insertions(+), 58 deletions(-)
```
