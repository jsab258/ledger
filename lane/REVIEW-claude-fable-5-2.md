1. MUST. `J31-sweep.md` line 3 ("worth a look in 10") and `lane/REPORT.md` line 6 ("all also have worth-a-look findings") are false. Only six steps have a worth-a-look finding (C1, C1b, C2b, C4, C7b, C8); C2, C2c, C3 and C8b have none. Change both lines to "worth a look in 6" and name the six steps.

2. MUST. `J31-sweep.md` line 3 says "Every path below exists in HEAD and was checked", but the hand-off and `TASKS.md` count 67 path checks, which is exactly the 67 paths in `J31-entries.json`. The sweep names at least 22 further paths in the six worth-a-look findings (C1-3, C1b-4, C2b-3, C4-3, C7b-4, C8-2). It names more in the "Named by" and "Add to block" lines, for example `data/rooms.json`, `data/lines/shared-street.json`, `src/talk_lines.js` and `src/talk.js`. Run `git cat-file -e HEAD:<path>` on every one of these, correct any that fail, and state the true count; or narrow the sentence to "every entry path".

3. MUST. `J31-entries.json`, entry LEDGER-GAME-CODE, has `"serves": ["C4", "C8"]`. No sure or likely C8 finding names any of its paths. Only the worth-a-look C8-2 names `src/money.js`, and the brief keeps worth-a-look findings out of the entries. Once merged, this would make the C8 block answer for the Ledger screen files. Take "C8" out of `serves`, or write a likely C8 finding that justifies it.

4. MUST. `J31-entries.json`, entry C1-AMBIENT-RULES, says in `what` "a 30-minute walk simulator that catches 62 seeded faults". The sweep's C1-1 gives the 62 of 62 seeded faults to `check_lines.py` and says `walk_sim.py` only plays the walk. Check `production/cloud-week/lines/NOTES.md` and reword the entry to match, for example "a checker that catches 62 of 62 seeded faults and a 30-minute walk simulator".

5. NOTE. `J31-entries.json`: C7-TRAFFIC-MODEL, C7-QR-TRAFFIC and C7-TRAFFIC-CORE serve only C7b, but their prefix reads as step C7, which is a separate step. Rename them C7B-..., as was done for C1B-.

6. NOTE. `J31-entries.json`, C7-QR-TRAFFIC: the sweep's C7b-2 says these two files are already listed under QR-CHASE. Say so in the entry's `what`, so the advisor can choose between adding C7b to QR-CHASE's serves and keeping a second id for the same files.

7. NOTE. `J31-sweep.md`, C4-2 is rated likely and given an entry, though its own text says the files are in the game and visible to the builder. The same kind of finding is rated worth a look in C1b-4, C2b-3 and C8-2. Rate them alike, or say in C4-2 why the Ledger case differs.

8. NOTE. `J31-entries.json`, C8-ECONOMY-RUN: `what` lists the "fare tariff" with `economy_run.py` first, but the sweep's C8-1 warns that this file still carries the old 80p plus 1.10 a mile constants. Put the warning in `what`: tariff from `data/fares.json` and pass 4b, not from `economy_run.py`.

9. NOTE. `J31-entries.json`, C7-TRAFFIC-MODEL: `where` lists two of the eight golden files. List all eight or the `tools/lane/traffic/goldens` directory.

10. NOTE. `J31-sweep.md`, C7b-1:
    - "the README" in the "Named by" line matches no path listed; name the file or drop it.
    - "before regenerating goldens" tells the builder to change the behaviour of record. Reword it as a question for the advisor.

11. NOTE. `J31-sweep.md`, C1-3, C1b-4, C2b-3 and C7b-4 do not quote the block's Reads line, which the brief asks of every finding. Add the quote. Several Holds paragraphs (C1-2, C7b-1, C8-1) also run well past the brief's two lines.

12. NOTE. The sound build's voices loop is described three ways: "through a wall" (entry SOUND-CLOUD-WEEK and summary line 3), "through a window" (C2b-1, C2c-1) and "through glass" (C8b-2). Use the wording of `production/cloud-week/sound/NOTES.md` throughout, since C2b's must-make is a television through walls.

13. NOTE. `J31-sweep.md`, C2b-2: the must-make includes "the voice bed dropping at least 6 dB during a line (5.5.7)". The Holds for `Acoustics.cs` shows nothing on ducking, and 5.5.7 appears in the Reads lines quoted for C2c and C8b, not C2b. Check the step in `COVERAGE-1.csv` and drop the clause if `Acoustics.cs` does not serve it.

14. NOTE. `J31-sweep.md`, C1b-2: "a per-person scale of about 5 percent" in the "Add to block" line has no support in the Holds text. Cite where `crowd.md` gives the figure, or drop the number.

15. NOTE. `J31-sweep.md`, C3-1 is rated sure while its own text says the town router "classifies verbs, not talk acts". Likely fits better.

16. NOTE. Two counts are out of step with the rest:
    - `TASKS.md` task 5 counts "1 worth a look" for C2c and C3; the sweep has none there.
    - `lane/REPORT.md` says "19 of 20 also on disk" where the hand-off says 66 of 67 files. Give the count in files.

VERDICT: PARTLY. The sweep and entries are usable, but the build should not take them in until the two false claims (worth-a-look count, path checks) and the two entry faults (LEDGER-GAME-CODE serving C8, the C1-AMBIENT-RULES fact) are mended in a short fix round.

(Reviewed by claude-fable-5-2 through the Claude API.)
