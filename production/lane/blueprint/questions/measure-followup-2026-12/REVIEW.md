# Fresh review of item 10b (the measure's follow-up)

1 December 2026. Fresh reviewer (Opus 5.5), who had seen none of this work. Read first: canon.md and RULINGS.md on wip, JAFAR-DECISIONS-28-29-NOV.md, the queue row 10b, MEASURE-FOLLOWUP-2026-12.md. Checked against the files in measure-followup-2026-12/, the inputs in measure-2026-12/, the commits 7e5f73af..39613a24, the judge brief and judges' folders in the session scratchpad, and the session's own and its helpers' transcripts (for who read what, and when).

## Verdict: PASS

No must-fix. Every headline count recomputes exactly: the triage table, both re-measures' strict and lenient rates, the regression counts and the regression draw. No mend I read breaks canon or a ruling. Blinding held in substance: no judge read questions/, git history or another judge's work, and the session read each blind set only after its judges had finished. The stop after re-measure 2 follows the brief, and the six named gaps are stated plainly. Ten should-fixes follow. None of them changes the result (the design does not close on the measure).

## Must-fix

None.

## Should-fix

1. Four rows settled to the loops are on no list. N-GTA38, N-LOC21, WG-HB27 and WG-SP23 are re-owned "loops" in TRIAGE.csv but are missing from LOOPS-ROUTED.csv. In all, 25 rows go to the loops (13 routed, 12 re-owned), not 21. BLUEPRINT-12's pointer says the list holds "the owner-disputed rows settled to the loops", so these four fall through. Fix: add them to LOOPS-ROUTED.csv and make section 4 say 25. Better still, show the 12 loops rows apart from the other "re-owned" rows (data 15, story lane 10, measure 2, him 1, another area's rule 5).

2. BLUEPRINT-11 is still stale on can_die. Line 1137 says K2 settled it. Line 1139 still says carol_ellis.json "has can_die false ... can_die false remains, with the 54 files below". Line 1188 still lists "54 people files with can_die false" and old values in police.json and places.json that this job has already corrected. The data now has can_die false for Frank alone, and validate_data.py passes 338 of 338 (re-run here; nothing written). Strike or close those two lines.

3. A story-lane line was edited against the lane's own card. SPINE-CARDS' checks paragraph and the frame now say the collision comes only once a cause exists (a crewman hurt, or Danny in a pact). Card S31 still says "Fails into: guaranteed; it comes to the office if no evening was spent". The lane was already split between its Conditions and its Fails-into line. The edit picked the blueprint's 3.1.7 rule 10, but his decision 11 says the lane wins over helper files. It also turns a guaranteed story beat into a conditional one, and section 5 of the evidence does not mention this. Fix: send it to the story lane, so S31 says one thing and the summary follows the card; list it among the story-lane changes for the advisor.

4. The blinding claim goes further than the files show. "Every judge worked in its own scratch folder, never shared" is not quite true:
   - J1, J2, J3 and R2 wrote helper files into the shared scratchpad root (j1tools, j2work, part.py, r2_write.py, j3_write.py; j3_write.py was left there).
   - J1 and J2 listed the judges' directory, which the brief forbids.
   - The writers did not read canon and RULINGS first, rightly, since they were kept blind; so "every helper ... read canon and RULINGS first" needs that exception stated.

   None of the transcripts shows a judge opening another judge's work, questions/, git history or the session's diffs in the scratchpad root. The measure stands, but the claim should say what happened. Next time, give each judge a clean folder outside the session's own scratchpad.

5. The judges' notes misstate how long they took. J1 says "about 2 hours 15 minutes" and J2 "about two hours", but both ran in about 12 to 15 minutes (06:32 to 06:47 UTC). J3 and J4 say 70 to 75 minutes but ran about 8 minutes (07:01 to 07:09). R1 and R2 say 70 minutes and two hours but ran 8 to 10 minutes. The judging was real (60 to 100 lookups each, real traces). Still, 40 strict traces in 8 minutes is fast against the brief's "read each part you cite in full", so the "well" counts may be generous. The rates (15% strict) are therefore more likely too low than too high. Say so in section 6, and next time have a reviewer spot-check five of each judge's "well" verdicts.

6. Smaller mistakes in the evidence text:
   - "Two blind judges in the second set disagree on four of the nine questions either flagged": they differ in verdict on six (BQ08, BQ19, BQ32, BQ35, BQ37, BQ40), seven counting BQ02's owner.
   - "84 mends closed 255 rows": 84 mends were written, but 74 of them close triage rows; the other 10 close named items.
   - "The first blind set (written at 06:40) was read by this session": the session itself wrote that file into the working tree at 06:21 Swiss time, from the writer's reply. It was rightly discarded; the wording should say so.
   - The regression's "two fresh judges": each judged 50 rows, so every row had one judge. Say so.

7. The list of unread sources is incomplete. The mends mark further points unverified that the shortfalls list leaves out: the 1990 name of the offence of corrupting an officer (2.6.8); that presence without knowledge is not aiding (F-M02); the brigade's note of an unsafe building to the council (F-M10); the keeper record's release terms (B3-A3-06). Add them.

8. All research rests on the fetch tool's page summaries. The project's research rule asks for primary sources read in full. The evidence marks this honestly, but the gas rule, PACE Part IX, the Bail Act schedule, the Wireless Telegraphy Act and the CB licence rest on summaries. Recommended: the PC session re-reads the four or five that carry rules (Hansard of 8 July 1994 and 21 January 1985; PACE ss.85 to 89; Bail Act 1976 Schedule 1 Part I) as raw text, and records the date.

9. One data note is out of date. tune.json shed.second_car_or_respray.clears still says "clears the car link. Gossip already carried is never undone": the old wording, under which untold witnesses lose the link. The coat row beside it was rewritten to "never a tie already made, told or not". The rule (G13 rule 4) and the flag shed.only_before_witness_tells = false are right, so this is a note only, but the evidence says tune.json now agrees. Bring the note into line.

10. Section 7 point 1(a) recommends a third blind set after one more mending pass. That goes past this brief (stop after the second set). It is fine as a recommendation to the advisor, but it should say that it reopens a loop the brief closed. Option (c), his call on the measure, deserves equal weight.

## What I checked, with counts

### 1. Counts (all recomputed with Python)

- Triage (section 4), from TRIAGE.csv and work/TRIAGE-INPUT.csv:
  - 345 distinct rows, with matching sets in both files.
  - Every cell of the table matches: 137 both judges: 132 / 2 / 3 / 0 / 0. 110 one judge: 83 / 22 / 3 / 0 / 2. 106 disputed: 54 / 3 / 42 / 4 / 3. 16 loops-missing: 2 / 0 / 0 / 13 / 1. Totals 255 / 26 / 45 / 13 / 6.
  - The disputed rows' settled owners match: rule now 58, loops 16, data 15, story lane 10, measure 3, him 1, out 3. (The loops' total is should-fix 1.)
- Re-measure 1 (J1, J2): strict 6 of 40 (BQ09, 10, 13, 15, 17, 39) = 15%. Lenient 5 = 12.5%. Verdicts 31/6/3 for each judge. All match.
- Re-measure 2 (J3, J4): strict 6 (BQ01, 02, 09, 32, 35, 40) = 15%. Lenient 3 (BQ01, 02, 09) = 7.5%, taking "out" as closed, as item 10 did. Verdicts 33/7/0 and 34/5/1. All match.
- Regression: 100 rows in R1 and R2, the same set as REGRESSION-SAMPLE.csv. 86 well; the 14 that fell are exactly as listed. TRIAGE-R gives 11 mended, 2 to the story lane, 1 out.
- The draw:
  - Pool: "answered well" rows in the four files = 544, none on the shortfall list.
  - Sorted, then random.Random(20261201).sample(pool, 100).
  - The result is identical to REGRESSION-SAMPLE.csv, order included.
- Three regressions were confirmed to rest on text present at 7e5f73af ("Before War a hit wounds and never kills", the locked-doors line, "about 2 December").
- Mends: 84 in MENDS-A to G, 14 in R, 9 in M1, as the evidence says.

### 2. Mends read in the chapters (32 in all)

- The seven contradictions, all read:
  - 1.2.10's any-vehicle line and vehicles.json: general, canon-safe; AI drivers brake for people.
  - WI-P08's one threat rule: harm, exposure by G05, blackmail under s.21.
  - 2.6.8's Ellis line: RULINGS of 24 Nov stand over the lane. The frame's own line 335 already allows a pre-search buy, so this is not against the lane.
  - The notebook on the case.
  - Respray and plates: 1.2.9, police.json and vehicles.json agree; one tune note is stale (should-fix 9).
  - 2.7.5's name clause.
  - Danby: rightly left to the PC builder and the item 13b row.
- Blind misses of item 10, eight read, all closed at a general rule with its law named:
  - BQ05: G14 rule 6.
  - BQ14: 2.6.8's inquiry line.
  - BQ04: 1.2.5's strike line, which keeps "never kills" and the 1988 Act's s.2 and s.3 as they stood in 1990.
  - BQ13: the 2.6.9 bail line.
  - BQ01: F-M02.
  - BQ26: 2.10.6.
  - BQ11 and BQ09: through 3.5.5 and the TRIAGE lines.
- Gas, G18 rule 8, against research/GAS-1990.md: it matches the research. Natural gas, not poisonous, the added smell, a fire risk only with a flame, carbon monoxide left off the model. No blast, as the ruling that explosions are out requires. Unread points marked.
- Triage rows, 21 mended across all seven areas (three an area), read by their TRIAGE line, with nine opened in the chapter: N-BUS41, N-SCH15, WG-LT16, W-Q151, N-NOV32, N-SCH34, N-BUS02, the radio rows N-BUS04 and N-BUS14, and K3-05's crowd row. All are general rules or simple facts under depth follows play. None is a special case.
- Answered rows, four checked:
  - T-CC16: the combat design already held the crowd search.
  - WG-HB16: G26's menace 0.3 floor existed.
  - K1-03 and K1-04: 6.7.
  - All sound.
- Re-owned rows, five checked: K3-05 (data), N-EXP09 (data), WG-HB27 (loops), and N-DET38 and N-GTA27 (area A, hand-over H1). The reasons are sound; WG-HB27 is not on the loops list (should-fix 1).
- All six "out" rows checked; each rests on no new places or his ruling of no survival meters.

### 3. Canon and rulings

- The added text was searched for alcohol, gambling, children, sexual content, explosions, drugs, town-wide events and new places. Nothing breaks the content rule. "Frank's girl" and "food or drink" (poison) are plain usage.
- The dropped lead's line: cast.json, 53 people files flipped to can_die true, build_people.py and check_wave2.py all follow RULINGS of 24 Nov. The data check passes 338 of 338. Only BLUEPRINT-11 lags (should-fix 2).
- Ellis's settlement keeps his price, the weekly sum and the missed week. Police stay corruptible as individuals.
- Story-lane edits:
  - CAST and CAST-CHANGES C2: match RULINGS.
  - A7 and C21: match canon of 29 Nov (dies of his chest unless play kills him first).
  - The frame's dated note: harmless.
  - The collision line: should-fix 3.
- The three assists struck under G24 stay within "difficulty only as assists" and his decision 26, and are flagged for him in section 7.
- A car never kills, and only the player's car strikes. Nothing ends a playthrough (a guilty verdict leaves the appeal open). No firm is removed.

### 4. Blinding

- Session transcript checked:
  - Re-measure 1's set was written by a fresh writer at 06:09 UTC and copied unread at 06:19. The judges started at 06:32, after commit 0597406e. The session first opened the set at 06:47, after both judges finished.
  - Re-measure 2: the set was written at 07:00. The judges ran 07:01 to 07:09, after e2355972. The session opened it at 07:09:54.
- Judges' transcripts (J1 to J4, R1, R2): each read canon and RULINGS on wip first. None opened questions/ or git history.
- Slips: should-fixes 4 and 5.
- The stop after re-measure 2 follows the brief, and the six gaps are named with their classes.

### 5. The evidence against the brief

Every part of the brief is done: the seven contradictions, the eleven blind misses, the five missing rows, gas after research, the 247 (the 137 first), the 106, the 16, the consistency read, the regression, blinding, two re-measures and the stop. The misstatements and omissions are listed in should-fixes 1, 4, 6, 7 and 9.
