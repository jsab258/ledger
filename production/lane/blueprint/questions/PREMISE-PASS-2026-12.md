# The verb book and the premise pass, December 2026 (design queue item 10c)

Written 1 Dec 2026 by the q10c job, for his catch of 1 Dec 07:16 and his decision of 07:23 ("Yes, go"). Law 8 and his decision 16 bind it.

## Shortfalls first

- The premise test moves the measure very little. Of 1,706 questions with a verdict, 14 cannot happen as asked (premise out) and 62 need an act the book does not have (candidate). Removing the premise-out questions changes the strict missing share from 2.2% to 2.1% and leaves every earlier blind set's miss rate where it was. The misses the measure found were not premise faults.
- The 62 candidate questions were all judged answered well or partly before, though Frank could not take the act they start from. They now count as his catch said: each is on the shopping list (VERB-CANDIDATES.md) with its question as the reason; two of the acts (give a thing, knock at a door) enter stage 1 now.
- The sealed blind 40 passes the lenient bar (2.5%, one miss) but not the strict one (7.5%, three misses), against under 5%. No question in it failed the premise test, so its rates are the same with and without premise-out questions. No further round, per the brief.
- Blinding broke once in the blind 40: the two judges shared a scratch folder, and judge 1 saw the first two rows of judge 2's file (BQ01 and BQ02, both well, after deciding its own). Both verdicts were well in both files; the rest stands as independent. Both judges finished in about nine minutes each, so the rates may be generous, as 10b found.
- The first verb book draft missed designed acts: sleep and 'wait until' (7.11), outings asked in talk (3.2.8) and burial (CS-16), found by the premise judges; planting as half of the lift (G13, decision 12), the line Frank writes in the fare book on Tuesday (BLUEPRINT-03; SYSTEMS-THE-STORY-NEEDS S18, which the schemer needs in stage 1), the forger as the only route to a forgery (G13), a posed body (CS-16's 10b follow-up) and the knock's answer (WI-P09's 10b follow-up), found by the fresh review. All are now in the book's rows, and the questions resting on them hold. The pad layout is first values, never tested on a pad.

## 1. The verb book

blueprint/VERB-BOOK.md and blueprint/data/verbs.json (one list, built by blueprint/verbs/build_verbs.py and render_book.py): 65 acts, each with its input (pad, keys, and the talk that reaches it, by R01 and R20), the objects it takes, preconditions, one animation family with its clip source and Unreal band, what shows on screen, the deed kind and facts it writes (law 1), who can see or hear it, and its stage.

- 65 acts by stage: 55 in stage 1 (53 designed, 2 candidates adopted), 9 in stage 2 (8 designed, 1 candidate), 1 in stage 3 (guns).
- Stage 1 core: 50 acts (10 of them the talk acts), mapped story by story to S01 to S09 and N01 to N06 and to the six styles, all by pad.
- Unreal bands: 4 none, 30 cheap, 20 medium, 11 expensive (the fight set, grabs, the two-body sets, the coat's layers).
- General verbs first: take, drop, put, give, search, force, break, use, and the thing-acts table (1.6.8's follow-up: what a thing in hand can do is a row of data, offered by the prompt), so a new use is a data row, never a new animation family.

## 2. The premise pass

Population: every question judged answered well or partly, newest verdict winning (QUESTIONS.csv, QUESTIONS-WHOLEGAME.csv, the measure's re-run in measure-2026-12/step1/RECONCILED.csv, and the three blind sets of items 10 and 10b): 1,625 questions (premise-2026-12/POPULATION.csv, built by build_population.py).

Method: two fresh Opus judges, each in its own folder outside any shared scratch folder, each over all 1,625 in three batches, writing for each question Frank's acts and objects and the verdict holds, candidate (a named general verb) or out, with the world's answer in character for out (prompt: premise-2026-12/PROMPT-premise.md; outputs judge-a/, judge-b/). Reconciled by premise-2026-12/reconcile.py.

| | Count |
|---|---|
| Judges agreed on the verdict | 1,592 of 1,625 (98.0%) |
| Settled one by one (written in reconcile.py, each with its reason) | 39 |
| Turned to holds by a class rule checked at the blueprint (purchase in talk, 2.7; courting asks and outings, 3.2.8; sleep, 7.11; listening by the sound map; digging, CS-16 and BF09; after the review, forgery through a forger, G13; a posed body, CS-16; planting, 1.6.13; the line in the book, S18; and six one-offs) | 31 |
| Holds | 1,550 |
| Holds with a named candidate verb | 62 |
| Premise out | 13 (plus 1 among the 81 questions outside the population, N-STR20) |

Premise out, with the world's answer (from PREMISE-RECONCILED.csv): free climbing to roofs, a drainpipe, a crane or a wall (N-BRE30, N-EXP01, N-EXP44, N-GTA30, N-SPE26, N-STE19, N-STR28: only set climbing places are offered; the roof is simply not reached); picking a lock (N-EXP18, N-STE01: the prompt offers forcing it with a tool, which leaves marks); harming or handling an animal (N-BRE27, W-Q199, N-STR20: the blow is not offered; the dog backs off barking); junk worn as a costume (N-BRE05: only real garments are offered); a drink, a bet or a child asked for in talk (blind10b2-BQ15: answered as an odd remark, by temper). Each is marked premise out and no longer counts against the design.

## 3. The shopping list

blueprint/VERB-CANDIDATES.md ranks the 24 candidate verbs by what each unlocks (questions, styles, stage 1 stories, the fifty details, his combination tests) against its cost (animation family, props, rules touched, Unreal band). Neither combination test needed a candidate. The top of the list: knock at a door (10 questions; cheap; adopted for stage 1 as C03, since stage 1's own lines stand Frank at three women's doors), leaving the Hook for a span (5; stage 3), eat or drink (4; stage 2), end an arrangement (4; stage 2, WI-P14's dismissal has no act), apologise or forgive (4; stage 2, it changes RT-14's act set), signal by hand, wash, a casual shift, set a price, show (C02). Put on or take off a worn thing (6 questions, his cap example among them) is stage 2 because its general form needs layered clothing in Unreal; stage 1 keeps the coat. Adopted now: give a thing (C01) and knock at a door (C03); the rest wait for their stage's prompt.

## 4. The method fixed

- build-plan/BUILD-PLAN.md section 1: the premise test comes first in every question pass and each stage's blind questions; the three finish lines (stage 1 point 8, stages 2 and 3) test premises against that stage's verbs; premise out counts neither way; results are reported strict and lenient, each with and without premise-out questions.
- questions/SUMMARY.md: the method note. premortem/HIS-CATCHES.md: his catch of 1 Dec 07:16 in his words, new type T23 "premise never tested", and lens 19.

## 5. The six gaps of 10b, closed at the rule

Each as a class rule with a test, written by blueprint/verbs/six_gaps.py:
1. A threat in the room (WI-P09): after the warnings, one choice from fixed bands of 1.3.8's will to fight and the way out: confront, shout and ring, flee, or lock in; a look at nerve 0.4 or more.
2. The owner and his own tin (2.7.2): no theft at any sum; every due on B.8 stays owed; a due left unpaid is a broken promise to each payee; Sheila says it at the count.
3. A paid or pressed witness (LH-09): shown payment halves a statement; an informant who will not attend counts nothing; a bought alibi found is a deed against justice and adds one to the count. Disclosure practice of 1990, read 2 December (web reader, SOURCES-READ-2026-12.md): the prosecution disclosed under the Attorney-General's guidelines of 1981, which let it withhold sensitive material such as an informant's identity where disclosure would endanger him; the rule that a reward offered to a prosecution witness must always be disclosed came only in 1994 (R v Rasheed), so in 1990 a payment could stay hidden unless the defence brought it out. An informant's identity stayed protected unless the defence needed it to put a tenable case, as when the defendant said he had been set up (R v Agar, 1990).
4. A send meeting a stronger third party (1.7.2): the man re-weighs by the one ask rule with what is there; carries on, waits within the window, or gives up; the first who can take a thing takes it (R15).
5. A power cut (G12): only by an act, the board's planned work or fire and water; one building or one street, never the Hook; effects through the rules already in place. Frost stays outside his weathers. Phones on exchange power, read 2 December (web reader, SOURCES-READ-2026-12.md): a corded telephone on an exchange line took its power from the exchange and kept working when the house or street lost mains; town exchanges had about an hour of battery and, in larger towns, a standby generator; a mains-powered answering machine or cordless set would stop.
6. A talk cut by a fight (RT2-20): the unsent line is never said; a typed line stays in the box for the day; a new talk opens on how the last ended, at half patience; a key scene goes on from its next unsaid beat.

## 6. The re-count and the sealed blind 40

Re-count (premise-2026-12/recount.py, RECOUNT.txt), over the 1,586 questions of the question files and the measure's re-run (the 120 blind questions are counted by set below; 'out by his ruling', 56 strict and 72 lenient, counted neither way):

| Reading | Counted | Well | Partly | Missing or contradictory |
|---|---|---|---|---|
| Strict, all | 1,530 | 899 (58.8%) | 598 (39.1%) | 33 (2.2%) |
| Strict, without premise-out | 1,517 | 897 (59.1%) | 588 (38.8%) | 32 (2.1%) |
| Lenient, all | 1,514 | 1,078 (71.2%) | 429 (28.3%) | 7 (0.5%) |
| Lenient, without premise-out | 1,501 | 1,074 (71.6%) | 421 (28.0%) | 6 (0.4%) |
| Strict, without premise-out or candidate | 1,456 | 871 (59.8%) | 554 (38.0%) | 31 (2.1%) |
| Lenient, without premise-out or candidate | 1,440 | 1,040 (72.2%) | 395 (27.4%) | 5 (0.3%) |

The earlier blind sets with and without premise-out: item 10's 27.5% strict and 15% lenient unchanged; re-measure 1's 15% and 12.5% unchanged; re-measure 2's 15% and 7.5% become 15.4% and 7.7% (BQ15 removed).

The sealed blind 40 (premise-2026-12/blind40/): a new Opus writer who saw nothing wrote the questions straight into the two judges' folders; this session did not read them before judging. Two new Opus judges, each in its own folder, first tested each premise against the verb book, then judged by the measure's judge brief.

| | Strict | Lenient |
|---|---|---|
| All 40 | 7.5% (3: BQ05, BQ18, BQ29) | 2.5% (1: BQ05) |
| Without premise-out (none found) | 7.5% (3) | 2.5% (1) |
| Target | under 5% | under 5% |

Judges: 33 well, 5 partly, 1 contradictory, 1 out by ruling; and 38 well, 1 partly, 1 out by ruling. Every premise held in both. The misses: BQ05, a foot tail has no rule for a stranger seen again and again (the car tail has 'twice is a doubt'); BQ18, 2.17.1's one-firm door against its contested state (judge 1); BQ29, shops refusing a man they fear (judge 1). They are left for the advisor, per the brief's no further round.

## 7. Review

A fresh Opus reviewer (premise-2026-12/REVIEW.md) checked a seeded random 40 premise verdicts at the source plus 4 more non-holds: agreed 38 of the 40 drawn (95%), 41 of 44; the three disagreements (two forgeries, a posed body) are now settled its way. First verdict FAIL on three must-fixes: BUILD-PLAN.md section 1 called candidate premises premise out while the count kept them (section 1 reworded: candidates are counted, only ruled-out acts are premise out; the count is also given without candidates, above); the stage 1 fare-book line had no verb (the enter row added to the stage 1 core); the knock row named no stage 1 answer (it now cites WI-P09's knock follow-up, whose rows come into stage 1 with it). A re-check found the knock's answer still staged 2 in BLUEPRINT-02 (now stage 1, with S03's doors); final verdict PASS. Should-fixes taken: planting in the lift row, forgery and the posed body to holds, the two pad clashes (crouch on B, the coat on A held), the missed-acts list above.

## 8. For the advisor

- Whether the measure now closes design: lenient passes, strict does not (7.5%); his call, or a narrow mend of the three blind 40 misses without another round.
- Carried, pending his word and not reopened: M7 yes, M10 yes, item 8's P1 to P7, item 9 Rules only, 10b's three assists struck under G24, a waved-down fare counts as a fare's ask, F1's 80p teaching fare kept, no Inland Revenue system.
- Next item: 14.
