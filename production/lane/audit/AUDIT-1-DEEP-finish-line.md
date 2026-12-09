# AUDIT-1-DEEP-finish-line: stage 1's finish line and the PC's owed work (audit part 1, job Q, area 1)

Written 9 December 2026 by the second account's audit session (ACCT2-AUDIT-1, job Q), branch pc2/audit-1. The area as AUDIT-1-MAP.md section 4 sets it. The question: can every finish-line item be judged on the day D3 goes green, and for each that cannot, what must start when, on which machine, at what cost? Facts with their files; recommendations only as the kind of job that would close a gap; sizes and dates marked ESTIMATE are this audit's.

Read whole: FINISH-1.md (lane-2026-11 11df33849); EXPERIENCE-BOTS-v2-2026-12.md sections 1 to 7. Read in part: BUILD-METHOD.md (sections 1, 4.5, 4.7, 4.8, 4.12, 4.13, 5's D steps); STAGE-1-PROMPT.md (by search: the D steps, the talk line, SM-04, SM-08); stage-1-build a7cfc5377's harness/README.md and build/STATE.json (harness_due, launch); wip 08c663945's production/orders/2026-12-07.md (the PC's newest order, by search); pc-inbox 6c467cdfe; pc-results ebb310f14; GUARDS.md row D8. Not read: blueprint 7.18 itself (FINISH-1 quotes its stage 1 lines), the PC's own task files on his machine.

## Shortfalls first

1. Whether the PC can run the bots at all (four browsers at once, for 10 to 13 continuous hours) is an estimate in EXPERIENCE-BOTS-v2 section 4.2; no bot has been built or run.
2. The finish run's cost below is this audit's ESTIMATE of what the records leave unsized, not a measurement.

## What the finish line needs, by item and by who does it

From FINISH-1.md sections 1, 2 and 7:

| Item | Who runs it | Needs, beyond the built game | Ready? |
|---|---|---|---|
| 1 The 15 stories twice, then their hidden twins | gate checker (Opus) | the twins in ledger-checks | area 2 (AUDIT-1-DEEP-gates.md) |
| 2 Guards S37 to S41 | gate checker | the scans (harness) | harness built in phase 0 (harness/README.md) |
| 3 Signature moments SM-01, SM-04, SM-08 on 10 seeds | gate checker | each one's script, built at C34, C20 and C16 (STAGE-1-PROMPT.md lines 464, 496, 609) | planned steps |
| 4 First-hour bars | gate checker on the stepped clock (D2); the PC in wall time | the PC's newcomer and ghost runs (FINISH-1.md item 4, "item 5's PC runs check the same bars in wall time") | no (finding 1) |
| 5 Experience measures, 27 runs | the PC's bots and judge script; a fresh model session reads EX-03 | the bots, the judge, a PC free for 10 to 13 continuous hours | no (finding 1) |
| 6 Chaos play, 105 schemes and 47 replayed rows | seven fresh checker sessions playing through the door, a separate judge | a way for a model session to play by keys or pad through the door; allowance | no tool, no cost line (finding 2) |
| 7 Style bots: the ghost N06 and N02 by pad | gate checker | the drivers built at C22 and C34 | planned steps |
| 8 Blind questions: the shortfall set and 40 fresh | two (or three) fresh judges playing the build | both sets committed to ledger-checks before D3 opens, the 40 by a fresh session | no owner (finding 3) |
| 9 A fresh reviewer | one fresh Opus reviewer | none | planned |
| Section 4 pictures | builder at D3, checker, reviewer; his own look outside the verdict | none | planned |

## Findings, ranked by when they would hold the work up and how big they are

1. The experience bots and their judge are owed by the PC, and no order, list or running machine carries them. Size: large. When: the finish run after D3 (step 60), about mid-February to late April 2027 on FABLE-PLAN-1.md's forecast; to be proven well before.
   - Evidence: FINISH-1.md line 8 ("If they are not ready when D3 is green, item 5 cannot be judged and the verdict waits"); BUILD-METHOD 4.8 ("The PC builder makes the experience bots and their judge to the frozen door contract"); EXPERIENCE-BOTS-v2 section 7 (the PC builder builds the newcomer, clumsy and refuser bots and their judge "before stage 1's finish check runs"). The PC's newest order (wip, production/orders/2026-12-07.md) names stage 1's PC side as n07-5 (the pc-inbox route, readings, one instrumental, two radio voices) and nothing about bots or a judge (searched for bot, experience, judge). GUARDS.md D8: "To add: experience bots on the PC this week", owner builder, state none, date 14 Dec. RUNWAY.md has no row. The PC stopped on 8 Dec at 09:41 (ADVISOR-COMMITMENTS.md 8 Dec 13:30) under RULINGS 8 Dec (it runs only while stage 1 has work for it).
   - Cost: building them 14 to 22 hours (BUILD-PLAN.md section 2); stage 1's runs 27, about 40 to 50 hours of bot play, about 10 to 13 continuous hours at four browsers, never beside an Unreal build (EXPERIENCE-BOTS-v2 section 4.2). Each fix round that touches the game re-runs them (FINISH-1.md section 1: a check counts only when it passes twice; the verdict after a fix round is the line again), so about 10 to 13 hours more a round (ESTIMATE).
   - Also waiting on them: item 4's wall-time bars (FINISH-1.md item 4) and the EX-03 reader (EXPERIENCE-BOTS-v2 section 6).
   - Kind of job: tooling on the PC (an order item with its hours), and his yes to switch the PC back on for it. Placing it on RUNWAY.md keyed to D3, with a start about three steps ahead of when its build time runs out, matches how RUNWAY.md says items start.

2. The finish run's model-played checks have no tool and no cost. Size: medium. When: D3.
   - Evidence: item 6 needs each temperament as "a fresh checker session ... It plays by keys or pad through the door, seeing only screen() and hearing only mix()" and "Each scheme is played twice", then a separate judge (FINISH-1.md item 6); item 8 has two fresh judges "try the question in the published build through the door" (FINISH-1.md item 8). The harness's pieces (stage-1-build harness/README.md) and STATE.json's harness_due list (perturbations, keyframes, mock-bot conformance, A1 hardening, perturbations H and N) contain nothing that lets a model session drive the game through the door for free play. BUILD-METHOD 4.7's overhead multiplier m covers "verifier, reviewer, gates, heartbeat and idle firings"; the finish run's chaos and blind-question sessions are not named in any forecast term.
   - Scale: 105 invented schemes, each played twice, plus 47 replayed rows, plus at least 80 judge plays of the blind questions (40 fresh at two judges, more for the shortfall set), each a model session in a browser (FINISH-1.md items 6 and 8). At the build's present share (about 11 builder hours a week, FABLE-PLAN-1.md line 147), this is plausibly days of the weekly allowance (ESTIMATE; nothing measures a model playing a browser game here).
   - Kind of job: tooling (a play-through-the-door runner for checker sessions, by the harness author, as phase 0's pieces were), then data (one timed scheme to cost the rest). Doing this before gate 1 would let gate 1 test it.

3. The blind questions for item 8 have no owner and must exist before D3 opens. Size: small to medium. When: before D3 opens.
   - Evidence: "The list is made by script and committed to ledger-checks before D3 opens"; the 40 fresh "written by a fresh session that has seen neither the build nor the blueprint's answers, committed to ledger-checks before D3 opens" (FINISH-1.md item 8). Not on RUNWAY.md; not in BUILD-METHOD section 7's list of things that need his hand; no job file names it (production/lane/advisor/jobs/ listing).
   - The writer must be blind: DECISIONS.md 7 Dec 15:15 found that helper sessions carry the LEDGER CLAUDE.md or memory and that account-2 chats remember LEDGER; its answer for story readers was headless sessions in an empty folder.
   - Kind of job: writing (the 40, by a blind headless session as the story readers were), data (the shortfall script), committed by the advisor.

4. The bots' pad-offline arm is asked to switch to live talk, which the stage 1 build does not have. Size: small. When: before the bots are built.
   - Evidence: EXPERIENCE-BOTS-v2 section 3.1, arms: "pad offline (written lines only, 3.6.7), which also switches to live talk once from the pause menu at a random point in the first evening (EX-10, X-36)". STAGE-1-PROMPT.md line 118: "Talk in the cloud: typed lines are read by the written path (3.6.6, R20), with no model call." DECISIONS.md 7 Dec 18:35: 8.12.2 "is not built in the stage 1 cloud build (typed lines by the written path, no model call; the flow with the local helper after stage 3)".
   - Effect: a bot following its frozen brief meets a switch that does nothing live; whether that is a failed run or a skipped action is unwritten.
   - Kind of job: writing (one line in the bots' brief or in FINISH-1's first values, by the advisor within BUILD-METHOD 4.9).

5. Every other finish-line need is planned inside the build. Items 2, 3, 7 and 9 and the pictures rest on steps already in STATE.json (C16, C20, C22, C34, D1 to D3) and on harness pieces built or due (the mock-bot conformance test due before B9, harness_due). Size: none. Recorded so part 2 need not re-check them.

6. The PC's media owed for stage 1 do not hold the finish, by rule, but will leave stage 1 mostly silent. Size: medium (PC hours). When: no deadline.
   - Evidence: no story fails for a file that has not arrived (FINISH-1.md section 8; BUILD-METHOD 4.13). pc-results' newest commit is "PC media for brief 1: 5 made, 3 held" (ebb310f14, 8 Dec 09:16); the register says 53 of Sheila's 56 lines pushed (ADVISOR-COMMITMENTS.md 8 Dec 13:30); Ron's 153 and Darren's 134 lines are held for the acted reference (ACCT2-NIGHT-1.md job B; RUNWAY.md "any time" row); the station's voices wait for his casting yes (BUILD-METHOD section 7 point 6); the radio fold is not yet on pc-inbox (pc-inbox 6c467cdfe is the first brief); no instrumental has been made.
   - Kind of job: tooling on the PC (the brief and the PC switched on), and decisions of his (the voices). His first hands-on test is the labs page after B9 (RULINGS.md 7 Dec), which uses none of these.

## What this means for the question

On the records as they stand, items 4 (wall time), 5 and the EX-03 reader cannot be judged on the day D3 goes green, because nothing orders the bots built; items 6 and 8 can be run only if a tool and a budget for model-played checks appear first, and item 8's questions are owned by nobody. Items 1 and the twins depend on area 2. Everything else is inside the build's own steps.
