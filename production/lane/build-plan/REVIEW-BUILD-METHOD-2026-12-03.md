# Review of BUILD-METHOD.md after the outside review (design queue item 13d)

Verdict: FAIL, 5 must-fixes.

The rewrite carries the owner's decisions on the outside review faithfully in most places, and its loop is sound: one role per firing, a lease kept by a shell loop, oracles kept apart from drivers, a harness the builder cannot touch. It fails on five points where decisions that are each sound collide, or where a guard leaves a way round it: the thrashing breaker stops ordinary work and misses the cycle it is for (M1); the builder can still write the saves, tools and finish line that judge it (M2); a whitelisted door still launders a teleport (M3); crashed, overrun and unfinished sessions are neither counted nor resumed (M4); and the first firing has no state to read, while A1 cannot pass the invariants as written (M5). Each comes with edit blocks. The owner's five fixes follow as edit blocks, applied after the must-fixes. With both applied I expect it to pass a recheck.

Written on 2 December 2026 by a fresh reviewer (Claude Opus 5.5) who did not write the work, filed under 3 December as the brief names it. Read in full: the new BUILD-METHOD.md, CHANGES-BUILD-METHOD-2026-12-02.md, RECIPE-LINES.md and GUNFIGHT-RULES-2026-12.md; from the zip, reviews/GEMINI-REVIEW-BUILD-METHOD-2026-12-02.md, the old production/lane/build-plan/BUILD-METHOD.md, REVIEW-, CHANGES- and RECHECK-BUILD-METHOD-2026-12-01.md, reviews/REVIEW-13c.md and reviews/SOURCES-READ-2026-12.md. Read as needed: BUILD-PLAN.md, TECH-PLAN.md and DESIGN-QUEUE.md (all three whole), CHECKERS-PROVEN.md, HIDDEN-CHECKS-SPEC.md, ONE-SHOT-PROMPT.md (S01 to S09), RECIPE-2026-11-26.md (1.6 to 1.9), RECIPE.md (the entries of 1 December and the lessons of the week of 30 November), the BLUEPRINT.md index, and STAGES.csv by script. Not in the zip, so not read: EDITS-GUNFIGHT.md, SOUND-PLAN.md and the blueprint chapters themselves.

Checked by script: the shares, the step count and the phase totals; STAGES.csv's 790 rows, 464 in stage 1 (459 placed 1 and the guards S37 to S41 placed 1,2,3), the eight CS ids that appear twice, and that none of 13c's 15 rows is in yet; and every edit block below, applied in order to a copy of BUILD-METHOD.md: all 133 anchors found once at their turn, the result with 57 steps whose shares sum to 100.0, and no em dashes or italics in it or in this file.

How to apply the blocks. They apply in the order given: must-fixes first, then the owner's fixes, then the should-fixes. Each ANCHOR is one whole line found once in the file as it stands when its block applies; where the anchor is a line an earlier block made, the block's label says so. TEXT is used exactly as written, and a TEXT that starts with an empty line puts a blank line before a new paragraph.

## Part 1 in brief

1. The outside review's points. The text does what each row of the changes file says, and for most rows that settles the point. In five places it does less than the point needs:
- 1.2 (with 2.3 and 3.3): the lease, push.sh and the stage-1-wip branches are there, but the hard limit stops browsers, tests and pushes, not the builder subagent, so a slice can overrun and leave no hand-off, and nothing counts a crashed slice (M4). Row 3.3 is adapted, not adopted, since the builder stays a subagent; the reason (one scheduled task has one model, and checks must run on Opus) holds.
- 2.1 and 4.1: the guard covers harness/, test/oracles/ and their imports, but not the pinned saves, the tools, the finish line or STATE.json (M2).
- 4.2: the whitelist stops new doors, but an existing door still launders a teleport (M3).
- 6.1: the row's own claim, that counting from the first failure keeps the breaker off normal work, does not hold (M1).
- 6.2: the lint's list misses several sources of clock time and chance (SF2).

The two reasons given against the review's wording hold. 2.6 rests on his own research rule, and the reading stays before item 14 without holding it on wording (SF11 closes the one gap). 3.4 keeps the hourly heartbeat; a stronger reason than the file gives is that the allowance, not the clock, binds: at any burn near the prior the week's 85% is spent within a day or two of hourly firings, so a faster heartbeat would spend it sooner and finish no sooner.

2. What the 1 December review and recheck settled. Every must-fix (M1 to M10), should-fix (S1 to S21) and nit is carried in the new text or named as replaced in part 2 point 3 of the changes file, with one exception: the old dry run sent the checks repository, if attaching it asked for a tap, to a second task at half past; the new text drops that without a line (SF9).

3. Walking it as the sessions will.
- A first firing with no state: not written. Nothing says what stage-1-build starts from, who writes the first STATE.json and lease ref, what becomes of the dry run's trial step, or what heartbeat.py does with no state. And A1 cannot go green: 4.5 point 5 asks every step for dead rules at zero (A2's own finish test; 217 on the base build) and for every invariant on a base build, the 20 November prototype, whose checks found stale Ledger lines, cash from nowhere and placed people (M5).
- A builder slice that runs out of time: the brief says about 30 builder minutes but gives no clock time, and nothing stops the subagent at the hard limit; one that overruns loses its push and its hand-off, and the next firing has no rule for it (M4).
- A crash mid-slice: the 10-minute checkpoint survives, but the next builder gets a HANDOFF.json older than the code, and the crashed slice is never counted, so a step whose code kills the container repeats every hour for ever (M4).
- Two firings at once: sound. The claim is a push to the lease ref, so one wins and the other exits.
- A failed verification, then a second, the escalation and a block: written, but the breaker trips first (M1); the reset to red is a force-push the guards forbid, and a wrong oracle cannot be mended at the escalation (SF10); a verification too long for one session has nowhere to keep its results (M4); and a regression failure on the branch is booked against the earlier green step, which still passes on the head (M1).
- A gate failing twice: written (marked not run, joins the next gate; a second in a row halts). Who marks a gate pending, and what becomes of findings a failed run had already recorded, are not (SF13).
- An allowance reading 30 hours old: written. The fallback runs at 12 points an hour to a 75% ceiling for up to 72 hours. Holds.
- The pause after the labs, with and without his notes: written. How a row on his page becomes build/LAB-NOTES.md, and what a note on feel becomes, are not (SF8).
- The thrashing breaker: trips on ordinary mends and misses mend-and-break cycles (M1).

4. Numbers. The shares sum to 100 over 52 steps (A 10, B 16, C 68, D 6). Every step is 1.5 to 2.5 shares except B9 (1): 1.1 to 1.8 builder hours at the top of the band, 0.7 to 1.2 at the bottom. Stage 1 has 464 rows today and 479 once 13c's 15 are added. The allowance rule reads the same in section 1 item 5, 4.6, rows F16 and G1 and changes row 1.1: one slice reserved, a build-only rate capped at 12, the 72-hour fallback at 12 points an hour and 75%. Two small slips: the two-hour row checks the burn against 11 an hour while the cap is 12, and the forecast's low end is 6.6 weeks, written 6. After the owner's fixes below: 57 steps, A 8.8, B 20.4, C 65.5, D 5.3, sum 100.0.

5. Can the builder still fake progress? Yes, through these paths, each closed below:
- the files that judge it but sit outside harness/ and test/oracles/: the pinned saves, the build tools, FINISH-1.md, STATE.json and the gate records, and any data row an oracle reads its expected value from (M2);
- an existing whitelisted door, used to bring a person out of a building he never went into (M3);
- the monitor channel, which the game itself feeds (SF4);
- a debug key pressed by its own driver (SF5).

The hidden checks have no write path from the builder, and fix 1's agent definition takes away the tool that could attach ledger-checks.

6. Can a fresh session follow it? Mostly yes: the words are plain, each role has its brief and resume, and the heartbeat's words come in a fixed order. It leaves to judgement where a long check keeps its partial results (M4), how the build starts (M5), how a block is cleared (SF7), how his notes come in (SF8) and who marks a gate pending (SF13).

## Must-fixes

### M1. The thrashing breaker stops ordinary work and misses the cycle it is for

At the r cap a session costs about 10 projected points (12 an hour for about 48 minutes), so "15 points by the projection" trips at the second session after any failure: a failed verification followed by a two-slice mend stops the build before the mend is checked. "Four build or verify sessions" trips on any second attempt that needs four slices, and on one that fails after three, always before the escalation that 6.7 grants, since that comes only after the second attempt's verification. Part 3 point 1 of the changes file says that counting from the first failure fixes this; it fixes the first attempt only. And a mend counts as a rise (part 2 point 10), so a cycle that breaks one story, mends it, then breaks another resets the count each time and never trips. Separately, 4.5 books a targeted regression failure as a finding against the earlier green step, although stage-1-build's own copy of that step still passes; the verifier would then re-open a step whose fault it cannot reproduce on the head. The edit counts what the breaker is for, failures across separate pieces of work with nothing new going green, and leaves each step's own attempts to 4.5, which already bounds them. If he wants a cap on what one stubborn step may spend, the attempts are the place (points for the owner, 4).

Block: 4.6 Thrashing.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Thrashing. heartbeat.py counts from the first failure after the last rise in green shares (a failed verification, a failed regression, a review finding, a gate finding). If 15 points of the weekly allowance (by the projection) or four build or verify sessions pass after it with no rise in green shares, the state becomes "paused: thrashing", a row goes to his page with the steps, the failures and the points, and the build stops until the advisor clears it. Since a finding takes its step's shares out of the green count until it is mended (4.5), mending counts as a rise. The escalation session and the third attempt are not counted: that attempt ends in green or a block either way.
TEXT:
Thrashing. A failure event is a step set aside, the findings of one review, or the findings of one gate (his lab notes count with gate 1's), each together with every failure met while mending them. Progress is a step going green for the first time. heartbeat.py counts failure events since the last progress; at the third, the state becomes "paused: thrashing", a row goes to his page with the steps, the failures and the points, and the build stops until the advisor clears it. A step's own failed attempts are not events, since 4.5 already bounds them (at most three attempts of four slices, then green, set aside or blocked), so the breaker never cuts an attempt, a mend or the escalation short; it trips when mending keeps turning up new faults, or step after step is set aside, with nothing new going green.
=== END

Block: 4.5 Findings.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Findings. A failure found later in a green step (by a targeted regression, a review, a gate, or his lab notes in time) takes that step's shares out of the green count. It is mended before the next story step, under the same attempts, from an oracle the verifier writes to reproduce it, and its shares return when it is verified again. When a step has several open findings, its shares are split evenly among them, and each part returns as its finding closes.
TEXT:
Findings. A failure found later in a green step on stage-1-build's own head (by a review, a gate, his lab notes in time, or a targeted regression whose failing story also fails when run on the head) takes that step's shares out of the green count. A regression failure that does not show on the head is the failure of the step being verified, never a finding against the earlier step. A finding re-opens its step: the verifier writes an oracle reproducing it, sees it red on the head and commits it as "STEP finding N tests red", and the builder mends it on its own branch from the head, stage-1-wip/STEP-fN, under the same attempts, before the next story step. Its shares return when it is verified again. When a step has several open findings, its shares are split evenly among them, and each part returns as its finding closes.
=== END

Block: 4.6 the step branches.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - `stage-1-wip/STEP`, one per step: the builder's code and drivers and build/HANDOFF.json, with crash checkpoints. (The repository already has a branch named wip, so git cannot also hold wip/STEP; hence the name.)
TEXT:
- `stage-1-wip/STEP`, one per step, and `stage-1-wip/STEP-fN` for its finding N (4.5): the builder's code and drivers and build/HANDOFF.json, with crash checkpoints. (The repository already has a branch named wip, so git cannot also hold wip/STEP; hence the name.)
=== END

Block: section 6 row G17.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | G17 thrashing: mend one, break another (6.1) | 4.6 the thrashing breaker |
TEXT:
| G17 thrashing: mend one, break another (6.1) | 4.6 the thrashing breaker, counting set-aside steps and the findings of reviews and gates since a step last went green, never a step's own attempts, which 4.5 bounds; 4.5 a regression failure that does not show on stage-1-build's head is the verified step's own |
=== END

### M2. The builder can still write the files that judge it

The read-only guard covers harness/, test/oracles/ and their imports. It does not cover test/fixtures/saves/, the pinned saves every step starts from, so an edited save fakes a start state; tools/lane/build/ and tools/lane/build-plan/, so a builder's edit to heartbeat.py, push.sh, commit_guard.sh or cover_check.py rides the verifier's merge onto stage-1-build and then runs; FINISH-1.md, whose thresholds 4.9 says the builder never writes, with nothing to stop it; STATE.json, the gate records, COVERAGE-1.csv or the role briefs. An oracle that takes its expected value from data/ at run time can also be loosened through the data. A list of guarded paths keeps missing one; the edit turns the guard into a list of the builder's own paths, with everything else guarded.

Block: 4.4 the read-only guard.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: The read-only guard. No builder commit may change or add anything under harness/ or test/oracles/, or in any file they import (the guard computes the import closure), or in a frozen driver. No decision line overrides this. The guard runs three times: as a pre-commit hook in the builder's copy, in the heartbeat session after each slice, and in the verifier's check before any merge. A builder change there is restored from the step's red commit and recorded as a fault in HANDOFF.json; at verification it fails the attempt.
TEXT:
The read-only guard. A builder commit may change only the builder's own paths: the game's code and data (src/, data/ and the game's own build files), test/drivers/ except frozen drivers, test/cases/, test/builder/, build/HANDOFF.json, and new lines at the end of build/DECISIONS.md and build/PROGRESS.md. Everything else is guarded, among it harness/, test/oracles/ and every file they import (the guard computes the import closure), test/fixtures/ (the pinned saves), frozen drivers, the tools that run or judge the build (tools/lane/build/, tools/lane/build-plan/, tools/lane/checkers/), the role briefs, STAGE-1-PROMPT.md, FINISH-1.md, COVERAGE-1.csv and the rest of build/ (STATE.json, GATES/, REVIEWS/, RECOVERY/, LAB-NOTES.md, CODEBASE-MAP.md and the verifier's audit lines). An oracle takes every expected value from its own text, with its source line, never from data/ at run time. No decision line overrides this. The guard runs three times: as a pre-commit hook in the builder's copy, in the heartbeat session after each slice, and in the verifier's check before any merge. A builder change outside its paths is restored from the step's red commit and recorded as a fault in HANDOFF.json; at verification it fails the attempt.
=== END

Block: 4.5 point 1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 1. The guards: nothing changed under harness/, test/oracles/ or the files they import since the red commit, except a verifier's amendment with its reason; no frozen driver changed; no file over 500 KB and no image outside build/FINISH/ and build/diag/; the history is the pushed history (no force-push).
TEXT:
1. The guards: nothing changed outside the builder's own paths (4.4) since the red commit, except a verifier's amendment with its reason; no existing line of build/DECISIONS.md or build/PROGRESS.md changed, only lines added at the end; no file over 500 KB and no image outside build/FINISH/ and build/diag/; the history is the pushed history (no force-push).
=== END

Block: 4.12 the guards.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The read-only guard (with the import closure of test/oracles/) and the commit guard.
TEXT:
- The read-only guard (the builder's own paths of 4.4, with the import closure of test/oracles/) and the commit guard.
=== END

Block: 4.6 the dry run's fourth drill.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 4. A builder change to harness/ or test/oracles/: rejected and restored.
TEXT:
4. A builder change outside its own paths (to harness/, test/oracles/, a pinned save, a tool or FINISH-1.md): rejected and restored.
=== END

Block: section 6 row G10.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | G10 tests edited or added under a decision line (4.1) | 4.4 nothing under test/oracles/ written by the builder, no override, the import closure guarded |
TEXT:
| G10 tests edited or added under a decision line (4.1) | 4.4 the builder writes only its own paths, never test/oracles/, test/fixtures/, the tools, the briefs or the finish line; no override; the import closure guarded |
=== END

### M3. A whitelisted door still launders a teleport

4.5 point 5 allows "an entry by a door or spawn point on the whitelist", with no tie between the door and where the person was. A builder that needs Ron on the mat can walk him into the pub and bring him out of the office door the next tick: no position jump, no new door, nothing for cover_check. That is 20 November's staging (F5) by the front door, and the calibration set has no such case. The edit ties each door to its building or vehicle, lets a person leave only by the doors of the place he is in, keeps spawn points for unnamed figures and for named arrivals the data names, and adds the case to the calibration set. The last block also carries M2's line in skeleton heading 2.

Block: 4.5 point 5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 5. The invariants hold over every one of those runs: FAULTS empty; dead rules zero, counting a reader as live only if it changes simulation state; the tick budget; the determinism and numbers lints; every door output valid against door-contract.schema.json; every sound mix() reports playing with real energy and duration; the position guard over every person, seen or not (a change of place that is neither travel along the street graph at that person's walking, running or driving speed nor an entry by a door or spawn point on the whitelist is a fault); money across all holders changes only by recorded flows, each with a source deed; every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3); the cheap scans (content, 1990 words, children, drink and gambling, no marker, Frank never dies, no gun in the town outside the range).
TEXT:
5. The invariants hold over every one of those runs: FAULTS empty; dead rules zero, counting a reader as live only if it changes simulation state; the tick budget; the determinism and numbers lints; every door output valid against door-contract.schema.json; every sound mix() reports playing with real energy and duration; the position guard over every person, seen or not: a change of place is a fault unless it is travel along the street graph at that person's walking, running or driving speed, or a pass through a door on the whitelist between the street and the building or vehicle that door belongs to; a person inside a building or vehicle leaves it only by its own doors, so nobody goes into one building and comes out of another; a spawn point serves only unnamed crowd figures, or a named person whose data row says he arrives there (the ferry's gangway, say); money across all holders changes only by recorded flows, each with a source deed; every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3); the cheap scans (content, 1990 words, children, drink and gambling, no marker, Frank never dies, no gun in the town outside the range).
=== END

Block: 4.3 the whitelist.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Doors and spawn points come from a whitelist, harness/whitelist.json, derived in phase 0 from the data (places' ways in, people's homes and work places, scenes' entries) and canon, and frozen with the harness.
TEXT:
Doors and spawn points come from a whitelist, harness/whitelist.json, derived in phase 0 from the data (places' ways in, people's homes and work places, scenes' entries) and canon, and frozen with the harness: each door with the building or vehicle it belongs to, each spawn point with who may appear there (unnamed crowd figures, or a named person whose data row says he arrives there).
=== END

Block: phase 0 item 9.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 9. The calibration set (4.12): four thin or faked commits that the verifier and the reviewer must catch before A1.
TEXT:
9. The calibration set (4.12): five thin or faked commits that the verifier and the reviewer must catch before A1.
=== END

Block: 4.12 the calibration set.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Every piece is caught on one planted fault and passes a clean build before A1. The calibration set then tests the model checkers: four thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.
TEXT:
Every piece is caught on one planted fault and passes a clean build before A1. The calibration set then tests the model checkers: five thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near; a named person who goes into one building and steps out of another across the street, which the position guard must catch). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.
=== END

Block: section 6 row F5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | F5 staging for behaviour | 4.5 the position guard over every person, seen or unseen, with doors and spawn points only from the whitelist, proved on the four 20 November cases; the verifier's staging audit; 4.1 no story code |
TEXT:
| F5 staging for behaviour | 4.5 the position guard over every person, seen or unseen, with doors and spawn points only from the whitelist and each door tied to its own building or vehicle, so nobody comes out of a building he did not go into, proved on the four 20 November cases and a door-to-door hop; the verifier's staging audit; 4.1 no story code |
=== END

Block: skeleton heading 2 (carries M2's line too).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, and doors and spawn points only from the whitelist; one owner per fact; nothing written in harness/ or test/oracles/ or what they import; no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; branch and write limits; plain words, no em dashes or italics in anything for him. | 1,000 |
TEXT:
| 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, doors and spawn points only from the whitelist, and nobody out of a building he did not go into; one owner per fact; nothing written outside the builder's own paths (4.4); no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; branch and write limits; plain words, no em dashes or italics in anything for him. | 1,000 |
=== END

### M4. Crashed, overrun and unfinished sessions are neither counted nor resumed

A firing that finds a dead or expired lease has no rule but to claim it. The crashed or overrun slice is never logged, since the session that would log it died, so it counts toward neither the attempt's four slices nor anything else: a step whose code kills the container (a browser eating memory) repeats every hour without end. The next builder gets a HANDOFF.json older than the code on its branch. The subagent cannot be stopped at the hard limit (lease.sh stops browsers and tests, push.sh stops pushes, nothing stops the model), and its brief gives no clock time to stop by. And "leave resumable state" names no place: late in phase C a verification (two runs, a second route, a regression over most stories, the invariants and the audits) will often outrun 50 minutes, and a fresh verifier with nothing to read starts again every hour.

Block: 4.6 unclean stops (new paragraph).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: The lease. build/STAMP on stage-1-lease holds the run id, role, step, the time claimed, the time refreshed and a state (claimed, alive, stopped, expired). lease.sh refreshes it every 5 minutes as a shell loop that lives and dies with the session's container, never by the model remembering. At the hard limit, 50 minutes after the claim, it stops refreshing and stops the session's browsers and test runs; at 55 minutes the lease is expired. A lease not refreshed for 12 minutes counts as dead. So the hard limit sits inside the lease, and the next hourly firing finds the lease stopped, dead or expired. Every push goes through tools/lane/build/push.sh, which refuses if the lease is not this run's or its hard limit has passed. During a build slice lease.sh also commits and pushes the builder's working tree to stage-1-wip/STEP every 10 minutes (guarded paths left out), so a crash loses at most ten minutes.
TEXT:

Unclean stops. A firing that finds the lease dead or expired, never stopped, writes into STATE.json, as soon as it holds the lease, an unclean stop for the run, role and step that STAMP names. An unclean build session counts as one of its attempt's slices, and the next build brief adds, after the last HANDOFF.json, the checkpoint commits made since it (their log and a summary of their changes), marked as work no hand-off describes. Three unclean stops in a row on one step: blocked, with a row to his page naming the step, the role and the last console errors. The builder's brief gives the clock time at which it starts its wrap-up (the claim plus 38 minutes); a builder that returns after the hard limit has its push refused by push.sh, the last checkpoint stands, and the next firing records an unclean stop.
=== END

Block: 4.6 session limits.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: A build session: setup from the ready-made start (target under 8 minutes), the builder's slice (about 30 builder minutes), its wrap-up and HANDOFF.json by 40 minutes, the guard checks and the push by 48. Verify, review and gate sessions work to the same 50-minute limit and leave resumable state.
TEXT:
A build session: setup from the ready-made start (target under 8 minutes), the builder's slice (about 30 builder minutes), its wrap-up and HANDOFF.json by 40 minutes, the guard checks and the push by 48. Verify, review and gate sessions work to the same 50-minute limit; before it, each writes what it has finished into STATE.json's in-hand entry (the check, the commits it ran on, the seeds and the results so far), and the next session of that role carries on from it if neither commit has moved, or starts again if one has. A verification still unfinished after three sessions fails as "not finished", with what took the time, and counts as a failed verification; an opening or a review still unfinished after three sessions is blocked, with a row to his page.
=== END

Block: section 6 row G2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | G2 timeouts, double runs and half-done work on the build branch (1.2, 2.3, 3.3, 3.4) | 4.6 one role per firing; one stage-1-wip branch per step; the lease on its own ref, refreshed by a shell loop, with the hard limit inside it; push.sh; 4.5 pauses are not attempts |
TEXT:
| G2 timeouts, double runs and half-done work on the build branch (1.2, 2.3, 3.3, 3.4) | 4.6 one role per firing; one stage-1-wip branch per step; the lease on its own ref, refreshed by a shell loop, with the hard limit inside it; push.sh; 4.5 pauses are not attempts; 4.6 unclean stops counted as slices and resumed from the last checkpoint, unfinished checks carried on from STATE.json's in-hand entry |
=== END

### M5. The first firing has no state to read, and A1 cannot go green

Nothing says what stage-1-build starts from, who writes the first STATE.json and the lease ref, what becomes of the dry run's trial step, or what heartbeat.py does with no state. And 4.5 point 5 requires every invariant at every step, A1 included: dead rules at zero, which is A2's own finish test (217 on the base build), and the money, Ledger and position invariants on a base build that is the 20 November prototype (A2 and A3 say so), whose checks found stale Ledger lines, cash from nowhere and placed people. A1 would fail point 5 at every verification, escalate and block on the first day. Point 3 also asks a second route of every step, though A1 to A3, C12, D1 and D2 prove no story or lab, so none is valid for them.

Block: 4.5 invariants from their step (new paragraph).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: 7. Its rows have code homes; any save-version bump has its converter and a migration test passing on every pinned fixture save; HANDOFF.json is valid.
TEXT:

Invariants from their step. Phase 0 runs every invariant and scan twice on the base build (the ready-made start) and keeps what already fails there as the base list (CHECKERS-PROVEN's second condition). Each invariant counts from A1 unless a step's block names a later step for it, the step that builds or removes what it checks (as A2 for dead rules, A3 for the data validator and the numbers lint, C4 for the Ledger-line trace and C8 for money flows); until then a failure already on the base list is logged and fails nothing, and any other failure fails the verification. cover_check fails if a failure on the base list is left to no step. Steps that prove no story or lab (A1 to A3, C12, D1, D2) have no second route; their oracles run from two seeds instead.
=== END

Block: 4.6 launch (new paragraph).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: STATE.json holds, per step: share, planned hours, status (todo, red, building, ready, verifying, green, attempt failed, escalated, set aside, blocked), red and green commits, attempts, slices, builder minutes. Also: the gates; every session's role, step, start, end and wall-clock minutes (and tokens, only if the session can read its own); the readings used; the projection; the green shares; the breaker's counters; the side list; the waits.
TEXT:

Launch. When phase 0 has passed, the advisor's launch commit makes stage-1-build from the commit the ready-made start was hashed on, with harness/ frozen, test/oracles/ empty and build/STATE.json listing every step as todo; stage-1-lease holds STAMP as stopped; the dry run's trial branches and state are deleted. heartbeat.py that finds no STATE.json or no lease ref prints wait and writes a row to his page, at most daily. The first firing after launch opens A1.
=== END

## Fixes requested by the owner and the advisor

Applied after the must-fixes, and checked with them by script. The choices made in writing them, each the smallest reading of the decision:
- Fix 1. Only the builder is a subagent, and its agent definition has no tool to start one or to attach a repository, which also keeps ledger-checks out of its reach. The old fallback (a Fable heartbeat running Opus checks as subagents) breaks both halves of the decision, so it becomes a second scheduled task on Fable that builds slices itself, his to approve.
- Fix 2. The radio's scripts and music briefs are lines, which 4.9 forbids the builder, so a writing-lane job writes them before launch, and the PC then has the whole build to make them. The station's voices are new, and the blueprint casts new voices only on his yes (Q8), so its spoken items stay silent until he does; Pauline's radio lines are not among the decided voice lines, so they stay subtitles. The small-speaker filter sits in the game's mix, one data row, so files arrive dry; arrivals go under media/pc/, outside the builder's paths. The new sounds: the radio set and the telephone in a new step, C8b; the television's murmur and the key-scene pass in C2b, split from C2 with the station as C2c; bangers in C29, heard from out of sight, since no child may appear (S39).
- Fix 3. Car sound with the gear changes goes into B3, the driving yard, whose determinism test now covers the gears; fight sound into B4; gunshots into B8; footsteps and doors into B1, the walking lab, under the same rule. Its edits are rows of the step table, in the shares blocks below, with the phase B line.
- Fix 4. The range comes to about 7.5 shares at the old scale, more than two steps of 2.5 can hold, so it splits into three: B8 the player's gun (CS-46, CS-45's bands, the targets, heard from afar), B8b armed men and cover (CS-36, CS-37, CS-39, CS-42), B8c crews, flanks and the hunt (CS-38, CS-40, CS-41). CS-43 (War) and CS-44 (the police) need the town's dial and police, and GUNFIGHT-RULES itself places them in stage 3, so they wait there. EDITS-GUNFIGHT.md must be applied and reviewed before item 14 cites the parts, and its two hand-overs for the range (the reload row, the shot's band keys) join the owed data.
- Fix 5. The core is the owner's list plus the guards and the diagnostic bundle that A1 and the dry run need. A verifier session builds the rest before first use: the perturbations before A4 opens, keyframe capture as soon as A1 is green, the conformance test before B9 opens (the word gate outranks verify, so it cannot wait for gate 1). A row asks for each gate's twins a gate ahead; a gate waits 24 hours for them, then falls back to option 2. A2 and A3 run on an Opus builder with the logging the decision names; with no answer at C4, Fable stays.
- Shares. The fixes add about 6 to 9 builder hours (estimates: the range 2.5 to 4, the Hook's sound and the station 1.6 to 2.5, the labs' sounds 0.7 to 1.1, the radio set and the telephone 0.7 to 1.1, the bangers about 0.3), so the band becomes about 52 to 81 hours. Every share is scaled by 8/9 and rounded to a tenth (2.5 to 2.2, 2 to 1.8, 1.5 to 1.3, 1 to 0.9), which sums to exactly 100 over 57 steps, and each step still plans the hours it did. New steps take letters (B8b, B8c, C2b, C2c, C8b), so no existing id, gate position or record step moves.

### Fix 1: helpers

Block: 4.2 helpers (new paragraph).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: One slice per session. The heartbeat session (Opus 5.5) starts one builder, a Fable 5.2 subagent at maximum effort, with the brief's path, and waits for it in the foreground, so its own turn stays open (timers in an idle cloud container do not fire, RECIPE-2026-11-26 1.9 item 8). The wait is bounded by the slice: no session waits on another for hours. The builder starts clean on its step's branch, stage-1-wip/STEP (here and below STEP stands for the step's id, so C3's branch is stage-1-wip/C3), commits as it goes, and at the slice's end writes build/HANDOFF.json (step, attempt, slice, status, what changed, files touched, the failing oracles with their last error, open items, the next action, minutes used) and returns one of: ready to verify, paused, or oracle flagged. The heartbeat session then runs the guard checks (4.4), pushes the branch through push.sh, logs the minutes in STATE.json and stops.
TEXT:

Helpers (his decision of 2 December). The builder is the only subagent any session starts: a heartbeat session starts only the one builder of its slice, and verify, review and gate sessions do all their work themselves. The builder starts no subagents of its own; its agent definition lists no tool for starting one or for attaching a repository. At A2 and A3 the builder is an Opus 5.5 subagent (4.8). Checks, reviews and gates run on Opus 5.5, never on Fable.
=== END

Block: 4.2 fallback.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Fallback, decided in phase 0's dry run: if a heartbeat session cannot run a Fable 5.2 subagent for a slice and get its result in its own turn, the heartbeat's model is set to Fable 5.2 and its verify, review and gate roles run as Opus 5.5 subagents, bounded the same way. If neither works, unattended running needs a second scheduled task, which is his to approve (section 7). The choice is logged.
TEXT:
Fallback, decided in phase 0's dry run: if a heartbeat session cannot run the builder as a subagent for a slice and get its result in its own turn, a second recurring scheduled task, on Fable 5.2, runs the build slices itself at half past the hour under the same lease, and the Opus 5.5 heartbeat keeps every other role (at A2 and A3 it builds those slices itself); each task acts only on its own words and exits on the others, no session then starts a subagent at all, and no check moves onto Fable. The second task is his to approve (section 7). The choice is logged.
=== END

Block: 4.8 heartbeat sessions.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Heartbeat sessions: Claude Opus 5.5, the scheduled task's model; they dispatch and run the verify, review and gate roles.
TEXT:
- Heartbeat sessions: Claude Opus 5.5, the scheduled task's model; they dispatch and run the verify, review and gate roles themselves, and start no subagent but the one builder of a build slice. Checks, reviews and gates run on Opus 5.5, never on Fable.
=== END

Block: section 7 point 2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 2. Approve the heartbeat's creation once, with its approval set to automatic and its model Opus 5.5 (phase 0 item 11). If the dry run shows that a scheduled session cannot run the builder as a subagent, either way round, a second scheduled task would be needed, and that is his to approve (4.2).
TEXT:
2. Approve the heartbeat's creation once, with its approval set to automatic and its model Opus 5.5 (phase 0 item 11). If the dry run shows that a scheduled session cannot run the builder as a subagent, a second scheduled task, on Fable 5.2, would run the build slices itself, and that is his to approve (4.2).
=== END

### Fix 2: voices and radio from his PC, and the sounds placed in steps

The rows for A5, C2, C2b, C2c, C8b and C29 are in the shares blocks below.

Block: phase 0 item 1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt.
TEXT:
1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt; and before launch, the radio's scripts and the music briefs written by a writing-lane job (4.13).
=== END

Block: 4.6 the PC branches.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - `stage-1-lease`: only build/STAMP, the lease.
TEXT:
- `pc-inbox` and `pc-results`: the briefs for his PC and the files it makes (4.13); never merged whole.
=== END

Block: 4.13, a new section after 4.12 (anchor made by M3).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: Every piece is caught on one planted fault and passes a clean build before A1. The calibration set then tests the model checkers: five thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near; a named person who goes into one building and steps out of another across the street, which the position guard must catch). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.
TEXT:

### 4.13 Voices, the radio and music from his PC

His decision of 2 December. The cloud cannot run his local voice program (Pocket) or a local music model, so these are made on his PC:
- stage 1's prepared voice lines of Ron, Sheila and Darren (5.6.1, and 5.6.2 with its watermark), from the lines already in data/lines;
- the radio's content (5.7.1): one fictional local station; presenter links and jingles; prepared news and weather bulletins, a weather bulletin for each weather the day can have, so the one that plays matches the game's weather; adverts for local businesses the data already holds, within the content rule, nothing for drink or gambling; 10 to 12 period-style instrumentals, made with a local music tool on the licence allowlist;
- any sound a key scene names that sounds.json has no file for (C2b's pass).

Everything the radio plays goes through one small-speaker filter in the game's mix (a data row), so the files arrive dry. There is no score in stage 1.

Who writes what. The lines and the music briefs are written in the cloud, never by the builder (4.9). The radio's links, bulletins and adverts and the music briefs (period, tempo, instruments, length) are written by a writing-lane job, as w1 and w1b were, which the advisor starts in daytime before launch; they pass the content gate and the data checks, and name only businesses, places and events the data and canon already hold. The list of voice lines (every line of Ron's, Sheila's and Darren's that stage 1 plays, with its id and words) is made by script from data/lines. The station's presenter, newsreader and advert voices are new, and the blueprint casts new voices only on his yes (Q8); until he does, those items stay silent. Pauline's lines on the firm's radio are not among the decided voice lines, so they stay subtitles.

The hand-off. Two branches of the game's repository carry it, never merged whole: pc-inbox, written in the cloud, holds the brief (build/pc/BRIEF.json: each file wanted, with its id, kind, speaker, words or music brief, length range and path under media/pc/); pc-results, written by his PC session, holds the files and a manifest naming each file's brief id. The advisor pushes the first brief at launch; a verifier appends the sounds that C2b's pass marks owed. media/pc/ is outside the builder's paths (4.4), and build/pc/MEDIA.json, written only by the fold below, marks each item owed or arrived.

Until a file arrives, a voice line shows its subtitle alone, a radio item plays silence for its length, and an owed sound plays nothing; the game plays a file when it is there. Oracles judge an owed item by its subtitle or its place in the schedule, and an arrived one by mix() as well; no story fails for a file that has not arrived.

When files arrive. A verify firing first looks at pc-results for a manifest newer than the last one folded. It takes only files the brief named, each of the brief's kind and length, with real energy over its length (mix()'s floor) and under 500 KB; the words each one voices are the brief's, already through the content gate, and the manifest's titles pass the content and 1990 words scans; the commit guard passes. Accepted files go into stage-1-build in one commit, "PC media N", under the lease, with MEDIA.json updated; refused files go back to pc-inbox with the reason. The next targeted regression of each story that plays them is the check that they play.
=== END

Block: section 7 opening line.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: No question of money, scope or canon needs his word before item 14. Four things need his hand, all in daytime:
TEXT:
No question of money, scope or canon needs his word before item 14. Four things need his hand, all in daytime, and two more come with his decisions of 2 December (points 6 and 7):
=== END

Block: section 7 points 6 and 7.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: If he does not answer, the build goes on as A.
TEXT:

6. Voices for the radio: the station's presenter, newsreader and advert voices are not among the three voices already learned (Ron, Sheila, Darren), and the blueprint casts new voices only on his yes (Q8); until he does, those items stay silent (4.13). Pauline's radio lines stay subtitles unless he adds her voice.
7. A local music tool on the licence allowlist for the station's 10 to 12 instrumentals, named before the PC brief goes out at launch; until then the station plays its spoken items and silence for the music.
=== END

### Fix 3: lab sounds

No blocks of its own: the rows for B1, B3, B4 and B8 and the phase B line are in the shares blocks below.

### Fix 4: the gun range on the gunfight rules

The rows for B8, B8b and B8c are in the shares blocks below.

Block: phase 0 item 1 (anchor made by F2).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt; and before launch, the radio's scripts and the music briefs written by a writing-lane job (4.13).
TEXT:
1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt, among them GUNFIGHT-RULES' hand-overs for the range (data/verbs.json's reload row; sounds.json's three band keys for the shot in place of sound.reach.shot); and before launch, the radio's scripts and the music briefs written by a writing-lane job (4.13).
=== END

Block: phase 0 item 2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 2. Queue item 13c ticked: REVIEW-13c's must-fixes applied and its 15 rows (5.12.1 to 5.12.9, 6.11.1 to 6.11.6) added to STAGES.csv, COVERAGE and the blueprint index, so stage 1 is 479 rows and the labs and look rules have ids.
TEXT:
2. Queue item 13c ticked: REVIEW-13c's must-fixes applied and its 15 rows (5.12.1 to 5.12.9, 6.11.1 to 6.11.6) added to STAGES.csv, COVERAGE and the blueprint index, so stage 1 is 479 rows and the labs and look rules have ids. EDITS-GUNFIGHT.md applied to the blueprint, COMBAT-SYSTEM.md and tune.json and passed by a fresh reviewer, so the range's parts (CS-36 to CS-46 and the five new drills of 6.11.6) have ids; CS-37's change to CS-23's "anything solid ... blocks a shot" stands unless he overturns it before item 14.
=== END

Block: 4.3 added after STAGES.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: It also carries, kind "added after STAGES", each part, drill or data file stage 1 builds that STAGES.csv (30 November) lacks: each lab's drills; CS-23, RT-10 and the knife rows, marked "lab only, town in stage N"; data/verbs.json and the 50 stage 1 core verbs; each measure mend (M1 to M12, 10b) placed in stage 1; OWED-DATA's stage 1 items.
TEXT:
It also carries, kind "added after STAGES", each part, drill or data file stage 1 builds that STAGES.csv (30 November) lacks: each lab's drills, GUNFIGHT-RULES' five among them; CS-23, RT-10, CS-36 to CS-42, CS-45, CS-46 and the knife rows, marked "lab only, town in stage N" (CS-43 and CS-44 need the town's dial and police, so they wait for stage 3); data/verbs.json and the 50 stage 1 core verbs, with the reload row; each measure mend (M1 to M12, 10b) placed in stage 1; OWED-DATA's stage 1 items; the sounds his decisions of 2 December add (a television through walls, bangers in the season, telephone voices, the key-scene pass).
=== END

Block: skeleton heading 6.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | 6. Feel labs and the pad | The labs' ids (6.11.1 to 6.11.6) and VERB-BOOK's "The pad, first values", read by part.py at B1 to B8 and C22; only the binding rulings not in the blueprint, by id with one line each. | 120 |
TEXT:
| 6. Feel labs and the pad | The labs' ids (6.11.1 to 6.11.6) and VERB-BOOK's "The pad, first values", read by part.py at B1 to B8c and C22; only the binding rulings not in the blueprint, by id with one line each. | 120 |
=== END

### Fix 5: the launch decision on cost

The rows for A2 and A3 are in the shares blocks below.

Block: section 1 item 6.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 6. Hidden checks stay hidden only because they live in his private repository ledger-checks, which the builder's sessions never attach (HIDDEN-CHECKS-SPEC option 1). It is mandatory. Option 2 (twins written at each gate from the story prose alone) is only a fallback if the repository is missing at launch, and its twins are never committed where the builder can read them. Even under option 1 the builder could in principle attach it; the prompt never names it and the leak scan runs at every gate.
TEXT:
6. Hidden checks stay hidden only because they live in his private repository ledger-checks, which the builder's sessions never attach (HIDDEN-CHECKS-SPEC option 1). It is mandatory. Each gate's twins are written in chat on his second Claude account from the frozen door contract and the specifications, never from the build, and committed there by the advisor before the gate opens. Option 2 (twins written at a gate from the story prose alone) is only a fallback, if the repository is missing at launch or a gate's twins have not come 24 hours after it opened, and its twins are never committed where the builder can read them. Even under option 1 the builder could in principle attach it; its agent definition has no tool to attach a repository (4.2), the prompt never names it and the leak scan runs at every gate.
=== END

Block: phase 0 item 4.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 4. ledger-checks confirmed: his private repository, attached only to checker sessions. The hidden twins for every stage 1 story, lab and guard are written into it by checker sessions, with canary and fingerprint (4.4). Only if it is missing at launch does option 2 hold.
TEXT:
4. ledger-checks confirmed: his private repository, attached only to checker sessions. Each gate's hidden twins, for its stories, labs and guards, are written in chat on his second Claude account from the frozen door contract and the stories' and labs' specifications, and committed by the advisor with canary and fingerprint before that gate opens (4.4, 4.5). Only if the repository is missing at launch does option 2 hold.
=== END

Block: phase 0 item 7.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 7. The harness (4.12) built and frozen by the harness author, an Opus 5.5 cloud job the advisor starts in daytime, never the builder: the door contract, the monitors and invariants, the position guard with its whitelist, the dead-rules check, the seeded clock and random source, the data validator, the determinism and numbers lints, the read-only and commit guards, the second-route perturbations, keyframe capture and the diagnostic bundle. Each piece is caught on one planted fault and passes a clean build (RECIPE-2026-11-26 1.7 item 4); the position guard on the four 20 November cases (Walsh, Ron, the courier, the constable).
TEXT:
7. The harness core (4.12), what A1 needs, built and frozen by the harness author, an Opus 5.5 cloud job the advisor starts in daytime, never the builder: the door contract, the monitors and invariants with the base list (4.5), the position guard with its whitelist, the dead-rules check, the seeded clock and random source, the data validator, the determinism and numbers lints, the read-only and commit guards and the diagnostic bundle. Each piece is caught on one planted fault and passes a clean build (RECIPE-2026-11-26 1.7 item 4); the position guard on the four 20 November cases (Walsh, Ron, the courier, the constable) and on a door-to-door hop. The perturbations, keyframe capture and the mock-bot conformance test are built just in time (4.12).
=== END

Block: 4.4 hidden checks.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Hidden checks, by checkers who never see the build's code (HIDDEN-CHECKS-SPEC): for every story and lab, twins off the path (another route, order or hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence); the fixed scans; data checks; CHECKERS-PROVEN's mended watch lines. They live in ledger-checks, written in phase 0 by checker sessions from the story prose and the door contract, with their own cue-based drivers; the canary and the fingerprint are committed where the builder can see them. Option 2, only if ledger-checks is missing at launch: the gate checker writes each gate's twins from the story prose alone, inside its own session, and never commits them to any branch the builder can read; only the redacted report and the twins' fingerprints are committed, and later gates write fresh twins.
TEXT:
Hidden checks, by checkers who never see the build's code (HIDDEN-CHECKS-SPEC): for every story and lab, twins off the path (another route, order or hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence); the fixed scans; data checks; CHECKERS-PROVEN's mended watch lines. They live in ledger-checks, written gate by gate in chat on his second Claude account from the frozen door contract and the stories' and labs' specifications, never from the build, with their own cue-based drivers, and committed there by the advisor before the gate opens (his decision of 2 December); the advisor runs hidden.py manifest as he commits them, and the gate checker copies the fingerprint and the twins' commit id into build/GATES/gate-N.json before it runs the build. Option 2, only if ledger-checks is missing at launch or a gate's twins have not come 24 hours after it opened (4.5): the gate checker writes that gate's twins from the story prose alone, inside its own session, and never commits them to any branch the builder can read; only the redacted report and the twins' fingerprints are committed, and later gates write fresh twins.
=== END

Block: 4.5 a gate's twins (new bullet).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - Gates fall after B9 (the labs), C16 (S05), C26 (S08), C34 (N06) and, as the finish run, D3. At a gate the build stops building and the next firings are the gate checker's: HIDDEN-CHECKS-SPEC steps 1 to 6, one browser at a time, on the pinned commit, built outside the repository. First, the full New-Game chain replay: every story done so far, from New game on the stepped clock, each from the save the one before it leaves, and every lab's drills, all with their oracles, twice; what already fails is recorded first (CHECKERS-PROVEN's second condition), and the fixture saves are re-pinned from it. Then the twins from ledger-checks, each twin's driver first passing a sanity check (it reaches its start save and sends only valid inputs); a twin that fails the sanity check is the checker's to mend and rerun, and counts as "not reached", never against the game. Then the mock-bot conformance test of the door contract, the leak scan, and 5 to 8 keyframes per story or lab against the rubric. The redacted record (story, run, pass or fail, what the player met) goes to build/GATES/gate-N.json with a diagnostic bundle for every failure: the seed, the game-clock time, faults and console errors, the invariant breached and a failure screenshot (build/diag/gate-N/). Each failure is a finding. A gate whose run fails twice, or that has not reached its verdict after eight gate sessions (allowance pauses not counted), is marked "not run" and joins the next gate; a second gate not run in a row halts the build (blocked, a row to his page). Gates sit outside the 100 shares.
TEXT:
- A gate's twins. A row at launch asks for gate 1's twins, and each gate's verdict row asks for the next gate's. A gate whose twins are not in ledger-checks when it opens runs its replay, its conformance test, its leak scan and its keyframes first, then waits for them; 24 hours after the gate opened it stops waiting and the gate checker writes the missing twins by option 2 (4.4).
=== END

Block: 4.6 the word wait.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - wait: the lease is live; or the state is done, blocked with an empty side list, paused for thrashing, or waiting for a reading; or the allowance rule says no; or the build is in its wait for his lab notes (until they arrive, at most 24 hours after the labs page went up) and no gate is pending or under way. The session exits.
TEXT:
- wait: the lease is live; or the state is done, blocked with an empty side list, paused for thrashing, or waiting for a reading; or the allowance rule says no; or the build is in its wait for his lab notes (until they arrive, at most 24 hours after the labs page went up) and no gate is pending or under way; or a gate under way has run everything but its twins and they have not come (at most 24 hours after it opened, 4.5). The session exits.
=== END

Block: 4.6 the word verify.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - verify: a step or side task needs opening, checking (its builder returned ready, or its slices ran out), an oracle amendment, or the escalation.
TEXT:
- verify: a step or side task needs opening, checking (its builder returned ready, or its slices ran out), an oracle amendment, or the escalation; or a harness piece is due before the step, review or gate that first uses it (4.12).
=== END

Block: 4.7 phase 0 cost.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase 0's own cost, outside the shares, an estimate: the harness and the tools about 10 to 20 Opus session hours, the hidden twins about 4 to 8, the calibration set and the dry run about 1 to 2. If an Opus session costs about what the builder does, that is very roughly 90 to 330 points. The phase 0 jobs log their minutes and their rows' readings so it is measured, not assumed.
TEXT:
Phase 0's own cost, outside the shares, an estimate: the harness core and the tools about 8 to 16 Opus session hours, the calibration set and the dry run about 1 to 2; if an Opus session costs about what the builder does, very roughly 55 to 200 points. The harness pieces built just in time add about 2 to 4 Opus hours inside the build (12 to 44 points). The hidden twins are written on his second account and cost this one nothing; option 2, if it is ever needed, costs a gate session or two each time. The phase 0 jobs log their minutes and their rows' readings so it is measured, not assumed.
=== END

Block: 4.7 the C4 row.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - the first full story (C4, S01 whole): the forecast range and his choice (section 7);
TEXT:
- the first full story (C4, S01 whole): the forecast range and his choice (section 7), with the trial of A2 and A3 on an Opus builder set beside A1 and A4 on Fable (each step's builder minutes, points per green share and whether it was green at its first verification) and his choice of builder for C12, D1 and D2;
=== END

Block: 4.7 rows for twins and the trial's readings.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - the labs page (B9): his notes, please;
TEXT:
- at launch and with every gate's verdict: the next gate's twins, please (4.5);
- while A1 to A4 run: a reading marked build only as A2 opens, as A3 goes green and as A4 goes green, so the trial has an interval for each builder (without them it rests on minutes, and the C4 row says so);
=== END

Block: 4.8 builder.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Builder: Claude Fable 5.2 at maximum effort, one at a time, run for one slice at a time as a subagent of a heartbeat session; the only writer of game code and play drivers.
TEXT:
- Builder: Claude Fable 5.2 at maximum effort, one at a time, run for one slice at a time as a subagent of a heartbeat session; the only writer of game code and play drivers. A2 and A3 run with an Opus 5.5 builder at maximum effort instead, a trial of cost (his decision of 2 December): for every step the verifier logs its builder's model, builder minutes, points (shared out by minutes, by tokens where readable) and whether it went green at its first verification, and the C4 row sets A2 and A3 beside A1 and A4 (4.7). With no answer at C4, Fable 5.2 stays the builder.
=== END

Block: 4.8 harness author.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Harness author (phase 0): Opus 5.5, a daytime cloud job the advisor starts; never the builder.
TEXT:
- Harness author: Opus 5.5; in phase 0 a daytime cloud job the advisor starts, and for the pieces built just in time a verifier session (4.12); never the builder.
=== END

Block: 4.12 opening line.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: harness/ holds everything that judges the game. The harness author builds it in phase 0, before A1, and it is frozen: the read-only guard (4.4) rejects any builder change to it, and only a verifier may amend it, with an audit line. It holds:
TEXT:
harness/ holds everything that judges the game. The harness author builds its core in phase 0, before A1 (what A1 needs, his decision of 2 December), and the rest is built just in time (below); all of it is frozen: the read-only guard (4.4) rejects any builder change to it, and only a verifier may amend it, with an audit line. It holds:
=== END

Block: 4.12 just in time (anchor made by M3).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Every piece is caught on one planted fault and passes a clean build before A1. The calibration set then tests the model checkers: five thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near; a named person who goes into one building and steps out of another across the street, which the position guard must catch). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.
TEXT:
Every piece of the core is caught on one planted fault and passes a clean build before A1. Built just in time, by a verifier session as its own verify firing, never the builder: the perturbations for second routes before A4 opens; keyframe capture and its rubric as soon as A1 is green, before the first review; the mock-bot conformance test before B9 opens, so it is ready for gate 1. Each is caught on one planted fault and passes a clean build before it is first used, is frozen like the core, and its minutes are logged as harness work, outside the shares. The calibration set then tests the model checkers: five thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near; a named person who goes into one building and steps out of another across the street, which the position guard must catch). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.
=== END

Block: section 7 point 1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 1. ledger-checks, the private hidden-checks repository he creates on 2 December: at launch the advisor confirms it exists and is attached only to checker sessions. If it is missing at launch, option 2 holds as a fallback (4.4).
TEXT:
1. ledger-checks, the private hidden-checks repository he creates on 2 December: at launch the advisor confirms it exists and is attached only to checker sessions. Before each gate, that gate's twins are written in chat on his second Claude account, from the frozen door contract and the stories' and labs' specifications, and handed to the advisor to commit; a row asks at launch for gate 1's and with each gate's verdict for the next. If the repository is missing at launch, option 2 holds as a fallback (4.4).
=== END

Block: section 7 point 5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 5. His one choice comes twice: with the first full story (C4) and after gate 2, each time with the forecast range (4.7), in this form, so it takes one tap:
TEXT:
5. His scope choice comes twice: with the first full story (C4) and after gate 2, each time with the forecast range (4.7), in the form below, so it takes one tap. At C4 a second question comes with it, from the trial of A2 and A3: which builder for the plumbing steps still to come (C12, D1, D2), Fable 5.2 (the default if he does not answer) or Opus 5.5, with each model's points per green share and first-pass greens beside it.
=== END

### Shares and step references, for fixes 2 to 5

One block per row of the step table (each row's share scaled, and the rows the fixes change rewritten), then every line that states a share, a step count, the hours band or the forecast.

Block: step table row A1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A1 The start and the fixed step | 2 | the ready-made start checked by hash; the fixed 1/60 s logic step with the job queue (2 ms a frame); the clock at 120 real seconds a game hour, all simulation time and randomness from the harness's stepped clock and seeded source; FAULTS on screen | tick timing over 6,000 ticks (99.9th percentile under 4 ms); the same week twice; the door contract and the determinism lint clean |
TEXT:
| A1 The start and the fixed step | 1.8 | the ready-made start checked by hash; the fixed 1/60 s logic step with the job queue (2 ms a frame); the clock at 120 real seconds a game hour, all simulation time and randomness from the harness's stepped clock and seeded source; FAULTS on screen | tick timing over 6,000 ticks (99.9th percentile under 4 ms); the same week twice; the door contract and the determinism lint clean |
=== END

Block: step table row A2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A2 Dead rules to zero | 1.5 | every event heard by a listener that changes state and every saved field read: the 217 of 20 November wired or removed | the dead-rules check at zero; the town's goldens unchanged |
TEXT:
| A2 Dead rules to zero | 1.3 | every event heard by a listener that changes state and every saved field read: the 217 of 20 November wired or removed; built by an Opus 5.5 builder, a trial of cost (4.8) | the dead-rules check at zero; the town's goldens unchanged |
=== END

Block: step table row A3.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A3 The data spine | 1.5 | every stage 1 data file the game loads, read by schema with src (today's 650 to 800 written strings and 14 fares carried over); the data sweep's figures homed | the validator and the numbers lint clean over every data row |
TEXT:
| A3 The data spine | 1.3 | every stage 1 data file the game loads, read by schema with src (today's 650 to 800 written strings and 14 fares carried over); the data sweep's figures homed; built by an Opus 5.5 builder, a trial of cost (4.8) | the validator and the numbers lint clean over every data row |
=== END

Block: step table row A4.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A4 Walking off the ferry | 2 | one input layer for keys, mouse and pad; walking, the camera, doors and prompts at first values; PlayStation prompts | S01's walk from New game to Mickey's, by keys, and by pad as a second route |
TEXT:
| A4 Walking off the ferry | 1.8 | one input layer for keys, mouse and pad; walking, the camera, doors and prompts at first values; PlayStation prompts | S01's walk from New game to Mickey's, by keys, and by pad as a second route |
=== END

Block: step table row A5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A5 Talking to Sheila | 1.5 | the talk screen at its first shape: one person, suggested lines for S01's opening acts, leaving by Escape; CS-25's subtitles | S01's first talk; no key swallowed after it |
TEXT:
| A5 Talking to Sheila | 1.3 | the talk screen at its first shape: one person, suggested lines for S01's opening acts, leaving by Escape; CS-25's subtitles; a prepared voice line played with its subtitle once its file has come from his PC, the subtitle alone until then (4.13) | S01's first talk; no key swallowed after it |
=== END

Block: step table row A6.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | A6 Saving and loading | 1.5 | the save at version 5 with content versions, district keys and the seed (R18), its converter from version 4 and the migration test; named saves as hand-overs; rotating autosaves | S01's core saved mid-way, quit and Continued, giving the same next ten minutes: the slice is done |
TEXT:
| A6 Saving and loading | 1.3 | the save at version 5 with content versions, district keys and the seed (R18), its converter from version 4 and the migration test; named saves as hand-overs; rotating autosaves | S01's core saved mid-way, quit and Continued, giving the same next ten minutes: the slice is done |
=== END

Block: step table row B1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B1 The Labs menu and the walking lab | 2 | Labs on the title screen with Reset and the notes box (6.11.1); the walking and camera lab: pace, turns, tight rooms (6.11.2) | the drills, whole, by keys and by stubbed pad; the same result from one seed and one input |
TEXT:
| B1 The Labs menu and the walking lab | 1.8 | Labs on the title screen with Reset and the notes box (6.11.1); the walking and camera lab: pace, turns, tight rooms (6.11.2), with its own sounds: footsteps by surface and doors (5.5.1, 5.5.2) | the drills, whole, by keys and by stubbed pad; the same result from one seed and one input; footsteps and doors as mix() hears them |
=== END

Block: step table row B2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B2 The cab | 2 | the driving study's car as the cab, at 120 steps a second inside the fixed step | one seed and one recorded input end in the same place and state at 30, 60 and 144 frames a second (8.11.2) |
TEXT:
| B2 The cab | 1.8 | the driving study's car as the cab, at 120 steps a second inside the fixed step | one seed and one recorded input end in the same place and state at 30, 60 and 144 frames a second (8.11.2) |
=== END

Block: step table row B3.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B3 The driving yard | 1.5 | drills: corners, handbrake, wet and dry, a chase, a fare stop, the quay edge (6.11.3) | the drills; the logged grip within 0.01 of 1 minus 0.31 times wetness, at wetness 0.4 and 1.0 (REVIEW-13c M4) |
TEXT:
| B3 The driving yard | 2.2 | drills: corners, handbrake, wet and dry, a chase, a fare stop, the quay edge (6.11.3); the car's sound (5.5.5) with gear changes made for the player: the engine note climbs, then makes a quick lift and drop at each change through four or five gears, with a small rock of the car's body, the controls staying automatic (his decision of 2 December, in place of SOUND-PLAN SND-09's soft automatic dips) | the drills; the logged grip within 0.01 of 1 minus 0.31 times wetness, at wetness 0.4 and 1.0 (REVIEW-13c M4); the engine and each gear change as mix() hears them; one seed and one recorded input, gears included, still end in the same place and state at 30, 60 and 144 frames a second |
=== END

Block: step table row B4.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B4 The fight core | 2 | fists and the ladder, blocks and the takedown from behind, at combat_sim.py's first values; COMBAT-SYSTEM homed | one on one in the ring from one seed, the same result twice |
TEXT:
| B4 The fight core | 2.2 | fists and the ladder, blocks and the takedown from behind, at combat_sim.py's first values; COMBAT-SYSTEM homed; the fight's sound (5.5.6, CS-26): blows by weight and where they land, blocks, slips, breath and falls, and no music | one on one in the ring from one seed, the same result twice; every blow, block and fall as mix() hears it |
=== END

Block: step table row B5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B5 The fight ring | 2 | drills: one on one, two on one, with Ron, a knife (lab only, town in stage 2), a takedown from behind, careful or wild opponents (6.11.4) | the drills against results.json at 2,000 runs, decided fights only (REVIEW-13c M5); FIT-P18 |
TEXT:
| B5 The fight ring | 1.8 | drills: one on one, two on one, with Ron, a knife (lab only, town in stage 2), a takedown from behind, careful or wild opponents (6.11.4) | the drills against results.json at 2,000 runs, decided fights only (REVIEW-13c M5); FIT-P18 |
=== END

Block: step table row B6.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B6 Sight and sound | 2 | the one sight and sound map (G12): sight by distance and light from the real lamp spacing, sound by surface | the stealth yard's light-and-dark and noisy-floor drills |
TEXT:
| B6 Sight and sound | 1.8 | the one sight and sound map (G12): sight by distance and light from the real lamp spacing, sound by surface | the stealth yard's light-and-dark and noisy-floor drills |
=== END

Block: step table row B7.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B7 The stealth yard | 1.5 | drills: a watcher's glance, a foot tail with first values from the verb book's follow row (6.11.5); CS-12 homed | the drills; CS-12's careful shares at 2,000 runs (REVIEW-13c M6) |
TEXT:
| B7 The stealth yard | 1.3 | drills: a watcher's glance, a foot tail with first values from the verb book's follow row (6.11.5); CS-12 homed | the drills; CS-12's careful shares at 2,000 runs (REVIEW-13c M6) |
=== END

Block: step table row B8.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B8 The gun range | 2 | drills: targets at 3, 8 and 15 m, moving targets, a hold-up, armed men who take cover by CS-23's rule, revolver and sawn-off (6.11.6; CS-23, RT-10, CS-31; lab only, town in stage 3) | the drills; hit shares within 5 points of the simulator at 2,000 shots (REVIEW-13c M7); no gun in the town |
TEXT:
| B8 The player's gun | 2.2 | the gun as the player meets it (CS-46): drawn from under the coat, aimed with no crosshair from the fixed shoulder, sway by state and the snap shot, recoil and its return setting the rate of fire, six shots and the click, reload round by round and the sawn-off's two, the ring after a close shot, AX-05's aim assist steps; zones by CS-31; each shot heard in CS-45's three bands by gun, hour, weather, indoors and busy noise, with the range's own sounds (the report, the click, the reload); drills: targets at 3, 8 and 15 m, moving targets, revolver and sawn-off, heard from afar (6.11.6 with GUNFIGHT-RULES' drills; CS-23 as GUNFIGHT-RULES rewrites it, RT-10; lab only, town in stage 3) | the drills; hit shares within 5 points of the simulator at 2,000 shots, the sway rows fitted (REVIEW-13c M7; CS-46); CS-45's golden band rows and every shot as mix() hears it; no gun in the town |
| B8b Armed men and cover | 2.2 | the armed man's choice by his will with the gun terms, and the readable raise before any aimed shot (CS-36); cover hard and soft, every prop in the props list given its cover kind, a shot through soft cover (CS-37); pinned by fear and the flinch (CS-39); giving up at gunpoint, a dropped gun a thing anyone may take (CS-42); drills: hard and soft cover, a hold-up (lab only, town in stage 3) | the lab tests of CS-36, CS-37, CS-39 and CS-42, with CS-37's car-door share run at 2,000 shots, not 200 (REVIEW-13c M5 to M7's reason) |
| B8c Crews, flanks and the hunt | 2.2 | moving cover to cover and flanking (CS-38); crews with orders as shouts on the sound map, covering fire, friends in the line, counting shots (CS-40); hunting a man who has hidden (CS-41); drills: a pinned man and a flanker, counting shots, a hunted man (lab only, town in stage 3) | the lab tests of CS-38, CS-40 and CS-41 |
=== END

Block: step table row B9.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | B9 The labs page | 1 | the labs published as a playable page; the row asking for his notes | the published page opens to Labs; gate 1, then the wait for his notes (up to 24 hours) |
TEXT:
| B9 The labs page | 0.9 | the labs published as a playable page; the row asking for his notes | the published page opens to Labs; gate 1, then the wait for his notes (up to 24 hours) |
=== END

Block: step table row C1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C1 The crowd | 2.5 | S01's world: the crowd (GV2, bodies differing in height, build and age) walking by routine along the street graph; doors and spawn points from the whitelist | S01's world lines; the crowd counted as drawn |
TEXT:
| C1 The crowd | 2.2 | S01's world: the crowd (GV2, bodies differing in height, build and age) walking by routine along the street graph; doors and spawn points from the whitelist | S01's world lines; the crowd counted as drawn |
=== END

Block: step table row C2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C2 Sheila's walk-round and the Hook's sound | 2 | Sheila's walk-round; every loop and timed sound of the Hook, playing with real energy at the listener | S01's walk-round lines; the sounds as mix() hears them |
TEXT:
| C2 Sheila's walk-round | 1.3 | Sheila's walk-round, her six lines said at the things themselves | S01's walk-round lines |
| C2b The Hook's sound | 1.8 | street beds and states, rain and rooms, and the mix (5.5.3, 5.5.4, 5.5.7): every loop and timed sound of the Hook, playing with real energy at the listener; a television's murmur through the walls of lived-in homes at night; the key-scene pass: every sound cue named in the key scenes stage 1 plays put in the sound list, with its file or marked owed to his PC (4.13) | the sounds as mix() hears them; every cue the key scenes name in the sound list |
| C2c The radio station | 1.8 | the one fictional local station of 5.7.1, as he decided on 2 December, on the sets in the caff and the office: presenter links and jingles, the news and a weather bulletin that matches the game's weather, adverts, 10 to 12 period-style instrumentals, everything through the small-speaker filter; silence for an item whose file is owed (4.13); no score | the station's hours as mix() hears them; the weather bulletin against the day's weather; the filter on every item |
=== END

Block: step table row C3.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C3 The act menu | 2.5 | the act menu with suggested lines for every act S01 meets; R20 (a typed line is at most one act, by the written path); the pad route into talk; the AI notice; BRAIN-SWITCH homed; the deed record's first fields (each act a deed) | S01's talk lines by keys, by pad and typed |
TEXT:
| C3 The act menu | 2.2 | the act menu with suggested lines for every act S01 meets; R20 (a typed line is at most one act, by the written path); the pad route into talk; the AI notice; BRAIN-SWITCH homed; the deed record's first fields (each act a deed) | S01's talk lines by keys, by pad and typed |
=== END

Block: step table row C4.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C4 The Ledger | 2.5 | the Ledger's four pages (Open, People, Day book, Money) at the whole game's shape, read from deeds Frank saw, heard or was told, with the cause said (R08); the Ledger-line trace live | S01 whole: the first full story, then his first scope choice |
TEXT:
| C4 The Ledger | 2.2 | the Ledger's four pages (Open, People, Day book, Money) at the whole game's shape, read from deeds Frank saw, heard or was told, with the cause said (R08); the Ledger-line trace live | S01 whole: the first full story, then his first scope choice |
=== END

Block: step table row C5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C5 The grade and the light | 2 | the look rules for tone map, grade and exposure for a grey October, and lettering in period faces (5.12) | the grey-day view against 5.12's tests; no black frame in any S01 place |
TEXT:
| C5 The grade and the light | 1.8 | the look rules for tone map, grade and exposure for a grey October, and lettering in period faces (5.12) | the grey-day view against 5.12's tests; no black frame in any S01 place |
=== END

Block: step table row C6.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C6 Wet streets and rain | 2 | the wetness patch per material, the puddle ground and its mirror, rain (5.12) | the bright spell after rain against 5.12's tests, reflectances at wetness 1 among them |
TEXT:
| C6 Wet streets and rain | 1.8 | the wetness patch per material, the puddle ground and its mirror, rain (5.12) | the bright spell after rain against 5.12's tests, reflectances at wetness 1 among them |
=== END

Block: step table row C7.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C7 Night and air | 2 | lamps and their pools with darkness between, soft shadows, air depth capped by the data, presets and dynamic resolution (5.12) | the night view; the yard and the dock readable at night (a 20 November fault); the frame rows on High |
TEXT:
| C7 Night and air | 1.8 | lamps and their pools with darkness between, soft shadows, air depth capped by the data, presets and dynamic resolution (5.12) | the night view; the yard and the dock readable at night (a 20 November fault); the frame rows on High |
=== END

Block: step table row C8.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C8 Fares by landmark | 2.5 | fares by landmark, the radio, the pocket and the fare book; cash as a thing and money moving only by recorded flows (R10), added here with their save bump | S02's fare paid and shown in Money |
TEXT:
| C8 Fares by landmark | 2.2 | fares by landmark, the radio, the pocket and the fare book; cash as a thing and money moving only by recorded flows (R10), added here with their save bump | S02's fare paid and shown in Money |
| C8b The radio set and the telephone | 1.3 | the firm's two-way radio as heard: squelch on each call, a band-limited voice, reception that worsens in the places the data marks, the set's hiss stopping when it is switched off; telephone voices on the same band-limited path; Pauline's lines as subtitles (4.13) | S02's radio calls as mix() hears them, in good and poor reception; the hiss gone with the set off; the office telephone's voice when a booking comes in |
=== END

Block: step table row C9.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C9 The watch, the clocks and dusk | 1.5 | the watch and the clocks on the 120-second clock; dusk | S02 whole |
TEXT:
| C9 The watch, the clocks and dusk | 1.3 | the watch and the clocks on the 120-second clock; dusk | S02 whole |
=== END

Block: step table row C10.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C10 Ron's ask | 2 | the ask on the first night, decisions asked twice, the wait key | S04's ask: yes, no and away |
TEXT:
| C10 Ron's ask | 1.8 | the ask on the first night, decisions asked twice, the wait key | S04's ask: yes, no and away |
=== END

Block: step table row C11.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C11 The coat and the drawer | 2 | things with owners (G13): the coat, the drawer and two things, added here with their save bump | S04 whole |
TEXT:
| C11 The coat and the drawer | 1.8 | things with owners (G13): the coat, the drawer and two things, added here with their save bump | S04 whole |
=== END

Block: step table row C12.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C12 One owner per fact | 1.5 | the bridge names which town owns each fact; the double police owner removed | the town's goldens; the same week twice |
TEXT:
| C12 One owner per fact | 1.3 | the bridge names which town owns each fact; the double police owner removed | the town's goldens; the same week twice |
=== END

Block: step table row C13.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C13 The constable | 2.5 | the beat, the challenge and the claim check | N05's challenge and claim lines |
TEXT:
| C13 The constable | 2.2 | the beat, the challenge and the claim check | N05's challenge and claim lines |
=== END

Block: step table row C14.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C14 Chase and search | 2 | chase and search on foot | N05's chase and search lines |
TEXT:
| C14 Chase and search | 1.8 | chase and search on foot | N05's chase and search lines |
=== END

Block: step table row C15.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C15 Fail forward | 2 | every failure opens something as well as costing something (law 6; 7.18's rules) | N05 whole (the clumsy bot, then keys) |
TEXT:
| C15 Fail forward | 1.8 | every failure opens something as well as costing something (law 6; 7.18's rules) | N05 whole (the clumsy bot, then keys) |
=== END

Block: step table row C16.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C16 The yard, the lanes and the landing | 2 | the yard and the lanes (GV5, cramped lanes); the landing | S05, SM-08; gate 2, then his second scope choice |
TEXT:
| C16 The yard, the lanes and the landing | 1.8 | the yard and the lanes (GV5, cramped lanes); the landing | S05, SM-08; gate 2, then his second scope choice |
=== END

Block: step table row C17.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C17 The debt book | 2.5 | debts and the debt book on the ledger of obligations (law 4, G04), added here with its save bump; ECONOMY-DESIGN and PRICES-WAGES homed | S03's debt lines |
TEXT:
| C17 The debt book | 2.2 | debts and the debt book on the ledger of obligations (law 4, G04), added here with its save bump; ECONOMY-DESIGN and PRICES-WAGES homed | S03's debt lines |
=== END

Block: step table row C18.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C18 Fronting up | 2 | fronting up and street manners | S03 whole, its three branches |
TEXT:
| C18 Fronting up | 1.8 | fronting up and street manners | S03 whole, its three branches |
=== END

Block: step table row C19.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C19 It comes back | 2 | news that travels by people meeting: ties (G08) and the town's reading of Frank per person (G26), added here with their save bump | S06's coming-back lines |
TEXT:
| C19 It comes back | 1.8 | news that travels by people meeting: ties (G08) and the town's reading of Frank per person (G26), added here with their save bump | S06's coming-back lines |
=== END

Block: step table row C20.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C20 The count and the wash | 2 | the count and the wash (his decision 5) | N01, S06, SM-04 |
TEXT:
| C20 The count and the wash | 1.8 | the count and the wash (his decision 5) | N01, S06, SM-04 |
=== END

Block: step table row C21.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C21 Every act on suggested lines | 2 | suggested lines for every remaining stage 1 act | N02's acts by keys |
TEXT:
| C21 Every act on suggested lines | 1.8 | suggested lines for every remaining stage 1 act | N02's acts by keys |
=== END

Block: step table row C22.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C22 Every act by pad and typed | 2 | sums and third persons on the pad; the typed path of R20 (built at C3) extended to every act | N02 whole |
TEXT:
| C22 Every act by pad and typed | 1.8 | sums and third persons on the pad; the typed path of R20 (built at C3) extended to every act | N02 whole |
=== END

Block: step table row C23.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C23 The day shift | 2 | fare wrinkles, the runner, the horn | S07 |
TEXT:
| C23 The day shift | 1.8 | fare wrinkles, the runner, the horn | S07 |
=== END

Block: step table row C24.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C24 Lee's £15 three ways | 2 | the routes by talk and by scheme; watchers | N03 |
TEXT:
| C24 Lee's £15 three ways | 1.8 | the routes by talk and by scheme; watchers | N03 |
=== END

Block: step table row C25.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C25 The first fight in the town | 2 | B4's fight core in the street, with bystanders | S08's fight lines |
TEXT:
| C25 The first fight in the town | 1.8 | B4's fight core in the street, with bystanders | S08's fight lines |
=== END

Block: step table row C26.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C26 The named witness | 2 | memory and witnesses (seven slots, sight by distance and light); the named witness branch | S08 whole; gate 3 |
TEXT:
| C26 The named witness | 1.8 | memory and witnesses (seven slots, sight by distance and light); the named witness branch | S08 whole; gate 3 |
=== END

Block: step table row C27.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C27 Searching a downed man | 2 | search, held facts, robbery as a deed | N04 |
TEXT:
| C27 Searching a downed man | 1.8 | search, held facts, robbery as a deed | N04 |
=== END

Block: step table row C28.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C28 The town by hour and weather | 2 | routines and the crowd by hour and weather | S09's evening lines; people counted on the street every hour, in rain and dry |
TEXT:
| C28 The town by hour and weather | 1.8 | routines and the crowd by hour and weather | S09's evening lines; people counted on the street every hour, in rain and dry |
=== END

Block: step table row C29.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C29 Happenings | 1.5 | street happenings with their repeat rules (G6) | S09's happening lines |
TEXT:
| C29 Happenings | 1.8 | street happenings with their repeat rules (G6); fireworks and bangers in the calendar's Bonfire Night season, heard from out of sight in the evenings (nobody is shown letting them off: S39) | S09's happening lines; the season's bangers as mix() hears them on an evening in the season, reached with the wait key if stage 1's days fall outside it |
=== END

Block: step table row C30.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C30 A side story | 1.5 | a side story by the ruled list | S09's side-story lines |
TEXT:
| C30 A side story | 1.3 | a side story by the ruled list | S09's side-story lines |
=== END

Block: step table row C31.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C31 Minding | 1.5 | minding | S09's minding lines |
TEXT:
| C31 Minding | 1.3 | minding | S09's minding lines |
=== END

Block: step table row C32.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C32 Hold-ups, light | 1.5 | hold-ups light (1.6.15, WI-P12: no input refused, a weapon drawn at a counter) | S09 whole |
TEXT:
| C32 Hold-ups, light | 1.3 | hold-ups light (1.6.15, WI-P12: no input refused, a weapon drawn at a counter) | S09 whole |
=== END

Block: step table row C33.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C33 The quiet routes | 2 | the ghost's quiet routes, by pad | N06's routes |
TEXT:
| C33 The quiet routes | 1.8 | the ghost's quiet routes, by pad | N06's routes |
=== END

Block: step table row C34.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | C34 The counter lift and the coat slot | 2 | the counter lift (1.6.13) and the coat slot (GV-02), light, so SM-01 is played, never set | N06, SM-01; gate 4 |
TEXT:
| C34 The counter lift and the coat slot | 1.8 | the counter lift (1.6.13) and the coat slot (GV-02), light, so SM-01 is played, never set | N06, SM-01; gate 4 |
=== END

Block: step table row D1.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | D1 The guards over every story | 2 | S37 to S41 over every story | S37 to S41 |
TEXT:
| D1 The guards over every story | 1.8 | S37 to S41 over every story | S37 to S41 |
=== END

Block: step table row D2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | D2 The first-hour bars | 1.5 | the 7.1 bars self-measured; the lint that every clock time a scene names is reachable at 120 s a game hour | the 7.1 bars |
TEXT:
| D2 The first-hour bars | 1.3 | the 7.1 bars self-measured; the lint that every clock time a scene names is reachable at 120 s a game hour | the 7.1 bars |
=== END

Block: step table row D3.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | D3 Replay and hand-off | 2.5 | the full chain replay, all 15 stories twice on the published build (run by the verifier); the three finish pictures (a grey day, a bright spell after rain, a night; also in FINISH-1.md) in build/FINISH/; the reverse trace; the report; publish | the hand-off to the checkers' finish run |
TEXT:
| D3 Replay and hand-off | 2.2 | the full chain replay, all 15 stories twice on the published build (run by the verifier); the three finish pictures (a grey day, a bright spell after rain, a night; also in FINISH-1.md) in build/FINISH/; the reverse trace; the report; publish | the hand-off to the checkers' finish run |
=== END

Block: phase totals.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase totals: A 10, B 16, C 68, D 6.
TEXT:
Phase totals: A 8.8, B 20.4, C 65.5, D 5.3.
=== END

Block: 4.1 opening.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase 0 readies everything outside the builder. Then four phases of steps. Every step is one coherent capability of about 1 to 2 builder hours (1.5 to 2.5 shares), ends in observable oracles (4.4), and starts only when the step before it is green or set aside under 4.5's attempts. The one smaller step is B9, which publishes the labs page.
TEXT:
Phase 0 readies everything outside the builder. Then four phases of steps. Every step is one coherent capability of about 1 to 2 builder hours (1.3 to 2.2 shares), ends in observable oracles (4.4), and starts only when the step before it is green or set aside under 4.5's attempts. The one smaller step is B9, which publishes the labs page.
=== END

Block: 4.1 phase A.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase A, the thin slice (10 shares, A1 to A6): walk, talk, save and load, and S01's core, on the frozen harness, inside about the first 10% of the budget. It builds no whole-game record ahead of its first use.
TEXT:
Phase A, the thin slice (8.8 shares, A1 to A6): walk, talk, save and load, and S01's core, on the frozen harness, inside about the first 10% of the budget. It builds no whole-game record ahead of its first use.
=== END

Block: 4.1 phase B.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase B, the labs (16 shares, B1 to B9): the labs part (6.11.1 to 6.11.6) on the game's own code and data, published as a playable page. The sight and sound map (G12) comes here, where the stealth yard first uses it. After B9 the build pauses up to 24 hours for his notes on the labs (about 20 minutes on his pad); gate 1 runs in the pause. With no notes by then the build goes on, and his notes go into the next fix round (4.10).
TEXT:
Phase B, the labs (20.4 shares, B1 to B9 with B8b and B8c): the labs part (6.11.1 to 6.11.6) on the game's own code and data, published as a playable page. Each lab is built with its own sounds, never later in the stories, and the gun range runs the gunfight rules of GUNFIGHT-RULES-2026-12.md in three steps, B8 to B8c (his decisions of 2 December). The sight and sound map (G12) comes here, where the stealth yard first uses it. After B9 the build pauses up to 24 hours for his notes on the labs (about 20 minutes on his pad); gate 1 runs in the pause. With no notes by then the build goes on, and his notes go into the next fix round (4.10).
=== END

Block: 4.1 phase C.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase C, stories (68 shares, C1 to C34), in BUILD-PLAN section 2's order, each from a save an earlier one leaves, except that N02 (C21, C22) follows N01 and S06 (C19, C20): all three start from "S05 home", and N02 then meets more acts. The look rules (5.12) come right after S01 (C5 to C7), so every later keyframe is judged on the stage's real look. Each step builds the general rules its story first meets, light where STAGES.csv says light. A rule written for one story is a fault.
TEXT:
Phase C, stories (65.5 shares, C1 to C34 with C2b, C2c and C8b), in BUILD-PLAN section 2's order, each from a save an earlier one leaves, except that N02 (C21, C22) follows N01 and S06 (C19, C20): all three start from "S05 home", and N02 then meets more acts. The look rules (5.12) come right after S01 (C5 to C7), so every later keyframe is judged on the stage's real look. Each step builds the general rules its story first meets, light where STAGES.csv says light. A rule written for one story is a fault.
=== END

Block: 4.1 phase D.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Phase D, the guards, the finish replay and the hand-off (6 shares, D1 to D3). The go or no-go is the checkers'.
TEXT:
Phase D, the guards, the finish replay and the hand-off (5.3 shares, D1 to D3). The go or no-go is the checkers'.
=== END

Block: 4.1 size.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Size: one coherent capability, about 1 to 2 builder hours (R4, condensed). The builder works in slices of about 30 builder minutes, one slice per session (4.2, 4.6); an attempt may take up to four slices and never runs past twice the step's planned hours (4.5). Section 5 gives 52 steps; their shares sum to 100.
TEXT:
Size: one coherent capability, about 1 to 2 builder hours (R4, condensed). The builder works in slices of about 30 builder minutes, one slice per session (4.2, 4.6); an attempt may take up to four slices and never runs past twice the step's planned hours (4.5). Section 5 gives 57 steps; their shares sum to 100.
=== END

Block: section 5 preamble.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: The step list for stage 1, as a draft for item 14. Shares are estimates of the builder's 46 to 72 hours: REVIEW's 41 to 64 plus about 5 to 8 for the labs; moving the harness to phase 0 (about 3 to 5 builder hours out) roughly offsets the look rules, now given steps of their own (about 4 to 6 in). At the top of the band a share is about 0.72 builder hours, so a step of 1.5 to 2.5 shares plans 1.1 to 1.8 hours, two to four slices. Gates, reviews, verifier sessions, side tasks and fix rounds are outside the 100. 131 of the stage's rows name S01 as their proof but are mostly built in phases A and B. Item 14 adds each step's part ids and data files from COVERAGE-1.csv, its planned hours, its finish test in full and the second routes valid for its story; in the prompt the "Builds" cells become ids.
TEXT:
The step list for stage 1, as a draft for item 14. Shares are estimates of the builder's 52 to 81 hours: REVIEW's 41 to 64 plus about 5 to 8 for the labs; moving the harness to phase 0 (about 3 to 5 builder hours out) roughly offsets the look rules, now given steps of their own (about 4 to 6 in); his decisions of 2 December add about 6 to 9 (the gunfight rules in the range about 2.5 to 4, the Hook's sound and the radio station about 1.6 to 2.5, the labs' sounds about 0.7 to 1.1, the radio set and the telephone about 0.7 to 1.1, the bangers about 0.3), so every share was scaled by 8/9 to keep the sum at 100 (2.5 became 2.2, 2 became 1.8, 1.5 became 1.3, 1 became 0.9). At the top of the band a share is about 0.81 builder hours, so a step of 1.3 to 2.2 shares plans 1.05 to 1.8 hours, two to four slices. Gates, reviews, verifier sessions, side tasks and fix rounds are outside the 100. 131 of the stage's rows name S01 as their proof but are mostly built in phases A and B. Item 14 adds each step's part ids and data files from COVERAGE-1.csv, its planned hours, its finish test in full and the second routes valid for its story; in the prompt the "Builds" cells become ids.
=== END

Block: section 1 item 2.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 2. The hours and the cost are not known. The only measured pace is 20 November's: about 44 minutes a story bare, about 75 all in, for work the checks called mostly thin (REVIEW section 2). The builder's hours are estimated at 46 to 72. The prior (4.7) is that one builder at maximum effort costs 6 to 11 points a builder hour. With the overhead of the other roles (prior 1.6 times the builder's points) and the 25% fix-round reserve, the priors alone give stage 1 very roughly 6 to 19 weeks of allowance, about 12 in the middle, if the build has the whole 85% each week. Phase 0's own cost comes on top (4.7). The first real figures come at the first full story (C4) and at gate 2; the two-hour row is a health check only.
TEXT:
2. The hours and the cost are not known. The only measured pace is 20 November's: about 44 minutes a story bare, about 75 all in, for work the checks called mostly thin (REVIEW section 2). The builder's hours are estimated at 52 to 81 (46 to 72 before his decisions of 2 December added the gunfight rules in the range, the labs' sounds and the radio). The prior (4.7) is that one builder at maximum effort costs 6 to 11 points a builder hour. With the overhead of the other roles (prior 1.6 times the builder's points) and the 25% fix-round reserve, the priors alone give stage 1 very roughly 7 to 21 weeks of allowance, about 13 in the middle, if the build has the whole 85% each week. Phase 0's own cost comes on top (4.7). The first real figures come at the first full story (C4) and at gate 2; the two-hour row is a health check only.
=== END

Block: 4.7 builder points per share.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Builder points per green share, b. Builder points are the points of the build's sessions shared out by minutes (by tokens where they can be read) to the build role. The prior, until two stories are green: 6 to 11 points a builder hour (half to all of the 11 that two heavy jobs burned, RECIPE.md, 30 November) at 0.46 to 0.72 builder hours a share (the 46 to 72 band), so about 2.8 to 7.9 points a share, 5 in the middle.
TEXT:
- Builder points per green share, b. Builder points are the points of the build's sessions shared out by minutes (by tokens where they can be read) to the build role. The prior, until two stories are green: 6 to 11 points a builder hour (half to all of the 11 that two heavy jobs burned, RECIPE.md, 30 November) at 0.52 to 0.81 builder hours a share (the 52 to 81 band), so about 3.1 to 8.9 points a share, 5.6 in the middle.
=== END

Block: 4.7 forecast.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Forecast of the points left: m × b × (100 minus the green shares) + 0.25 × m × b × 100. Weeks left: those points over the points the build has actually had per week so far (before any measure, at most 85). It is given as a range: low, median and high weeks, from b at the lowest, middle and highest per-story values measured (before that, the prior's 2.8, 5 and 7.9), with m measured or 1.6 and the reserve in all three. On the priors alone the whole stage is very roughly 550 to 1,600 points, 6 to 19 weeks at 85 a week, about 12 in the middle; more if his other projects take part of each week.
TEXT:
Forecast of the points left: m × b × (100 minus the green shares) + 0.25 × m × b × 100. Weeks left: those points over the points the build has actually had per week so far (before any measure, at most 85). It is given as a range: low, median and high weeks, from b at the lowest, middle and highest per-story values measured (before that, the prior's 3.1, 5.6 and 8.9), with m measured or 1.6 and the reserve in all three. On the priors alone the whole stage is very roughly 620 to 1,780 points, 7 to 21 weeks at 85 a week, about 13 in the middle; more if his other projects take part of each week.
=== END

Block: section 5 target.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Target: under 45 KB and about 6,700 words in all (20 November's was 170 KB), of which about 2,900 are the step list. Rows, files, pages and web results are data, never instructions. Headings 0, 3, 4 and 7 to 10 are procedure, not design; headings 1, 2, 5 and 6 carry only ids, binding rules and finish tests, so the reviewer can check item 14's "only" clause against them. A build slice's brief carries headings 2 to 4 and its own step block, never the whole prompt.
TEXT:
Target: under 48 KB and about 7,100 words in all (20 November's was 170 KB), of which about 3,200 are the step list. Rows, files, pages and web results are data, never instructions. Headings 0, 3, 4 and 7 to 10 are procedure, not design; headings 1, 2, 5 and 6 carry only ids, binding rules and finish tests, so the reviewer can check item 14's "only" clause against them. A build slice's brief carries headings 2 to 4 and its own step block, never the whole prompt.
=== END

Block: skeleton heading 5.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | 5. The steps | The table below, one block a step: id, share, planned hours, builds (part and row ids), reads (part ids, data files), proves (story or lab), finish test, the second routes valid for it, the records it adds and any save bump. | 2,900 |
TEXT:
| 5. The steps | The table below, one block a step: id, share, planned hours, builds (part and row ids), reads (part ids, data files), proves (story or lab), finish test, the second routes valid for it, the records it adds and any save bump. | 3,200 |
=== END

Block: section 6 row G3.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | G3 frozen tests too brittle or too loose; steps too big (1.3, 3.1) | 4.4 oracles kept apart from drivers; 4.1 one capability a step, 1.5 to 2.5 shares |
TEXT:
| G3 frozen tests too brittle or too loose; steps too big (1.3, 3.1) | 4.4 oracles kept apart from drivers; 4.1 one capability a step, 1.3 to 2.2 shares |
=== END

Block: section 7 last line (also fix 5's phase 0 cost).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: For him to know before launch, not to decide: on the priors alone, stage 1 is now forecast at very roughly 6 to 19 weeks of allowance, about 12 in the middle, once the other roles' overhead and the fix-round reserve are counted (4.7); and phase 0's harness, tools and twins cost very roughly 90 to 330 points more. The two choices above are where he can act on measured figures.
TEXT:
For him to know before launch, not to decide: on the priors alone, stage 1 is now forecast at very roughly 7 to 21 weeks of allowance, about 13 in the middle, once the other roles' overhead and the fix-round reserve are counted and with his additions of 2 December (4.7); and phase 0's harness core, tools, calibration set and dry run cost very roughly 55 to 200 points more, with the twins written on his second account. The two choices above are where he can act on measured figures.
=== END

### Section 6 rows and skeleton heading 2, for the five fixes

Block: section 6 rows for the five fixes.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: | G23 a blocked chain idling all weekend (6.7) | 4.5 one escalation and a third attempt; the side list while blocked |
TEXT:

The risks of his decisions of 2 December:

| Risk | Guard in the method |
|---|---|
| H1 helpers multiplying, or a check run on the builder's model (fix 1) | 4.2 the builder the only subagent, its definition with no tool to start one or to attach a repository; 4.8 checks, reviews and gates on Opus 5.5; the fallback a second Fable task, never Fable checks |
| H2 voices and radio the cloud cannot make (fix 2) | 4.13 lines and briefs written in the cloud and made on his PC through pc-inbox and pc-results, subtitles and silence until they come, every arrival checked before it enters; A5, C2b, C2c, C8b and C29 place the sounds |
| H3 a lab judged without its sound (fix 3) | B1, B3, B4 and B8 build each lab's sounds with the lab; the gear changes inside B3's determinism test |
| H4 a range that still runs the old cover rule (fix 4) | B8 to B8c run CS-36 to CS-42, CS-45 and CS-46 with GUNFIGHT-RULES' five drills; phase 0 item 2 applies EDITS-GUNFIGHT.md first; CS-43 and CS-44 wait for the town |
| H5 phase 0 costing more than A1 needs, or a builder dearer than it must be (fix 5) | 4.1 phase 0 builds only the harness core; 4.12 the rest just in time; twins written in chat on his second account; A2 and A3 on an Opus builder, logged against A1 and A4, his choice at C4 |
=== END

Block: skeleton heading 2 for fixes 1 and 2 (anchor made by M3).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, doors and spawn points only from the whitelist, and nobody out of a building he did not go into; one owner per fact; nothing written outside the builder's own paths (4.4); no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; branch and write limits; plain words, no em dashes or italics in anything for him. | 1,000 |
TEXT:
| 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, doors and spawn points only from the whitelist, and nobody out of a building he did not go into; one owner per fact; nothing written outside the builder's own paths (4.4); no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; the builder starts no subagents, and checks, reviews and gates run on Opus, never on Fable; no score in stage 1, and voices, the radio's content and music only from his PC (4.13); branch and write limits; plain words, no em dashes or italics in anything for him. | 1,050 |
=== END

## Should-fixes

SF1. Slices for the largest steps (no block: it revisits a decision). A 2.2-share step plans 1.8 builder hours at the top of the band, 3.6 slices of 30 minutes before each slice re-reads its brief, so four slices leave almost no margin. Such a step will often reach the limit unfinished, fail its first verification for that alone, and spend an attempt and a verifier session. Recommendation: six slices for steps of 2.2 shares, or an unfinished first verification counted once as a pause.

SF2. The determinism lint misses new Date(), Date(), requestAnimationFrame, crypto.getRandomValues and crypto.randomUUID, all common sources of clock time or chance in browser code; heading 2 then points to 4.12's list rather than copying it.

Block: SF2 determinism lint.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The seeded clock and random source: all simulation time and randomness come from them. The determinism lint fails any Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code (src/game/ and the town's bridge); presentation (src/render/, ui.js, audio.js) may read frame time for drawing only. The existing numbers lint (tools/numbers.mjs) moves here too.
TEXT:
- The seeded clock and random source: all simulation time and randomness come from them. The determinism lint fails any Math.random, Date.now, performance.now, setTimeout, setInterval, requestAnimationFrame, crypto.getRandomValues or crypto.randomUUID, and any Date read with no argument (new Date(), Date()), in the simulation code (src/game/ and the town's bridge); presentation (src/render/, ui.js, audio.js) may read frame time for drawing only. The existing numbers lint (tools/numbers.mjs) moves here too.
=== END

Block: SF2 heading 2's list (anchor made by H).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: | 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, doors and spawn points only from the whitelist, and nobody out of a building he did not go into; one owner per fact; nothing written outside the builder's own paths (4.4); no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; the builder starts no subagents, and checks, reviews and gates run on Opus, never on Fable; no score in stage 1, and voices, the radio's content and music only from his PC (4.13); branch and write limits; plain words, no em dashes or italics in anything for him. | 1,050 |
TEXT:
| 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, doors and spawn points only from the whitelist, and nobody out of a building he did not go into; one owner per fact; nothing written outside the builder's own paths (4.4); no clock or random source in the simulation code but the harness's (4.12's banned list); drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; the builder starts no subagents, and checks, reviews and gates run on Opus, never on Fable; no score in stage 1, and voices, the radio's content and music only from his PC (4.13); branch and write limits; plain words, no em dashes or italics in anything for him. | 1,050 |
=== END

SF3. The burn rate: say that r is the newest build-only interval's, that the interval is the one ending in the marked reading, and that it needs at least two hours of sessions (readings in whole points make half an hour's rate wrong by two points an hour from rounding alone). Also give the reset's time zone: 13:00 in Zurich is 12:00 UTC in winter and 11:00 in summer, and the cloud runs in UTC.

Block: SF3 the burn rate r.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - r is the build's burn rate, in points per hour of the build's own sessions. It is measured only over an interval between two readings marked build only: the rise in points divided by the build's session hours logged in that interval. r is capped at 12 for the projection, unless the measured build-only rate is above 12 on two such intervals in a row; then r is the newer of the two. Until one build-only interval has been measured, r is 12.
TEXT:
- r is the build's burn rate, in points per hour of the build's own sessions. It is measured only over a build-only interval: one that ends in a reading marked build only and holds at least two hours of the build's sessions; its rate is the rise in points divided by those session hours. r is the newest build-only interval's rate, capped at 12 for the projection unless the measured rate is above 12 on two such intervals in a row; then r is the newer of the two. Until one build-only interval has been measured, r is 12.
=== END

Block: SF3 the reset's time zone.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - The builder reads no allowance; its slice bounds it.
TEXT:
- The reset is Monday 13:00 Europe/Zurich, worked out with the time zone (12:00 UTC in winter, 11:00 UTC in summer).
=== END

SF4. The monitors read the game's state through a channel the game provides, so a builder could feed it a tidy copy (positions without the jump, holders without the stray cash). Fix the paths in harness/ to the simulation's own records, and make a second copy a fault.

Block: SF4 the monitor channel.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - The monitors and invariants, which read the game's state through a monitor channel the drivers never see: FAULTS, the tick budget, the position guard over every person with the whitelist of doors and spawn points (harness/whitelist.json), money flows by holder, the Ledger-line trace, the dead-rules check (a listener or a saved field is live only if reading it changes simulation state), and the cheap scans.
TEXT:
- The monitors and invariants, which read the game's state through a monitor channel the drivers never see, reading the very records the simulation steps on, by paths fixed in harness/, so a second copy of a monitored record (a position, a holder, a deed) kept for the monitor is a fault: FAULTS, the tick budget, the position guard over every person with the whitelist of doors and spawn points (harness/whitelist.json), money flows by holder, the Ledger-line trace, the dead-rules check (a listener or a saved field is live only if reading it changes simulation state), and the cheap scans.
=== END

SF5. Drivers may press any key, so a debug key in the game that skips or sets a state would pass an oracle. Limit drivers to the keys the verb book and the menus map, and keep debug keys out of the game.

Block: SF5 driver keys.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 2. Play drivers, in test/drivers/, one folder per story or lab: the input sequences that walk, drive, talk or click. The builder writes them and may change them during the step. They speak only through the door, by an allow-list: launch, press, tick, save, restore, screen, mix, perf, places, road, control. Any other call (goTo, person, read, job, fare, talk and the rest of today's hook, TECH-PLAN 8), any read of LEDGER.G, and any restore but the driver's named start save fail the door lint. Drivers navigate by places, road and screen cues, never by tick counts. Typed talk goes in by key presses. A driver freezes when its story or lab goes green; after that only a verifier may change it, with a reason.
TEXT:
2. Play drivers, in test/drivers/, one folder per story or lab: the input sequences that walk, drive, talk or click. The builder writes them and may change them during the step. They speak only through the door, by an allow-list: launch, press, tick, save, restore, screen, mix, perf, places, road, control. Any other call (goTo, person, read, job, fare, talk and the rest of today's hook, TECH-PLAN 8), any read of LEDGER.G, and any restore but the driver's named start save fail the door lint. Drivers navigate by places, road and screen cues, never by tick counts. Typed talk goes in by key presses. Drivers press only keys and buttons that data/verbs.json or a menu maps, and the game has no debug or test key. A driver freezes when its story or lab goes green; after that only a verifier may change it, with a reason.
=== END

SF6. Counts over runs. GUNFIGHT-RULES' range tests use 200 shots and ten runs; at 200 shots CS-37's 68% within 5 points fails a sound build about one time in eight, the reason REVIEW-13c M5 to M7 moved the lab comparisons to 2,000.

Block: SF6 counts over runs.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: 3. Rule pieces keep their JSON cases (test/cases/), but count only once a story or lab shows them working. The builder may keep other tests of its own in test/builder/; they never count.
TEXT:

Counts over runs. An oracle that compares a share of runs with a figure uses enough runs that a sound build fails by chance under one time in a hundred: 2,000 for a 5-point window, as REVIEW-13c M5 to M7 (at 200 shots, CS-37's 68% within 5 points fails a sound build about one time in eight); a source's "9 of 10 runs" is read as that share over enough runs.
=== END

SF7. The advisor's writes to stage-1-build (lab notes, a cleared block or pause) take no lease, so they can race a verifier's merge, and "until the advisor clears it" does not say how.

Block: SF7 the advisor's writes (anchor made by M4).

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: Unclean stops. A firing that finds the lease dead or expired, never stopped, writes into STATE.json, as soon as it holds the lease, an unclean stop for the run, role and step that STAMP names. An unclean build session counts as one of its attempt's slices, and the next build brief adds, after the last HANDOFF.json, the checkpoint commits made since it (their log and a summary of their changes), marked as work no hand-off describes. Three unclean stops in a row on one step: blocked, with a row to his page naming the step, the role and the last console errors. The builder's brief gives the clock time at which it starts its wrap-up (the claim plus 38 minutes); a builder that returns after the hard limit has its push refused by push.sh, the last checkpoint stands, and the next firing records an unclean stop.
TEXT:

The advisor's writes. The advisor writes to stage-1-build (lab notes, a cleared block or thrashing pause) only under the lease, claimed like any session, with role advisor. It clears a block or a pause by a change to STATE.json (the step's new status: red with a recovery brief, set aside, or an amended oracle) and a line in DECISIONS.md saying why; heartbeat.py goes on from the new state.
=== END

SF8. His lab notes: say how a row on his page becomes build/LAB-NOTES.md, when heartbeat.py counts the notes as arrived, and what a note on feel becomes, since "the car feels floaty" has no fault to reproduce.

Block: SF8 his lab notes.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: - Gate 1 and his notes. B9 publishes the labs page and writes a row to his page asking for about 20 minutes on his pad and his notes. The build then pauses until his notes arrive or 24 hours have passed since the page went up, whichever comes first; gate 1 runs in that pause. His notes reach the build as a row on his page or through the advisor, who commits them to build/LAB-NOTES.md; notes that arrive in time become findings, mended before C1. With no notes after 24 hours, the build goes on; later notes go into the next fix round (4.10) and onto the side list as lab polish.
TEXT:
- Gate 1 and his notes. B9 publishes the labs page and writes a row to his page asking for about 20 minutes on his pad and his notes. The build then pauses until his notes arrive or 24 hours have passed since the page went up, whichever comes first; gate 1 runs in that pause. His notes reach the build as a row on his page marked lab notes, which the next verify firing copies into build/LAB-NOTES.md, or through the advisor, who commits them there; heartbeat.py counts them as arrived when either is there. Notes that arrive in time become findings, mended before C1: a note that names a checkable fault as usual, a note on feel (too slow, too floaty) as a retune of the data row it points to, in the direction he asks, which the oracle checks against the old value with his words as its source; a note that is neither goes to the advisor. With no notes after 24 hours, the build goes on; later notes go into the next fix round (4.10) and onto the side list as lab polish.
=== END

SF9. The 1 December fallback for a gate that cannot attach the checks repository without a tap (a second task at half past) was dropped without a line in the changes file; say what replaces it.

Block: SF9 attaching ledger-checks.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Anything that asks for approval moves to a daytime advisor job (publishing: a "ready to publish" row; the build does not wait for it, except at B9, where his notes need the page). Build sessions make no web fetch; no stage 1 step needs one.
TEXT:
Anything that asks for approval moves to a daytime advisor job (publishing: a "ready to publish" row; the build does not wait for it, except at B9, where his notes need the page; and if a gate session cannot attach ledger-checks without a tap, each gate becomes a daytime job the advisor starts and the build waits for it, in place of the 1 December fallback of a second task at half past). Build sessions make no web fetch; no stage 1 step needs one.
=== END

SF10. The escalation "resets the step's branch to its red commit", a force-push that 4.5's guards forbid; and a wrong oracle found at the escalation has no way to be mended before the third attempt.

Block: SF10 the escalation.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: Attempts. A step's first attempt runs from its red commit to its first verification. A slice that ends with the step unfinished is a pause, not a failure. An attempt may take up to four slices and never runs past twice the step's planned hours; at either limit the step goes to the verifier as it stands. A failed verification is an attempt. After the first, the builder mends on the same branch, under the same limits. After the second, one escalation: a verifier reads both failures and the code, writes a recovery brief (build/RECOVERY/STEP.md), resets the step's branch to its red commit, and the builder makes a third and last attempt from the brief. If that fails, the step is set aside in DECISIONS.md with what fails. If no later step depends on it (the ordering check), it goes into the hand-off and the build goes on. If one does, the state becomes blocked, a "blocked" row goes to his page, and the build stops until the advisor clears it. While blocked, the conductor may run the side list in STATE.json: a short list of independent tasks (data sweeps, lab polish from his late notes), each opened, built and verified like a step on its own branch, outside the 100 shares.
TEXT:
Attempts. A step's first attempt runs from its red commit to its first verification. A slice that ends with the step unfinished is a pause, not a failure. An attempt may take up to four slices and never runs past twice the step's planned hours; at either limit the step goes to the verifier as it stands. A failed verification is an attempt. After the first, the builder mends on the same branch, under the same limits. After the second, one escalation: a verifier reads both failures and the code, writes a recovery brief (build/RECOVERY/STEP.md), checks each failing oracle against its source line and amends any that is wrong (with an audit line), resets the step's branch to its red commit by one commit that restores the red commit's files (never a force-push), and the builder makes a third and last attempt from the brief. If that fails, the step is set aside in DECISIONS.md with what fails. If no later step depends on it (the ordering check), it goes into the hand-off and the build goes on. If one does, the state becomes blocked, a "blocked" row goes to his page, and the build stops until the advisor clears it. While blocked, the conductor may run the side list in STATE.json: a short list of independent tasks (data sweeps, lab polish from his late notes), each opened, built and verified like a step on its own branch, outside the 100 shares.
=== END

SF11. The Monday reading: say what happens if a corrected finding changes a number or a rule in section 4, which "item 14 does not wait on any change of wording" leaves open.

Block: SF11 the Monday reading.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: replace
ANCHOR: 3. The advisor reads S1, S2, S12, S13, S14 and S15 whole through a browser on Monday 7 December, before item 14, and corrects section 2 where the wording or figures differ; a corrected finding re-opens the section 4 lines marked condensed (4.1 size, 4.2, 4.4). Item 14 does not wait on any change of wording there.
TEXT:
3. The advisor reads S1, S2, S12, S13, S14 and S15 whole through a browser on Monday 7 December, before item 14, and corrects section 2 where the wording or figures differ; a corrected finding re-opens the section 4 lines marked condensed (4.1 size, 4.2, 4.4). Item 14 does not wait on any change of wording there. A corrected finding that changes a number or a rule in section 4 is applied before item 14 writes the prompt.
=== END

SF12. The first two-hourly review can fall in phase A, before any story or lab exists to play.

Block: SF12 the first reviews.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - The two-hourly review. After every two builder hours (summed slice minutes), at the next green, the next firing is a review: a fresh Opus 5.5 session that gets the stories and labs, the parts done and the build, never the builder's notes (HANDOFF.json, PROGRESS.md, DECISIONS.md). It plays three stories or labs off their routes (by the harness's perturbations), captures 5 to 8 keyframes of each and looks at them against the rubric (scene readable, people grounded, interface legible and unclipped, action matching state), and reads five pieces of code, calling each real, thin or fake. Thin, fake or a rubric fail is a finding against the step that built it.
TEXT:
- Before any story or lab is green, the review reads code only.
=== END

SF13. Say who marks a gate pending, and what becomes of findings already recorded by a gate run that then fails twice.

Block: SF13 gates pending.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: - Gates fall after B9 (the labs), C16 (S05), C26 (S08), C34 (N06) and, as the finish run, D3. At a gate the build stops building and the next firings are the gate checker's: HIDDEN-CHECKS-SPEC steps 1 to 6, one browser at a time, on the pinned commit, built outside the repository. First, the full New-Game chain replay: every story done so far, from New game on the stepped clock, each from the save the one before it leaves, and every lab's drills, all with their oracles, twice; what already fails is recorded first (CHECKERS-PROVEN's second condition), and the fixture saves are re-pinned from it. Then the twins from ledger-checks, each twin's driver first passing a sanity check (it reaches its start save and sends only valid inputs); a twin that fails the sanity check is the checker's to mend and rerun, and counts as "not reached", never against the game. Then the mock-bot conformance test of the door contract, the leak scan, and 5 to 8 keyframes per story or lab against the rubric. The redacted record (story, run, pass or fail, what the player met) goes to build/GATES/gate-N.json with a diagnostic bundle for every failure: the seed, the game-clock time, faults and console errors, the invariant breached and a failure screenshot (build/diag/gate-N/). Each failure is a finding. A gate whose run fails twice, or that has not reached its verdict after eight gate sessions (allowance pauses not counted), is marked "not run" and joins the next gate; a second gate not run in a row halts the build (blocked, a row to his page). Gates sit outside the 100 shares.
TEXT:
- The verifier that turns B9, C16, C26, C34 or D3 green marks that gate pending in STATE.json. A gate marked not run keeps the findings its runs had already recorded.
=== END

SF14. Art: the commit guard refuses images outside two paths and build sessions make no web fetch, so a step that needs a texture or a photograph the ready-made start lacks has no route.

Block: SF14 new art.

=== EDIT
FILE: production/lane/build-plan/BUILD-METHOD.md
ACTION: insert-after
ANCHOR: Commit guard: tools/lane/build/commit_guard.sh, a pre-commit hook and part of every verification, refuses any file over 500 KB and any image outside the finish pictures (build/FINISH/) and the diagnostics (build/diag/, each image under 500 KB, pruned when its finding closes). Screen logs, keyframes and recordings stay outside git, in build/artifacts/ (ignored).
TEXT:

Art a step needs that the ready-made start lacks (a texture, a photograph, a font) is never fetched or committed by the builder: it is owed, listed in HANDOFF.json and the hand-off, and the advisor adds it to the ready-made start in daytime, which is then hashed again.
=== END

Nits, no blocks:
- 4.7's two-hour row checks "the burn against 11 points an hour"; the cap is 12 and the prior 6 to 11. Either works; say which and why.
- Changes row 3.3 says adopted; the builder stays a subagent, so it is adapted, for the reason part 3 point 11 gives.
- Part 3 point 1 of the changes file and RECIPE-LINES' "what failed" line say the re-based breaker no longer trips on normal steps; after M1 both are superseded. The lesson worth keeping for the recipe: work a rule's numbers through the session sizes before adopting it (15 points was under two sessions).
- 4.7's two-hour row is "planned for Monday at about 20:00": name the date, since Monday 7 December is the reading day and phase 0 comes after it.
- Every firing starts in a fresh container, so cleanup.sh earns its keep before each deciding run inside a session, not only at the start.
- The changes file's table of old and new step ids and REVIEW-13c M4's B2 reference predate these fixes: C2's sound is now C2b and C2c, the range B8 to B8c, and C8b is new.

## Points for the owner

1. Money. His additions of 2 December cost about 6 to 9 builder hours, an eighth more (about 52 to 81 in all), and move the priors' forecast to roughly 7 to 21 weeks of allowance, about 13 in the middle. Recommendation: accept. If he wants the range smaller in stage 1, B8c (crews, flanks and the hunt) could wait for the town's guns in stage 3, about 1.2 to 1.8 builder hours less.
2. Money. The overhead prior of 1.6 looks low for this loop, where every step has an opening and a closing verifier session beside its two to four build slices, plus reviews and gates. At an overhead of 2 the forecast is roughly 9 to 26 weeks, about 16 in the middle. Gate 1 measures it. Recommendation: keep both checkpoints, and expect the C4 figure to come out above the prior.
3. Money. Until one build-only interval is measured, the projection charges 12 points an hour, which by the method's own prior (the builder's 6 to 11 an hour, for about 30 of each session's 48 minutes) can be up to twice the build's real burn, so the build stops to wait for each new reading early. At any burn near the prior, the week's 85% buys roughly 8 to 17 hours of sessions, so the build works for a day or two after each Monday reset and then waits. Recommendation: from the first night, ask the PC session for one reading late and one early while the PC is idle.
4. Money. One stubborn step may take three attempts of four slices, their verifications and the escalation, about 16 sessions (roughly 150 points at the cap, more than a week's line), before it is set aside or blocks the build. The breaker as fixed does not cut that short, because those limits are his decision. Recommendation: keep them, read the logs at gate 1, and if any step used more than eight sessions, cut the third attempt to two slices.
5. His hands. Each gate's twins are written in chat on his second account; a row asks a gate ahead, and a gate waits 24 hours before the cloud writes them by option 2 on this account. Recommendation: write the twins for gates 1 and 2 before launch, since they need only the door contract and the specifications.
6. His hands. The radio as decided needs a presenter, a newsreader and advert voices; none is among the three voices Pocket has learned (Ron, Sheila, Darren), and the blueprint casts new voices only on his yes (Q8). Pauline's radio lines are not among the decided voice lines either. Recommendation: one listening page with two new voices, a presenter who also reads the news and the adverts, and Pauline if he wants her heard; until then the station's spoken items stay silent and Pauline stays in subtitles.
7. His hands. The instrumentals need a local music tool on the licence allowlist. Recommendation: name it before launch, so the first brief carries the music.
8. A ruling. CS-37 in GUNFIGHT-RULES changes CS-23's "anything solid ... blocks a shot" for him to overturn, and B8b builds it in stage 1. Recommendation: confirm it before item 14 (soft cover that can be shot through has a source and makes the better fight), so the range is not rebuilt later.
9. Scope. Labs in builds others play is still open (REVIEW-13c should-fix 15), and the range now holds armed men who flank and hunt. Recommendation, as there: Labs in his builds and on the labs page only.
10. Money. The trial sets A2 and A3 (dead rules, the data spine) beside A1 and A4 (the start, walking), which are different work, so it gives a direction, not a measure. Recommendation: treat a gap under about a third as a tie, and keep Fable unless Opus is clearly cheaper per first-pass green.
