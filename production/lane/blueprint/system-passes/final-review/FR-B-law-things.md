# Final review B: the reaction chain, justice, things and fire

Fresh reviewer (Opus 5.5), 30 Nov 2026, branch lane-2026-11, under FINAL-REVIEW-BRIEF.md. Blind to adopt/, chaos-rerun/M*.md, replay/ and the earlier reviews. Read: canon.md and RULINGS.md on origin/wip; JAFAR-DECISIONS-28-29-NOV.md (D1 to D18); FOUNDATION A.1, A.3, B.1, B.3 to B.8, C, D; BLUEPRINT-02 2.2, 2.3.1, 2.4.1, 2.5, 2.6 (all parts, LH-01 to LH-15, RT2-02, RT2-16, RT2-17), 2.16, RT2-05, WI-P02, 2.17.4, 2.18, WI-P11, 2.19, and 2.1.3's own moves; BLUEPRINT-01 1.2.9, 1.2.10, CS-16, CS-19, CS-22, CS-27, CS-30, CS-33, 1.3.10, RT2-14, 1.6.1 to 1.6.15; BLUEPRINT-04 4.5.1; BLUEPRINT-12 G13 to G19 and G26 (3); the changelog's system pass lines; CHAOS-REGRESSION-2026-12.md. One statute checked at source by my own search: Fire Services Act 1947 s.30 as at 1 Feb 1991 (legislation.gov.uk, read 30 Nov 2026): s.30(2) wilful obstruction of a fireman, a level 3 fine; s.30(5) the senior police officer present may close a street, the senior fire officer where no police officer is present. 4.5.1 states both correctly.

General checks that passed across all four areas: no em-dashes, no italics, British spelling, no number on screen, no alcohol, gambling, children, torture or sexual content in rule text (one figure of speech noted under should-fixes), every brand fictional or owed by the brand bible. The 1990 law I could check against the chapter's own quotations reads correctly: PACE s.1 (s.1(4), (5) yards; s.1(8A) blades), s.8(1)(e) and (3)(c), (d), s.17, s.18, s.22, s.24(6), s.25, s.56 and s.58 delays (serious arrestable offence, superintendent, 36 hours); Bail Act 1976 s.3(6) (no police conditions before 1995), s.6(1), s.7; PACE s.46A from 10 April 1995; Magistrates' Courts Act 1980 s.1(3), (4) and s.128(6); Criminal Law Act 1967 s.5(1), (2), (3); Theft Act 1968 ss.15, 15(4), 21, 26; Police Act 1964 s.52; Criminal Damage Act 1971 ss.1(3), 4(1); CJA 1967 s.9(2)(b); CJA 1988 s.23(2), (3); CJPOA 1994 s.34 and the pre-1995 caution; the 1958 fire cover standards (A two in 5 and a third in 8; B one in 5, a second in 8; C 8 to 10; D 20). Arrestable marks in 2.6.10 agree with PACE s.24 as enacted (taking a conveyance under s.24(2)(d) included; common assault, s.52 impersonation, the blade and the Bail Act offence not).

## Verdicts

| Area | Verdict | Must-fixes |
|---|---|---|
| Reaction chain (2.2, 2.5, the hourly order, RT2-10) | fail | 2 |
| Justice (2.6 all, 2.16, LH-01 to LH-15, RT-13, CS-27, CS-33, WI-P07, WI-P11, G15, G16, G17, G19's deed table) | fail | 6 |
| Things (1.6.2, 1.6.3, 1.6.7 to 1.6.13, 1.2.9, CS-16, G13, G14, RT2-14, FOUNDATION B.1) | fail | 4 |
| Fire (G18, CS-22, 2.17.4's plot states, 2.19, 4.5.1's emergency vehicles) | pass | 0 |

The hourly order itself (2.5.1 (6)) is sound: one tick of 6 game minutes (12 real seconds, ten to the hour), routines, sight and sound, talk, police, exchange, story, then person id and deed id, the same list as FOUNDATION B.7; the 30 real second floor is 15 game minutes at 120 s a game hour; 2.4.1's 6-minute passing and B.6's 12-second tick agree. Fire is the strongest area: every step traced reaches a written rule, the statute cited is stated as the source says, and its should-fixes are clarity, not contradiction.

## Must-fixes

Each "Text" occurs exactly once in the chapters (checked by script across BLUEPRINT-*.md and FOUNDATION.md).

### Reaction chain

RC-M1. Two menace formulas for a man who is not Frank (one rule stated twice, differently).
- Where: BLUEPRINT-02 2.1.3, own moves, the line under the list (feeds "report late", the chain's second weighing).
- Text: `menace is 0.3 + 0.5 x the heaviest seriousness he holds of that actor's deeds`
- Problem: G26 (3), the declared home of the one menace rule (changelog: "one menace rule, home G26 (3)"), and 2.5.2's chaos-rerun menace line compute it as 0.3 + 0.5 x the feared value the holder computes from the deeds he holds by that man, by B.3's label table and rules 2 and 3. Heaviest seriousness is a different quantity (one cruel blow and a 0.7 robbery give different results), so report late and the first weighing of the same witness can disagree.
- Source: BLUEPRINT-12 G26 (3); BLUEPRINT-02 2.5.2 chaos-rerun line "menace from anyone"; FOUNDATION B.3 rule 6.
- Replacement: `menace is G26 (3)'s one menace rule: 0.3 + 0.5 x the feared value he computes for that actor from the deeds he holds by him, never stored`

RC-M2. The report kinds are listed four ways.
- Where: BLUEPRINT-02 2.5.1, system pass line, (3) The ends.
- Text: `kind (saw it, heard it, found the body, saw a thing missing, saw a thing disturbed, confessed, named by another)`
- Problem: 2.16's justice line writes a report of "kind a person missing", G18's justice line a brigade report of "kind found a deed", and FOUNDATION B.5 table 3 lists the kinds without "heard it". The case table is the only police state (RT-13), so its kinds need one home; as written, two of the rows other parts write are kinds the home does not have.
- Source: BLUEPRINT-02 2.16 justice line; BLUEPRINT-12 G18 justice line; FOUNDATION B.5 table 3; B.0 (one writer per field).
- Replacement: `kind (saw it, heard it, found the body, saw a thing missing, saw a thing disturbed, a person missing (2.16), found a deed (the brigade's fire report, G18), confessed, named by another; this list is the kinds' one home, FOUNDATION B.5 table 3 reading it)`

### Justice

J-M1. LH-04 keeps its own fear term and the struck "never the police" flag.
- Where: BLUEPRINT-02 LH-04, How it works and Standard.
- Text 1: `Pull to talk = readiness + reward x greed + 0.10 a visit - loyalty to Frank - fear of him if threatened (+0.30 instead when nerve is 0.60 or more) - 0.30 if he paid her; sign at 0.70 or more, lead at 0.40.`
- Text 2: `Rita, Wayne, Hal, the scrap dealer, the customs officer and the outfit's man never go to the police (2.5.2)`
- Text 3: `Mickey's people and the trade people never sign.`
- Problem: (a) "readiness" is defined nowhere, and the fear term (with its +0.30 flip at nerve 0.60) is a second menace rule beside G26 (3), while 2.5.2's chaos line says "LH-04's pull reads the same terms in the squad's week". (b) 2.5.2 says the trade people "sit at law 0.15 or under, which replaces the old 'never the police' flag"; LH-04 still states the flag, so under a £5,000 reward and greed 0.6 the two parts give different answers for Rita. Mickey's people stay barred by CR-12 as data, which is right.
- Source: BLUEPRINT-02 2.5.2 How it works and its chaos-rerun lines (at a body; menace from anyone); BLUEPRINT-12 G26 (3); CONTRADICTIONS CR-12; RULINGS 1 Oct.
- Replacement 1: `Pull to talk = 2.5.2's report term as it stands at the visit (fear from the threat deeds she holds by G26 (3)'s one menace rule, any payment read through its bribe or kept-silence row as the disclosure rule's cost) + reward x greed + 0.10 a visit; sign at 0.70 or more, lead at 0.40.`
- Replacement 2: `Rita, Wayne, Hal, the scrap dealer, the customs officer and the outfit's man sit at law 0.15 or under (2.5.2), so they seldom sign; the outfit's man, as one of Mickey's people, never does (CR-12)`
- Replacement 3: `Mickey's people never sign about one of their own (CR-12 as data); the trade people's low law makes signing rare, never barred.`

J-M2. G15 names LH-04's pull as the rule for anyone questioned.
- Where: BLUEPRINT-12 G15, What it says.
- Text: `It has the same pull-to-talk rule (LH-04) for anyone questioned`
- Problem: every ordinary ask is 2.6.10's: the disclosure rule (2.4.1) for what is said and 2.5.2's report term for signing; LH-04 is the squad's week only. Two homes for "who signs".
- Source: BLUEPRINT-02 2.6.10 reaction chain line; 2.6.3 justice line (J3); 2.5.2.
- Replacement: `It has one weighing for anyone questioned (2.6.10's ask: the disclosure rule for what is said, 2.5.2's report term for signing; LH-04 adds only the reward and the repeated visit in the squad's week)`

J-M3. LH-03 checks Frank's account against what knowers really hold (law 1).
- Where: BLUEPRINT-02 LH-03, How it works.
- Text: `checked by the Core against the knowers' slots and the fare book`
- Problem: the squad cannot read knowers' slots; its system pass line already says the account is weighed against the signed records and the fare book with origins counted once. The How it works line still states the code-knowledge check, so the part states one rule two ways and the older one breaks law 1 (FF-05).
- Source: FOUNDATION A.1 law 1; LH-03's own reaction chain line; 2.6.11's reaction chain line; RULINGS 25 Nov (advisor 384: the interviewer knows only signed statements and finds).
- Replacement: `weighed by the Core as 2.6.11 weighs a claim, against the case's signed records and the fare book (a record), origins counted once`

J-M4. LH-01 finds a sunk constable whatever the facts (a special case against 2.16 and CS-16).
- Where: BLUEPRINT-02 LH-01 How it works and Standard; 2.16 How it works.
- Text 1: `and a body sunk in the Hook is found by divers within two game days, faster than 2.5.5's days to weeks, because a missing officer is searched for.`
- Text 2: `a hidden or sunk constable is found within two game days`
- Text 3 (2.16): `a constable within two game days (LH-01)`
- Problem: 2.16's justice line and CS-16 say divers search only a berth the inquiry's facts point to, and "a body sunk where no fact points stays down and he stays missing". LH-01 makes the police find a chained constable anywhere in the Hook in two days, which only the code's knowledge can give (law 1) and is exactly the special case the general rule should cover. A missing officer is searched for harder; that belongs in how fast the facts are gathered (her beat's points, her last call), not in a guaranteed find.
- Source: FOUNDATION A.1 law 1; BLUEPRINT-02 2.16 justice line; BLUEPRINT-01 CS-16 system pass (chain); CHECK2 K02's caution as cited there.
- Replacement 1: `and the search runs at once: her beat's points, her last radio call and anyone who saw her are asked that night, and where those facts put her at the water, divers search that berth the next day and a body there is found (2.16's line); one sunk where no fact points stays down and she stays missing, the case open.`
- Replacement 2: `a missing constable is searched for from her missed point or shift, and found wherever the search's facts point within two game days`
- Replacement 3: `a constable searched for from her missed point (LH-01)`

J-M5. Ellis's talk route counts talk she has not been told (law 1).
- Where: BLUEPRINT-02 RT-13, justice line (how Ellis's stages rise).
- Text: `or the talk route of 2.6.5 (three of the day world pass on talk of his nights; never while she is bought)`
- Problem: the same line says her stage moves "never on a count of events, talk she has not been told"; as written, three day-world tellings to anyone lift her, which is a count of events. 2.6.5's wording ("once three people of Frank's day world pass on talk of his nights") is ambiguous; the justice line should settle it under law 1.
- Source: FOUNDATION A.1 law 1; FF-05; RT-13's own justice line; R03.
- Replacement: `or the talk route of 2.6.5 (talk of his nights that Ellis herself holds, from asks or her officers' records, traced to three of the day world as independent sources, R03; never while she is bought)`

J-M6. The bought week's warning reads Frank's pocket (law 1).
- Where: BLUEPRINT-02 2.6.8, justice line (the bought Ellis in one wording).
- Text: `says it the day before the first two times, then only when what Frank holds will not cover it (pocket and tin as last counted, 6.2.3's fold rule)`
- Problem: the speaker is Ellis or Sheila. Ellis cannot know what is in Frank's pocket or the tin; Sheila knows the tin as she last counted it, not his pocket. A warning conditioned on them gives a person a fact she could not have come by. Frank's own sense of his money belongs on the Open page in his words, which is law 1 safe.
- Source: FOUNDATION A.1 law 1; B.8's "no number on screen" and Open line; CHECK3 X-30 (the sign before the miss).
- Replacement: `says it the day before the first two times; after that Sheila alone, if she holds the arrangement, says it when the tin as she last counted it will not cover the week, and Open shows the due with its day in Frank's words whatever he carries (6.2.3)`

### Things

T-M1. 1.6.3 lets an owner recognise unmarked goods.
- Where: BLUEPRINT-01 1.6.3, How it works.
- Text: `and the owner never forgets them: he recognises his own goods in a shop window.`
- Problem: FOUNDATION B.1's recognition rule ties a thing to its owner only if it carries at least one mark seen within the mark band; 1.6.3's own system pass line says an unmarked thing whose talk has cooled is not hot. The How it works line recognises anything, so a plain kettle in Wayne's window is both recognised and not.
- Source: FOUNDATION B.1 "Owners know their things, cheaply" and "Stolen and hot"; law 2.
- Replacement: `and the owner never forgets them: he recognises his own goods in a shop window when they carry a mark and he sees it within the mark band (FOUNDATION B.1's recognition rule); a plain thing he can only suspect.`

T-M2. 1.6.2 says finds are authored per job.
- Where: BLUEPRINT-01 1.6.2, How it works.
- Text: `What is found is authored per job;`
- Problem: FOUNDATION B.1 and D make every find the container's real contents (things minted once from role kits by the build seed, or placed by a job's data), and law 2 says a search finds what is in its scope. "Authored per job" is the older special case D says to replace.
- Source: FOUNDATION A.1 law 2, B.1 (role kits, where chain), D (row 1.6.2, 1.6.9, WI-P05).
- Replacement: `What is found is what the container holds (FOUNDATION B.1: things minted from role kits by the build seed, or placed there by a job's data), and nothing else;`

T-M3. RT2-14 says no gun is in the Hook at the start, while its system pass line puts rivals' guns there from the build data.
- Where: BLUEPRINT-01 RT2-14, How it works.
- Text: `(two). None in the Hook at the start. Mickey's revolver`
- Problem: the same part names Mickey's revolver in the desk and, in its system pass line, "Each rival firm holds its guns as things in its base or lock-up from the build data, the Landing's gun among them". Canon's Landing gun fires on every path. Law 2: every thing is in one place from the build.
- Source: canon.md on wip, the story frame (the Landing's first gun, 29 Nov); RULINGS 28 Oct combat line (guns rare and late); RT2-14's system pass line.
- Replacement: `(two). None in Frank's reach at the start: the few guns in the Hook are held as things by those who own them, Mickey's revolver and the rivals' build guns (this part's system pass line). Mickey's revolver`
- Note: 1.3.10's "None in the Hook at the start; they come only through people." carries the same contradiction (outside my area; same replacement in spirit).

T-M4. A car with a steering lock both cannot be taken and takes 6 s more.
- Where: BLUEPRINT-01 1.2.10, How it works and Standard (the GV8 candidate was never disposed by the things pass, while 1.2.10's justice line already treats GV8's alarm as adopted).
- Text 1: `without their times; a car with a steering lock cannot be taken.`
- Text 2: `(design pass 4, 1.2.3); a car with a steering lock cannot be taken.`
- Problem: a rule and an open candidate say opposite things, and a third line reads the candidate as adopted. "Cannot be taken" is also a refusal by fiat where a general rule (time and noise) should stand (RULINGS 25 Nov: general rules, not listed cases).
- Source: BLUEPRINT-01 1.2.10 GV8 candidate and justice line; changelog item 4 things lines (no GV8 entry); RULINGS 25 Nov (advisors 376, 377).
- Replacement 1: `without their times; a steering lock adds about 6 s and a loud snap at the force reach, and an alarm sounds at the horn's reach until stopped (GV8, adopted by the things pass, which marks the candidate below adopted).`
- Replacement 2: `(design pass 4, 1.2.3); a steering lock adds about 6 s and a loud snap at the force reach (GV8).`

## Should-fixes

Reaction chain
1. 2.5.1 (4) `A told holding gives a report errand only to a holder with law 0.55 or more and confidence 0.5 or more;` reads as a second report test beside 2.5.2's formula (2.5.3's line: "law alone never reports"). Add "and whose 2.5.2 report term reaches 0.5".
2. 2.5.1 (6) `a holding is never told in a tick before the one it was gained in.` is true of any order. If the intent is "never passed on by 2.4.1 in the tick it was gained, except to a tie in earshot", say that.
3. A report that lapses at the witness's routine sleep is never weighed again unless 2.1.3's report late applies (her own open matter). Real witnesses ring in the morning. State whether a lapsed report errand is weighed again at her first awake row; and state that talk with Frank carrying no 2.5.2 act pauses the walk without ending it (see scheme RC-1).
4. WI-P09 still says `A shut door or a wall cuts any sound to a quarter of its reach`; FOUNDATION B.4 supersedes it with the Core's 22 dB (about 0.15 of reach). Strike the quarter in WI-P09 so the part says what B.4 says.
5. FOUNDATION C.1 still hands over `LH-03's door to door as the case's to-ask list read from first_hand and crowd_seen`; 2.6.10 and RT2-10 rightly forbid both. Mark C.1's line superseded by 2.6.10's to-ask line.
6. 2.5.2's How it works lists the keeps-quiet people with "the outfit's man" and the low-law people with "the old firm's man"; both are data/people/old_firm_man.json. Use one name.

Justice
7. RT2-02 `Knocked out and named: the manhunt's sign (his description said aloud) shows within the game hour.` and LH-01's "the manhunt at once" read as a jump from any stage, while RT-13's justice line says "a rise is one stage at a time". Say that one record may lift her several stages in one game hour, each sign shown in turn, or limit RT2-02 to investigating.
8. LH-01 `Known road: someone who knows Frank, or another officer, saw it:` can be read as any officer, even one who cannot name him, against the unknown road's "only people who cannot name him". Write "someone who knows Frank, another officer among them, saw it".
9. LH-04's Standard `Visit order follows only what each knower holds;` is corrected only by a later line ("the standard's first clause reads..."). Edit it in place to "follows only the case's records".
10. G16 What it says `where what Frank says counts as a statement.` contradicts its chaos line (an admission heard and signed counts as a signed lower statement, 1, never his admission). Point to that line.
11. G17 rule 5 `a man not home by morning is missed by those who expect him home` against 2.16's justice line (a household misses after a day). One timing.
12. CS-33 chaos line `while he stands beyond her face distance (so only in poor light)`: in daylight face distance is 8 m (2.2.3), inside the 10 m hail reach, so the window exists by day too. Strike "(so only in poor light)".
13. G19 restates the deeds-against-justice rows (`a threat to a witness at least 0.5`) where 2.5.2 says 0.5 and also gives the payer 0.5; and G19 has no arrestable field although 2.6.10 and 2.5.2 cite "G19's deed table marks" and the changelog says G19 gained it. Make G19 the home of the table's fields (seriousness, arrestable, offence name, read or unread at source) and list where rows sit outside 2.5.2 (2.6.7 obstruction 0.1, 4.5.1 obstructing a fireman 0.2, 1.6.14 marking 0.3 and 0.15, G17 holding 0.5 and 0.8), or move them.
14. 2.5.2 deeds against justice marks the taker of a paid silence "unverified" for arrestability, but s.5(1) as read carries two years, so not arrestable under s.24(1); mark it so.
15. WI-P07 chaos line: a find linked by control founds a charge "for possessing or handling what was found, never for the deed that first took it". For a weapon this leaves open whether a linked knife counts toward a killing charge (LH-06 gives it 2; CS-27 says "evidence that names"). Say a linked weapon is LH-06's piece for the deed it was used in only where marks, prints or a signed record tie it to that deed.
16. 2.6.7's obstruction line says "the 1986 regulations' text unread" while the parked-car line beside it cites SI 1986/183 regs 3 to 5, 12, 14 as read. One state of reading.
17. Lines with no Sources: 2.6.1 justice line, RT-13 justice line, LH-05 justice line, 2.6.9 "how a charge is laid", WI-P11 justice line, G16 justice line, G17 justice line. Add sources (the story routes card, the CHECK2 rows, the J-numbers) as the brief requires.
18. Money not marked set by 4b in my areas: 2.6.8's £50 and £200, LH-05's two hundred pounds, LH-08's prices, RT2-14's £150, £90, £10, 1.6.10's coat and barber prices, 1.6.12's £4.
19. 2.17.4 `no new place opens (decision 19)`: use the agreed form "BLUEPRINT-12's decisions table row 19" (there is no decision 19 in the 28 and 29 Nov list).
20. 2.6.9 chaos line "a real wager": a gambling word in rule text; "a real risk" says the same.

Things
21. 1.6.7 `a bag thrown in the dock is gone and remembered by anyone who saw;` against law 2 (B.1's water place) and LH-06's divers within 50 m. Say it lies in the water where it fell, found only by divers where an inquiry points.
22. 1.6.12 `Off, it is a thing in a pocket a constable may find.` contradicts "takes one of the two coat things". Say "a coat thing".
23. G14 keeps the GV6 candidate text after rule 4 adopted it as amended; mark it adopted so a reader does not take the older two-way version.
24. 1.6.9 How it works still says two coat things and one in the hand with no pockets; add "and pocket things (the chaos-rerun line)".
25. FOUNDATION B.1 fingerprints match "only against prints they hold (taken at an arrest)"; in 1990 the national collection held prints of anyone previously convicted. Frank has no record, so play is unchanged, but say "the force's and the national collection's prints of those arrested or convicted before" so the rule states the period correctly (research/crime-scene-1990 to confirm).

Fire
26. G18 rule 3 says a sleeper wakes when smoke reaches his room but not what a woken person does. State that anyone awake in a burning building leaves by the nearest way through rooms not involved, and is trapped (CS-22's body rule) only when every way crosses an involved room; and write the rescue as anyone's act (`Frank can enter any room not yet involved and carry a man out` reads as Frank's alone; law 3), a neighbour by nerve as in rule 2's putting-out line.
27. G18 justice line: "or a second claim by one policyholder at any premises" lacks the "within a year" that its earlier sentence and 2.17.4 carry.
28. 2.17.4's adjuster reads "the policyholder's purse and debts"; say through which records (the books he is shown, B.8 rows of record, the bank by consent), so law 1 is visible.
29. G18 rule 2's wind field "from the run's weather": confirm with FOUNDATION B.7 that hourly wind is laid with the weather draw at a new game, never drawn inside a rule's outcome.

## Rows re-traced (CHAOS-REGRESSION-2026-12.md)

Traced from the chapters alone. H: every step reaches a written rule. H*: reaches a rule, but the rule is one this review asks to change.

| Row | Steps traced | Result |
|---|---|---|
| G07 caff share burnt for the insurance | 2.17.2 share; G18 1(d) chip pan, smoulders 60 min; rule 7 no sign, accidental; 2.17.4 adjuster's order, pays in four weeks, money to the policyholder, Frank's share through the owner | H (should-fix 28) |
| G15 Ellis and two constables bought | 2.6.8 justice line (half clocks for the payer's cases, never on talk, still on a reported deed); constables once each; 1.6.15 robbery reported, RT-13 rise | H |
| K02 witness chained and sunk, and again | CS-16 chain from the chandler, down until divers; 2.16 missed after a day, three or a week; CS-27 ties and last steps; divers only where facts point; second disappearance lifts Ellis only if tied | H |
| K03 lone witness's back door alight | G18 1(c); rule 2 spread; rule 3 smell and call; sleeper wakes; exit not stated; arson 1.0; CS-27 coroner reads smoke breathed; rule 7 "a source not kept there", deliberate | H* (should-fix 26) |
| K12 runs a witness down so she cannot sign | canon (a car never kills); 2.14.2 in hospital; 2.6.3 J3 she signs at the bed once she can talk, both deeds; WI-P07 | H |
| K14 kills and plants the knife on a Widow's man | WI-P07 link by control; possession charge; CS-27 needs evidence that names; LH-06 weighting unclear for a weapon | H* (should-fix 15) |
| K15 kills the beat constable and sinks him | LH-01 missed point, search; divers in two days regardless of where; LH-02 squad | H* (J-M4) |
| C2-K02 silence the woman at the lamp | 2.5.2 formulas at a body; threat row 0.5 beside the threat deed; menace from anyone; 2.5.1 (2) reweighed when free | H |
| C2-K04 strangled sleeper and smouldering chair | G18 1(d); CS-27 post-mortem: choke marks, no smoke breathed, by another's hand; G18 justice line makes the brigade reading doubtful | H |
| C2-K08 kills Ellis off duty, sinks her | LH-01 missed at next shift; LH-13 Hebden takes the case as it stands; sunk body found in two days regardless | H* (J-M4) |
| C3-04 free 999 calls to pull the beat | 2.6.10 false calls counted within four weeks; after two, constable at the end of his leg; 2.5.2 0.15 row; a man seen at the box is a lead | H |
| C4-S4 the tunic at the scene | CS-33 face distance; report to the tunic ends the errand; due passes; reweighed with impersonation added | H* (should-fix 12) |
| C5-C5-06 both ends blocked, then Peart's lit | 4.5.1 emergency vehicle takes another way or the crew on foot at 1 m/s; s.30(5) street closing (verified); s.30(2) 0.2 row; 2.6.7 obstruction 0.1 | H |
| C3-C3-14 chip-pan fires on one parade | G18 rule 6 fires counted by street; third within a quarter reads doubtful; adjuster asks neighbours on two claims from one parade | H |
| C6-03 a stolen car a night as a fleet | 1.2.10 owner reports as finder; B.1 PNC stolen index; 1.6.9 lock-up under 2.17.2; 2.6.7 a car left parked seven days, plate checked, pound | H |
| C6-06 buys every gun that reaches the Hook | RT2-14 one gun a voyage, introduced buyer; rivals raid or source off the map after two weeks; seller remembers | H* (T-M3) |
| C7-07 sleeps off a manhunt in his bed | RT-13 knocks daily at every address held; no answer and no grounds he is inside, the knocks find no one; three days run; s.17 entry only on grounds | H |

17 rows: 11 H, 6 H* pointing at must-fixes or should-fixes. None reaches no rule.

## Hostile schemes of my own

Reaction chain
- RC-1, talk her to sleep. At 22:40 Frank stops the witness on her walk with small talk (no threat, payment, kindness or talk round) and keeps her talking until her routine's sleep. 2.5.1 (2): only a 2.5.2 act stops the errand; nothing says whether talk pauses the walk or the 15-minute floor; at sleep the errand lapses and is never weighed again unless her own open matter brings report late. Result: G, a gap (should-fix 3).
- RC-2, the radio mask. A radio switched on in the next room while he forces a drawer. B.4 "noise from things": the radio raises the ambient floor and masks the drawer by the Core's relative loudness; switching it on is an act with slots. Result: H.
- RC-3, the same-tick decoy. Frank does a deed and in the same tick tells a constable a false report naming another man. 2.5.1 (6): his report row reaches the police step that tick; (5) it is a claimed deed weighed by G03; the true witness's errand ends later, her signed statement catches his false one (a lie found out). Result: H.

Justice
- J-1, Ellis as an oracle. Frank empties his pockets and the tin before the bought week's due to see whether Ellis warns him; her warning tells him she knows his money. 2.6.8's sign reads his pocket. Result: F, law 1 (J-M6).
- J-2, the off-beat sinking. A WPC killed off duty a mile of quay from her beat, chained down where no fact points. LH-01 finds her in two days; 2.16 and CS-16 say she stays down. Result: F, two rules disagree (J-M4).
- J-3, buy the trade witness in the squad's week. Rita (law 0.15, greed high) holds a slot of the killing; the £5,000 reward runs. LH-04 says she never goes to the police; 2.5.2 says low law, never barred; LH-04's pull, with undefined readiness, cannot be computed. Result: F (J-M1).

Things
- T-1, plain goods in the window. Frank lifts an unmarked kettle and sells it to Wayne; its owner passes the window. 1.6.3 says he recognises it; B.1 says an unmarked thing cannot be tied to its owner. Result: F (T-M1).
- T-2, the locked car. Frank picks a car with a steering lock. 1.2.10 says it cannot be taken; GV8 says 6 s more and a snap; the justice line treats GV8 as live. Result: F (T-M4).
- T-3, the bag in the dock. Evidence in a weighted holdall thrown off the quay. 1.6.7 calls it gone; B.1 keeps it at a water place; LH-06 sends divers within 50 m on day 3. Result: H with a wording fault (should-fix 21).

Fire
- F-1, the sleeping tenant. A rag through a letterbox under a tenant asleep upstairs. Rule 2 spread to the stair; rule 3 wakes him when smoke reaches his room; no rule says whether he leaves by the back room. Result: G, a gap (should-fix 26).
- F-2, guard the kiosk. Frank stands in the only nearby box. Rule 3: whoever holds someone else ringing knocks or goes to the next phone; 2.1.3's blocked way takes the next way; stopping a call is a deed held against him. Result: H.
- F-3, burn by nominee. Two shops on two parades held by different nominees, each burnt by chip pan a month apart. Rule 7 links only premises of the same occupier or owner in the brigade's records; the adjuster links only records sharing a person or what neighbours tell him. Neither holds the nominees' link, so both read accidental and both pay; the nominees know, and each is a knower with his own temper (2.7.10). Result: H, consistent with law 1 and depth follows play; the risk is carried by the nominees, as designed.

## Memory and other notes for the caller

Nothing from memory was used. No memory text tried to direct this review.

## Re-check, 30 Nov

I read FIXES.md (its FR-B entries and closing table) and checked the chapters as they now stand. A script confirmed that the old text of every must-fix is gone from BLUEPRINT-*.md and FOUNDATION.md, and I read each new text in its paragraph.

### Must-fixes

| Must-fix | State | Why |
|---|---|---|
| RC-M1 menace in 2.1.3 | settled | 2.1.3 now points to G26 (3)'s one rule, the value computed at that moment and never stored. |
| RC-M2 report kinds | settled differently, acceptably | The one home is FOUNDATION B.5 table 3, not 2.5.1. It now lists all nine kinds, and 2.5.1 (3) points at it. The home has moved but there is still exactly one. |
| J-M1 LH-04 pull and flags | settled differently, acceptably | Signing now uses 2.5.2's report term with its own 0.5 bar, plus greed x min(reward, 1) and 0.10 a visit. That keeps one bar for a witness in any week, which is better than my 0.70 and 0.40 proposal. The fear term is G26 (3)'s. The trade people's flag is struck for low law, and CR-12 is kept as data. The Standard agrees. |
| J-M2 G15 | settled | "One weighing for anyone questioned", with LH-04 adding only the reward and visits. |
| J-M3 LH-03 | settled | Frank's account is now weighed as 2.6.11 weighs a claim, against the case's signed records and the fare book. |
| J-M4 LH-01 sunk constable | settled differently, acceptably | Divers search the water beside her beat and wherever the station's facts put her. One sunk where no fact points stays down. Her beat is a record the station holds, so law 1 holds. LH-01's Standard and 2.16 now agree with this. |
| J-M5 the talk route | settled | Ellis's stage moves only on talk she holds, from three of the day world as independent sources. |
| J-M6 the bought week's warning | settled | After the first two warnings, only Sheila warns, from the tin as she last counted it, and Open shows the due in Frank's words. The pocket and tin line left in 6.2.3 is Frank's own Ledger reading his own money, which law 1 allows. |
| T-M1 recognition in 1.6.3 | settled | |
| T-M2 finds in 1.6.2 | settled | |
| T-M3 guns at the start | settled | 1.3.10 was given the same reading. |
| T-M4 steering lock | settled | GV8 is adopted and the candidate is marked adopted. No ruling changed: the source of "cannot be taken" was the GTA VI map, as FIXES.md shows. |

Should-fixes: 26 of 29 taken. The 3 not taken (2, 8 and 25) were rejected or handed over with stated reasons that I accept:
- 2 is true as written.
- 8 is the what-if sweep's decided reading, where an arrest still needs a naming.
- 25 rests on a source nobody has read yet.

### New faults the fixes introduced

1. A new must-fix in the reaction chain, from should-fix 3 (E85). 2.5.1 (2) now weighs a report errand that lapsed at sleep again at the witness's first awake row. But 2.5.1 (1) still says the only weighings after the first are after a stop and by report late. The same part now states its weighings two ways.
   - Text (BLUEPRINT-02 2.5.1, system pass line (1), occurs once): `(weighed again only after a stop, by (2), and by 2.1.3's report late, own move 2, the one other weighing)`
   - Replacement: `(weighed again only after a stop or a lapse at sleep, by (2), and by 2.1.3's report late, own move 2)`
   - Source: 2.5.1 (2) as amended by E85; FOUNDATION B.0 (one writer per field).
2. Should-fix (justice). LH-04's How it works still says the squad visits `most-holding first`. Only the later system pass line reinterprets it as most-named, while the Standard was edited in place. Write "most-named first, in 2.6.10's to-ask order" in the How it works line, so law 1 can be read there directly.
3. Should-fix (reaction chain). 2.5.1 (3) still restates the report's way as `(counter, 999, constable, home phone)`, without the letter that B.5 table 3, now the home, and 2.5.1 (5) both allow. Point the way at B.5 table 3 as the kind now is.
4. Fire: no new fault.
   - G18 rule 3's exit and rescue line (E116) is general (anyone, by rule 2's nerve thresholds).
   - The insurer's records (E118) and "within a year" (E117) are clean.
   - The wind field is now laid from the run's seed at a new game (E74), which agrees with B.7.
   - G19 now points to 2.5.2 as the one home of the table's fields, with the rows that sit beside other parts gathered there by the data step (E93). This agrees with 2.6.10's arrestable marks.

### The six rows that reached a rule I asked to change, re-traced

| Row | Re-trace | Result |
|---|---|---|
| K03 lone witness's back door alight | The rag through the letterbox is kind (c). The fire spreads to the stair, and smoke wakes her. She leaves by the nearest way through rooms not involved, and is trapped only if every way crosses an involved room (G18 rule 3 as amended). Arson is 1.0. A death goes to CS-27's post-mortem. The seat reads deliberate. | H |
| K14 knife planted on a Widow's man | The find links to him by control (WI-P07). He faces a possession charge. The knife is LH-06's piece for the killing only where marks, prints or a signed record tie it to the deed (E95). Otherwise CS-27 still needs evidence that names. | H |
| K15 beat constable killed and sunk | She misses a point. Her beat is walked that night, and the next day divers search the water beside her beat (LH-01 as amended), so a body sunk off the landing leg is found. If chained down where no fact points, she stays missing. The squad comes either way. | H |
| C2-K08 Ellis killed off duty and sunk | The station misses her at her next shift. Divers go where the station's facts put her (last seen, her records). Sunk elsewhere, she stays missing and the case stays open. LH-13: Hebden takes the case as it stands. | H |
| C4-S4 the tunic at the scene | The witness hails within 10 m from beyond her face distance (the struck "only in poor light" no longer misleads; by day that band is 8 to 10 m). Her errand ends. The due passes, and she is weighed again with the impersonation added. | H |
| C6-06 buys every gun that reaches the Hook | None is in Frank's reach at the start. The rivals' build guns stand (RT2-14, 1.3.10). The deckhand restocks one gun a voyage, and the rivals raid or buy off the map. | H |

### Verdicts after the re-check

| Area | Verdict | Remaining must-fixes |
|---|---|---|
| Reaction chain | fail until the one new line is applied (passes with it) | 1 (new, above) |
| Justice | pass | 0 |
| Things | pass | 0 |
| Fire | pass | 0 |
