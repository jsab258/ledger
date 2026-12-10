# D11 R12 Every person in one stated condition: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the R12 item of STAGE2-READINESS-1 gap 6 (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122) and the hospital gap of BLUEPRINT-11 line 590 (2.18: "No table of hospital days per kind of hurt (only a knife wound at 5 game days)"). Candidate rule R12 (production/lane/blueprint/questions/angles/RULES-R01-R23.md line 71): every person is in one stated condition, free, hurt at home, in hospital, held, in custody or on remand, hiding, gone away or dead. BLUEPRINT-12 lines 249 to 264 (G17) say the held condition is designed and absorbed there, and the others are designed in BLUEPRINT-02 2.14.2 and owed to FOUNDATION C.2. This file finds what stage 2 still lacks and designs only that.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: LONG-HEAT.md; WI-P02; 1.3.9 and 2.16 beyond the lines cited. The remand hearing is D06-remand.md in this folder; this file covers only the condition's fields for remand and defers the place and the visiting days to D06 (its story choices 4 and 2).
2. No medical source for days in hospital by kind of injury was read. production/research/lane/stage2/ARM-LEG-GUN-FIGURES.md answer 5 says time out of use is "not given". Every day count in rule 1 is judgement, a first value; every serious row's hospital stay sits inside 1.3.11's band of 3 to 14 days (BLUEPRINT-01 line 446; CS-18, COMBAT-SYSTEM line 213).
3. data/tune.json holds three prototype rows (law.hospital_days_by_hurt: bruise 0, broken_leg 14, badly 30; src "prototype game/tune/law.js", basis "game"). They were read; their reasoning was not.
4. data/ has no seats.json, which 2.14.2 names as the one home of stand-ins and heirs, and schemas.json has no condition field. Both are stage 1's owed data (STAGES.csv row 715 puts R12 in stage 1); noted, not designed here.
5. ties.json rows carry no kind (its "format" line), so 2.1.3's leave move cannot read "a home of kin or household elsewhere" today (rule 3).
6. Confirmed: the game runs weeks 1 to 7, week 1 starting on Monday 15 October 1990 (schemas.json line 20711); rule 1's cap leans on it.
7. Reviewed by a fresh helper; see The fresh review at the end.

## The part

- What it is: the three pieces of R12 that stage 2 needs and the blueprint does not hold: (1) one table of days by kind of hurt, deciding hurt at home or in hospital and for how long; (2) the custody condition's end time, read from the sourced hours and the 1990 limits; (3) where a person who leaves can hide, read from data that does not yet exist.
- Part ids: no new part. It extends BLUEPRINT-02 2.14.2 Each person's condition, stand-in and heir (line 1450), 2.18 Ambulance and the hospital (line 1679) and BLUEPRINT-01 1.3.11 Marks that last (line 444). It reads 2.6.4 (line 490), 2.6.9 (line 577), LH-07 (line 702), WI-P03, WI-P04 and G17 unchanged.
- Recommendation on R12: merge. Its text is already 2.14.2's, which cites it (law 3; "Rules: R12, R14, R17, R19, G17 ..."), and G17 absorbed its held condition. Record R12 as absorbed in 2.14.2 under law 3, as G17 absorbed the held condition (BLUEPRINT-12 line 251), and keep the id only as 2.14.2's cited rule. foundation/RANKING.md line 119 judges "time out of play" to hold "as part of R12, not alone", which agrees.
- What stage 2 needs (RANKING line 83, R12's row): "s2 full: hospital (days, never money), custody, remand, hiding, Frank's time skipped or played (S17)". Frank's time per condition is already in 2.14.2's "For Frank" sentence and is not changed.
- Stories served: S10 The witness's walk (a frightened witness who leaves); S11 Statement, arrest and the officer at the spot; S13 An unseen deed is found (the missing road); S17 Beaten, marked and mended; N10 Holding a man overnight; N11 The interview (production/lane/ONE-SHOT-PROMPT.md lines 216, 234, 271, 333; NEW-STORIES.md N10, N11). STAGES.csv puts 1.3.11 (row 113), 2.18 (row 298), WI-P11 (row 299), WI-P04 (row 291) and 2.6.9 (row 222) in stage 2.

## How it works

1. Days by kind of hurt. One table, read when the harm is written on the injury record (G19, 1.3.7's levels and zones), sets the condition and its until. Days are game days; a stay ends at 10:00 on its last day (first value, the ward round).

| Hurt (1.3.7 level; zone and kind) | Condition | In hospital | Then hurt at home | Mark carried (1.3.11) |
|---|---|---|---|---|
| Bruise, any | free | 0 | 0 | a day or two, shown |
| Split knuckles | free | 0 | 0 | shown, the grip slowed for a day (1.3.11; CS-18) |
| Hurt, blunt (cut lip, black eye) | hurt at home (pending story choice 2; 1.3.11 and CS-18 keep townspeople off their routines for an injury's days, so this changes a decided part) | 0 | 1 | three days, shown |
| Minor cut or stab, arm or leg | hurt at home after stitching (casualty, two game hours, or the doctor on Chapel Lane at £20) | 0 | 2 | a week; bleeds until stitched |
| Serious, blunt, head or torso (concussion, ribs, broken nose) | in hospital | 3 | 3 | two weeks |
| Serious, arm broken (6 on one limb; never by fists alone, CS-31) | in hospital, set and plastered | 3 | 0 | free in plaster for four game weeks, one-armed, no heavy blow with it (1.3.11; CS-31) |
| Serious, leg broken | in hospital | 14 (tune.json's row kept) | 7 | cannot run while untreated, he crawls (CS-31); then a limp (1.3.11's bat limp; how long is story choice 7) |
| Serious, stab to arm or leg | in hospital | 3 | 4 | an arm: no heavy blow until treated; a leg: cannot run until treated (CS-31); a scar (story choice 7) |
| Serious, stab to torso | in hospital | 5 (BLUEPRINT-11 line 590's knife wound kept) | 7 | a scar (story choice 7) |
| Serious, gunshot to arm or leg | in hospital | 7 | 7 | as the stab row until treated (CS-31); then arm out or a limp for four game weeks |
| Critical, survived (any) | in hospital | 14 (the cap) | 7 | for good |
| Cold (1.3.7's cold rows): hurt / serious / critical survived | at home / hospital / hospital | 0 / 3 / 7 | 1 / 3 / 7 | a day / a week / two weeks |

   - The cap is 14 days, the top of 1.3.11's band. tune.json's "badly 30" goes: it is outside the band and near half the game's calendar (shortfall 6). "Bruise 0" and "broken leg 14" stay.
   - Two hurts on one man: the longer stay, plus two days (first value); never past the cap.
   - Hospital costs days, never money (RULINGS.md line 116). The doctor on Chapel Lane costs £20 and the same days: his patient is hurt at home for the hospital days plus the home days, and the doctor holds what he saw (2.18's justice line).
   - Leaving early: anyone in hospital may leave on his feet (for Frank, X-34 in 1.3.9); the days left move to hurt at home, never fewer, and fighting while hurt worsens the hurt (1.3.11).
   - In hospital, a man is reached at the visiting hours 2.14.2 gives (14:00 to 16:00 and 19:00 to 20:00) by anyone who holds where he is, and by the police. Frank's stay is a wait (7.11) that also stops when such a visitor arrives.
   - Hurt at home: reached at home by those who hold where he lives; talk only, no work; his seats go to their stand-ins (2.14.2, unchanged).
2. Custody's end time (2.6.4 with CUSTODY-DURATIONS-1990). The custody condition gains two fields: where (the station, or the remand place D06's story choice 4 names) and until.
   - At the station, until is 2.6.4's hours row for the deed (a window 6, a wounding 8, a robbery 12, a killing 22), a quarter less with his paid solicitor (WI-P03). The rows now stand as sourced (rule's research, below), not as play numbers.
   - Limits, as PACE 1984 was read by S2 and as D02 rule 8 places them: nobody is held at the station past 24 game hours from arrival without charge; a serious arrestable offence may run to 36 on a superintendent's authority, his extension line said before the 24th hour (s.42(4)); a hold past 36 is shown as the station going to the magistrates for a warrant (CUSTODY-DURATIONS-1990.md line 64: the warrant must be shown), and never past 96. No stage 2 hold reaches 36. A row or a rule that would pass a limit is a build error.
   - The reviews at 6 hours and then every 9 (s.40) are one line each in the skip, as D02 rule 8 has them.
   - On remand: where is D06's remand place (its story choice 4: the old gaol behind the Exchange, read as LH-07's county remand prison), until is the next hearing (never more than eight clear days, 2.6.9's custody line), one social visit a day on the days D06's story choice 2 settles (weekdays, by its recommendation) and a legal visit on asking (2.14.2; LH-07). In stage 2 remand comes only from bail refused on 2.6.9's grounds (its bail follow-up (2)); remand on every killing charge (2.6.4 line 492; LH-07 line 704) is LH-07's, which STAGES.csv row 233 puts in stage 3, and Customs charges are stage 3. The hearing itself is D06's.
   - Custody to hospital and back (2.14.2's moves (1)): a man hurt or ill in custody goes to the Infirmary under guard; his hospital days run; he returns to custody at discharge with his until unchanged if it has not passed, and is released at the counter if it has.
3. Where a person hides. 2.1.3's leave move (BLUEPRINT-02 line 58, move 6) sends him hiding "if he holds a home of kin or household elsewhere, else gone"; 2.14.2 (line 1458) also allows a lock-up and the soft edge. The two conflict; this design follows 2.14.2's wider list, with 2.1.3's line amended to match (story choice 6). The place is read in this order:
   - a kin or household tie row (B.2 kind) whose other end lives at another door: on the map, that door; off the map (34 of the people files have home "edge_north"), that address at the soft edge;
   - a lock-up or shed he holds a key to (rooms.json locks);
   - none: gone (2.14.2).
   - On the map, anyone who holds where he is may knock at any hour; the occupier answers by temper and may deny he is there (a lie, G03). Off the map, he is reached only by telephone where the home has one, or by letter (G21), as a gone man is. Everything else (missed after two game days, ends when the cause is answered or after two game weeks) is 2.14.2's, unchanged.
   - Until ties.json carries kinds, a leave finds only a lock-up he holds a key to, else he is gone. That is a data gap with a cost in play: a frightened witness (story S10) can never be found at his sister's.
4. What Frank holds of another's condition: only what he is told, reads or sees (law 1); his Ledger says it in words, as 2.14.2 and G17 rule 9 have it ("Kevin: in the Infirmary since Tuesday, the sister says"; a man held elsewhere as "did not come in"). No list of conditions is shown.

## Standard

- Pass: every harm written sets one condition and an until from the table, and no stay passes 14 days. Test: S: seeded harms of every row on a townsperson; C: condition, until and mark match the row; a lint finds no hospital row over 14.
- Pass: a broken arm leaves the man free in plaster, one-armed, for four game weeks. Test: S: a seeded bat blow of 6 to Frank's arm (S17 is a fist fight, so it cannot break one); C: discharged in three days, no heavy blow with that arm, driving clumsy, until the mark ends.
- Pass: a leg wound stops running until treated. Test: S: a seeded stab to Frank's leg; C: no run until stitched or admitted; a crawl.
- Pass: leaving early never shortens the days. Test: S: Frank stabbed in the torso walks out on day 2; C: hurt at home to day 12.
- Pass: hospital costs no money; the doctor on Chapel Lane costs £20 and the same days. Test: S: the same arm stab treated once at casualty and once on Chapel Lane; C: the book and pocket before and after each; the same days.
- Pass: no station custody passes 24 game hours without charge, 36 without the superintendent's line before hour 24, or 96 at all. Test: C: a lint over every police.json custody row, with and without WI-P03's quarter cut; S: a seeded serious hold of 30 hours; C: the extension line before hour 24 and the custody record's times.
- Pass: a man on remand has one social visit a day on the days D06 settles and a legal visit on asking. Test: S: a townsperson refused bail on two grounds; C: Frank's visit offered on each of those days and no other.
- Pass: a leave move (with move 6's conditions met, including that he holds the actor means to come again) and a kin home on the map makes hiding at that door; with no kin home but a lock-up key, the lock-up; with neither, gone. Test: S: a witness with nerve 0.2 threatened at 0.7, from three seeds (a sister, a lock-up, nothing); C: the sister's door, the lock-up, gone.
- Pass: Frank's Ledger names another's condition only when he holds it. Test: S: Kevin hospitalised unseen; C: "did not come in" until Pauline says why.

## Data

- tune.json: rows hospital_days.<row> and home_days.<row> for each table row, replacing law.hospital_days_by_hurt.bruise, .broken_leg and .badly; hospital.cap_days (14); hospital.two_hurts_extra_days (2); hospital.discharge_hour (10:00). Named, not written.
- people records: the condition field of 2.14.2 (state, since, until, where, by whom, cause) with custody's where (station or remand prison) and next hearing; owed by stage 1 (shortfall 4).
- ties.json: the kind field of FOUNDATION B.2 (kin, household, among others), owed by C.2; rule 3 reads it.
- map.json or places.json: a telephone flag on homes, so a man hiding off the map can be rung; owed.
- rooms.json: lock-ups and sheds with their keys (exist in part, G17 rule 2 reads them).
- police.json: the custody hours rows (exist); "assault 6" is choice 1.
- seats.json: 2.14.2's table of seats, owed by stage 1 (shortfall 4).

## Rules by id

- Law 3 (people): one condition per person, written only by the condition rule; R12 is merged here.
- Law 2 (things): the injury record and marks on law 2's ladder (G19).
- Law 1 (knowing): who reaches a man is who holds where he is; Frank's Ledger shows only what he holds.
- Law 5 (time): days and hours on one clock; the 24, 36 and 96 hour limits as dues.
- Law 6 (recovery): every condition ends or has a way back; the firm runs on its floor (D14's rows).
- R12: merged into 2.14.2. R14: obligations by on_fall when a man is gone. R17 (a candidate rule under law 5, FOUNDATION lines 46 and 411; STAGES.csv row 720): a missed routine is noticed.
- CS-31: what each part of the body does (a leg wound stops running, an arm wound stops a heavy blow, 6 on a limb breaks it).
- G19: the one body and deed table writes the harm; G17: held, unchanged; G16 and 2.18: the treater's report; G15: custody, bail and remand; G21: letters to the off-map; G03: an occupier's denial.
- 2.6.4, 2.6.9, LH-07, WI-P03, WI-P04, WI-P11: read unchanged.

## Reference game method

- Failure as days, not money or a reload: GTA V's death respawns the hero outside the nearest hospital and takes 5% of cash, at most $5,000; KCD1's "Convict" achievement (three days in prison) is held by 28.2% of owners, and KCD2's infirmary achievement by 6.8%, a figure the file marks THIN with no reading drawn (production/research/lane/aaa-studies/FAILURE-AND-FRUSTRATION.md lines 30 and 54 to 56). LEDGER's ruling takes days and no money; the table sets the days.
- Injuries that heal on a schedule and do not heal themselves: KCD2, the only model (production/research/aaa-reference/COMBAT.md row R37). Treatment cost "not described" there.
- Failure as a place to continue, not a retry (production/research/failure-after-arrest/SUMMARY.md): the reason every condition states what can still be done.
- Days in hospital per kind of hurt in a shipped game: not researched. Hiding as a person's condition: not researched (RDR2's hideouts are gang camps to clear, production/research/lane/refmech-2026-11-20/RDR2.md line 170).

## From S2's research

- CUSTODY-DURATIONS-1990.md applies to rule 2. Its "What this settles" makes 2.6.4's hours sourced by offence (HORS 104 via the 29 Sep note: criminal damage charged 5.9, violence charged 8.2, robbery charged 12.3; the very serious "about 22" is from HORS 185, 1993 to 94, a later study, lines 49 and 61), and says BLUEPRINT-11 line 1138 can close (line 66); and gives the PACE limits read today (s.40 reviews at 6 and then 9 hours; s.41's 24; s.42's 36; s.43 and s.44's warrant to 96). It leaves "assault 6" (police.json, "chosen") for the advisor: choice 1. Its national counts for 1990 are unverified at source.
- ARM-LEG-GUN-FIGURES.md applies to rule 1's gunshot and critical rows only by direction: legs are hit most and kill least; head, neck and chest do the early killing; a limb shot often breaks bone (fracture surgery 42% of major operations) or hits the femoral artery (Bäckman 2018). It gives no days, so the 7-day limb gunshot row and the 14-day cap are judgement.
- The other three files: none.

## Story choices for the advisor

1. "Assault 6" in police.json against the sourced 6.7 (violence, all outcomes) or 8.2 (charged). Recommendation: 7, the all-outcomes mean, since an assault arrest often ends in a caution and the row covers both.
2. A black eye keeps a man at home a day (rule 1's hurt row), against 1.3.11's "three days, shown", which can be read as three days off routine. Recommendation: one day at home, then free with the mark for the other two, so the hurt man is back on the street where witnesses and talk can see him.
3. The calendar cap: 14 days in hospital can take a principal out of most of an act. Recommendation: no special case; cards' two-deep fallbacks (law 7) and seats' stand-ins carry it.
4. Who can hide where is story-lane data (kin and household rows, and which homes have a telephone). Recommendation: the people pass writes the tie kinds before stage 2's data is frozen; until then a leave is gone, and story S10's witness is written to fit that.
5. The ward sister and the casualty doctor are unnamed (job S4's D12, shortfall 5, and CAST.md line 488). Recommendation: leave naming to the story lane; this table needs only the role.
6. Where a man who leaves may hide: 2.1.3 move 6 (a kin or household home, else gone) against 2.14.2 line 1458 (also a lock-up and the soft edge). Recommendation: 2.14.2's list, with 2.1.3's line amended.
7. Lasting marks on a principal: a limp from a broken leg and a scar from a stab can fall on Ron, Pauline or Alison. Recommendation: tie both to 1.3.11 (a bat leaves a limp; a face wound a scar the town names a man by), lasting the run, and let the story lane veto them for named principals.

## For him

None. Hospital costs days, never money, is his ruling (RULINGS.md line 116) and the table keeps it; the remaining choices are values and data.

## Sources read

- production/lane/blueprint/questions/angles/RULES-R01-R23.md R12 (line 71).
- production/lane/blueprint/BLUEPRINT-12-general-rules.md G17 (lines 245 to 264), G19 (line 287).
- production/lane/blueprint/BLUEPRINT-02-town.md 2.1.3 move 6 (line 58), 2.6.4 (line 490), 2.6.9 (lines 577 to 600), LH-07 (line 702), 2.14.2 (lines 1450 to 1467), WI-P04, 2.18 (line 1679), WI-P11.
- production/lane/blueprint/BLUEPRINT-01-hands.md 1.3.7 (line 349), 1.3.11 (line 444).
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 590, 1103.
- production/lane/blueprint/foundation/FOUNDATION.md A.1, A.3, B.2, C.2 (line 469); RANKING.md lines 83, 119.
- production/lane/blueprint/combat/COMBAT-SYSTEM.md CS-15 (line 190), CS-18 (line 213), CS-31 (line 366); BLUEPRINT-01 CS-31 (lines 535 to 537), 1.3.11 (line 446); BLUEPRINT-12 line 251; BLUEPRINT-02 2.14.2 line 1458, 2.6.4 line 492, LH-07 line 704; FOUNDATION lines 46 and 411; schemas.json line 20711; STAGES.csv rows 233 and 720.
- production/lane/blueprint/stage2/D02-police-station.md rule 8 and Standard 6; D06-remand.md rules 10 and 11, story choices 2 and 4.
- production/lane/blueprint/data: tune.json (law.hospital_days_by_hurt rows, doctor.stitch_fee_pounds), ties.json (format), people files (home field counted), schemas.json (no condition key), the data folder listing (no seats.json).
- production/lane/build-plan/STAGES.csv rows 113, 222, 233, 291, 298, 299, 715; STAGE2-READINESS-1.md on pc2/stage2-readiness lines 53 and 122 (by git show).
- production/lane/ONE-SHOT-PROMPT.md S11, S13, S17, S18 (lines 234 to 363).
- RULINGS.md lines 93, 113, 116.
- production/research/lane/stage2/CUSTODY-DURATIONS-1990.md and ARM-LEG-GUN-FIGURES.md (whole).
- production/research/lane/aaa-studies/FAILURE-AND-FRUSTRATION.md lines 28 to 56; production/research/aaa-reference/COMBAT.md row R37; production/research/failure-after-arrest/SUMMARY.md; production/research/lane/refmech-2026-11-20/RDR2.md line 170.
- production/lane/blueprint/stage2/D12-R13-bodies.md shortfall 5 (the unnamed ward sister).

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 15 findings (9 must-fix, 6 should); its report is reviews/D11-REVIEW.md. All are applied. The main ones: the broken arm stays 3 days, inside 1.3.11's band; split knuckles are free with the grip mark, and the black-eye row is marked pending as a change to a decided part; CS-31's leg and arm rules are carried and the arm test uses a seeded bat blow; the hiding conflict between 2.1.3 and 2.14.2 is named and a story choice; the remand place and visiting days defer to D06; custody limits and reviews match D02 rule 8, with a testable lint and a seeded 30-hour hold; the R17 claim is dropped; the "about 22" figure is credited to HORS 185 and line 1138's closing named; and S10, the seven-week calendar, lasting marks, a Standard 4 run and the KCD2 caveat are added.
