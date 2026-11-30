# A7: holding a person (2b.10) and four light rules on inquiries, the court, the insurer and a bought Ellis (2b.13)

30 November 2026. Adoption helper A7, under production/lane/blueprint/depth/adopt/BRIEF.md. No chapter was edited; the edits below are for the main session to apply in order.

## 1. Re-check

### Opened at source

- Authority: canon.md and RULINGS.md from wip (git show FETCH_HEAD, fetched 30 Nov after the builder's 14:41 write). RULINGS, "What the game is", 25 Nov (advisors 374, 375): "Frank may hold someone overnight (one night, a locked room, no tying shown)". Canon's content rule: "No torture and no cruelty as spectacle". RULINGS 24 Nov: Ellis bribable, about £800 then £100 a week, a missed week ends it. RULINGS 25 Nov (advisors 390, 391, 393): decisions 1 to 32 stand as recommended. questions/DECISIONS-FOR-HIM.md 1 ("a hostage to get past a gate, a man in the boot": yes, one holding rule, police never give way, he tells afterwards, one night at most) and 2 (crew hold a man while Frank questions him: menace in talk, nothing beyond the blow rules, no torture). JAFAR-DECISIONS 6 (the cab boot one box, 1.6.9), 11 (the lane wins). CONTRADICTIONS X-9 (one insurer timing, P6.3), X-10 (disappearances never bring the squad), 4c (not touched here).
- Blueprint: G17, G27, G18, G14 and decisions table rows 1, 2, 15, 16, 18 (BLUEPRINT-12); GV-01, CS-19, CS-27, 1.3.9, 1.6.9 (BLUEPRINT-01); 2.5.2 (the seriousness scale 0.3 to 1.0), 2.6.3, 2.6.5, 2.6.8, WI-P07, WI-P08, RT-13, LH-04, LH-05, 2.7.4, RT-16, 2.8.1, 2.8.2, 2.16, 2.17 (BLUEPRINT-02); BLUEPRINT-11 C-401, C-552 and the LH-04/WI-P07 gap line; economy/ECONOMY-DESIGN-2026-11-26.md EC-11; data/rooms.json (locks with ids exist: lock_mickeys_back, lock_mickeys_inner_office, lock-ups); STAGES.csv rows (G17 2, CS-19 2, GV-01 2, CS-27 2, 2.6.5 2, RT-13 2, 2.6.8 3, 2.8.2 1, RT-16 2, 2.17 3).
- Foundation: FOUNDATION A.1 (laws 1, 3, 4), A.3 (G17 and R12, R13 under law 3; R14 under law 4), C.2 (R12's condition field on the person record). Candidate rules R12, R13, R14 (RULES-R01-R23.md).
- Inputs: run A G7 in full; CHECK2-DEPTH part 2 (b) and (c) rows for G7 and the bought Ellis; CHECK2-DRAFTS NF02, NF03, NF07; STEP1-CHECK2-REVIEW must-fixes 5 and 6, should-fixes 7 and 9; STEP2-SOURCES Q1, Q2 (a) to (d), Q4 and its unverified list; justice v2 J9 (and its stage: 3), economy v2 E7 and E10, property v2 P6, P7, P8; NEW-STORIES N10 and design gap 9; DEPTH-AUDIT rows 10, 11; STEP5-RECHECK-B CK-10, CK-21, CK-22, CK-24, CK-25.
- Chaos registers: paper-chaos F01 to F40 (PART-1 to PART-7) and blind-chaos BF01 to BF23.

### Confirmed

- G17 is a rule with no state (cited only by CS-19 and GV-01); 1.3.9 already lets a downed man be "held one night (no tying shown)". N10's gap is real.
- The 1982 Act as read at source (STEP2-SOURCES Q1): detains, and threatens to kill, injure or continue to detain, to compel a State, an international governmental organisation or a person; life on indictment (s.1(2)); the Attorney General's consent is in s.2(1), not s.1 (its exact words beyond the opening are unverified); in force 26 November 1982, no amendment to s.1 before 1991.
- Must-fix 5 holds against the sources: G17's own "a boot only if he says yes" meant his yes, and decision 1 gave it ("a man in the boot"). The review is right that CHECK2's "until the next dawn" lets a 07:00 hold run about 23 hours; run A's "dawn or 12 game hours, whichever first" keeps "one night".
- Must-fix 6 holds: 2.6.8's economy line already says "cools twice as fast", "a missed week ends it for good, her case jumps and she remembers; never bought twice"; CS-27 says she "stops short of covering a killing the town saw"; LH-05 (a missed payment ends the bribe) agrees. CHECK2's "holds her stage while paid" contradicted that and is not used.
- NF03 is real: CS-27 reads "the dead man's ties"; J9.3 reads "whom he owed, who had threatened him"; nobody reads who gains. J9 is a helper draft (stage 3), not yet in the blueprint, so the blueprint home is CS-27, which already covers "a man missing long enough to be reported".
- NF07 is real, and the law now read at source corrects it in two places: the 15 January 1989 line is computed from s.141(3)'s two-month rule (not stated in a commencement order); ground 8 as enacted is 13 weeks or 3 months, not 8 weeks or 2 months. Business premises are under the Landlord and Tenant Act 1954 Part II, not the Rent Act or the 1988 Act (1988 Act Sch.1 para 4; Rent Act s.24(3)).
- NF02 narrowed as the review says (should-fix 7): property v2 P6.2 to P6.4 already read the purse, the raised cover and the claim file; what is missing is the one row economy v2 E7.3 requires. Neither E7 nor P6 is in the blueprint yet (both arrive with item 4), so the row is written under 2.17 (fronts, the holdings an insurer covers) for E7's table at its adoption.

### Changed from the accepted designs, and why

1. Holding: kept "dawn (06:00) or 12 game hours, whichever first" (must-fix 5). Struck run A's "never the boot unless he agrees". The boot carries a held man; the night is a locked room. A man cannot be left in a boot: walking away from it is answered in the holder's own words, the same way N10's second night is (his ruling's limit, voiced in character, not a menu).
2. Added the one-night guard run A lacked: the same holder or his men cannot hold the man again before the next dawn after he walks out. Without it a release at 06:00 and a fresh hold at 06:01 would beat "one night at most".
3. Run A's rule 6 sent force to "R13"; in today's numbering R13 is "every body is a few named people". Replaced by paper-chaos F22 (who may answer a told fact with force) and F25 (an ask weighed by the deed's seriousness), adopted for this use only.
4. False imprisonment and kidnapping: run A cited Law Commission 355 "unverified as read", and STEP2-SOURCES did not read them. They are named as the 1990 common-law offences with no penalty stated; only the 1982 Act carries a sourced figure (life).
5. The hold enters LH-04's pull as a threat and the held man as the deed's victim (closes the qualitative half of BLUEPRINT-11's LH-04/WI-P07 line; the weight stays the loops').
6. Who gains: NF03's "a creditor" reads as a man who owed the dead man (his debt dies with him); the dead man's own creditors are already "whom he owed". Added "never a charge" so the rule cannot by-pass CS-27's witness, evidence or confession.
7. County court: NF07's "own knowledge" replaced by the sources read on 30 Nov, with links and the two corrections above. RT-16's ladder (the flat let after three missed Fridays) cannot be a lawful 1990 possession (a home needs a court order; ground 8 needs 13 weeks). Rather than change a decided failure ladder the story's money runs rest on, the ladder stays as the agent's own unlawful act (Protection from Eviction Act 1977 s.1), a fact he holds and Frank can learn, a hook on him. What the court would do for Frank after an unlawful eviction was not read, so no rule rests on it. Recorded as a decision for DECISIONS.md: date 30 Nov 2026; reason: keeps RT-16's play and 1990 law together with no special case; who: A7 under the depth audit; he may overturn.
8. The insurer: the claim file is a record (R05), so E7.2's halving per four weeks (and BF22) does not wipe it within its year; a learner who reads a file reads the file.
9. A bought Ellis: "cools twice as fast" is read as each falling clock in 2.6.5 at half length; "her case jumps" is read as one stage at once (the economy's "3 case points" has no home in RT-13's stage model). Both first values to run.
10. R12 absorbed for its "held" condition (G17 now designs it); R12's other conditions stay with FOUNDATION C.2. R13 and R14 deduped against the court rule: R13's courts and bailiffs as named people and R14's written claims are carried by the court rule; R14's unwritten claims stay the town's to weigh by ties and custom.

### N10's steps, as now answered

- Step 1 (found at night, walked by the collar, locked in the room off the office): G17 rules 1 to 3. Held is a condition with an end; the room is a lock in rooms.json with a key Frank holds; the walk is his menace decision, seen walks are menace deeds answered by temper (one looks away, one goes for the phone).
- Step 2a (left till morning): rule 1, the latest end is 06:00 for any night hold; he walks out.
- Step 2b (walked past the beat constable with a threat): rule 4, the constable steps in and radios (CS-19); the threat never stops him; a threat carried out is its own deed.
- Step 2c (talk through the door, let go at midnight): rules 7 and 8; talk through a shut door carries by the sound rules (2.2.4, WI-P09); release at any time.
- Step 2d (keep him into a second night): rule 1's guard; Frank's try is answered by Sheila's or his own line that it cannot go on.
- Step 3 (Sheila at nine): rule 5, anyone close hears him and answers by temper. Not settled: a night hold always ends by 06:00, so Sheila at nine meets an empty room; she hears him only in a hold begun after first light. N10's Must happen line "heard by anyone close (Sheila at nine)" should read "heard by anyone close while he is held (Sheila, if he is still there when she comes)". Run A's own combination test has the same slip. For the build-plan owner; not edited here.
- Step 4 (Wednesday): rules 5 and 8, he is missed by morning (CS-27's road, with who gains), tells by 2.5.2 and his grudge, said to Frank's face within a game day; the statement is late, never stopped (S11 unchanged).
- The gap's own list: the held state (rule 1), which rooms lock and with which key (rule 2, rooms.json), release at dawn (rule 1), the seriousness rows (rule 6), false imprisonment and the 1982 hostage law (CS-19 edit). N10's "DESIGN GAP" can be marked closed.

## 2. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
(his ruling, nothing shown tied; a boot only if he says yes, decision 1)
<<<NEW>>>
(his ruling, nothing shown tied; a car's boot only to carry him, which his decision 1 allowed)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- Parts that cite it (2): CS-19, GV-01
- Status: proposed; DECIDED within canon for him to overturn; working values from Monday's pass.
<<<NEW>>>
- Parts that cite it (2): CS-19, GV-01
- Status: designed by the depth audit (30 Nov, 2b.10) within his ruling (one night, a locked room, nothing tied shown) and decisions 1 and 2; DECIDED within canon for him to overturn; every figure below a first value to run.
- Depth audit (30 Nov, 2b.10), how it works. Law 3, with law 1. Rules: G17, G08, G19, G04; R12 (its "held" condition is designed here and absorbed; R12's other conditions stay with FOUNDATION C.2). Stage 2 (STAGES.csv).
  1. Held is one condition on the person record (R12, FOUNDATION C.2): by whom, where, since when, and the latest end: dawn (06:00) of the next day or 12 game hours from the start, whichever comes first. One night at most: the same holder or his men cannot hold the man again before the next dawn after he walks out, and Frank's try is answered by Sheila's or his own line that it cannot go on. The held man keeps every slot and memory and holds the whole hold first hand.
  2. Where: any room the holder can lock with a key he has (the locks in the map data, rooms.json: the office's inner office and back room, a lock-up, a yard shed). Nothing is shown tied: he sits, the door is locked; a door left unlocked, he leaves. A car's boot carries him (decision 1) while the car is driven or the holder stands by it, never for the night; walking away from a car with a man in its boot is answered in the holder's own words, not done.
  3. How he is taken: walked by the collar under threat or carried while out (1.3.9). The walk is his menace decision: anyone who sees it holds a menace deed (2.2.1) and answers by temper (one looks away, one goes for the phone); a man with high nerve runs when a moment comes, by the yielded man's rules in 1.3.9.
  4. Police never give way: a constable who sees a held man steps in and radios (CS-19, the fight rules); a threat to hurt the held man never stops him, and a threat carried out is its own deed. A shield the police respect stays out (C-552).
  5. Who notices: his routine misses him (2.16); talk and noise from the room carry by the sound rules (2.2.4, WI-P09), so anyone close hears him and answers by temper; a man not home by morning is missed by those who expect him home and starts the missing-person road (CS-27's inquiry, with its who-gains reading; justice v2 J9 at its adoption).
  6. What it is, on 2.5.2's seriousness scale: holding a man 0.5; holding him to make someone else pay or act 0.8, with hostage-taking's weight (Taking of Hostages Act 1982 s.1, read at source: STEP2-SOURCES Q1); a held constable 0.8 whatever the purpose. First values to run. The charges are CS-19's.
  7. Talk while held is talk: questions and menace in words. His crew may hold a man while Frank questions him (decision 2), with nothing shown beyond the blow rules and no torture (canon). A demand to a third party is an ask (G04) with the held man as the stake, weighed by the deed's seriousness (paper-chaos F25) and answered by that party's temper, never at once; those who may answer it with force are rivals' men, crews and anyone with a grudge tie to the held man (F22).
  8. Release: the holder opens the door or says go, or the latest end comes and he walks out. Released, he tells by 2.5.2's rule (the hold as the deed, he as its victim, the threat as fear) and by his grudge, and says it to Frank's face within a game day if they meet. In a knower's pull (LH-04) the hold counts as a threat; its weight is the loops'.
  9. Anyone can hold anyone by this rule: a rival holding one of Frank's men sends word by note or call; Frank finds his man missing on Open, and the man comes back by morning with what he saw. Frank taken after a lost fight (1.3.9) is the same rule: let go by morning, in control within 60 real seconds.
  10. Hurt while held falls to the body table (G19).
  The player's hands: the collar, the key, his talk, the door. The Ledger says it in words ("Lee, in the back room, until morning"; a man of his held elsewhere shows as "did not come in"). No number on screen.
  Test: S: NEW-STORIES N10's branches (the night, the constable, midnight release, the second-night try, the morning) play twice with the same result; no hold passes its latest end; the same hold by a rival on Frank's man gives the same rules.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G17.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G17.
- Depth audit (30 Nov, 2b.10): holding a man (G17) is charged by what was done. Keeping him in a locked room against his will is false imprisonment, taking him away by force kidnapping (both common-law offences in 1990; not read at source, so no penalty is stated). Holding him and threatening to kill, injure or keep holding him to make someone else act is hostage-taking under the Taking of Hostages Act 1982 s.1: life on indictment; proceedings need the Attorney General's consent (s.2(1)), a simple fact never played as a scene (STEP2-SOURCES Q1: https://www.legislation.gov.uk/ukpga/1982/28/section/1/enacted and /section/2/enacted, read 30 Nov 2026). A held constable is grave whatever the purpose. Like any charge here it needs a witness or the held man's own statement, and the threat never stops a constable. Law 3; Rules: G17, G15; stage 2.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13, G17.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G13, G17.
- Depth audit (30 Nov, 2b.10): a held man may be put in the boot to carry him (his decision 1 of 25 Nov; G17), in the boot's one body place (vehicles.json), and only while the car is driven or the holder stands by it; the night is spent in a locked room, never the boot, and walking away from a car with a man in its boot is answered in the holder's own words, not done. Opening the boot on him is seen like any act, and a stop with cause finds him. C-401's slot count stays open. Law 3, with law 2; Rules: G17, G13; stage 2.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
- Source: DECIDED by the combat pass 25 Nov, ready for review (production/lane/blueprint/combat/COMBAT-SYSTEM.md CS-27), for him to overturn; his ruling of 24 Nov (long heat; Ellis bribable); the 1990 police research
<<<NEW>>>
- Source: DECIDED by the combat pass 25 Nov, ready for review (production/lane/blueprint/combat/COMBAT-SYSTEM.md CS-27), for him to overturn; his ruling of 24 Nov (long heat; Ellis bribable); the 1990 police research
- Depth audit (30 Nov, 2b.13): the inquiry also reads who gains. From facts the town and the records hold (R05), never the code's own knowledge, it names the dead or missing man's heir, the next holder of anything he held (a post, a round, a tenancy, a stall, a trade on the ranks; RT2-09, 2.15.3), anyone who owed him, and his trade rivals, and visits them as it visits those he owed and those who threatened him (justice v2 J9.3 takes the same terms at its adoption). Gaining is a reason to ask, never a charge: a man who gains from two such deaths or disappearances is a lead at fit strength (G03), and a charge still needs a witness, evidence or a confession. Frank, as the next holder of a rival's post or of a rival firm's fares, is read by the same rule, and so is a held man not home by morning (G17). Law 1, with law 3; Rules: G15, G03, G08, R12 and R14 (heirs and next holders; candidates); stage 2.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
what a bought Ellis does to her stages is not written (gap).
<<<NEW>>>
while bought (depth audit 30 Nov, 2b.13; law 1; Rules: G15, G16; stage 2) her case cools twice as fast (each falling clock above at half its length: a stage after one quiet game week, a manhunt after a day and a half without a sighting; first values to run) and never climbs on talk alone; it still climbs on a reported deed or a charge, and she stops short of covering a killing the town saw (CS-27). Her floors stand. A missed week ends it for good: her case jumps one stage at once (the economy's 3 case points, read as one stage; a first value to run) and she remembers; she is never bought twice (2.6.8).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G15.

### RT2-02 Attacking the police
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G01, G15.
- Depth audit (30 Nov, 2b.13): while Ellis is bought the model runs as 2.6.5 says: its falling clocks at half length; talk adds nothing to her stage; a reported deed, a charge and a killing the town saw count as always. A missed week lifts her one stage at once and ends the arrangement for good. Law 1; Rules: G15; stage 2.

### RT2-02 Attacking the police
<<<END>>>

<<<EDIT production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md>>>
<<<OLD>>>
- How it works: about £800 from cash buys her; £100 a week keeps her; a missed week ends it for good and her case jumps.
<<<NEW>>>
- How it works: about £800 from cash buys her; £100 a week keeps her; a missed week ends it for good and her case jumps. Her stages while bought: BLUEPRINT-02 2.6.5 and RT-13 (depth audit 30 Nov, 2b.13).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.

## 2.9 The outfit and the arrangement
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04.
- Depth audit (30 Nov, 2b.13): the county court decides on the papers. Law 4; Rules: G04, R13 and R14 (candidates, deduped: R13's courts and bailiffs as named people and R14's written claims are carried here; R14's unwritten claims stay the town's to weigh by ties and custom); stage 2. Anyone with a written claim (a rent book, a lease, a signed note of a debt) may take it to the county court through a solicitor, Frank and anyone against Frank alike: a soft-edge scene, a fee and a hearing about three game weeks on (first values to run, from property v2 P7.3 and economy v2 E10.2). The court reads only what the papers show; a debt nobody wrote down is not the court's. A written debt becomes an order to pay from the debtor's purse in weekly sums (this part's purse rule). A home is taken back only by the court's order (Protection from Eviction Act 1977 s.3); putting a residential occupier out without one, or making his life a misery to make him go, is an offence (s.1) and a deed the street hears. A tenancy of a home begun before 15 January 1989 is protected by the Rent Act 1977: the court orders possession only where it thinks it reasonable and the papers show a Case (rent owed, a broken term, nuisance) or another roof is offered (s.98, Schedule 15). A letting from 15 January 1989 is assured or assured shorthold under the Housing Act 1988: the court must order possession when at least 13 weeks' rent (weekly) or 3 months' (monthly) is unpaid at the notice and at the hearing (Schedule 2 ground 8 as enacted), and may for less where it thinks it reasonable (grounds 10, 11). Business premises (the office, a shop, a front) fall under the Landlord and Tenant Act 1954 Part II, not these Acts; its renewal grounds were not read, so no rule rests on them. A lease's consent term is read as the law read it: consent to underlet not unreasonably withheld (Landlord and Tenant Act 1927 s.19(1)(a)) and, from 29 September 1988, answered in writing in a reasonable time (Landlord and Tenant Act 1988 s.1). Each tenancy's start date and kind are data on the holding. Either order is enforced by one bailiff's knock (his decision 18's shape). The court is a few named people with set days (R13). Sources: STEP2-SOURCES Q2 and Q4, read 30 Nov 2026: https://www.legislation.gov.uk/ukpga/1977/42/section/98/enacted; https://www.legislation.gov.uk/ukpga/1977/42/schedule/15/enacted; https://www.legislation.gov.uk/ukpga/1988/50/section/34/enacted and /section/141/enacted (15 January 1989 computed from the two-month rule); https://www.legislation.gov.uk/ukpga/1988/50/schedule/2/enacted; https://www.legislation.gov.uk/ukpga/1988/50/schedule/1/enacted; https://www.legislation.gov.uk/ukpga/1977/43/section/3/enacted and /section/1/enacted; https://www.legislation.gov.uk/ukpga/1954/56/section/23/1991-02-01; https://www.legislation.gov.uk/ukpga/Geo5/17-18/36/section/19/enacted; https://www.legislation.gov.uk/ukpga/1988/26/section/1/enacted (29 September 1988 computed from s.7(2)).

## 2.9 The outfit and the arrangement
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Prep: NUMBERS-RUN M2, M5: at the Act I firm rate and a 1.30 fare the book loses 21 a week, so rent goes unpaid, RT-16's ladder lets the flat by week 4 and wages go unpaid (RT2-06); nothing in the money rules can end the game itself.
<<<NEW>>>
- Prep: NUMBERS-RUN M2, M5: at the Act I firm rate and a 1.30 fare the book loses 21 a week, so rent goes unpaid, RT-16's ladder lets the flat by week 4 and wages go unpaid (RT2-06); nothing in the money rules can end the game itself.
- Depth audit (30 Nov, 2b.13): the flat above is a home, so in 1990 only a court order could take it back (Protection from Eviction Act 1977 s.3; the county court rule under 2.8.2), and three missed Fridays is far short of ground 8's 13 weeks. The ladder stands as the agent's own doing: letting the flat on the third Friday is an unlawful eviction (s.1) he risks because few on Quay Street go to law. It is a fact he holds and Frank can learn (the solicitor says so if asked), a hook on the agent (G05); paying the arrears still ends the ladder; what the court would do for Frank was not read, so no rule rests on it. The office is business premises under the Landlord and Tenant Act 1954 Part II, which fits "the office itself is never lost". Law 4; Rules: G04, G05; stage 2.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G20, G07.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G04, G20, G07.
- Depth audit (30 Nov, 2b.13): the insurer as a learner, one row for economy v2 E7's learner table at its adoption (E7.3: a source with no learner may not be built). Law 4, with law 1; Rules: G27, G18, R05, R13; stage 3. Source: claims on an insured holding. Learner: the insurer, through its adjuster and the claim file kept at its office (property v2 P6.2 to P6.4 already read the file; the role is two deep, BF04). Signal: a claim by the same policyholder, or on the same premises, within a year. Step: a second claim goes to the police unless the brigade read the fire accidental (G18: insurers follow the brigade's reading); a third ends the cover and no other insurer takes the premises, so a further fire leaves them boarded until a newcomer takes them (BF16). The file is a record (R05), so E7.2's halving does not wipe it within its year. First values to run.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md>>>
<<<OLD>>>
- LH-04 and WI-P07: how holding a witness overnight in a locked room enters a knower's pull and the squad's count is not written; his ruling allows it (one night, nothing tied shown, CS-14, CS-19 cover the deed itself), but the effect on the pull needs a number from the loops.
<<<NEW>>>
- LH-04 and WI-P07: how holding a witness overnight in a locked room enters a knower's pull and the squad's count is not written; his ruling allows it (one night, nothing tied shown, CS-14, CS-19 cover the deed itself), but the effect on the pull needs a number from the loops. Depth audit 30 Nov (2b.10): G17 now says the hold counts as a threat in the pull and the held man as the deed's victim; only the weight stays for the loops.
<<<END>>>

## 3. Changelog, status and chaos fixes

### Changelog lines

- 2026-11-30 depth audit 2b.10: G17 designed as one person condition (latest end dawn or 12 game hours, whichever first; one night per holder; a lockable room from the map data; the boot for carrying only; seriousness 0.5 and 0.8; demand, release, anyone can hold anyone); R12's "held" condition absorbed; CS-19 gains the 1990 charges with the 1982 Act; GV-01 the boot for carrying; BLUEPRINT-11's LH-04/WI-P07 line narrowed to its weight; NEW-STORIES N10's design gap closed (source: run A G7 with CHECK2-DEPTH's fixes as corrected by STEP1-CHECK2-REVIEW must-fix 5; RULINGS on wip 25 Nov advisors 374, 375; decisions 1 and 2; STEP2-SOURCES Q1, Taking of Hostages Act 1982 s.1 and s.2, read 30 Nov 2026)
- 2026-11-30 depth audit 2b.13: CS-27's inquiry reads who gains (heir, next holder, those who owed him, trade rivals; never a charge); 2.8.2 gains the county court rule on the papers (Rent Act 1977, Housing Act 1988 with ground 8 as enacted, Protection from Eviction Act 1977, business premises under the 1954 Act, leases' consent terms); RT-16's ladder read as the agent's unlawful act; 2.17 gains the insurer's learner row for E7; 2.6.5's bought-Ellis gap closed to agree with 2.6.8 and CS-27, with RT-13 and EC-11 pointing to it; R13 and R14 deduped (source: CHECK2-DRAFTS NF02, NF03, NF07; STEP1-CHECK2-REVIEW must-fix 6, should-fix 7; STEP2-SOURCES Q2 and Q4, read 30 Nov 2026)

### Status changes

- G17: proposed to designed (within his ruling; first values to run).
- 2.6.5: decided, stays decided; its "(gap)" closed.
- CS-19, GV-01, CS-27, RT-13, 2.8.2, RT-16, 2.17: unchanged (decided); each gains a depth audit line.
- BLUEPRINT-11, LH-04/WI-P07 gap line: open, narrowed to the weight for the loops.
- Candidate rules: R12 partly absorbed ("held" designed in G17; the rest stays candidate with C.2); R13 and R14 stay candidates, deduped against 2.8.2's court rule.
- DESIGN-QUEUE 2b.10 and 2b.13: ready for 2b's review.

### Paper-chaos and blind-chaos fixes

- F02 (every repeat income names its learner): adopted in part, the insurer's row; the rest arrives with E7 in item 4.
- F03 (insurance as people): not folded here; it is property v2 P6, item 4. Only the learner row is this item's.
- F09 (one debtor rule, tenants included, a bailiff by law dial): adopted in part (written debts and tenancies go to the county court); "a bailiff by law dial" rejected: the bailiff acts on the court's order with one knock (decision 18), not on a temper dial (law 4).
- F14 (a missing person accumulates): adopted in part (ties read, now with who gains); "three bring the squad" rejected (CONTRADICTIONS X-10: never the squad).
- F21 (tips, a named locked place needs a warrant): not folded; it is the tip rule (justice v2 J4, item 4). The hold needs none of it.
- F22 (who may answer a told fact with force): adopted for the held man's demand only (G17 rule 7).
- F25 (an ask weighed by the deed's seriousness): adopted for the demand only (G17 rule 7).
- F36 (every place states how much it holds, the boot included): rejected for this item; the boot's count is C-401 and JAFAR-DECISIONS 6. G17 uses only the boot's one body place.
- BF04 (every role two deep, its learning in its office's book): adopted for the insurer.
- BF06 (a successor holds only what his firm's people hold): consistent with who gains read from held facts; no change.
- BF07 (a man who leaves is expected somewhere): consistent; it stays with J9.2 (item 4); no change here.
- BF16 (burnt buildings boarded, rebuilt on the insurer's money): adopted as the reference for premises left boarded once cover ends.
- BF22 (learners remember the firm; a gap halves, never wipes): adopted with one reading: the claim file is a record (R05), read in full within its year.
- BF23 (divers where the facts point): not touched (J9.3, item 4).
- All other F and BF fixes: do not touch these items.

### Not settled

- N10's Sheila-at-nine line: a night hold ends by 06:00, so the line needs "if he is still there when she comes" (build-plan owner). Run A's combination test has the same slip.
- False imprisonment and kidnapping as charged in 1990 were not read at source: named without a penalty.
- The Attorney General's consent wording beyond s.2(1)'s opening words: unverified (STEP2-SOURCES Q1).
- What a 1990 court did for a tenant evicted without an order: not read, so RT-16's line rests no rule on it.
- The Landlord and Tenant Act 1954's renewal grounds (ss.25, 26, 30): unread; no rule rests on them.
