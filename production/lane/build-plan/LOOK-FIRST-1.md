# LOOK-FIRST-1: the three look steps before the labs

Written 7 December 2026 for production/lane/advisor/jobs/LOOK-FIRST-1.md, after his pick "Look before the labs" (RULINGS.md, 7 Dec build-order line). Branch lane-2026-11, from STORY-ADOPT-1's head (f615c3ae8), whose changes are kept. C5, C6 and C7 keep their ids, shares, marks, builds and routes; they now run after A6 and before B1. The gates stay after B9, C16, C26, C34 and D3.

## Shortfalls first

1. Gaps the move did not cause, left open (the brief moves checks, it does not add new ones): the fish dock and the Old Basin (C7b) have no night-readability line (review lesser 6); the constable, an AX-11 key object built at C13, has no AX-11 line (lesser 7); 5.12.8's "the hill built, not hazed" names a hill no step lists; C6 proves a bright spell before 2.1.4's weather states are built (C28), and C5 and C7 reach Tuesday 14:00 and 22:00 before the wait key (C10). All of these were the same in the old order. For the advisor.
2. The checks placed at later steps live in those steps' Finish lines and in seven coverage notes, not in coverage rows of their own (lesser 9). The verifier writes oracles from the step block, so they are seen; a tool counting rows by step will not see them.
3. STAGE-1-PROMPT.md is now 52.8 KB against BUILD-METHOD section 5's target of under 48 KB (it was 50.0 KB before this job).
4. COVERAGE-1.csv on stage-1-build may already hold a verifier's status changes; the bring-up below says how to carry it without losing them.

## The new order, A6 to B1

1. A6 Saving and loading
2. C5 The grade and the light
3. C6 Wet streets and rain
4. C7 Night and air
5. B1 The Labs menu and the walking lab

The whole order, as heartbeat.py --new-state gives it from the new prompt (60 steps, shares 100.0, every step todo, first A1):
A1 A2 A3 A4a A4 A5 A6 C5 C6 C7 B1 B2 B3 B4 B5 B6 B7 B8 B8b B8c B9 C1 C1b C2 C2b C2c C3 C4 C7b C8 C8b C9 C10 C11 C12 C13 C14 C15 C16 C17 C18 C19 C20 C21 C22 C23 C24 C25 C26 C27 C28 C29 C30 C31 C32 C33 C34 D1 D2 D3

## Each moved or split check and its new home

Before the move the three steps ran after B1 to C4, so the labs, the cab (B2), the light cue (B6), the crowd and its props (C1), its bodies, faces and clothes (C1b), the act menu (C3) and the Ledger (C4) were in reach of their tests. Each check that needed one of them now sits at the step that builds it, or a later one, as an extra Finish line marked "From C5", "From C6" or "From C7", and the moved block says where. No test's wording was loosened. Heading 5's first line says what such a line is.

| Check (moved step) | Stays at the moved step | New home |
|---|---|---|
| AX-11's colour-blind pass (C5) | the cues built by C5: usable doors and prompts, the talk screen, the high-contrast edge on who is about | the cab at B2; the light cue at B6; the cues C1 to C4 add (the high-contrast edge on the crowd, the act menu, the Ledger's pages) at C4 |
| Street to shop within 4.5 s (C5) | named as Mickey's front office, A4a's interior | each shop interior C1 to C4 add, at C4 |
| No black frame (C5) | every S01 place (A4a's) | every lab at B9; the shop interiors C1 to C4 add at C4 |
| Grime and contact darkening, 5.12.5 (C5) | Quay Street's building pieces, kerbs, lamp columns | every lab's materials and props at B9; the cab's paint and what C1 and C1b add at C1b |
| Period lettering, 5.12.9 (C5) | Quay Street's shopfronts | anything C1 adds, at C1b |
| The grey-day view (C5) | on Quay Street | with the crowd drawn, at C1b |
| Every lit outdoor material has a wet row (C6) | Quay Street's materials | every lab's materials and props at B9; the cab (rain on its roof and bonnet, its dry underside) and C1's and C1b's props, bodies and clothes (drying indoors) at C1b |
| The bright spell after rain (C6) | on Quay Street | with the crowd drawn, at C1b |
| The yard and dock readable at night (C7) | as Mickey's yard (4.3.1) and the quay at the ferry landing (4.2.1), both built at A4a | S05's dark way (the yard, the lane behind the warehouses, the landing) at C16, the 5 m disc round Frank above 0.05; a tighter check, since the old C7 also ran before those lanes were built |
| 5.11.4's standards (C7) | Quay Street's buildings, interiors, wet ground, lights | the cab, C1's props and C1b's people, clothes and hair, at C1b |
| The frame rows on High, TP-06.3 (C7) | perf() over 600 ticks with the wet mirror on | with the crowd and the wet mirror on, frame rows, draw calls and triangles, at C1b |
| The night view (C7) | on Quay Street | with the crowd drawn, at C1b |

What the moved steps read and name, checked against what exists by A6:
- C5 reads 5.11.1 and 5.11.2 (homed in phase 0) and light-weather.json (A3). It also reads 5.3.2 (built at C6) and 2.1.4 (built at C28), both later than C5 before the move too; the block now says they are read for their standards only, as heading 4 allows.
- C6 reads 5.12.2 and 5.12.5 (C5, before it) and light-weather.json (A3).
- C7 reads 5.12.2 (C5), 8.11.1 (A1) and tune.json (A3). Its lamps are Quay Street's two columns (4.1.1, A4a); Frank is A4's.
- The moved Proves lines name no story id, so order_check reads no story as proved there.

## The share lines

Each step's share is unchanged (C5, C6 and C7 are 1.7 each, 5.1 together). The moved steps' 5.1 is listed against phase A, the phase they now run in, and taken from phase C:
- STAGE-1-PROMPT heading 5: "Shares sum to 100.0 (A 15.7: A1 to A6 with A4a 10.6, then the look 5.1; B 19.5; C 59.8; D 5.0)".
- BUILD-METHOD 4.1: phase A "15.7 shares: A1 to A6 with A4a, 10.6, then C5 to C7, 5.1", "about the first 16% of the budget"; phase C "59.8 shares, C1 to C34 ... less C5 to C7, which run in phase A"; phases B (19.5) and D (5.0) unchanged.
- BUILD-METHOD section 5's phase totals: A 15.7, B 19.5, C 59.8, D 5.0, over 60 steps (42 first, 18 volume).
15.7 + 19.5 + 59.8 + 5.0 = 100.0. Summed by step from the new state: A 10.6, the look 5.1, B 19.5, C 59.8, D 5.0. No tool reads the phase lines; cover_check and heartbeat.py sum the step shares (100.0).

## Files changed, and files that needed nothing

Changed:
- production/lane/build-plan/STAGE-1-PROMPT.md: the three blocks moved after A6 (ids unchanged), with their Reads, Proves and Finish lines as above; extra Finish lines in B2, B6, B9, C1b, C4 and C16; heading 5's first line; heading 6 says the labs are built under the look.
- production/lane/build-plan/BUILD-METHOD.md: section 5's three rows moved after A6 with their proofs updated, and the B2, B6, B9, C1b, C4 and C16 rows' proofs; 4.1's phase A and phase C lines and the look sentence; the phase totals.
- production/lane/build-plan/COVERAGE-1.csv: notes on seven rows (5.4.2, 5.11.4, 5.12.1, 5.12.5, 5.12.9, TP-06.3, AX-11) saying where their later checks live. No built_in_step changed: the ids did not.

Needed nothing:
- STAGES.csv lists no order and no step (its columns are stage, hours, reuse and source).
- FINISH-1.md names no build order; its "mended before C1" and gate lines stay true, and its three finish pictures at D3 keep the full views.
- NEW-STORIES.md names no build step (its "C1 to C10" is the courting draft's own numbering).
- Gates and counts: the gates after B9, C16, C26, C34 and D3 (heading 4; heartbeat.py), "after B9 ... mended before C1" (heading 7), "built at B1 to B8c" (heading 6), the trial at A4 and the first full story at C4 all stay true.

## Checks run

From stage-1-phase0's tools (git show origin/stage-1-phase0:tools/lane/build/...) in a scratch tree, with its harness/whitelist.json and base-list.json, pointed at this branch's production/lane/blueprint and production/lane/build-plan, as launch.sh does; run before and after the review's fixes, the same each time:
- cover_check.py: 641 lines, 60 steps, shares 100.0, 0 failures (selftest 11 of 11 hold).
- order_check.py: 641 lines over 60 steps, 0 failures (selftest 3 of 3 hold).
- heartbeat.py --new-state on the new prompt: 60 steps in the order above, shares 100.0, all todo, first A1; gates after B9, C16, C26, C34 and D3.
- launch.sh's composition checks, rerun by hand: the state's order equals BUILD-METHOD section 5's table order, and its steps equal COVERAGE-1.csv's built_in_step set (P0 aside).
- Every added line: no em dash, no italics, nothing against canon's content rule.

## Review

Fresh reviewer: Claude Opus 5.5 at high effort, a headless read-only session that had not seen the work, given the problem and the files (production/lane/build-plan/REVIEW-LOOK-FIRST-1.md). Verdict: PASS WITH FIXES, three must-fixes, eleven lesser points. It found every moved Reads part present or plainly read for its standard only, the new homes the right steps with the same tests, and the shares, counts and gates true.

Applied, each once:
- Must-fix 1: AX-11's pass over the cues C1 to C4 add (the high-contrast edge on the crowd, the act menu, the Ledger's pages) is a Finish line at C4, with the BUILD-METHOD row and the AX-11 note.
- Must-fix 2: street to shop within 4.5 s, and no black frame, over each shop interior C1 to C4 add, at C4 rather than the C1b the reviewer named: C4 is the step the old C5 followed, so it reaches every interior the old test reached (the caff's set comes at C2c), not only C1's.
- Must-fix 3: every lab's materials and props carry C5's grime and C6's wet rows, and no lab shows a black frame, as a Finish line at B9 (the reviewer's first option; making them invariants would change heading 4 and the frozen harness's monitors).

Lesser points applied: 4 (C1b's perf line logs draw calls and triangles too); 5 (C1b names the cab's paint, rain on its roof and bonnet, its dry underside, and clothes drying indoors); 10 (heading 5's first line says what LOOK-FIRST-1 is and what a "From C5" line means).

Not applied, and why:
- 6 and 7 (the fish dock at night at C7b; the constable's AX-11 line at C13): gaps the move did not cause; adding tests is outside this job. Shortfall 1.
- 8 (the targeted regression's "story or lab just before" at B1 and C5): every targeted regression already replays S01 from New game, which covers A6's save and Quay Street; no change needed.
- 9 (coverage rows for the new checks): new rows would put AX-11 and others under a second built_in_step and blur their one home; the notes carry it. Shortfall 2.
- 11: no action (it confirms D3's finish pictures keep the full views).

## Paths the bring-up into stage-1-build must carry

Under the lease, before B1 opens (C5 is now the step after A6). Taken from lane-2026-11 at this job's commit, together with ADOPT-1's list (production/lane/build-plan/ADOPT-1.md, "Paths a bring-up into stage-1-build must carry"), which already names STAGE-1-PROMPT.md and COVERAGE-1.csv:
- production/lane/build-plan/STAGE-1-PROMPT.md (whole)
- production/lane/build-plan/BUILD-METHOD.md (whole; launch.sh's order check compares it with the prompt, so the two go together)
- production/lane/build-plan/COVERAGE-1.csv: whole if no verifier has changed it on stage-1-build since the launch; if one has (a green step updates its rows), carry only the seven notes cells named above and ADOPT-1's four notes onto stage-1-build's copy, so no status is lost
- production/lane/build-plan/LOOK-FIRST-1.md and REVIEW-LOOK-FIRST-1.md (records; nothing reads them)
- build/STATE.json, changed by hand: the entries for C5, C6 and C7 moved, whole and unchanged, to sit after A6 and before B1, so the step ids read in the order above; nothing else in it changes (statuses, attempts, slices, gates, sessions). heartbeat.py takes the next step from that order, so without this change B1 opens after A6.

After the bring-up: rerun cover_check.py and order_check.py on stage-1-build's tree, and check STATE.json's step ids against the prompt's block order.
