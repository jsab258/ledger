1. **MUST.** `STAGE-1-PROMPT.md`, C22 "Sweep" line (earlier check MUST 2: only partly fixed). The line now reads "the full core-verb pad sweep is not proved here; it is proved at C34; every core verb once by pad alone, sums and third persons included (the full sweep, R20's typed path alongside)." The trailing clause after the second semicolon still stands as its own clause in the C22 block, so a C22 builder can read it as a C22 requirement. REPORT.md's fix-round table and HANDOFF.md say the line "now reads" the asked text, which it does not in full. Fix: rewrite the line as "Sweep (C22 item 2, advisor's answer): the full core-verb pad sweep (every core verb once by pad alone, sums and third persons included, R20's typed path alongside) is not proved here; it is proved at C34." Then correct the REPORT.md row to quote the line as written.

2. **Earlier check MUST 1 is fixed.**
   - C15 `Proves` names C32 only.
   - The N05 note names C32 only.
   - The S09 row carries the branch 6 note.

3. **NOTE.** `COVERAGE-1.csv`, 3.4.2 row. The oracle folder and check id now follow C22, but `proved_by` and `driver` still name S07 (test/drivers/S07/). S07 is not built until C23, so no S07 driver can run a C22 oracle. N02 step 5 is what plays the parcel at C22. Fix: set `proved_by` to N02, `driver` to test/drivers/N02/ and `check_id` to C22:N02:3.4.2, or have the advisor rule on it. This follows from the earlier NOTE 4, so it is not a worker fault.

4. **NOTE.** `COVERAGE-1.csv`, N05 note. The branch list now runs C13, C14, C15, C32, C20, C25, C34, which is out of step order. Fix: move "branch 6 is proved at C32 (the missed meeting)" after "branch 3 (the fight lost) at C25".

5. **NOTE.** `COVERAGE-1.csv`, S09 row note. "is proved at C32 (the missed meeting) here" says the step twice. Fix: "N05 branch 6 (the missed meeting) is proved here at C32, where Sheila's message is built (3.5.8)."

6. **NOTE.** `STAGE-1-PROMPT.md` C15 says branch 6 is proved at C32, but C32's `Proves` line does not name it. The brief bars the worker from touching C32's `Proves`. Fix: the advisor adds "N05 branch 6 (the missed meeting)" to C32's `Proves` when taking the branch in. This sits alongside earlier NOTE 3 (C34 Finish sweep sentence) and NOTE 8 (copy the root data/jobs/envelope_landing.json and data/ledger-texts.json), which are still open for the advisor.

7. **NOTE.** data/lines/story.json line 1936 still describes N05 failure 4 as "the wash pushed twice and not put through". The amended NEW-STORIES line 124 now allows "refused or put through". The file is outside this brief's paths. Fix: the advisor or the story lane brings that line into step with 2.7.3.

VERDICT: PARTLY. One short fix round on the C22 Sweep wording and its report line is needed, and after it the build can take the work in, with the advisor's C32, C34 and root-data follow-ups.

(Reviewed by claude-opus-5-5 through the Claude API.)
