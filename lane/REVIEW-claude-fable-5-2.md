Earlier MUST points (EARLIER-CHECK-1):
- MUST 1 (false worth-a-look count): fixed. `J31-sweep.md` line 3 and `lane/REPORT.md` line 6 now say 5 steps (C1, C1b, C2b, C4, C7b). That matches the sweep now that C8-2 is likely; the 6 sure, 16 likely, 5 worth a look also count true.
- MUST 2 (overstated path check): fixed as far as the diff can show. The sweep's claim is now limited to paths named as earlier work plus the entries' paths, and every "Earlier work" line carries full paths. The 71 unique entry paths count true (72 listed, `src/money.js` twice). The `git cat-file` runs cannot be re-run from the diff.

Findings (no MUST):

1. NOTE: `J31-entries.json`, C1-AMBIENT-RULES `what` says the walk simulator "catches 62 seeded faults". Sweep finding C1-1 says `check_lines.py` catches the 62 and `walk_sim.py` only plays the thirty-minute walk. Fix: reword to "a checker that catches 62 of 62 seeded faults and a 30-minute walk simulator".

2. NOTE: `J31-entries.json`, C8-ECONOMY-RUN lists `economy_run.py`, which finding C8-1 says still carries the old 80p plus 1.10 a mile constants. The warning is in the sweep but not in the entry, and the entry is what goes into EARLIER-WORK.json. Fix: add to `what` "economy_run.py's tariff constants are old; the pass 4b figures hold the ruling".

3. NOTE: `J31-sweep.md`, C8-1 contradicts itself on its face. "Must make" has `data/fares.json` rules.pay "changed to the ruling", while "Holds" and "Add to block" say `data/fares.json` already holds the ruling and the tariff should be taken from it. Fix: say which part of `data/fares.json` is already right (the tariff) and which part C8 changes (rules.pay).

4. NOTE: `J31-entries.json`, C7-TRAFFIC-MODEL lists only goldens G1 and G8, while C7b-1 tells the block to port or match all eight. Fix: add G2 to G7, or the directory `tools/lane/traffic/goldens`, after the same `git cat-file -e` check.

5. NOTE: `J31-entries.json`, ids C7-TRAFFIC-MODEL, C7-QR-TRAFFIC and C7-TRAFFIC-CORE serve only C7b, and C7 is a different step. Fix: rename them C7B-..., as C1B- was done for C1b.

6. NOTE: C7-QR-TRAFFIC repeats the two files that C7b-2 says are already in EARLIER-WORK.json under QR-CHASE. At merge the advisor should choose between adding C7b to QR-CHASE's `serves` and taking the new id, so one work does not sit under two ids.

7. NOTE: `J31-sweep.md`, C7b-1 "Named by the block?" says nothing names "the model, the goldens or the README". No README is among the listed paths. Fix: write "the reference model note" (`production/lane/TRAFFIC-STAGE1-REFERENCE-MODEL-2026-11-18.md`) or name the README path.

8. NOTE: `J31-sweep.md`, C8-2 "Add to block" says to extend both `src/game/fares.js` and `src/fares.js`. "Holds" describes the second as the prototype cab's copy. Fix: say which is the live one to extend, so the block does not keep two fares modules growing. Also, `src/money.js` is listed as earlier work here but "Holds" never says what it gives C8; add a clause or drop it from C8-FARES-CODE.

9. NOTE: `J31-sweep.md`, C1b-2 "Add to block" gives "a per-person scale of about 5 percent", a figure that "Holds" does not give. Fix: put the figure in "Holds" if `crowd.md` gives it, or drop it.

10. NOTE: the through-wall sound is worded three ways: "through a window" (C2b-1), "through glass" (C8b-2) and "through a wall" (the summary and the SOUND-CLOUD-WEEK entry). Fix: use the manifest's own word throughout.

11. NOTE: `J31-sweep.md`, findings C1-3, C1b-4, C2b-3 and C7b-4 do not quote the Reads line as the brief's finding format asks. It is quoted elsewhere in each section, so a "Reads line as above" would do.

VERDICT: PASS. Both earlier MUST points are mended and nothing new blocks, so the advisor can take the sweep and entries in, best with notes 1 to 4 applied at the merge.

(Reviewed by claude-fable-5-2 through the Claude API.)
