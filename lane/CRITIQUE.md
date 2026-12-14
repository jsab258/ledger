# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. `production/lane/blueprint/BLUEPRINT-06-interface.md`, 6.11.6 "First values", first bullet. The worker rewrote it to "hits it 64.1% (54% drop the weapon); strays into the body 37%". results.json gives dropped_weapon 0.541 and hit_torso 0.358, and the worker's own CS-23 Test now says 54.1% and 35.8%. As written the bullet sums to 101.1% and contradicts CS-23 in the same change. Fix: write "(54.1% drop the weapon); strays into the body 35.8%" in 6.11.6.

2. NOTE. `STAGE-1-PROMPT.md`, B9 Finish and the B1 and B3 blocks. The advisor's answer 7 moves each lab's grime and wet-row check to the step that builds the lab. B1 (walking) and B3 (driving) build labs, but neither carries the clause, and B9 is a sweep with "no fixes". A grime or wet-row miss in those two labs therefore has no step that checks or fixes it. The handoff admits this, and the brief's step bar caused it. The advisor must add the clause to B1 and B3 when taking the work in.

3. NOTE. `COVERAGE-1.csv`, row `LAB-RING-TEMPERS`. It still says built at B5, but B5 Builds no longer names it, so a row at B5 has no step that builds it. Either delete the row or add it back to B5 Builds with a note that it is the temper switch, not a drill.

4. NOTE. `BUILD-METHOD.md`, step table rows B6 and B7. Only the share column changed. The B7 row still says "CS-12 homed" and checks "CS-12's careful shares at 2,000 runs", and the B6 row does not mention 6.11.5 or CS-12. This contradicts the moved Builds in the prompt. Fix: put 6.11.5 and CS-12 and their share check on the B6 row, and take them off B7's. The report also says the step table's hours moved, but the diff shows no hours column changed there; the hours are only in the STAGE-1-PROMPT headings.

5. NOTE. `BLUEPRINT-06-interface.md`, 6.11.1. The new "Lab grime and wet-row measure" bullet sits at top level between How it works and Standard, so it reads as a part field. Fix: indent it as a sub-bullet under How it works, like the Lab bots bullets, so the part's field layout is unchanged.

6. NOTE. `lane/REPORT.md`, the closing `git diff --stat`. It lists `lane/TASKS.md` and shows 77 insertions. The worker's own diff has no TASKS.md and has `lane/REPORT.md`. Regenerate the stat from the actual change.

7. NOTE. `COVERAGE-1.csv`, row 1.2.6, now at C7b. Its note still says "Built here for verb:follow (B7)", which is stale. Reword it to name C7b for the car tail.

VERDICT: PARTLY. The mends are mostly in as the advisor answered, but the stale 6.11.6 percentages (finding 1) need correcting, and the B1/B3 grime clause (finding 2) must be added, before the build takes the work in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

