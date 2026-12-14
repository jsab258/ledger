**Earlier MUST points**
- Check 1, MUST 1 (C15 branch 6 "at C32 or at C34"): fixed. The C15 `Proves` line and the N05 note both say C32, and the S09 row carries the branch 6 note.
- Check 1, MUST 2 and Check 2, MUST 1 (the trailing clause on the C22 Sweep line): fixed. The line now ends "it is proved at C34. R20's typed path is proved here, in the Finish above."
- Check 2, MUST 2 (REPORT and HANDOFF claim about the Sweep line): fixed. Both now match the diff.

**Findings**

1. NOTE. COVERAGE-1.csv, 3.4.2 row. `built_in_step`, `oracle_folder` and `check_id` now say C22, as Check 1's NOTE 4 asked. But `proved_by` is still S07 and the driver is still test/drivers/S07/, and S07 is not built or proved until C23. A C22 oracle therefore names a story that cannot yet be played. Fix: the advisor should rule on one of two options:
   - prove 3.4.2 at C22 through N02 (driver test/drivers/N02/, check id C22:N02:3.4.2); or
   - keep the S07 proof at C23 and say so in the row's notes.

2. NOTE. COVERAGE-1.csv, S09 row notes. "N05 branch 6 is proved at C32 (the missed meeting) here" says both "at C32" and "here". Fix: write "N05 branch 6 (the missed meeting) is proved here, where Sheila's message is built (3.5.8)."

3. NOTE. COVERAGE-1.csv, N05 row notes. "branch 6 is proved at C32" now sits between C15 and C20, so the branches no longer run in step order. Fix: move that clause after "branch 3 (the fight lost) at C25".

4. NOTE. COVERAGE-1.csv, new `3.6.6-suggested-lines` row. It is a kind "added after STAGES" row but sits among the N rows. The other rows of that kind are grouped near the SND and data/verbs.json rows. Fix: move it into that group, unless cover_check needs it where it is.

5. NOTE. lane/REPORT.md, "Notes on text and limits", C15 bullet. It says the wording was written as "N05's whole story". That phrase no longer appears anywhere in the diff, because fix round 1 removed the C34 option. Fix: cut "and 'N05's whole story'" from the bullet.

6. NOTE. lane/REPORT.md, C22 item 2 table row. It says the sweep is proved at C34 "with R20's typed path alongside". The Sweep line itself says R20's typed path is proved at C22. Fix: reword the row to "the full core-verb pad sweep is proved at C34; R20's typed path is proved at C22."

7. NOTE. These are advisor actions carried over from Check 1, NOTEs 3 and 8, and are not worker faults:
   - Append the sweep sentence to C34's Finish at line 623. Until then, the 50 verb rows and the C22 Sweep line point to a step that does not carry the sweep, and the cut "; N02 by pad" means no hidden check family covers it.
   - Copy the blueprint envelope_landing.json and ledger-texts.json to the root data/ before C16 opens.

VERDICT: PASS. No MUST finding remains, so the build can take the branch in, provided the advisor makes the C34 sweep addition and syncs the root data files.

(Reviewed by claude-opus-5-5 through the Claude API.)
