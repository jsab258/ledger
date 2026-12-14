# J23 report: checked plan mends for C7b to C14 written in

## Mends and answers

| Step | FIXES.md item | Answer used | File | What changed |
|---|---|---|---|---|
| C7b | item 1 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md | C7b Finish replaces "the travel time across the map as GD-01 sets it;" with the crossings timed against GD-01's provisional bands (60 to 100 s by car, 3 to 5 real minutes on foot). |
| C7b | item 2 | Recommended: data/map.json's drawn graph wins | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/BLUEPRINT-04-place.md | C7b Reads adds data/map.json's road graph (crossing lengths recomputed from it at C7b); GD-01 Map file line now says recomputed from the drawn graph at C7b and recorded in map.json; FIT-G1 Standard adds that its crossing lengths are read from data/map.json's roads. Smallest text for the FIT-G1 Standard clause, marked below. |
| C7b | item 3 | Recommended: builder-owed blocked_street lines, hoot check at S07 | production/lane/build-plan/STAGE-1-PROMPT.md | C7b Reads adds data/line-situations.json; Finish text unchanged. |
| C8 | item 1 | Recommended: the 2.50 to 3.50 pound band binds; 3.4.1 Standard and 2.7.1 stay as written | production/lane/build-plan/STAGE-1-PROMPT.md | C8 Finish adds that every fare prices inside the 2.50 to 3.50 pound band, and that to carry the band the builder changes data/fares.json rules.pay. Smallest text, marked below; data/fares.json is outside the allowed paths and the exact pay rule was not given. |
| C8 | item 2 | Recommended: the advisor names the stage-1 story that proves the fare; lane proposes no name | production/lane/build-plan/STAGE-1-PROMPT.md | C8 Proves is now "the fare of the stage-1 story the advisor names (no story named yet; the lane proposes none)." Smallest text, marked below. |
| C8b | item 1 | Recommended: C8b builds the sound only; 3.4.3 (1) to (3) stay stage 2 | production/lane/blueprint/BLUEPRINT-03-story.md | 3.4.3 follow-up adds "; in stage 1 the sound rows SND-29 and SND-PHONE alone (band-limited voice, squelch, place reception, C8b)". |
| C8b | item 2 | Recommended: cut the telephone voice at a booking from C8b Finish | production/lane/build-plan/STAGE-1-PROMPT.md | C8b Finish drops "; the telephone's voice heard at a booking" and ends "the hiss stops with the set off." |
| C9 | item 1 | Recommended: S02 whole moves to C11 by name alongside S04 whole | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/build-plan/COVERAGE-1.csv | C9 Builds drops S02; C11 Builds adds S02 (S04 S02 L2 ...); C9 Proves names S02's watch, the clocks, dusk and the greeting lines; C9 Finish drops "S02 whole twice;"; C11 Proves adds "; S02 whole."; C11 Finish adds "S02 whole twice;"; COVERAGE S02 row built_in_step, oracle folder and check id move from C9 to C11. Smallest text for Proves and Finish wording, marked below. |
| C9 | item 2 | Mend as given | production/lane/blueprint/BLUEPRINT-04-place.md | 4.7 How it works now gives the dark part as about 29.3 of them, from data/tune.json clock.dark_real_min_per_day, earlier rounded figure 28. |
| C10 | item 1 | Recommended: envelope_landing.json is the schedule home; scene wording is S02's card on paper | production/lane/blueprint/BLUEPRINT-02-town.md | 2.9.1 Data line replaced word for word. |
| C10 | item 2 | Recommended: stage-1 slice of 3.1.7 over the cards built so far in the stage only | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/BLUEPRINT-03-story.md | C10 Builds adds the parenthetical after 3.1.7; 3.1.7 Standard adds "for the cards built so far in the stage". |
| C11 | item 1 | Recommended: drop data/tools/ from Reads | production/lane/build-plan/STAGE-1-PROMPT.md | C11 Reads replaced word for word with FOUNDATION B.1; 2.9.1 3.5.7; data/tune.json, data/places.json, data/map.json. |
| C12 | item 1 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md | C12 Finish names A2's O3 oracle run by the verifier in its scratch tree; C12 Reads adds src/game/sim/. |
| C12 | item 2 | Recommended: R15 checks routines against job windows now; cards when they are rows | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/questions/angles/RULES-R01-R23.md | C12 Finish adds the R15 clash clause after "the same week twice"; R15 adds "over the rows in data/ (routines, jobs and their windows); cards are checked when they are rows". |
| C13 | item 1 | Recommended, with C3 MUST 1: 10 m is the chosen sight rule; the 240 s "either 6 m or 10 m" claim cut | production/lane/build-plan/STAGE-1-PROMPT.md, production/lane/blueprint/BLUEPRINT-02-town.md | C13 Finish and FIT-G5 How it works tell the builder to record door_in_sight_m 10 in data/police.json beat_constable, the chosen sight rule (Mickey's door in sight within 10 m of Quay Street's foot on the quay road; at 6 m the gap is 122 s against 120), and give the gap limits as Mickey's door 240 s single, 120 s with the second constable; the yards' lane and the landing 450 s single, 240 s with the second constable. Smallest text, marked below. |
| C14 | item 1 | Mend as given | production/lane/build-plan/STAGE-1-PROMPT.md | C14 Finish replaces "control back within 2 real minutes." with the custody lead-in and its under 2 real minutes of play row (play_real_s_at_most 120). |
| C14 | item 2 | Recommended: written figures are provisional first values checked now, beside DP5-C02's band | production/lane/blueprint/BLUEPRINT-01-hands.md | 1.5.2 Standard replaced word for word, Status pending kept. |

## Smallest texts written where FIXES.md gave no full replacement text

- C7b item 2: the FIT-G1 Standard clause saying the road and foot crossing lengths are read from data/map.json's roads, recomputed from the drawn graph at C7b.
- C8 item 1: the C8 Finish sentence that fares price inside the 2.50 to 3.50 pound band and that to carry the band the builder changes data/fares.json rules.pay.
- C8 item 2: the C8 Proves placeholder, because no stage-1 fare story has been named.
- C9 item 1: the C9 Proves line and the C11 Proves and Finish wording moving S02 whole to C11; the COVERAGE S02 row fields follow the move.
- C13 item 1: the C13 Finish and FIT-G5 How it works sentences for the chosen 10 m sight rule (as a builder instruction) and the gap limits by place (Mickey's door 240 s / 120 s; yards' lane and landing 450 s / 240 s).

## Items outside the allowed paths or left as written

- C8 item 1: data/fares.json is outside the allowed paths, and FIXES.md says the advisor names the exact pay rule; the plan carries the band and the home. BLUEPRINT-03 3.4.1 Standard and BLUEPRINT-02 2.7.1 stay as written, as the answer says.
- C13 item 1: data/police.json is outside the allowed paths. Read in data/police.json, beat_constable.sight_checks.mickeys_door (method: chosen rule, was 6 m) records longest_unseen_gap_s_one_constable 215.0 against limit_s_one 240 and longest_unseen_gap_s_with_second_constable_half_cycle_behind 118.2 against limit_s_on_edge 120; yards_lane and landing record limit_s_one 450 and limit_s_on_edge 240. The plan and blueprint carry the instruction to record door_in_sight_m 10 and the gap limits for the builder. The unsourced claim that the single-constable 240 s check passes at either 6 m or 10 m is not written anywhere.
- C12 item 1 note: COVERAGE-1.csv does hold a 9.3 row, built at C12, and it was left unchanged.
- BUILD-METHOD.md step table and build/STATE.json: no mend or answer moves a share or an hour, so both are untouched. Shares still sum to 100.0 in the step table, the prompt and STATE.json.

## Fix round 1 (Claude check 1)

- MUST 1: C13 Finish and FIT-G5 How it works gap limits corrected to Mickey's door 240 s single, 120 s with the second constable; the yards' lane and the landing 450 s single, 240 s with the second constable (data/police.json sight_checks limits).
- MUST 2: S02 moved from C9 Builds to C11 Builds, matching the COVERAGE-1 S02 row (built at C11); cover_check and order_check rerun, both 0 failures.
- MUST 3: C13 Finish and FIT-G5 How it works now word door_in_sight_m 10 as a builder instruction to record in data/police.json beat_constable.
- NOTE 4: sight_checks figures 215.0 s and 118.2 s cited to data/police.json beat_constable.sight_checks.mickeys_door.
- NOTE 5: REPORT checks and TASKS item 9 now both say 23 scripted replacements plus the S02 row.
- NOTE 6: C8 Finish words the band as a builder change to data/fares.json rules.pay; HANDOFF says plainly that C8's Proves waits on the advisor naming the stage-1 fare story.
- NOTE 7: C7b Reads merges the two data/map.json entries into one.

## Checks

- Every quoted old string replaced was found exactly once: the apply script checked count 1 for each of the 23 replacements in the prompt and blueprint files (any other count stopped the run); the FIT-G1 Standard clause and the S02 COVERAGE row were matched in their section and row and each found once. In fix round 1, 6 further replacements (5 in STAGE-1-PROMPT.md, 1 in BLUEPRINT-02-town.md) each matched count 1 (script stopped on any other count). The old 240 s "either 6 m or 10 m" claim is absent from the changed files.
- Step table shares: 61 rows, sum 100.0. Prompt step shares: 61 steps, sum 100.0. STATE.json step shares: 61 steps, sum 100.0. No share or planned_hours changed.
- python3 tools/lane/build/cover_check.py: "COVER CHECK: 648 lines, 61 steps, shares 100.0, 0 failures" (exit 0).
- python3 tools/lane/build/order_check.py: "ORDER CHECK: 648 lines over 61 steps, 0 failures" (exit 0).

## git diff --stat origin/stage-1-build...HEAD

```
 lane/CRITIQUE.md                                   | 24 ++++++++
 lane/HANDOFF.md                                    |  6 ++
 lane/REPORT.md                                     | 73 ++++++++++++++++++++++++++++++
 lane/STATE.json                                    | 26 +++++++++
 lane/TASKS.md                                      | 16 +++++
 production/lane/blueprint/BLUEPRINT-01-hands.md    |  2 +-
 production/lane/blueprint/BLUEPRINT-02-town.md     |  4 +-
 production/lane/blueprint/BLUEPRINT-03-story.md    |  4 +-
 production/lane/blueprint/BLUEPRINT-04-place.md    |  6 +-
 .../blueprint/questions/angles/RULES-R01-R23.md    |  2 +-
 production/lane/build-plan/COVERAGE-1.csv          |  2 +-
 production/lane/build-plan/STAGE-1-PROMPT.md       | 34 +++++------
 12 files changed, 172 insertions(+), 27 deletions(-)
```
