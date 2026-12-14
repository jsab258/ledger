# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. `STAGE-1-PROMPT.md`, C13 Finish, and `BLUEPRINT-02-town.md`, FIT-G5 How it works. The gap check is wrong in both. Both say "every gap" is checked at 240 s for the single constable and 120 s with the second constable. FIT-G5's own text gives that only for Mickey's door (4 minutes, then 2). The yards' lane and the landing are 7.5 minutes (450 s) for one constable and 4 minutes (240 s) with the second. A check at 240 s and 120 s would fail the lane and landing for a fault that is not there. Fix: say "Mickey's door 240 s single, 120 s with the second constable; the yards' lane and the landing 450 s single, 240 s with the second constable".

2. MUST. `STAGE-1-PROMPT.md`, C9 Builds, against the `COVERAGE-1.csv` S02 row. The row now says S02 is built at C11, but C9 still reads "Builds: S02 4.7 6.1.5 INV-29" and C11 Builds does not list S02. The plan and the coverage row disagree on where S02 is built. The report's claim that cover_check and order_check give 0 failures cannot be reconciled with this, so re-run both after the fix. Fix: move "S02" from C9 Builds to C11 Builds (the brief allows touching the receiving step's Builds and its COVERAGE row), then re-run both checks and report the output.

3. MUST. `STAGE-1-PROMPT.md` C13 Finish, and the new sentence in FIT-G5. Both state `data/police.json beat_constable door_in_sight_m 10` as a row that exists. The hand-off and the report both say that row was not made, because the file is outside the allowed paths. A builder reading the plan will look for a row that is not there. Fix: word it as an instruction, "the builder records door_in_sight_m 10 in data/police.json beat_constable, the chosen sight rule (Mickey's door in sight within 10 m of Quay Street's foot on the quay road; at 6 m the gap is 122 s against 120)".

4. NOTE. `lane/REPORT.md`, Items outside the allowed paths. It quotes 215.0 s and 118.2 s from `data/police.json` `sight_checks`. Those figures are not in the diff or in FIXES.md, so they cannot be checked here. Cite where they were read or drop them.

5. NOTE. `lane/REPORT.md`, Checks, says 23 replacements. `lane/TASKS.md` item 9 says 24. Make them agree.

6. NOTE. `STAGE-1-PROMPT.md`, C8 Proves and C8 Finish.
   - The Proves line is a placeholder: "(no story named yet; the lane proposes none)". The hand-off says "the advisor can take this branch into the build", yet C8 proves no story until the advisor picks one. Say so plainly in the hand-off.
   - The Finish says "`data/fares.json` `rules.pay` carries the band". That file still holds the 60p plus 80p a mile tariff, which gives 87p on the Hook crossing. Word it as "to carry the band, the builder changes `data/fares.json` `rules.pay`".

7. NOTE. `STAGE-1-PROMPT.md`, C7b Reads, lists `data/map.json` twice: "data/map.json, vehicles.json, data/map.json's road graph (...)". Merge them into one entry.

VERDICT: PARTLY: three MUST findings (the wrong lane and landing gap limits, the S02 Builds mismatch with the coverage row, and a data row stated as existing when it was not made) need a short fix round before the build can take this in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

