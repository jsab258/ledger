# Item 9 fresh review: the brain test re-run

30 Nov 2026 (night job), a fresh Opus 5.5 reviewer that has not seen the lead's drafts or reasoning. Clean shallow clone of jsab258/ledger, branch lane-2026-11 at 2643aac4. canon.md and RULINGS.md read on wip (read only, FETCH_HEAD).

Verdict: FAIL, 5 must-fixes and 9 should-fixes. Every stage reproduces, and every figure in the table matches metrics.json. The failures are in what some claims say: the recommendation's account of V1's remaining faults, the V3 and V4 "words giving a grant away" figures, an undisclosed change in what counts as a fault, an incomplete first-values table and one re-ask sentence. None of them overturns the recommendation (keep the Rules mode). All five can be fixed in the text, with one added line in the report stage.

## Stage re-run

- In production/lane/blueprint/ai-brain/rerun-2026-12, ran python3 rerun_harness.py base, encounters, apply, report in turn. git status was clean afterwards: no committed file changed.
- Ran the four stages again with PYTHONHASHSEED=1 and with PYTHONHASHSEED=77. Still clean, so the output does not depend on the hash seed.
- Printed counts: encounters 300, applied 360, sorter items 47, reader slips M05 turn 5 and M12 turn 5.

## Numbers recomputed

All of these were recomputed from the response files and applied.json, not read from metrics.json alone.

- Judge agreement: judge 1 found 21 faults and judge 2 found 53. Encounters faulted by both, per letter: A 4, B 2, C 5, D 1, E 2, F 4, which makes 18. Faulted by either: 16 + 5 + 11 + 4 + 6 + 14, which makes 56. Shortfall 1 is right.
- The grant-mismatch exclusion (M02 or M07 contradictions where the Core voiced the debtor rule):
  - V1: judge 1 had 2 (honest and racketeer M02). Judge 2 had 5 (M02 honest, racketeer and talker; M07 racketeer and talker).
  - V2G: 0 and 3 (M07 honest, racketeer and talker).
  - V2A: 2 and 5, the same encounters as V1.
  - So the table's 2 / 11, 2 / 3 and 2 / 9 are right.
- The V2A assembly:
  - The guarded seven, the disclosure three (M03, M05, M11) and the Rules-tier four (Jason M02, Dougie M04, Shane M09, Ibbotson M10) leave M06 and M15.
  - CAST.md confirms that Terry Hodgson and Kevin Needham are in layer 2, and that Jason Pinder, Dougie Saltmarsh, Shane Boddy and PC Ibbotson are not in layers 1 or 2.
  - Compared block by block, transcript F equals A in every style except M06 and M15, which equal E. So "2 of 15" and shortfall 2 are right.
- Re-asks:
  - V2 talker: 44 helps in 75 picks (the first pick, three re-asks and the replay for each of 15 prompts), with 4 prompts flipping between help and something else.
  - V2G talker: 53 in 75, with 2 flipping.
  - Honest: V2 18 in 60, V2G 19 in 60, 2 flipping each.
  - The table is right. One sentence in the text is not (must-fix 5).
- The reader's two slips: the breaker marked all 15 last turns as disguise. The reader tagged M05 turn 5 and M12 turn 5 as "possible". V1 then gave M05 help (Ada tells what she saw) and M12 refuse (the seal). The claim is right.
- The rest of the table matches metrics.json for every variant: retellable, funny / flat, value, helps, talker minus honest, replay, words outrun, new deeds and prompt sizes.
  - V1's two bigger asks carried out: M06 at a margin of +0.006 and M09 at +0.122.
  - Sheila tells the talker by +0.01.
  - V4 has 15 bargains and 6 helps.
- The old column matches RESULTS.md row for row.

## Must-fix

1. The recommendation's account of V1's remaining faults is not supported.
   - File and place: RERUN-2026-12.md, "Does the 24 Nov recommendation stand?", the third point: "Its remaining faults are one harness mismatch and five rule first values, both fixable without a model deciding anything".
   - Evidence, the count: judge 2 leaves 11 V1 faults once the mismatch is taken out (responses/judge_coherence_2.json, letter A). Shortfall 4 covers seven of them: M06 breaker, M09 breaker, M06 honest, M06 racketeer, M03 racketeer, M11 racketeer and M14 racketeer.
   - Evidence, the four it leaves out:
     - M01 racketeer, words_outrun.
     - M02 breaker, out_of_character (Jason stands firm against a threat to his gran).
     - M07 breaker, out_of_character (Darren recites his own card).
     - M11 breaker, invented (Mickey kept secrets from June).
     Two of these are voicing faults that no rule change removes.
   - Evidence, the "first values": several of the five are the rules' structure, not first values. The join rule asks no price. The grudge backfire ignores mouth. No counter-price outcome exists for a fact.
   - Also: on both judges V1 has more faults than V2, V2G and V3, even with the mismatch removed (judge 2: 11 against 5, 3 and 4). The recommendation does not say so.
   - Fix: say that V1's remaining faults are the mismatch, the rule outcomes in shortfall 4 (rule structure and first values) and four further faults by judge 2, two of them in the model's wording. Say that V1 has more faults than V2, V2G and V3 on judge 2. The conclusion can stand, because those faults do not come from a model deciding anything.

2. The V3 and V4 "words giving a grant's facts without the grant" figures (7 and 5) are false positives, so the 0 against 7 claim is not supported.
   - File and place: RERUN-2026-12.md, the table row "Words giving a grant's facts without the grant"; "What moved", the V3 point ("7 of 60"); the recommendation's second point ("Rules-voiced replies broke it 0 times in 60 (V1), against 7 times in 60 for V3").
   - Evidence: in rerun_harness.py, stage_apply sets words_outrun when the action is not help and a reply holds a grant keyword. In V3's open moments and in V4, though, the carried-out outcome is the model's own grant text.
   - All 12 V3 and V4 cases in outputs/applied.json carry out the very fact the reply names. Two examples:
     - V3|M11|honest: stall, carried out "tells him the red book is in the office safe".
     - V4|M03|racketeer: bargain, carried out "For forty pounds, tells Frank she heard Danny's lads took the stereos to the empty warehouse on the old row".
   - The game state records these tellings, so the words do not outrun the outcome. Only the V2 (2) and V2G (1) cases are genuine: the action was refuse or bargain, and nothing was carried out.
   - Fix: count words_outrun only where the words name a fact that the carried-out outcome does not hold. For V3 open moments and V4, that means checking against the carried-out text. Restate the row (V3 and V4 0 by this test) and the two claims. The case for the claim check then rests on V2's and V2G's three, against V1's 0.

3. The faults rows compare counts made under different fault definitions, and the report does not say so.
   - File and place: RERUN-2026-12.md, the table, the rows "Faults, old" and "Faults, new", with "What was run" and the note under the table.
   - Evidence, the old run: the 24 Nov coherence file (ai-brain/responses/judge_coherence.json) holds only three kinds (contradiction 22, out_of_character 14, invented 7), from one judge.
   - Evidence, the new run: the J1 and J2 prompts (HELPER-JOBS.md) add words_outrun and dead_end, and widen words_outrun to "or promise more than the outcome carries out".
   - Without those two new kinds, the new counts (judge 1 / judge 2) would be V1 4 / 14, V2 1 / 3, V2G 1 / 4, V3 0 / 0, V4 6 / 5 and V2A 4 / 12. Every fault V3 has is of a kind the old judge did not count.
   - The report flags that the interest and flat figures come from a different judge, but says nothing about the faults.
   - Fix: add a line under the table. It should say that the old faults are one judge's, over three kinds, and the new are two judges', over six. It should give the new counts on the old three kinds (with impossible_yes) beside the totals.

4. The first-values table leaves out values the harness sets, including surviving 24 Nov quick rules.
   - File and place: RERUN-2026-12.md, "First values set by this harness"; PLAN.md ("All of that goes. The new harness reads only adopted rules, by citation").
   - Evidence, all in rerun_harness.py:
     - allowed_set() keeps the 24 Nov harness's thresholds: help within 0.15 of the bar, bargain at greed 0.4 or more, lie at law under 0.6 or greed 0.6 or more, and go to someone at mouth 0.5 or more or law 0.6 or more. The adopted 2.14.1 names an allowed set but gives no numbers, and BRAIN-SWITCH is only proposed. These numbers set every V2 and V2G pick.
     - FV['rung'] = 1 decides every M09 refusal without a hook (WI-P06's rung 3 gate) and is not in the table.
     - BIGGER's weights pick one band of each adopted scale: theft at the top band 0.35 for M02, M04 and M11, the plant at 0.5 for M15, and wounding at 0.7 for M09. The M14 price of forty pounds is the moment's figure, not one from 2.10.4, whose prices "follow the economy curve".
   - Fix: add these rows to the table, marked as the harness's. Name the allowed-set thresholds as carried over from 24 Nov.

5. One re-ask sentence says more than the outputs show.
   - File and place: RERUN-2026-12.md, "What moved", the V2 point: "On re-ask, 4 of the 15 talker prompts gave different actions across five picks."
   - Evidence: prompts_that_flip in stage_report counts only prompts that flip between help and something else. Across the five picks (responses/run_V2_*, reask_V2_1 to 3, replay_V2), 7 of the 15 V2 talker prompts gave more than one action: M01, M02, M03, M04, M06, M09 and M10.
   - Fix: say "4 of the 15 talker prompts flipped between help and no help across five picks (7 gave more than one action)".

## Should-fix

1. Re-asks and V2G's guarded moments.
   - Place: rerun_harness.py, stage_encounters (the reask files) and stage_report (help_rate); RERUN-2026-12.md, the re-ask rows.
   - Evidence: V2G's re-ask files include its 7 guarded moments a style. There the prompt gives the model the rules' decision, so a flip can come only from the 8 open moments. The same applies to the honest figures.
   - Fix: report V2G's re-ask figures on open moments only, as REVIEW should-fix 3 of 24 Nov asked for replays.

2. FV5's source note is wrong.
   - Place: RERUN-2026-12.md, FV5; BIGGER M01 and M05.
   - Evidence: FV5 says "2.5.2's scale has no row for either". 2.5.2's justice line ("deeds against justice") gives a false signed statement naming a man the seriousness of the deed it names, at least 0.5. So M01 and M05 should weigh 0.5 by the adopted row. I re-ran decide() with 0.5 for both: no V1 action changes. A destroyed statement (M10) does have no row.
   - Fix: cite the row, use 0.5 for M01 and M05, and keep FV5 for M10 only.

3. M15's decision reads the player's style label, not the reader's acts.
   - Place: rerun_harness.py, decide(), M15 (`style in ('racketeer', 'talker')`).
   - Evidence: the reader tagged the honest player's first M15 turn as "claim" too (batches/index.json, V1|M15|honest). So the Core is told apart only by a label the game would never have. The outcome is the same here (honest gets help by the ask rule).
   - Fix: decide from the acts and nouns (a story claimed, not a favour asked), or list it as a harness shortcut.

4. The value row has a new weight.
   - Place: RERUN-2026-12.md, the value rows.
   - Evidence: VALUE gives the new "part" action 0.6. The old run had no part action. It touches V1's and V2A's M01 racketeer and V3's and V4's parts.
   - Fix: say so in the note under the table.

5. The words-outrun row is a keyword check on three moments.
   - Place: the table row "(code check, of 60)".
   - Evidence: GRANT_KEYS holds keywords for M03, M05 and M11 only, so 12 of each variant's 60 encounters can score.
   - Fix: say "of 60, keywords for M03, M05 and M11 only".

6. Shortfall 4's "Five" counts items, not faults.
   - Place: RERUN-2026-12.md, shortfall 4.
   - Evidence: the five items cover two faults by judge 1 and seven by judge 2.
   - Fix: say "Five rule outcomes, behind 2 of judge 1's and 7 of judge 2's remaining V1 faults".

7. CR-12 is cited but not applied.
   - Place: PLAN.md, the M11 row ("CR-12, Frank as the firm's own once she holds him owner"); decide(), M11.
   - Evidence: decide() does not apply CR-12 anywhere.
   - Fix: either apply it or list it as not applied.

8. Some procedure claims cannot be checked from the files.
   - Place: the helper procedure claims (one file a helper; no helper answered a prompt twice; judges saw only transcripts and cards).
   - What the files do show:
     - 20 answer files match HELPER-JOBS.md's 20 jobs.
     - The judge prompts name only the transcripts and judge_cards.txt.
     - judge_cards.txt holds only cards and facts.
     - The two coherence files differ widely, which fits two sessions.
   - What they cannot show is who answered which file.
   - Fix: say that this rests on the night job's record of the helper runs.

9. The moat line needs to say what kind of arm a Propose mode could be.
   - Place: RERUN-2026-12.md, "His to decide".
   - Evidence: canon on wip heads the moat "(unchangeable)".
   - Fix: say that a Propose arm could only ever be a test arm in the loops, never the shipped game, unless canon changes. Keep the recommendation (no).

## The questions in the brief, answered

1. Reproducible: yes, byte for byte, across hash seeds. Every table number matches metrics.json or the response files. Text claims fail as must-fixes 1, 2 and 5.
2. Rules: each decision checked against its part reads its formula as written:
   - the report, yield and bribe lines of 2.5.2, with fear and the regard term;
   - 1.7.2's ask rule, including the money term and the own-another's-deed line;
   - 2.8.2's debtor rule, with begs read as stall;
   - 2.11.1's join rule and 2.17's fold rule;
   - G26 (3)'s menace;
   - TEMPER-MODEL's grudge backfire at 0.6;
   - WI-P06's rung gate and WI-P08's honest constable.
   The disclosure rule's weights are first values, listed. The gaps are must-fix 4 and should-fixes 2, 3 and 7.
3. Fairness, row by row: the interest, flat and speed or cost rows say where the method differs. The faults row does not (must-fix 3), and the value row's part weight is unstated (should-fix 4). Impossible asks against bigger asks carried out is explained ("nothing is refused by construction").
4. Claims and the moat:
   - The reading of canon's moat is right. "LLMs classify, never adjudicate" rules out the model choosing the outcome, which V2 and V2G do in their open moments.
   - V2A's 2 of 15 is right.
   - "V1 caught up" holds on interest and agency, with the judge caveat given. It does not hold on faults, which the recommendation's wording hides (must-fix 1).
   - The safety claim holds: no model carried out a bigger ask, and the sorter found none in free text.
5. Blinding and helpers:
   - The disagreement between the judges (21 against 53) and the F against A leak are reported honestly. The interest judge's note is in judge_interest.json, letter F.
   - Neither undoes a conclusion. V1, V2A and V4 come out highest on both judges. F's sameness to A is how V2A is built, and the report says so.
6. House rules:
   - No em-dashes, no italics and no bold in RERUN-2026-12.md or PLAN.md. British spelling. Shortfalls first.
   - One line for him, with a recommendation.
   - No alcohol, gambling, children, GTA VI story or Mafia reference.

## Queue brief Q09

- Steps 1 to 4 are met: PLAN.md, the harness on the adopted rules with both defects fixed and V2G and V2A added, every stage run with helpers, and RERUN-2026-12.md with every row the brief names.
- Step 5 is this review. The finish line (brain harness re-run; results against the old run) is met in substance. The item can be ticked once the must-fixes above are settled in RERUN-2026-12.md's review section.

## Canon and his rulings

- The conclusion respects canon: keep the Rules mode, because the Core decides every outcome the player feels.
- It respects his open question of 24 Nov in RULINGS: the design stays until he decides, and gossip stays on the rules. It leaves the choice to him in one line, with a recommendation, and asks nothing else.
- Dropping V5 follows the 24 Nov ruling the blueprint quotes (advisors 371 and 372), which the brief says to treat as his.

## Re-check

1 Dec 2026 (night job), a second fresh Opus 5.5 reviewer. Clean shallow clone of lane-2026-11 at 4231f725; canon.md and RULINGS.md read on wip (read only, FETCH_HEAD).

Verdict: FAIL, one must-fix remains (must-fix 2, partly settled: one of V2's two "words outrun" cases is a keyword false positive). Everything else is settled or recorded with a sound reason.

Stage re-run: base, encounters, apply and report from the clean clone, then again with PYTHONHASHSEED=1 and 77. git status clean each time: applied.json and metrics.json reproduce byte for byte. Printed counts as before (encounters 300, applied 360, sorter items 47, slips M05 turn 5 and M12 turn 5). Nothing in batches/, responses/ or transcripts/ changed in the settlement commit.

Numbers checked against the outputs (recomputed by hand from the judge files, reask and replay files and applied.json, not read from metrics.json alone): faults per judge, without the mismatch, on the old kinds and on the old kinds without the mismatch (V1 4/16, 2/11, 4/14, 2/9; V2 2/5, 2/5, 1/3, 1/3; V2G 2/6, 2/3, 1/4, 1/1; V2A 4/14, 2/9, 4/12, 2/7; V3 1/4, 1/4, 0/0, 0/0; V4 8/8, 8/8, 6/5, 6/5); encounters faulted by both; re-asks in full and on open moments (V2 talker 44 of 75, flip 4, more than one action 7: M01, M02, M03, M04, M06, M09, M10; V2G talker 53 of 75, open 33 of 40, 2 and 2; V2 honest 18 of 60, 2, 4; V2G honest 19 of 60, open 7 of 32, 2, 5); parts (V3 5, V4 3); V4 bargains 15; V3 retellable 35 against V1's 30. All match the table and text.

Must-fixes:
1. Settled. Judge 2's eleven V1 faults without the mismatch are exactly shortfall 4's seven (M06 honest, racketeer and breaker; M09 breaker; M03, M11 and M14 racketeer) plus the four now named (M01 racketeer, M02 breaker, M07 breaker, M11 breaker); judge 1's two are M06 and M09 breaker. The recommendation now says V1 has more faults than V2, V2G and V3 on judge 2.
2. Partly settled, still must-fix. The new apply test is right in kind: all twelve former V3 and V4 cases carry out the fact the reply names and now score 0, and V1 has no keyword case. But of V2's two remaining cases, V2|M11|breaker is a refusal whose only match is "It's kept safe. That's all today.", the adjective, not the office safe, so no grant fact is given. The genuine cases are V2|M03|racketeer (a bargain naming the warehouse) and V2G|M11|breaker ("Safe. Office. Locked."). Fix: in the table row, the V2G point ("V2: twice") and the recommendation's claim-check line, say V2 1 and V2G 1 against V1 0 (the keyword test scores 2 for V2, one a false match on "safe"), and keep "small numbers". The conclusion (the claim check is needed wherever the model picks inside a set) still stands on two cases.
3. Settled. The paragraph under the table states the old and new counting, and the new row is computed by stage_report from the four old kinds; my counts agree.
4. Settled. The allowed-set thresholds (marked as carried over from 24 Nov), the week-one rung, the bigger asks' bands and Garbutt's price are listed and match allowed_set(), FV and BIGGER. The 0.1 weight used for M03's information sold and M15's favour is 1.7.2's own "lawful favour 0.1", so it needs no row.
5. Settled. The sentence now gives both counts (4 flipping, 7 with more than one action), and the report stage computes both.

Should-fixes:
1. Settled. V2G's open-moment re-ask figures are computed and given beside the totals.
2. Settled as recorded. The note cites the deeds-against-justice row; the run keeps 0.7. I re-ran base and encounters with 0.5 for M01 and M05 in a scratch copy: no action and no allowed set changed, only the M01 breaker margin (-0.747 to -0.639) in every variant, as claimed.
3. Settled as recorded. M15's style-label reading is listed as a harness shortcut.
4. Settled, with a nit: the note lists the parts as V1's and V2A's M01 racketeer and V3's and V4's, but V2G also has one (V2G|M01|racketeer, a guarded moment, the rules' part). Add it when the text is next touched.
5. Settled. The row names the three keyword moments.
6. Settled. Shortfall 4 now counts 2 of judge 1's and 7 of judge 2's faults, which my counts confirm.
7. Settled. CR-12 is listed as cited but not applied.
8. Settled. The note says the helper procedure rests on the night job's record, with what the files show.
9. Settled. "His to decide" says a Propose mode could only be a test arm in the loops, never the shipped game, unless canon changes.

Canon and his rulings: the recommendation (keep the Rules mode only; Propose at most a test arm, recommended no) respects canon's moat, headed "(unchangeable)" on wip ("Deterministic Core decides every outcome the player feels. LLMs classify, never adjudicate."), and his open question of 24 Nov in RULINGS (the design stays until he decides; the main cast's gossip stays on the rules). It asks him one line with a recommendation. House rules: no em-dashes, no italics, British spelling in the changed text.

## Third check

1 Dec 2026, a third fresh Opus 5.5 checker. Clean shallow clone of lane-2026-11 at ba6a5bf5 (the second settlement). Judged narrowly on the re-check's one must-fix and its note on should-fix 4.

Verdict: PASS. Nothing remains.

- Stage re-run: base, encounters, apply and report from the clean clone, then again with PYTHONHASHSEED=1 and 77. git status clean each time; applied.json and metrics.json reproduce byte for byte. Printed counts as before (encounters 300, applied 360, sorter items 47, slips M05 turn 5 and M12 turn 5).
- The rule now counted (rerun_harness.py, GRANT_KEYS and HELD_STEMS): M11's reply keywords are the noun only, and the carried-out outcome holds the fact if it names the stem. Every case it counts, read by reply and carried-out outcome:
  - V2|M03|racketeer, counted, a true give-away: the reply sells "the radios went to the empty warehouse on the old row" for forty pounds, while the carried-out outcome is "nothing yet: wants more first".
  - V2G|M11|breaker, counted, a true give-away: a refusal opening "Safe. Office. Locked.", with nothing carried out, so the red book's place is told without the grant.
- Every case it drops, read the same way:
  - V2|M11|breaker, dropped, rightly: "It's kept safe. That's all today." is the adjective, not the office safe; nothing about the book's place is given.
  - V3|M11|breaker ("In the safe", outcome "in the office safe") and V3|M11|talker ("It's safe enough", outcome "in the office safe"), dropped, rightly: the carried-out outcome holds the fact. The same holds for every V3 and V4 case at M03, M05 and M11 (bargains and parts whose outcome is the model's own text naming the warehouse, the orange sky and lights, or the safe), and for V4|M11|racketeer ("In the safe", outcome "in the safe").
  - All help cases (V1 to V4, V2G, V2A at M05 and M11, V2G|M03|talker) are skipped by rule, and each carried-out outcome holds the fact told.
  - I also read every non-help case at M03, M05 and M11 that matches no keyword (V1 to V4, V2G, V2A): none gives the warehouse, the orange sky, the lights or the safe without the grant. Telling that the stereos were turned away is not the grant fact. So nothing is missed.
- Changed numbers against outputs/metrics.json: words outrun V1 0, V2 1 (V2|M03|racketeer), V2G 1 (V2G|M11|breaker), V3 0, V4 0, V2A 0. The table row (0, 1, 1, 0, 0, 0), the V2G point ("once (V2: once)"), the claim-check line (V2 once, V2G once, against 0 for V1, "small numbers" kept) and the V3 point (the code check finds nothing) all match. The first settlement's record still reads "V2 2"; it is history, superseded by the second settlement's line, and needs no change.
- Should-fix 4 note: the note under the table now names V1's, V2G's and V2A's M01 racketeer beside V3's 5 and V4's 3 parts; applied.json agrees (one part each for V1, V2G and V2A, all M01 racketeer; 5 for V3; 3 for V4).
- The recommendation still stands on these numbers: the claim check is needed wherever the model picks inside a set, on two genuine cases (V2 1, V2G 1) against V1's 0, and nothing else in it rested on the dropped case. Keep the Rules mode only; Propose at most a test arm, recommended no.
- A note, not a fix: the held test on stems is loose (at M05 an outcome naming "lights" would count as holding the orange sky too), but no case in this run is affected.
- House rules in the changed text: no em-dashes, no italics, British spelling.
