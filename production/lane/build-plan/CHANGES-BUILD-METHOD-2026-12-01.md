# Changes to BUILD-METHOD.md after its fresh review

Revision of 1 December 2026, answering REVIEW-BUILD-METHOD.md (FAIL: 10 must-fixes, 21 should-fixes, 10 nits). Every point is taken; none is refused. Where a fix differs from the review's wording, the line says how and why. Everything the review confirmed (the counts against STAGES.csv, the five labs, the 15 stories, the gate positions, the sixteen failures and their sources, the test door, the hidden-check options, the fix-round limits, the 18-of-20 guard, the bots as PC work) is kept. Section 4 is 3,488 words.

Three of the owner's set-up facts, which the review did not have, reshaped M1, M2, M3 and S16: a cloud job cannot start another job or restart itself; one recurring scheduled task can run with no taps; cloud sessions cannot read the usage page. The method's unattended running is therefore built around one hourly heartbeat task (4.6) that acts as conductor, as gate checker or exits.

## Must-fixes

- M1, stale or missing allowance readings: taken, changed (4.6 "Allowance"; phase 0 item 8; section 6 F16 row; section 1 item 5). The projection is the newest reading plus job hours since it times the larger of 11 points an hour and the measured rate; no step starts with no reading since the reset, a reading over 24 hours old, or too little headroom for the whole next step. Changed from the review because the builder cannot be stopped mid-step on a reading, so headroom is checked before each step and the builder works to a time budget.
- M2, unattended running: taken, changed (4.6 "The heartbeat" and "The unattended dry run"; phase 0 item 9). One hourly heartbeat replaces both the review's recurring gate and the Monday resume task; nothing fires anything else and nothing needs a tap at night. The separate hourly checker task is deleted. Publishing that still asks for approval falls back to a daytime advisor job without stopping the build.
- M3, waiting for gates: taken, changed (4.5 "Gates"; 4.7). The build waits; the conductor marks the gate pending and stops, and the next heartbeat run is the gate checker, so there is never a second cloud job and no job fires another (the review's chained firing is refused in this set-up). A gate run that fails twice or is not done in 8 hours is marked "not run" and joins the next gate. Gate cost is outside the builder's 100 shares.
- M4, no cap on retries: taken (4.5 "Attempts"): two builder attempts per step and per finding from a helper, gate or replay, then set aside, or "blocked" with a row to his page if a later step depends on it.
- M5, position guard on screen only: taken, widened (4.5 invariants; A1 row; phase 0 item 7; section 3 F5; section 6 F5). It covers every person, seen or not, and allows travel along the street graph at the person's own walking, running or driving speed, so the crowd's unseen walking is not a false fault. Proved on the four 20 November cases.
- M6, steps building on later systems: taken (section 5 table). The Ledger's four pages, the act menu for S01's acts, R20 and the pad route into talk move to C1b; the claim check to C4a; C5 and C7 read as the review worded them. The ordering check (order_check.py) is in 4.1, phase 0 and 4.11. C1 is now 10% across C1a and C1b.
- M7, coverage blind to work after 30 November: taken (4.3, the "added after STAGES" lines and the cover_check rule against the chapters and data/verbs.json; phase 0 item 2 requires 13c ticked).
- M8, design pasted into the prompt: taken (section 5: heading 6 is ids and binding rulings only, 120 words; the procedure headings are named so the "only" clause can be checked; the table's Builds cells become ids in the prompt). The method's own draft table keeps short descriptions so a reader can follow it.
- M9, no regression replay: taken, changed (4.5 chain replay; 4.7; A4b row). At every step the saves its story starts from are re-made by replaying every story on the path to it from New game (in stage 1 that is most of the chain), and at every gate all stories run twice. It is priced as wall time, since the replay runs by script, not as builder shares. TECH-PLAN 4's converter test is in A4b's finish test.
- M10, sources not read in full: taken as the owner directed (2.2 marks S1, S2, S12, S13, S14 and S15 "to be read whole by the advisor before item 14"; 2.3 marks every finding resting on them "condensed", and the method's conclusions that rest on them carry the same mark; phase 0 item 3; section 1 item 9). The unconfirmed METR 80% line is deleted (2.4). Section 7 asks him only if the advisor cannot read one whole.

## Should-fixes

- S1, steps over four hours: taken, extended. A4, C1 and C4 split as the review proposed, and C9 (N03, S08) and C11 (S09 by hour, S09's deeds) split too. No step is above 5%, which is 3.6 hours at the top of the band. Shares still sum to 100 (A 21, B 12, C 60, D 7).
- S2, browsers: taken (4.8 one browser for any deciding run; 4.5 the helper plays only while no other browser runs; skeleton heading 2).
- S3, frozen tests: taken (4.4 point 3: git ancestry of the "tests red" commit and `git diff` against it, run by the conductor; no force-push; STATE.json holds commit ids, not hashes).
- S4, second route: taken (4.5: the conductor picks it by seed from the fixed menu).
- S5, hidden-check repository: taken, with the owner named as the person who creates it, as directed (phase 0 item 4; 4.4 option 2: twins written at each gate from the prose alone, fresh ones at later gates; section 1 item 6; section 7).
- S6, invariants undefined: taken (4.5: money changes only by recorded flows with source deeds, every Ledger line traces to a deed Frank saw, heard or was told; 4.4: the door lint is an allow-list).
- S7, guards late: taken (4.5: the cheap scans, including no gun in the town outside the range, run at every step).
- S8, prove the new checks: taken (phase 0 item 7).
- S9, talk with no live voice: taken (4.4 "Talk in the cloud": no model call from the cloud, the written path with the smallest reading as a decision line, live talk judged on his PC).
- S10, cost prior: taken (4.7; section 1 item 2; no answer means option A, in 4.7 and section 7).
- S11, the must-carry list: taken (skeleton headings 2 and 7; 4.5 records what already fails before each gate).
- S12, wrong attribution: taken (section 1 item 1).
- S13, lab drills: taken (B1 and B3 rows; each drill is a coverage line under 4.3).
- S14, owed data timing: taken (phase 0 item 1, before item 14 writes the prompt).
- S15, finish pictures: taken (D2 row, also in FINISH-1.md; skeleton heading 9).
- S16, two conductors: taken, changed (4.6: the 30-minute stamp plus a claim by push, so git acts as the lock even when two runs start together).
- S17, the A1 trial: taken (A1 row: the conductor gets the builder's result in its own turn, the builder run in the foreground, and an ended session resumes from PROGRESS.md with no lost commits; 4.2).
- S18, the screen log: taken (A2 row and its contract tests).
- S19, documents counted as data files: taken (4.3; homes in the section 5 rows A3, B3, C1b and C5). There are six such rows, not five.
- S20, story order: taken by stating it (4.1: N02 follows N01 and S06 on purpose; all start from "S05 home" and N02 then meets more acts).
- S21, counted items: taken (4.5: "twice and off the path" applies to story checks and twins; items 3, 6 and 8 apply as written in FINISH-1.md).

## Nits

- Nit 1, "any step's shares": taken (4.3 now reads "the steps' shares do not sum to 100").
- Nit 2, draft split not reproducible: taken (4.3 gives both counts, names the classing rule, rows naming a story go to their story, and has item 14 commit the script).
- Nit 3, RECIPE chapter 0b: taken (header: no 0b exists; RECIPE.md section 0 and RECIPE-2026-11-26 section 0 were read in its place).
- Nit 4, F6 evidence: taken (section 3: ONE-SHOT-LOG 15:18 for S01, 15:43 for S02, 21:40 for S05).
- Nit 5, 21 or 22 candidate rules: taken (4.3 follows STAGES.csv's 22 and says so).
- Nit 6, stale TECH-PLAN lines: taken (4.9 and skeleton heading 3: 60 seconds and "Tom" read as 120 seconds and Frank, with no decision line needed).
- Nit 7, 85% against 90%: taken (4.6 says 85% is deliberately lower, for the readings' lag and his other projects).
- Nit 8, branch name: taken (`stage-1-build`, 4.6).
- Nit 9, phase A's share: taken (4.1: the foundation records are built in phase A and the light rules in the C step that first meets each).
- Nit 10, test hashes: taken (4.6: STATE.json holds each step's "tests red" commit).
