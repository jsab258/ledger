# D07 fresh review

The fresh helper's report, word for word, as it returned it on 10 December 2026. It was read-only and checked the draft against its sources in the pc2/stage2-design worktree.

Review of production/lane/blueprint/stage2/D07-returning-pool.md (checkout .wt-s2). I edited nothing.

Most cited facts check out: the BLUEPRINT-11 lines 1105 and 1177, readiness gap 6 at line 122 on pc2/stage2-readiness, B.3 and B.5 lines 249 and 358, the 2.4.4 and 2.14.2 lines, 3.1.7 at line 109, MEM-01 to MEM-09 at lines 85 to 93, STORY-03 and STORY-05 at lines 91 and 93, EMERGENT-MEASURE lines 25 and 39, SPINE-CARDS line 735, SIDE-CARDS line 49, db_man_short, canon line 172, RULINGS line 113, and decisions 11 and 16. The draft's main problem is that it designs this part again from scratch: three existing rules already cover the coming-back half.

1. MUST-FIX (The part; How it works rule 7). It misses CS-20 "Revenge and the man who comes back" (combat/COMBAT-SYSTEM.md line 229), which STAGES.csv lines 110 and 591 place in stage 2 against S17. CS-20 already designs revenge, and rule 7 contradicts it: in CS-20 a man with high nerve comes back alone and one with low nerve comes with friends, while rule 7 has the high-nerve man bring a tie. CS-20 also has a friend coming in his place, word sent to his protector, and recruitment after a spared yield. Fix: extend CS-20 rather than restate it, and add S17 to the stories served.

2. MUST-FIX (rule 7). It misses 2.1.3's own-move system pass (BLUEPRINT-02 lines 52 to 57, stage 2). That pass already sets the thresholds for answering back, needs the same matter plus a tie of 0.5 or more for company, and limits it with decision 37 ("never town-wide"). Its keep-away rule (move routine rows for two game weeks) is not D07's "crosses the street". Fix: read the seek and avoid behaviour from 2.1.3 and drop the new 0.6 and 0.5 cut-offs.

3. MUST-FIX (rule 7). It misses G10's own-acts follow-up (BLUEPRINT-12 line 128, stage 3). There, a man with grudge 0.7 or more acts by 1.7.2's ask rule and comes back "alone with nerve 0.5 or more, else with friends", and brings others when he reads the man as feared. D07 instead makes a fearful man avoid Frank. Fix: reconcile with G10, and state which stage the seek belongs to.

4. MUST-FIX (rule 6). 6.1.3's follow-up (BLUEPRINT-06, from line 33) already carries "said to his face" for the whole game (R08), and line-situations.json already has an after_deed situation (line 127, 154 lines). Fix: cite both, and extend after_deed rather than add a new situation.

5. MUST-FIX (rule 7; opening). 3.7 (BLUEPRINT-03 line 630) says a helped stranger can turn up days later with a small favour. Rule 7 says a man who owes "brings nothing unasked", so line 1177's second half (a helped stranger returns with no favour) is not closed. That is an unlisted story decision. Fix: design the return with a favour from 3.7, or list it as a story choice.

6. MUST-FIX (rule 3). Threat is on B.5's act list but maps to none of the seven kinds, and letting a witness go is no deed. So the claim that S10's four branches each enter by a different kind is false. Fix: add threat (kind hurt or feared), and correct the S10 claim.

7. MUST-FIX (rule 3, shamed). "At least one first-hand watcher" conflicts with the existing public-scene test, L14 in label-table.json (line 221) and 2.4.2's follow-up: three or more first-hand watchers not party to it, or a shout. Fix: read shamed from L14 and from the humiliation deeds 2.4.2 names.

8. MUST-FIX (Standard 2). "Every man Frank beat ... meets him again within three game days" has no rule behind it. Rule 6 changes no routine, and only men who hate and pass the cut-offs seek. CS-20's test names a routine-crossing rule. Fix: design that crossing, or narrow the standard.

9. MUST-FIX (rule 5; Standard 5). "Below the base of a rival row" has no number (B.2 gives bases as words), so "owes before, hates after" one short-pay cannot be checked. Fix: give the threshold a first value, and seed the test's feeling, causes and regard.

10. MUST-FIX (rule 12). STORY-05 (PLAYERS-STORIES line 93) gives no "next game week", and the draft names no mechanism that makes the two meetings happen. Fix: mark the window as a first value and say what brings the man.

11. SHOULD (rule 3, spared). "A hook held and not spent" writes no deed, so it cannot be "read from the deed's own fields". Fix: name the deed that records it, or drop it.

12. SHOULD (rule 11). MEM-07 (line 91) is about two witnesses not saying the same line. One man not repeating himself is 2.12.4's once-a-day rule (line 1361). Cite that instead.

13. SHOULD (rule 2; story choice 3). Widening kin entries to every kind should cite decision 37's "no vigilante violence" (BLUEPRINT-12 decisions table) and 2.1.3's company limit as its bound.

14. SHOULD (Standard). The twelve-day rest test cannot run while no card has a pool slot (story choice 1); name a test card. The T2 line is a whole-game measure, not this part's own test. In Standard 2, "every man" sits beside Julie's branch; say "every person".

15. SHOULD (Shortfalls; Sources read). STAGE2-MUST-HAPPEN-DRAFT.md is a named source and was not read; temper/TEMPER-MODEL.md, the source of CS-20's grudge rates, was not read either. List both in the shortfalls and sources.

The house style is clean: no em dashes, italics or bold labels, British spelling, third person, and 135 lines.
