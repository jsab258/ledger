1. Earlier MUSTs. Both are now fixed. The C15 `Proves` line, the N05 row and the S09 row all put branch 6 at C32. The C22 "Sweep" line ends at "it is proved at C34. R20's typed path is proved here, in the Finish above." The REPORT and HANDOFF wording now matches the diff.

2. MUST. `COVERAGE-1.csv`, the `3.4.2` row. After the worker's change it reads `built_in_step` C22, `oracle_folder` test/oracles/C22/, `check_id` C22:S07:3.4.2, but `proved_by` is still S07 and the driver is still test/drivers/S07/. S07 is not built until C23, so a C22 oracle that drives S07 cannot run at C22. The other rows pair the oracle folder with a driver for a story that exists at that step (verb:vault is C16 with driver S05). Fix: set `proved_by` and the driver to N02, whose step 5 is where 3.4.2 first plays. Alternatively keep S07 and move the oracle folder and check id back to C23, with a note that C22's N02 step 5 only uses the rule.

3. NOTE. `STAGE-1-PROMPT.md`, C15 Finish (not in the diff). It still says "each failure costs something said in words and opens a person, a route or a lead". It also still has the clumsy-bot requirement from N05, which includes branch 6. Branch 6 is now proved at C32, so C15 cannot meet "each failure" as written. Fix: write "each failure proved here (branches 1 and 2)". This is a one-clause change inside the C15 block.

4. NOTE. The sweep and the root data files are still the advisor's to finish, as in the earlier checks.
   - The 50 verb rows and the C22 block say the pad sweep is "proved at C34", but C34's Finish does not carry it. The advisor must append the sentence at line 623.
   - Root `data/jobs/envelope_landing.json` and `data/ledger-texts.json` still carry the 2000-pence cut. C16 `Reads` names the root job file. Copy the blueprint versions across before C16 opens.

5. NOTE. `STAGE-1-PROMPT.md`, C18 and C23 Finish lines. They quote line numbers of other files (`data/places.json` lines 2049 to 2072, G08 line 98, B.8 line 434, M5-15 line 287). These will drift, as the CSV pointers did. They follow FIXES word for word, so this is optional. If wanted, cite ids instead (phone_landing, 960 418, G08, B.8).

VERDICT: PARTLY. One CSV row needs a one-line fix (finding 2); after that the build can take the work in, with the advisor adding the C34 sweep sentence and syncing the root data files.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
