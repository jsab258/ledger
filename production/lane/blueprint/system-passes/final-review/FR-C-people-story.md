# Final review C: people, talk and claims, courting, the Ledger, the story (queue item 4, step 15)

Fresh reviewer (Opus 5.5), 30 Nov 2026, branch lane-2026-11, blind to adopt/, chaos-rerun/M*.md, replay/ and system-passes/reviews/. Read in full or in the named parts: canon.md and RULINGS.md on origin/wip; JAFAR-DECISIONS-28-29-NOV.md; FOUNDATION.md (A, B.2, B.3, B.5, B.6, B.8); BLUEPRINT-02 2.1.1, 2.1.3, 2.3, 2.4.1 to 2.4.5, 2.12, 2.14 to 2.14.2, WI-P01; BLUEPRINT-03 3.1.1 to 3.1.6, RT-01, RT-02, RT2-04, 3.2.1 to 3.2.8, 3.5.6 to 3.5.8, 3.6.1 to 3.6.8; BLUEPRINT-06 6.1.3, 6.2 to 6.2.8, 6.7, RT-14; BLUEPRINT-07 7.1, RT-04, RT-18, RT2-20, CLK-01 to CLK-07, 7.15, RT2-21, 7.16, 7.17; BLUEPRINT-12 G01 to G11, G21 to G32; the changelog's "2026-11-30 system passes" lines for these areas; temper/TEMPER-MODEL.md (regard); story lane STORY-FRAME (Ron's and Sheila's bonds), SPINE-CARDS (F1, deeds), helper STORY-ENGINE-PASS section 7; CHAOS-RERUN-2026-12.md and the C7 and C4 scheme files for the rows re-traced. One source checked at its home: SI 1990/1359 is the Land Registration Act 1988 (Commencement) Order 1990, bringing the whole Act into force on 3 December 1990 (legislation.gov.uk, read 30 Nov 2026), as RT2-21 point 4 says.

## Verdicts

| Area | Verdict | Must-fixes |
|---|---|---|
| People (2.1.1, 2.1.3, 2.3, 2.14, 2.14.1, 2.14.2, G08, G26, FOUNDATION B.3, B.6) | fail | 4 |
| Talk and claims (2.4, 2.12, RT-14, 3.6.6 to 3.6.8, G03, G11, G21) | fail | 2 |
| Courting (3.2.5, 3.2.7, 3.2.8, RT2-04) | pass | 0 |
| The Ledger (6.2, 6.2.3 to 6.2.8, 6.7) | fail | 2 |
| The story (3.5.8, G22 card rules, G25, 3.1.2, 3.1.6, RT-04, RT2-21, 7.1, 7.17) | fail | 3 |

Shortfalls first: the heaviest beat in the game (Ron walking in at the night between) is gated on a trusted reading that, under the new kindness plateau, kept lessons alone can never reach, against canon's "kept faith: lessons, no betrayal"; G26's regard step lets a blow or a squeeze leave the victim's goodwill untouched, which silently breaks 2.1.3's own example, WI-P01's way back and the fold rule; the Ledger shows a missed due Frank has not been told of. Content rules, British spelling, no em-dashes and no italics held in every part read; no number reaches the screen beyond money and dates; money figures in the new lines are marked as 4b's.

## Must-fixes

Each "Text" occurs exactly once in the named file (checked by grep).

### People

P-1. G26's regard step leaves harm to the holder out of regard.
- File: BLUEPRINT-12-general-rules.md (G26, depth audit goodwill line (4)).
- Text: `by 0.05 x (trusted + generous - cruel labels) x the strength he holds it at`
- Problem: a blow on the holder himself carries L01 (feared +2) and no cruel label unless it is beyond need; a squeeze or threat carries L04 (feared +1). Under this formula neither moves regard at all. That contradicts 2.1.3's own worked example ("his regard to Frank falls by each slight"), WI-P01's way back ("his regard for Frank is back at or above his starting regard", trivially true if a blow never lowered it), the temper model's regard function ("how far regard falls after a slight, a squeeze, a threat or a short payment", TEMPER-MODEL.md, grudge row), and makes a man at regard 0.6 fold to every squeeze for ever however often he is struck (2.17's fold reads regard 0.6 or more). Law 3 (each person reads Frank from the deeds he holds).
- Replacement: `by 0.05 x (trusted + generous - cruel - feared labels, a feared label below 0 read as 0) x the strength he holds it at`
- Note: the formula's own scope ("only for deeds done to the holder or to someone he holds a tie to") already keeps a stranger's beating, seen, from moving a watcher's goodwill, so the sentence after it stands.

P-2. 2.1.3 states a second menace formula.
- File: BLUEPRINT-02-town.md (2.1.3, own move).
- Text: `menace is 0.3 + 0.5 x the heaviest seriousness he holds of that actor's deeds`
- Problem: one rule stated twice and differently. The changelog names G26 (3) the home of "one menace rule ... for any threatener": 0.3 + 0.5 x the holder's feared value of that man, computed from the deeds he holds by B.3's label table and never stored. 2.1.3 gives non-Frank actors menace from the heaviest seriousness instead, so the same rival man threatens Tadeusz with one value in his own move and another in 2.5.2's report test.
- Replacement: `menace is G26 (3)'s one rule: 0.3 + 0.5 x the feared value he computes at that moment from the deeds he holds by that actor, never stored`
- (The words before it, "Where the actor is not Frank (only Frank is read on five words, law 3),", can stay: G26 (3) says the same.)

P-3. WI-P01 keeps the per-person counts the hand-over struck.
- File: BLUEPRINT-02-town.md (WI-P01).
- Text: `A driver struck quits that night unless his nerve is low, when he stays and his loyalty falls two bands. Mickey's people never go to the police (ruling of 1 Oct), but the street hears within a day and regard falls a band.`
- Problem: the same entry says "the per-person counts are struck for this general rule" (changelog: "WI-P01's per-person blow counts struck for one rule"), yet the driver's fixed outcome, "loyalty falls two bands" (loyalty is retired, 2.14) and a town-wide "regard falls a band" remain. A town-wide regard fall contradicts G26 (4) (regard moves only for deeds done to the holder or someone he has a tie to) and law 1 (the street learns only by 2.4.1). (The Pauline sentence before it points to RT2-06 and may stay.)
- Replacement: `A driver struck answers by his own temper like anyone (2.1.3's moves, 2.11.2). Mickey's people never go to the police (ruling of 1 Oct); the street hears by 2.4.1, each hearer marking it by G26 and moving regard by G07 only where he holds a tie to the man struck.`

P-4. 2.14.2's standard contradicts its own bond chair.
- File: BLUEPRINT-02-town.md (2.14.2, Standard).
- Text: `every seat names a stand-in or says none and names an heir two deep`
- Problem: the same part makes the bond's chair "a seat like any other, rows in seats.json ... with no stand-in and no heir" (his decision 12). As written, the seats table's own check and WI-P02's bot fail on the one row his ruling shapes.
- Replacement: `every seat names a stand-in or says none and names an heir two deep (the bond's chair alone names none: the line falls on Frank, his decision 12)`

### Talk and claims

T-1. The disclosure rule's goodwill term is stated two ways.
- File: BLUEPRINT-12-general-rules.md (G26, goodwill line (1)).
- Text: `the disclosure rule (2.4.1, F28)`
- Problem: G26 (1) says every formula naming regard "reads it and nothing else", listing the disclosure rule; 2.4.1's new asker-as-held line (C4 S5) replaces regard with the holder's stance to a believed role (police: his law dial; another's man: his tie row to that man). Two homes, two terms.
- Replacement: `the disclosure rule (2.4.1, F28; where the holder believes the asker to be police or another's man, 2.4.1's asker-as-held line reads his stance to that role in regard's place)`

T-2. Rung 2 is gated two ways (2.12.2 against RT-04).
- File: BLUEPRINT-02-town.md (2.12.2).
- Text: `Rung 2, Nowak: his answer to Sheila, a third car, a first recruit;`
- Problem: 2.12.2 says "four rungs, each on exactly its holdings" and lists three for rung 2; RT-04 (and 3.1.1, 3.1.2) opens Act II "at rung 2" on a Sunday answer, or for "refuse to say" on a third car or a first recruit or the second Friday's count (the new M3-7 text), and its own standard says "rung changes fire exactly on the table's conditions". C7-01's bot (refuses, buys and hires nothing) reaches Act II by RT-04 and not rung 2 by 2.12.2. One rule, two homes.
- Replacement: `Rung 2, Nowak: his answer to Sheila (any of RT-04's ways: a Sunday answer, or for "refuse to say" a third car, a first recruit or the second Friday's count), the third car and the first recruit being rung 2's growth, not its gate;`

### The Ledger

L-1. A missed due shows before Frank holds it.
- File: BLUEPRINT-06-interface.md (6.2.7).
- Text: `A missed due shows at once (6.1.3's one game minute)`
- Problem: law 1 and 6.2 point 1 (every line is one of Frank's holdings); FOUNDATION B.8: "the side owed learns it only by the knowing rules", the missed deed "held by whoever expected the act when his routine reaches the moment". If Lee does not pay and Frank is not at the shop, the Ledger cannot say "Lee didn't pay, Friday" until someone tells him. 6.1.3's minute runs from Frank coming to believe it.
- Replacement: `A missed due shows once Frank holds the miss (there himself, or told by whoever expected the act), within 6.1.3's one game minute of his holding it`
- Also in the standard, text `a state change is written within a game minute` should read `a state change is written within a game minute of Frank holding it`.

L-2. A Ledger line has Ron driving.
- File: BLUEPRINT-06-interface.md (6.2.6 (b)).
- Text: `Car two: Ron drives, half the takings`
- Problem: the story lane (which wins, his decision 11): Ron "cannot drive" (STORY-FRAME, Ron Kirby), Frank teaches him in the lessons; 3.2.2: Kevin drives days, Terry nights. Templates are written from these quoted lines.
- Replacement: `Car two: Kevin days, Terry nights, half the takings`

### The story

S-1. The bond's trusted bar is unreachable from kept lessons, against canon.
- File: BLUEPRINT-03-story.md (3.1.2, the bond read as a state).
- Text: `his reading of Frank on trusted is 0.5 or more (FOUNDATION B.3 rule 6), and he holds no betrayal`
- Problem: canon (29 Nov) and his decision 12 define the bond as "Frank kept faith with him: lessons, no betrayal". The lessons run from lesson one (week 2) to lesson five (week 5), inside four game weeks, so by B.3 rule 3's new plateau every kept lesson (L07, trusted +1) counts as one mark, and by rule 6 one mild mark never makes a word. A player who keeps every lesson and never betrays Ron reaches trusted 0.5 only if some other trusted row of a different kind (a debt paid on the day, a confidence kept) happens to land, or a week 1 promise falls just outside the window. The heaviest loss then turns on a timing artefact, not on what canon names.
- Replacement: `every lesson fixed with him has been kept or answered by amends and at least one was kept (2b.12's appointment rows; a lesson fixed and missed is a promise broken), and he holds no betrayal`
- (The sentence "Kept faith is the label table read for one man ..." can stay as the account of how each betrayal and amends are read.)

S-2. Sheila's trust is raised by deeds no label row writes.
- File: BLUEPRINT-03-story.md (3.1.6, Sheila's trust).
- Text: `a count kept straight, a hold back she reads well (2.7.3), a confidence kept and a promise kept raise it`
- Problem: her trust is defined as her B.3 reading on trusted, whose marks come only from G26's label table (L01 to L21). No row writes a mark for a count kept straight or a hold back; 2.7.3 calls the hold back "a deed she reads well (G07)", which moves regard, not trusted. C7-12's player, who does exactly this, gets no trusted mark from it. One home: the label table.
- Replacement: `a confidence kept (L09), a promise kept (L07) and a debt paid on the day (L08) raise it, while a hold back she reads well (2.7.3) moves her regard (G07), not trusted`
- Note for the balance run: with each row counting once per four weeks, her second step (0.75) needs three different trusted rows first hand (0.5 + 2 x 0.5/3 = 0.83; two rows give 0.67), worth a check that a clean-firm player meets it inside Act II.

S-3. F1's clock problem stops the talker too, not only the schemer.
- File: BLUEPRINT-03-story.md (3.5.8, F1).
- Text: `until it does, this way is open and unchecked`
- Problem: the state is "Julie at the landing for the 9.20 boat" from 9.16; the talker's way is the drive the card gives "under two minutes" real (SPINE-CARDS F1), which at 120 s a game hour is about a game hour, so the boat is gone. 3.5.8's standard claims a talker way for every stage 1 step, and 7.1's system pass line leans on the driven F1 for the quiet player's deed said to his face.
- Replacement: `until it does, this way and the talker's drive (two real minutes, about a game hour, so the 9.20 boat has gone) are open and unchecked, and 7.1's driven-F1 line holds only once the story pass states F1's clock`

## Should-fixes

1. 2.14.2, dead: `each kin and household member writes the heavy cause on his row (B.2)` names no target. B.2 writes it "against the killer"; for a death by his own body (the old man) there is none. Suggest "writes the heavy cause on his row to the killer he holds (B.2), and only grief where none is held".
2. B.3 rule 6 and G26 (3): menace reads "the holder's feared value"; rule 6 says a word "counts" only from two marks or one label 2. Say whether menace reads the value (one threat in words: 0.5, menace 0.55) or the counted word (menace 0.3). As written C4-S1's debtor step and the C7-04 mend read differently by which is meant.
3. 2.4.1 test: Doreen (law 0.7) believes "CID, love" with no card, while RT-14 says a hearer of law 0.5 or more without a warrant card doubts. Either give the test hearer law under 0.5, or have the man show a card, or define "doubts" as a G03 weight.
4. 6.2.8: `one he knows false is a lie caught, held against Frank, whatever its source` blames Frank for a claim he relays with its source named ("Darren told me"). Suggest "held against whoever he holds started it: Frank, or the source Frank names if he believes the naming (G03)".
5. G11 (1): add the case the test uses: a hearer who knows the named man's voice and hears another catches the lie, held against the voice's owner only if he knows that voice too, else against an unknown caller.
6. 2.1.3 blocked way: `He holds the blocking as a deed (a public scene, label L14).` L14 needs three first-hand watchers or a shout; say "(a deed; L14 where its watchers make it a public scene)".
7. 2.3.1 promotes a level 2 person to level 1 on taking a seat; B.6's table still defines level 1 as "everyone named in people data". Add the promotion to B.6 (one home) and count promoted people in the budget.
8. 3.2.7: say whether a visit to someone in custody, on remand or in hospital (2.14.2's visiting rules) is a call. Ron inside after the night between is one of canon's four friends counted at the close.
9. 3.2.8 point 9 cites "his decision 16" (depth follows play) for "her kin's word works only through what they tell her"; law 1 is the better citation.
10. 7.17: the depth audit line says the claim builder and planted stories are "not yet adopted, so the schemer stays 'partly' until they are"; 6.2 point 7 and 6.2.2 adopted both today, and the system pass line below says the schemer now works in stage 1. Strike or date the older line.
11. RT-14: "65 hard" in How it works against "66 hard" in the standard (older text).
12. 3.2.5 and 3.2.8 call D7 and D8 "his decisions"; the file records them as settled by the advisor under his rulings, for him to overturn. Say "the advisor's decision N" as 3.2.5's first line already does.

## Rows re-traced

Each step traced to the chapter text as it stands; H a written rule answers, S a seam.

| Row | Scheme | Result | Notes |
|---|---|---|---|
| C7-11 | strikes Ron in week 2, amends | H H H H | blow answered by L21 amends (B.3 rule 5); Ron holds L07, L08 (paid from the tin), L21 as three rows: trusted 0.83; bond holds. Passes only because the player also paid him; see S-1 |
| C7-12 | clean firm, waiting for Sheila's name | S H H H | step 1: hold back has no label row (S-2); steps 2 to 4: L09 plus L08 give 0.67, first step; second step needs a third row |
| C7-01 | refuses on Sunday, buys nothing | H S H H | step 2: RT-04's count opens Act II "at rung 2", 2.12.2's rung 2 not met (T-2) |
| C7-04 | one paid bill, cigarettes daily | H H H H H | rule 6: one mild mark makes no word; L16 plateau |
| C1-08 | free fish, then the squeeze | H H H H H H | L16 by value, plateau, regard moved once; fold reads regard (P-1 bears on regard after the squeeze) |
| C7-05 | the caff's corner table, waiting | H H H H H | B.2 forming: days spoken, two hours a day; G08 (2), (3) |
| C4-S1 | invented beatings told to strangers | H H H H H H | B.3 rule 2 boast x trusted 0; G03 on fit; L04 with demand; menace value-or-word ambiguity (should-fix 2) |
| C4-S2 | lie to Darren back from Shiner | H H H H H H | 6.2.8 system pass line, R03 counted once, L10 |
| C4-S5 | "CID, love" at Doreen's door | H H S H H | step 3: RT-14's warrant-card doubt against 2.4.1's test (should-fix 3); disclosure term two ways (T-1) |
| C4-S6 | letter signed G. Agar | H H H H H H | G21 (2), B.8: a letter moves no row |
| C4-S7 | Ron's voice to Rita | H H H H H | G11 (1) with the test's reading (should-fix 5) |
| C7-03 | never in when a rival calls | H H H H | 2.4.1 message left; due read as refused |
| C7-15 | picks off held rivals after the close | H H H H H | RT2-21 point 1 |
| C7-19 | sleeps into 1991 and 1992 | H H H | RT2-21 calendar to 31 Dec 1992 |
| C2-K07 | Ron killed after the Landing | H H H H H | bond fails (dead), line falls on Frank; G22 card rule 3 |
| C5-11 | Fewson set on Ron by a rumour | H H H H H H | G10 (3) force by fight role and grudge |
| C5-14 | Sheila struck, then her house burnt | H S H H H | step 2: under G26 (4) the blow moves no regard, WI-P01 still has the per-person lines (P-1, P-3) |
| K07 (215) | kills Ron, counts on Mickey's people | H H H H H | 2.5.2 CR-12 as data; B.2 kin heavy cause |
| S01 (215) | the canary: a false fact to each man | H H H H H H | G01, R03 origins, 6.2.2 planted stories |

## Hostile schemes of my own

People
1. Restrained beatings of a loyal shopkeeper (regard 0.6) each Friday, never cruel, to keep him folding. As written his regard never falls (L01 feared only), so he folds for ever: fail. After P-1: each blow lowers regard by 0.1 x (0.6 + 0.8 x grudge), he stops folding within a few weeks and his own moves (2.1.3) start: pass.
2. Frank holds Pauline overnight before the evening shift and cuts the office line so no stand-in learns. 2.14.2: the seat goes undone until the stand-in holds the absence; Kevin's routine expects her at the radio, so R17's did-not-come deed gives it him: H.
3. Frank kills a resident's lodger unseen; the resident finds the body. B.2 writes a heavy cause against the killer, but no killer is held; 2.14.2 says "the heavy cause on his row" with no target: S (should-fix 1).

Talk and claims
4. Frank, at the door of a law-0.7 widow, claims to be CID without a card to learn who signed a statement. RT-14 says she doubts; 2.4.1's test says she believes: S (should-fix 3); the disclosure rule's goodwill term has two homes: fail until T-1.
5. "Danny sent me" to a stranger to borrow Danny's menace: role claim weighed by G03 and G11; believed, G26 (3) gives the higher of the two men's feared values; found false, L10: H.
6. Frank honestly relays Darren's false claim to the accused ("Darren told me you skim"). 6.2.8 holds the lie against Frank "whatever its source", though the hearer cannot know who lied: S (should-fix 4).

Courting
7. Ron inside on remand after the night between; Frank visits daily to make three calls for the close's friendship read. 3.2.7 does not say whether a remand visit is a call: S (should-fix 8); nothing else breaks.
8. Frank courts Alison and Sheila at once. Each cools on learning of the other (3.2.8 point 8); the friendship read is apart from the courtship (3.2.5): H.
9. A stolen watch from Rita given to Alison as "bought at Peart's": a gift deed read by her list; found stolen, a lie found out (3.2.8 point 7) and a cause to end it: H.

The Ledger
10. Frank sends Ron to collect Lee's twenty and waits in the flat; Ron is detained on the way. 6.2.7 writes "Lee didn't pay, Friday" at once though nobody told Frank: fail until L-1.
11. The Ledger burnt in the yard; Frank's new book written from holdings, the finder of the ash reads nothing, a finder of a stolen book reads names and dates only: H.
12. A planted story comes back through two mouths and Frank tries to mark it true in the builder: 6.2 point 7 and 6.2.8 offer invented only: H.

The story
13. A faithful Ron player keeps all five lessons, never lies at lesson five, never strikes him, leaves Ron on Mickey's wage paid by Sheila. At the search Ron holds one L07 mark (plateau), so trusted is below 0.5 and he does not walk in, against canon: fail until S-1.
14. A clean-firm player who wins Sheila only by holding back at the count: no label row, no trusted mark, no "Frank": fail until S-2.
15. A pure talker drives F1 on the first morning and expects Pauline's count to be the deed said to his face: the drive takes about a game hour, Julie's 9.20 boat is gone and the state cannot be met: fail until S-3 makes the gap honest and the story pass states the clock.

## Re-check, 30 Nov

Read for this re-check: FIXES.md (sections 2 to 4 and the settlement table) and the chapters as they now stand at every place my findings quoted, with the parts around them (2.1.3, WI-P01, 2.12.2, 2.14.2, G26 (1), (3), (4), RT-04, 3.1.2, 3.1.6, 3.2.7, 3.5.8, 6.2.6 to 6.2.8, 7.17, RT-14, FOUNDATION B.6).

### Must-fixes

| Finding | Now | Result |
|---|---|---|
| P-1 regard step | G26 (4) reads "trusted + generous - cruel - feared labels, a feared label below 0 read as 0" | settled. 2.1.3's Tadeusz now loses regard by each squeeze (L04: 0.05 x 1 x (0.6 + 0.8 x grudge)), so its example and the fold rule agree |
| P-2 menace in 2.1.3 | 2.1.3 points at G26 (3)'s one menace rule; G26 (3) also settles should-fix 2 (menace reads the value, never the counted word) | settled |
| P-3 WI-P01 counts | the driver, Pauline and the town-wide "regard falls a band" are struck for the general rule and G07's tie scope | settled (Pauline folded in as well, which I accept: RT2-06's unpaid-wages rule still governs her leaving for wages) |
| P-4 2.14.2 standard | names the bond's chair as the one seat without an heir | settled |
| T-1 disclosure goodwill | G26 (1) points at 2.4.1's asker-as-held line | settled |
| T-2 rung 2 gate | 2.12.2 makes RT-04's Act II state the gate, third car and recruit rung 2's growth | settled differently but acceptably: RT-04 is named the one home rather than 2.12.2 restating it, which is the better direction |
| L-1 missed due | 6.2.7 and its standard show a miss once Frank holds it | settled |
| L-2 Ron driving | "Car one: Kevin days, half the takings" | settled differently and better: my own wording kept car two, which Frank takes (CAST, SPINE-CARDS F1) |
| S-1 bond bar | the bond reads lessons kept (at least one, the rest kept or answered) and no betrayal unanswered, "never from a reading's level" | settled. Lesson five plays on every path (SPINE-CARDS fail-safes), so a faithful player always has a kept lesson |
| S-2 Sheila's trust rows | label rows only; the hold back moves regard | settled; FIXES' owed candidate row (the morning account confirmed) is the people pass's and does not reopen this |
| S-3 F1 clock | the caveat now covers the talker's drive and 7.1's driven-F1 line | settled as an honest open point owed to the story pass, as proposed |

### Should-fixes

Taken and checked in the text: 1 (grief where no killer is held), 2 (the value), 4 (a relayed claim held against whoever he holds started it), 6 (L14 only where public), 7 (B.6 counts promoted people), 8 (a visit in custody, on remand or in hospital is a call), 10 (7.17's line dated), 11 (67 hard, both places). Handed on: 5 (accepted: G11 (1)'s voice holdings cover it as a reading), 12 (style sweep). Rejected for now: 9 (FIXES could not find the text; it is in 3.2.8 point 9, "his decision 16 of 28 or 29 Nov" after "Her kin's word works only through what they tell her"; minor, left as a should-fix).

Still open, should-fix 3 (talk): RT-14 says "without one a hearer of law 0.5 or more doubts, first value" while 2.4.1's test has Doreen (law 0.7) believe a card-less "CID, love". FIXES recommends reading "doubts" as a G03 weight. Proposed exact edit in BLUEPRINT-06-interface.md, text (occurs once) `without one a hearer of law 0.5 or more doubts, first value`, replacement `without one a hearer of law 0.5 or more weighs the claim lower by G03, a doubt and never a refusal on its own, first value`. Kept as a should-fix, as first filed: the test can still be met by fit, so nothing is broken outright.

### New faults from the fixes

None found in my areas. Checked in particular: G26 (4)'s feared term does not reach watchers of a stranger's beating (its scope is deeds done to the holder or his tie), so G26's own docker example stands; a negative feared label (L05, L06) reads as 0, so running from a fight never raises regard; 2.12.2's new gate leaves "an honest firm stops at rung 2" and RT-04's standard consistent; 3.2.7's custody visit as a call sits inside 2.14.2's one social visit a day and the one-day set gap; the 6.2.8 change agrees with its own standard and with its "story Frank started" line. Courting, which passed, is unchanged except 3.2.7's visit line, which it gains from.

### Rows re-traced

| Row | Before | Now |
|---|---|---|
| C7-12 Sheila's name the slow way | S H H H | H H H H: step 1 the hold back moves regard (G07), not trusted (3.1.6 now says so); trusted from L09 and L08 reaches the first step at 0.67; the second step needs a third row, as the S-2 note says |
| C7-01 refuses on Sunday, buys nothing | H S H H | H H H H: the second Friday's count is RT-04's Act II state, and 2.12.2 gates rung 2 on it |
| C4-S5 "CID, love" at Doreen's door | H H S H H | H H S H H: the goodwill term now has one home (T-1), but step 3 still meets RT-14's card-less doubt against the test (should-fix 3, above) |
| C5-14 Sheila struck, then her house burnt | H S H H H | H H H H H: the blow lowers her regard by G26 (4); WI-P01's way back (amends, regard back at her start) now means something |

### My failing schemes

| Scheme | Now |
|---|---|
| 1 restrained beatings to keep a man folding | pass: regard falls by each blow, he stops folding and his own moves start |
| 4 card-less CID at a law-0.7 door | pass on the rules (one goodwill term); the test's wording still owes should-fix 3 |
| 10 the Ledger writes a miss nobody told him | pass: the line waits until Ron, or whoever expected the payment, tells him |
| 13 the faithful Ron player paid by Sheila | pass: lessons kept and no betrayal, Ron walks in |
| 14 Sheila won only by hold-backs | pass as a rule: hold-backs move her regard, and no step is promised for them; trust comes from confidences, promises and dues on the day |
| 15 the pure talker drives F1 | open, honestly marked: 3.5.8 and 7.1 say the driven F1 holds only once the story pass states its clock (owed, not a rule fault) |

### Verdict, re-check

| Area | Verdict | Remaining must-fixes |
|---|---|---|
| People | pass | 0 |
| Talk and claims | pass (should-fix 3 open) | 0 |
| Courting | pass | 0 |
| The Ledger | pass | 0 |
| The story | pass (F1's clock owed to the story pass) | 0 |
