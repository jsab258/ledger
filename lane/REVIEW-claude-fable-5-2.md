1. MUST. `production/lane/blueprint/BLUEPRINT-07-shape.md`, CLK-01 hunk (and the D2 §2 row of `lane/REPORT.md`). The new sentence states a story fact, "Monday, ten past nine in the morning", sourced to "SPINE-CARDS.md S01 Arrival, scene 01".
   - **Source not shown.** SPINE-CARDS.md is not among the sources FIXES.md read or the brief names, and no path is given. FIXES.md calls the hour "a story/canon choice, not the builder's", and the advisor's answer supplies no hour.
   - **Half the answer missing.** The report's "Answer used" says the hour is stated in the story data and quoted in CLK-01. The diff shows only the CLK-01 sentence, and the report says the hour was searched for in `data/tune.json`, the start save and S01's data.
   - **Dropped clause.** The hunk removes "they are not recomputed here", though the readings above it are still not recomputed.
   - **Fix.** Quote in REPORT.md the card's full path, line number and exact words giving the hour, and write the hour in CLK-01 as a clock time (09:10) beside the other readings. Keep "they are not recomputed here". Reword the report row to say the hour is quoted from the card and no data row was added. If the card does not give that day and time in its own words, put the gap sentence back and report D2 §2 as waiting on the advisor's hour.

2. NOTE, for the advisor at take-in. `production/lane/blueprint/data/tune.json`, the `sound.reach.banger` hunk. The row exists only in the blueprint copy, which the worker says plainly. FIXES.md's evidence is `data/tune.json`, the file `mix()` and the C29 oracle read, so C29's Finish stays unmeasurable until the same row is added there. `data/sounds.json` `banger_pop` will also still say `reach_key_owed` and "no tune.json figure yet". Add the row and clear those two fields when taking the branch in.

3. NOTE. `production/lane/build-plan/COVERAGE-1.csv`, the D32 hunk. FIXES.md says the row is "changed to a later stage or none"; the worker deleted it. The reason given is that `cover_check.py` accepts only prompt steps or P0, which the diff cannot show. His decision 32 now has no coverage row, and its only home is BLUEPRINT-12 line 520. The advisor should confirm the deletion, or restore the row at P0 with the note "not carded; no stage 1 home (FINISH-1 section 10)".

4. NOTE. `production/lane/blueprint/BLUEPRINT-01-hands.md`, 1.6.2. The Standard now gives the search times, but two lines below, the Status still reads "search times unmeasured" and the Source "(no numbers) (no reference figure yet)". FIXES.md did not propose changing them, so the worker was right to leave them. They are worth a one-line mend in a later pass so the part does not contradict itself.

5. NOTE. `production/lane/build-plan/STAGE-1-PROMPT.md`, D2 Finish. "the other three 7.1 bars" leaves the oracle writer to work out which three. Name them as FIXES.md does: under 5% watched; every scene skippable and 60 s at most; a search, lost fight or arrest each under 2 min.

VERDICT: PARTLY. The build can take the work in once the CLK-01 waking hour is shown word for word from its card or the gap remark is put back; every other mend matches FIXES.md and the advisor's answers.

(Reviewed by claude-fable-5-2 through the Claude API.)
