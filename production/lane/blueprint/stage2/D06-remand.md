# D06 The remand hearing: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gap it closes: BLUEPRINT-11-conflicts-and-gaps.md line 1103 (2.6.4: the remand hearing as a dated event every eight game days, one hearing in week 7, has no part). STAGE2-READINESS-1 gap 6 (line 122, on branch pc2/stage2-readiness) lists it; its police and custody row (line 73) names it as one of three missing police designs.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. The Magistrates' Courts Act 1980 s.128(6) (eight clear days) is read as 2.6.9's chaos-rerun line reads it (BLUEPRINT-02 line 597), and as earlier research has it (production/research/police-response-1990/CUSTODY-2026-09-29.md line 29: the first sitting after charge, PACE s.46, and a custody remand of eight clear days at most); this file did not re-read the Act.
2. Remand in a man's absence with his consent (believed to have been added to s.128 by the Criminal Justice Act 1982) was not read and is not modelled; the scene of record (paper/frank-written/scenes/18-ron-in-the-last-week.md line 13) has Ron taken across in a van each time. Unconfirmed.
3. Whether Meridian's magistrates sat on Saturdays in 1990, and the court's start time, are not sourced: first values (weekdays, 10:00).
4. 1990 remand visiting rules (a visiting order, length, closed visits, what could pass) are unread beyond LH-07's Hansard of 6 December 1989 (a visit each weekday, through LONG-HEAT.md line 66) and the scene of record's fifteen minutes (line 11). The paper twin, story/paper/scenes/18-ron-in-the-last-week.md, is retired (its line 3) and is not read here. The rest is first values.
5. Ron's charge's seriousness on 2.6.9's scale is not recorded anywhere found; rule 13's reading depends on it. Unconfirmed.
6. No reference game's court or remand hearing is researched in the repository (see Reference game method).
7. STAGE2-READINESS-1 is not in this checkout; it was read from branch pc2/stage2-readiness by git show.

## The part

Proposes a new part, LH-16 The remand hearing (the id is unused: LH-01 to LH-15 exist). It sits between three parts that each hold a piece and none holds the calendar:
- LH-07 The remand road (BLUEPRINT-02 line 702): the held days, the visits, the committal on the eighth day for a killing.
- 2.6.9's lines on bail and remands (lines 592, 597, 599): eight clear days, the third-hearing committal for other charges, the grounds for refusing bail, a renewed application on a changed fact.
- 2.6.4's story needs and C-336 (lines 498 to 499): Ron remanded eight days at a time, one hearing in week 7, with visits.
LH-16 is the dated event: when each hearing falls, what is decided there in what order, who may attend, and how the result reaches Frank.

Stage. The calendar is stage 2: 2.6.9's bail line is stage 2 (S11; STAGES.csv 2.6.9), so a man refused bail in weeks one and two (Frank, a driver, a rival's man) needs his dates then. Ron's remand is stage 3 (STAGES.csv LH-07; spine S38, S39, S50; side D17).

Stories it serves:
- S11 Statement, arrest and the officer at the spot (ONE-SHOT-PROMPT.md line 234) and N11's "charged" end (NEW-STORIES.md line 230): a charge that reaches the court.
- S24 DS Ellis and her four stages (line 436): a charge's life on her list.
- Stage 3: spine S38 (Ron refused bail on the Monday), S39, S50 (Ron's Wednesday hearing in week 7, then the visit), side D17 (Father Walsh's rounds).

## How it works

1. The calendar row. When a man is kept for court or remanded, the case table (FOUNDATION B.5) gains for him: the charge, its kind (killing or other), the hearing count, the next hearing's date, where he is held. Each date is a due on the obligations record (B.8, kind appointment) and a line in the Ledger when Frank holds it ("Ron: court, Wednesday 28th").
2. The first appearance. A man the custody officer keeps (2.6.9's follow-up (1), line 599; and, as proposed in story choice 1, a Customs charge by X-4, line 588) appears at the next weekday morning's court, 10:00 (first value). A Saturday or Sunday charge waits for Monday, as CUSTODY-DURATIONS-1990.md answer 5 says weekend arrests did. Bail is decided by 2.6.9 (2).
3. The next date. Remanded in custody on any charge but a killing, his next hearing is the ninth day after: eight clear days between (MCA 1980 s.128(6), as 2.6.9 reads it). This reads BLUEPRINT-11 line 1103's "every eight game days" as eight clear days. A date that falls on a Saturday or Sunday moves to the Friday before (first value; a shorter remand is lawful, a longer one is not). A killing charge instead goes to committal on its eighth day (rule 5).
4. The check against the story. Ron is charged on Saturday 17 November (spine S38), appears on Monday 19 November and is remanded; eight clear days (20 to 27 November) put his next hearing on Wednesday 28 November, game week 7, which is spine S50's Wednesday. His third hearing would fall on Friday 7 December, after the close on Saturday 1 December, so week 7 holds exactly one hearing, as 2.6.4's story needs say.
5. Committal. A killing charge is committed on the eighth game day after the charge (LONG-HEAT.md line 64; LH-07 line 704; LH-09 line 722; 2.6.9 line 597), counted by LH-09; rule 3's ninth-day rule does not apply to it. Any other charge held in custody goes to committal at its third hearing (2.6.9's chaos-rerun line, line 597). After the close the hearings run on (CONTRADICTIONS 4c, as line 597 cites it); that the ending then reads the man as on remand with his next date is this design's proposal.
6. A hearing's order, fixed so two runs match (law 5). At 10:00 the court reads, in turn:
   - (a) the charge, other than a killing: where WI-P07's replay (line 486) has already discontinued it (the next weekday after the last founding piece fell, by notice to the clerk, with a letter on the mat), the hearing records the discontinuance and he is home that afternoon. A killing charge whose pieces fall goes to LH-09's count instead;
   - (b) the committal, where this is the committal hearing: LH-09's count;
   - (c) a bail application, only where the case's records now hold a changed fact (2.6.9's follow-up (3)): put that morning by a paid solicitor, at the next hearing by the duty solicitor; granted with a condition or refused by 2.6.9 (2); a surety is a condition, never a way to buy a refusal back (LH-07's story engine line, line 707);
   - (d) otherwise, remanded again for eight clear days, and rule 3 sets the next date.
   The result is fixed at 10:15 (first value) whether anyone watches.
7. The van. A remanded man leaves the remand wing at 09:00 and is back by 13:00 (first values), so a hearing day still has its afternoon visit (spine S50: the hearing in the morning, the visit at two).
8. Attending. The court is a soft-edge scene in the Exchange (LH-07), reached through the north edge (4.1.4; D02 rule 1). Frank may sit in the public seats; the scene plays in under 2 real minutes (LH-07; the scene of record, line 13: his name, "Aye", and down). He cannot speak to the man there (first value: one word from the usher). The man sees him or not and answers by his own temper (Ron does not look round, S50).
9. Not attending. The result reaches Frank only through people (law 1, law 6):
   - his paid solicitor, where Frank pays him for that man (WI-P03's follow-up, line 513), rings the office that afternoon and Pauline tells him, but only where the man asks him to pass it (the solicitor tells Frank only what the man asks); otherwise this route is closed;
   - the man himself at the next visit (2.4.1's disclosure rule, may lie, R02);
   - Father Walsh's note (rule 12);
   - the paper's court list in its next issue (letters-and-print.json, magistrates_court_list), which for remands prints a charge of 0.5 or more and every committal (first value); fines and other results print as the list already has them (lines 348 to 349, a £40 careless-driving fine).
   The street learns by the ordinary rules (2.4.1).
10. The place. The remand wing is the old gaol behind the Exchange (the scene of record, line 11), off the map through the north edge. LH-07's "county remand prison off the map" reads as the same place (story choice 4).
11. Visits. One social visit a day on weekday afternoons, 14:00 to 16:00 (the scene of record, line 11; Ron's note "WEDNESDAY. 2 TO 4."; the Hansard answer LH-07 cites), of 15 game minutes, played as talk with the rest skipped (LH-07). The first visitor to arrive takes the day's visit (first value). Legal visits whenever the man or his solicitor asks (LH-07). A man with a fight on his record is seen in the closed boxes behind glass (the scene of record, line 11); nothing passes at any visit (first value; the period rules unread). LH-07's overheard rule and its Frank-as-visitor line (line 708) hold.
12. Messages out. The remanded man cannot ring. He sends word by a visitor, or by Father Walsh, who visits the remanded (CAST.md, Father Brendan Walsh; side D17). Walsh's Tuesday is full (routines.json from line 1070: Ada from 13:00, the church at 17:00, the Tuesday tea at 19:00), so his remand round takes Tuesday 14:00 to 16:00 in place of the rest of his call on Ada (first value, a new routine row; story choice 3), and he brings any folded paper to Mickey's counter on the Wednesday morning, as the scene of record has him "at the counter, that morning" (line 25), on every path (D17's Returns). The paper is a carried thing (R06): it holds what the man wrote and nothing else.
13. The man on remand. He is in custody by R12 and 2.14.2; his obligations run on in custody (2.14.2, line 1457): a due falls and is missed, and only the creditor's ladder waits, once the creditor holds where he is (2.14.2 follow-up (2), line 1467); his routine is the remand wing's; his place on the firm stands empty on its floor (RT2-06; spine S39: the chair by the radio, car one undriven). His things stay where custody booked them (WI-P03).
14. Frank on remand. The same calendar runs for him (LH-07); he cannot attend another man's hearing; through visitors he runs the firm as LH-07 says. A guilty verdict always leaves the appeal week (LH-09; his ruling of 25 November, RULINGS.md line 113).
15. Ron's ground (story choice 1). LH-07 (line 707) reads X-4 as remand only where the magistrates refuse bail. As 2.6.9 is written, Ron would be bailed: the custody officer keeps a man only on a missed date, no address or a witness threatened or paid (follow-up (1)), and the court's grounds (2) need a record of the same kinds. LH-07's story engine line remands him on the obstruction ground. The proposed reading: X-4 (line 588) keeps any man charged by Customs for the next weekday court; and the court reads, as Bail Act 1976 Sch 1 Pt I para 2(c)'s "obstruct the course of justice" (LH-07's reading, unverified in full), a man who has admitted a conspiracy under caution and refuses to name the others the case holds as unknown. That is one ground; with a charge of 0.5 or more it remands him (2.6.9 (2)).

## Standard

1. Pass: a man kept on a Friday, Saturday or Sunday appears on the Monday; a man kept on any other weekday appears the next weekday. Test: S: seeded charges on each day of a game week; C: the calendar rows.
2. Pass: every remand on a charge other than a killing has its next hearing on the ninth day, or the Friday before when that is a weekend; none is more than eight clear days later. Test: B: remands seeded on every weekday over two game weeks; C: the clear days between each pair.
3. Pass: Ron charged on Saturday 17 November is heard on Monday 19 and Wednesday 28 November, and on no other date before the close. Test: S: spine S38's "let it stand" branch played to the close; C: the calendar and the Ledger lines.
4. Pass: a killing charge is committed on the eighth game day after the charge; any other remanded charge at its third hearing. Test: S: one seeded run of each; C: LH-09's count called on that day.
5. Pass: a hearing reads (a) to (d) in order: a charge other than a killing that WI-P07's replay has discontinued frees him that afternoon before any remand, with the letter on the mat. Test: S: WI-P07's paper chaos P09 shape on a remanded man; C: the order log; the letter row.
6. Pass: a bail application is heard only on a changed fact the records hold: by a paid solicitor that morning, by the duty solicitor at the next hearing. Test: S: an address found for a man refused on "no address", with and without the paid solicitor.
7. Pass: the hearing's result is the same whether Frank attends or not, and reaches him only by rule 9's routes. Test: S: S50's Wednesday attended and not attended; C: identical case table; Frank's holding of the result has a route.
8. Pass: an attended hearing plays in under 2 real minutes. Test: S: the timing bot in the public seats.
9. Pass: a remanded man has at most one social visit a day, on weekday afternoons only, and a hearing day keeps its visit. Test: B: two visitors seeded on one day; S: S50's hearing then visit.
10. Pass: Walsh's note reaches Mickey's counter on the Wednesday morning after his Tuesday round, each week a man of his is remanded. Test: S: week 7 from Ron's remand; C: the note on the counter on the morning of Wednesday 28 November.
11. Pass: the same save and the same acts give the same dates and results. Test: S: tests 3 and 5 run twice (law 5).

## Data

Reads:
- police.json custody (line 1811): ends, charges_accumulate, no_prison_no_court_scene (line 1901).
- letters-and-print.json: magistrates_court_list (line 349), letter_magistrates (line 1272).
- routines.json brendan_walsh (line 1070), ron_kirby (line 180).
- places.json off_map rows (the_exchange district), edge_north.

Needs (named, not written):
- Case table (B.5) per held man: hearing_count, next_hearing_date, committal_at; where he is held is the custody condition's "where" field in D11 (line 47), not a second field, named as in story choice 4.
- police.json custody.no_prison_no_court_scene (line 1901, true today): amended to read "no prison scene; the court is the remand hearing's soft-edge scene only", or read as lesser charges only (2.6.9 line 579).
- obligations.json: a hearing due (kind appointment) per date.
- places.json: magistrates_court (off_map, district the_exchange, via edge_north, hours Monday to Friday 10:00 to 13:00) and remand_wing (off_map, the old gaol behind the Exchange, visiting Monday to Friday 14:00 to 16:00).
- timetables.json: the court's sitting (weekdays, list at 10:00) and the van (09:00 out, 13:00 back).
- routines.json: Walsh's Tuesday remand round (14:00 to 16:00, then Mickey's counter); a remanded person's routine template (the wing, the van on hearing days).
- tune or police.json: remand.clear_days 8, weekend_moves_to "friday_before", committal_hearing_other 3, killing_committal_day 8, visit_game_minutes 15, result_fixed_at "10:15", court_list_print_seriousness 0.5.
- lines/: the hearing's lines (remanded, bailed, discontinued, committed), the usher's word, Pauline's line with the solicitor's news.

## Rules by id

- Law 1 (knowing): the result reaches Frank only through people and paper.
- Law 3 (people): the remanded man keeps his own temper at the hearing and in the box.
- Law 5 (time): dates computed once, a fixed order of reading, the same every run.
- Law 6 (recovery): every remand ends; a verdict leaves the appeal.
- Law 7 (story): S50 reads the calendar; the calendar never bends to S50.
- G04: the solicitor's retainer and a surety are obligation rows.
- G15: the case ladder: only founding pieces keep a charge alive.
- G21: the court and the wing are beyond the map, by the edge and by letters.
- G22: the story beats read what the hearing did.
- R06: Walsh's folded paper is a carried thing.
- R12: the remanded man is in custody, one stated condition.
- R17: each hearing is a due with a date.
- R19: a floor and a way back (the firm's floor, the appeal).
- LH-07, LH-09, WI-P03, WI-P07, RT2-06, 2.6.9, 2.14.2: the road, the count, the solicitor, discontinuance, the firm's floor, bail, dues waiting.

## Reference game method

- Not researched. The repository has no study of a game's court hearing, remand or prison visits. The nearest notes are RDR2 and KCD2 jail (production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248, M2.63; refmech-2026-11-20/RDR2.md lines 92 to 94), which that file marks "not for LEDGER", and Kenshi's prison as a place with verbs (production/research/failure-after-arrest/SUMMARY.md lines 66 to 80). The second is what LH-07's visits already take; nothing more is drawn here.

## From S2's research

- CUSTODY-DURATIONS-1990.md answer 5 (HORS 104 via the 29 September note): a man kept for court waited on average nearly 16 hours after charge, and weekend arrests waited for Monday's court. It supports rule 2 and Ron's Saturday to Monday.
- Its answer 1 (the 36 and 96 hour limits) bears on police detention before charge, not on remand; none for this part.
- BEAT-KIT-AND-IMPERSONATION-1990.md, WITNESS-CONTAMINATION.md, DUTY-AND-TRUST-IN-POLICE.md, ARM-LEG-GUN-FIGURES.md: none.

## Story choices for the advisor

1. Ron's remand ground (rule 15). The outcome is not open: spine S38 (SPINE-CARDS.md line 685) has the magistrates refuse bail "because he will not name the men", and the story lane outranks the blueprint on its scenes (line 594). Only the mechanic is the advisor's: as 2.6.9 is written he is bailed. Recommendation: X-4 keeps a Customs-charged man for court (a proposed reading; LH-07 line 707 reads X-4 as remand only where bail is refused), and an admitted conspiracy with unnamed others refused reads as obstruction, one ground, remanding him on a charge of 0.5 or more.
2. Visits on Saturdays: LH-07 says every day but Sunday, as do 2.14.2 (line 1457, "one social visit a day") and sibling D11 (line 51, "a day but Sunday"); C-336 (line 499) says "a visit each weekday", as do the scene of record and the Hansard answer. Recommendation: weekdays only, with LH-07, 2.14.2 and D11 amended together.
3. Walsh's remand round on Tuesday afternoon, displacing the rest of his Tuesday call on Ada (routines.json from line 1070), with the note at the counter on Wednesday morning as the scene of record has it. Recommendation: yes; Ada's call ends at 14:00 on Tuesdays a man of his is remanded.
4. One remand place: the old gaol behind the Exchange (the scene of record, line 11), read as LH-07's county remand prison and as D11's "where" value. Recommendation: yes, with one place id, remand_wing.
5. Whether anything can free Ron between the Monday hearing and the close. Recommendation: only the rules' own ways (a changed fact at a hearing, a discontinuance); his statement under caution is his own admission, which his temper never takes back, so in practice none. The night between's three ways (S38) stay the story's only priced ways out.
6. The paper printing a remand: only charges of 0.5 or more and every committal. Recommendation: yes; it lets Alison's court list carry Ron's name in week 6 if his charge is that heavy (unconfirmed).

## For him

None. His ruling of 24 November (Ron remanded eight days at a time; CAST-CHANGES.md C3, line 58) and of 25 November (a way back from any verdict) settle the outcome; the dates and order are design within them, and the ground in story choice 1 is the advisor's.

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md line 1103.
- BLUEPRINT-02-town.md: 2.6.4 story needs and C-336 (lines 498 to 499), WI-P07's replay line (line 486), WI-P03's follow-up (line 513), 2.6.9 (lines 577 to 600: X-4 line 588, C-335 line 590, bail line 592, remands end line 597, bail at court line 599), LH-07 (lines 702 to 710), LH-09 (lines 720 to 730), 2.14.2 (line 1450), RT2-06 (line 1511).
- BLUEPRINT-04-place.md 4.1.4 (line 43).
- production/lane/blueprint/what-if/LONG-HEAT.md line 66.
- RULINGS.md line 113.
- production/lane/story/paper/SPINE-CARDS.md S36 to S39 (lines 648 to 717), S50 (lines 894 to 910); SIDE-CARDS.md D17 (lines 237 to 248), line 380; CAST.md lines 240 to 246; CAST-CHANGES.md line 58; frank-written/scenes/18-ron-in-the-last-week.md lines 11, 13 and 25 (the scene of record; the paper twin is retired, its line 3).
- BLUEPRINT-02-town.md lines 1457 and 1467 (2.14.2), 579, LH-09 line 722; police.json line 1901; letters-and-print.json lines 348 to 349; D11-R12-conditions.md lines 47 and 51; production/research/police-response-1990/CUSTODY-2026-09-29.md line 29; LONG-HEAT.md line 64.
- production/lane/build-plan/STAGES.csv rows 2.6.4, 2.6.9, LH-07, LH-09; NEW-STORIES.md line 230; production/lane/ONE-SHOT-PROMPT.md lines 234, 436.
- STAGE2-READINESS-1.md (branch pc2/stage2-readiness) lines 73, 122.
- data: police.json custody; places.json off_map rows; routines.json lines 180, 1070; letters-and-print.json lines 349, 1272.
- production/research/lane/stage2/CUSTODY-DURATIONS-1990.md answers 1 and 5; the other four files' "What this settles".
- production/research/lane/REFERENCE-MECHANICS-2026-11-20.md line 248; refmech-2026-11-20/RDR2.md lines 92 to 94; production/research/failure-after-arrest/SUMMARY.md lines 66 to 80.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 14 findings (8 must-fix, 6 should); its report is reviews/D06-REVIEW.md. All are applied. The main ones: the paper scene 18 is retired, so the Frank-written scene of record is cited; Walsh's note now comes on the Wednesday morning, and his round's displacement of Ada's call is named; a killing charge's committal on its eighth day after the charge is excepted from the ninth-day rule; the hearing records a discontinuance WI-P07 has already made, never for a killing; dues fall and are missed in custody; the solicitor passes news only where the man asks; police.json's no-court-scene flag is named for amendment; and the X-4 reading is marked proposed, with spine S38 settling the outcome. Sunday, the visits sources, the earlier custody note, the court list and D11's place field are added.
