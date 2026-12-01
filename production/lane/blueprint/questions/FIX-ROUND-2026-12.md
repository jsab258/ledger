# The last fix round, design side (design queue item 10d), 1 December 2026

Written 1 Dec 2026 by the q10d job, for his strict pass mark of 1 Dec 11:42 ("I think we need to be strict here"). The story side of the same item is production/lane/story/STORY-FIX-2026-12.md.

## Shortfalls first

- The new sealed blind 40 misses strict again: 7.5% (3 of 40: BQ11, BQ31, BQ37), against under 5%. Lenient is 0% (no question short in both judges' files with a rule-level owner). Every premise held in both files, so the rates are the same with and without premise-out questions. No further round, per the brief; the three misses are listed below for the advisor.
- The three misses are new classes, none of them the classes this round closed: a killing charge found guilty at trial (what sentence, and Frank's state after it), a person whose work is at Frank's own office keeping away from him (whether Sheila stops coming in), and a replaying player acting on plot knowledge Frank does not hold. Each was named by one judge only; the other judged it well.
- The new set overlaps the earlier ones. The writer had the same prompt as every blind set since item 10, and 11 of its 40 questions are worded closely like an earlier blind question (similarity over 0.5; the closest, BQ18, at 0.66 against 10c's BQ18, the protection-round question this round fixed). Questions already mended at the rule are easier to answer, so this set's rate may flatter the design a little. A fresh prompt with new kinds would test it harder.
- Judge 1 named one contradiction between parts that decided no verdict (LH-06's "a taped interview" against 2.6.11's outside-readings line: no tape at this station) and two stale lines (2.11.2's pressure figure "not yet set", 2.7.1's driver's half "gap", both closed by later lines). Judge 2 named different seams (RULINGS' old route names against ghost, talker and schemer; the town after the gate is chained). Not mended here (outside this item's three classes); listed for the keeper.
- The re-judge of the 140 questions resting on the touched parts was done by one fresh judge, not two, and fully re-judged only the questions the new lines reach.

## 1. The three misses of item 10c's blind 40, closed at the rule

Each as a class with its test, never the case (script: fix-round-2026-12/three_misses.py).

1. BQ05, a stranger seen again and again: one rule for every watcher, on foot or by car (BLUEPRINT-12 G12's follow-up of item 10d). A sighting is a catch at mark rung or better in a fresh place; two in one leg of the watcher's way is a doubt, shown first; three is made, and he acts by temper (confront, go to people, run, ring the police, or give up an errand and go back to its sender); a mark held from an earlier day counts as one sighting for four game days; the chain runs by the mark held (a change of coat breaks it, a face keeps it); a crowd's slower glance keeps a follower at shape. The car tail's "two junctions is a doubt" and 1.1.6's "a mark is a doubt" now read by it. Test: a courier tailed across the docks by day, in the open, in a crowd, after a coat change and the next morning.
2. BQ18, a door asked by two firms: 2.17.1 no longer says two things. A door pays one firm by its owner's choice and at most two when a second squeezes it (the "How it works" sentence and "Contested" reworded); the follow-up says what a refuser, a reporter and a man who pays both do, by the fold rule, the one ledger of obligations, the bearing line and the report term; each firm learns of the other only as the world shows it. Test: three parade shops asked by Frank while each pays the reckless crew.
3. BQ29, a seller refusing a man: one rule for every seller and every buyer (2.7.5's follow-up of item 10d). Refuse to his face when regard is low, grudge high or menace high and the seller's nerve, helped by people with him, holds; serve in fear, fast and silent, when it does not, and lock the door when he is seen coming once the street is on edge; otherwise serve at the board. Held and told; eased only by amends and cooling talk; never a mob (decision 37). Test: the morning after an evening of punching passers-by on the high street.

The re-judge (fix-round-2026-12/REJUDGE.csv, REJUDGE-NOTES.md): a fresh Opus judge re-judged the 140 questions whose earlier answers rest on G12, 1.1.6, 2.17, 2.17.1 or 2.7.5, across the question files, the measure's re-run and the four blind sets. First pass: 132 the same, 7 better, 1 worse (W-Q102: the new seller rule clashed with WI-P05's "will not serve him for a game week" and WI-P12's "the shop refuses him"). Its six wording fixes were applied (WI-P05, WI-P12, 1.2.8's refusing driver, 2.17.1's "tells each about the other", the folded owner who tells, 1.1.6's ladder, G12's stage), then its two last ones (2.10's same sentence, 1.1.6's shadowing bracket). After the fixes: 133 the same, 7 better, 0 worse; final verdicts 53 well, 75 partly, 6 missing, 3 contradictory (N-LOC11, B-35, WG-LT16, all from before this round), 3 out. The three targets are now well.

## 2. The new sealed blind 40

Method as item 10c's (fix-round-2026-12/blind40/): a new Opus writer, given the measure's writer prompt (measure-2026-12/HELPER-JOBS.md, job 23) and nothing else, wrote the 40 questions straight into two judges' folders outside the repository; this session did not read them before both judges had finished. Two new Opus judges, each in its own folder, worked on a detached copy of the design at the commit after step 1 and the story fix, read canon and his rulings from wip, tested each premise against the verb book first, then judged by the measure's judge brief (JUDGE-PROMPT.md). Neither could read the other's folder, this repository's working copy, the questions folder beyond the brief, or git history. They took about ten and eleven minutes by the clock (item 10c's took nine), though each was told to check every part it cited before giving well, and says it did; both judges' own notes of their time (about two and a half hours, and 1 hour 40 minutes) are wrong, so the rates may still be generous, as 10b and 10c found.

| | Strict | Lenient |
|---|---|---|
| All 40 | 7.5% (3: BQ11, BQ31, BQ37) | 0% |
| Without premise-out (none found) | 7.5% (3) | 0% |
| Target | under 5% | under 5% |

Judge 1: 34 well, 6 partly. Judge 2: 37 well, 3 partly. They agreed on 35 of 40. Strict counts a question short in either file with a rule-level owner ("rule now"); lenient, short in both with one rule-level owner (premise-2026-12/recount.py's rule).

The misses, for the advisor (all judge 1, partly, rule now):
- BQ11 (police and courts): the sentence and Frank's state after a guilty verdict on a killing charge at trial; 2.6.9 (4) covers the other charges only (LH-09).
- BQ31 (chaos): keep away (2.1.3's own moves, rule 5) has no case for a person whose work is the actor's own office, so whether Sheila stops coming to work when Frank follows her home each night is unstated.
- BQ37 (replay): nothing limits acts built on plot knowledge Frank does not hold (a true fact typed, going straight to a hidden thing) beyond the claim builder's "invented" mark (law 8).

Short but not misses (data or story owners): BQ03 what striking a person does to the car itself; BQ07 how much a showing-up in words moves the doorman's regard (no label row); BQ30 the quay market's stalls and traders after repeated reckless driving (both judges); BQ36 the chained gate's effect on dockers' routines and talk (both judges; a dock strike is out by his ruling).

## 3. For the advisor

- Strict 7.5% for the second sealed set running, with lenient at 0% and 2.5%: three fresh misses each time, each named by one judge, each a new class. His call: a narrow mend of these three classes, accept the measure as it stands, or a new writer prompt with new kinds.
- Next unticked item after 10d: 14 (stage 1's prompt).
