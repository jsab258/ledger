1. **MUST**: D2 §2, `production/lane/blueprint/BLUEPRINT-07-shape.md`, CLK-01 hunk (line 326). The answer has two parts: state the waking hour in data (story data or tune.json), and quote it in CLK-01 "so the lint and the first-hour log read one hour".
   - The diff only does the second part. It quotes SPINE-CARDS.md in the prose. No data file gains the hour, so the lint D2 must pass still has no hour to read.
   - REPORT.md's D2 §2 row and HANDOFF.md's "applied all ... answers" claim the whole answer was written. They were not.
   - Fix: add the S01 card's waking hour (Monday 09:10, as the card states it) as a row in `production/lane/blueprint/data/tune.json`, with src set to SPINE-CARDS.md S01 scene 01, as was done for the banger row. Make CLK-01 cite that key beside the card. Correct the report row to match.

2. **NOTE**: `BLUEPRINT-07-shape.md` CLK-01 hunk. "so these clock readings fall about half as far along." now stands with no reason given for not recomputing them, since the gap is closed.
   - Fix: either recompute the two readings from 09:10 at 120 real seconds a game hour, or add "they are not recomputed here; the D2 lint reads them".

3. **NOTE**: `production/lane/blueprint/BLUEPRINT-01-hands.md` 1.6.2 hunk. The Source line ("no reference figure yet") and the Status line ("search times unmeasured") now contradict the new Standard.
   - Fix: change Source to cite data/verbs.json search and CS-33. Change Status to "search times set (verbs.json, CS-33)".

4. **NOTE**: `production/lane/blueprint/data/tune.json` banger row. The blueprint copy's sounds.json banger_pop still says `reach_key_owed` / "no tune.json figure yet". The root data/tune.json still lacks the row (the worker flagged this).
   - Fix: the advisor should carry `sound.reach.banger` into data/tune.json when taking the branch. They should also clear banger_pop's owed notes in both sounds.json copies.

5. **NOTE**: `production/lane/build-plan/COVERAGE-1.csv`, D32 row deleted. FIXES.md asked for the row to be "changed to a later stage or none". Deleting it removes the only plan record that decision 32 exists and is held back from stage 1.
   - Fix: if cover_check.py truly rejects any non-step home, record D32's deferral in the C30 block or in REPORT.md's C30 row, so it is not silently lost.

6. **NOTE**: `lane/REPORT.md` C27, C34 row. It says "Smallest text, marked", but FIXES.md gives the exact replacement Reads line, and that line was used word for word.
   - Fix: change the row to "Mend text taken word for word".

VERDICT: PARTLY. The build can take the work in once the waking hour has a data home that CLK-01 cites, and the report and hand-off say only what was done.

(Reviewed by claude-opus-5-5 through the Claude API.)
