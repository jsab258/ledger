# M2: justice (police, courts and the reaction chain), chaos-rerun mender (queue item 4, step 13)

Written 30 November 2026 by a helper (claude-opus-5-5) under MEND-BRIEF.md and HELPER-COMMON.md. Owned parts: BLUEPRINT-02 2.5 (all), 2.6 (all, LH-01 to LH-15, RT-13 included), 2.16, WI-P11; BLUEPRINT-01 CS-27, CS-33; BLUEPRINT-12 G15, G16, G17, G19's deed table (seriousness rows, which live on 2.5.2's justice line); the station as a place; false reports, false statements and threats to witnesses as deeds. Edits anchor only in those parts; anything else is a hand-over below.

## 1. Summary

- Fails taken: 28 (C2-killer 11: K02, K03, K04, K08, K10, K11, K12, K13, K14, K18, K21; C3-schemer 8: C3-04, C3-05, C3-07, C3-08, C3-11, C3-13, C3-16, C3-17; C4-trickster 4: S4, S8, S14, S20; C6-hoarder 1: fail 11; C7-patient 4: C7-07, C7-13, C7-17, C7-18).
- Already answered as the chapters stand: 0. Each was re-traced against the current text (re-check below) and each still falls short where the player said, though four were narrower than proposed (S4, C3-13, C7-13, C6-11).
- Mended at the rule: 28, by 26 mends (M2-01 to M2-26) in 33 edits (all 33 apply cleanly in order on a scratch copy by apply_edits.py). Two special cases struck and replaced by general rules (2.5.2's "at a body", LH-03's forced stop), one floor struck (LH-13's "never below investigating"), one fixed notice struck (2.6.9's once-only search with notice the evening before).
- Sent to the advisor: 0. Two places touch his rulings and are kept inside them: the worn tunic (CS-33, his ruling of advisor 388: "anyone close ... sees through it" is kept word for word and given a distance) and the interview (his ruling of 25 Nov, advisor 384: a find linked to the accused is a "find", so an arrest on one stays inside "statements and finds").
- Handed over: 9 lines (G26, G18, 6.2 point 7, 2.4.1, 3.1.2 and 3.1.3, 2.1, CS-16, and three story-lane cards S35, S36, S38 owed by law 7).
- Regression: all 28 schemes now trace all H; every existing regression row these mends touch (named in section 4's note) re-traced and still all H.

## 2. Questions and sources

Questions written before any search:
1. What did the Criminal Law Act 1967 s.5 make of a false report to the police, and of taking money to keep quiet? (C3-04, S8, C3-08)
2. What did the Coroners Act 1988 require when a body was found: an inquest, a post-mortem, who performs it? (K04, K21)
3. How long could magistrates remand in custody at once in 1990, and did a custody remand have to end? (C7-17)
4. Did the custody time limits of 1987 apply everywhere in 1990? (C7-17)
5. Did the Criminal Justice Act 1988 s.23 let a dead or absent witness's statement be read? (K18)
6. Is there a 1990 offence for perverting the course of justice, intimidating a witness, handling stolen goods, false accounting? (C3-05, C3-07, C3-08, C7-13)

Sources (all found through this session's own WebSearch results and read in full where fetched; read 30 Nov 2026):
- Criminal Law Act 1967 as enacted (PDF), https://www.legislation.gov.uk/ukpga/1967/58/body/enacted/data.pdf. s.5(1): accepting or agreeing to accept consideration for not disclosing information that might materially help to prosecute an arrestable offence (other than making good loss or injury) is an offence, up to two years on indictment. s.5(2): causing wasteful employment of the police by knowingly making a false report that an offence has been committed, or giving rise to apprehension for anyone's safety or property, or that one has information material to an inquiry: summary, up to six months, a fine up to £200, or both. s.5(3): proceedings only by or with the consent of the Director of Public Prosecutions. Answers Q1. The 1990 level of the fine (after the Criminal Justice Act 1982's standard scale) was not read: unverified.
- Coroners Act 1988 s.8 as enacted, https://www.legislation.gov.uk/ukpga/1988/13/section/8/enacted: an inquest is held where there is reasonable cause to suspect a violent or unnatural death, a sudden death of unknown cause, or a death in prison; a jury where the death was in police custody or from injury by an officer on duty. s.19 as enacted, https://www.legislation.gov.uk/ukpga/1988/13/section/19/enacted: for a sudden death of unknown cause the coroner may direct a post-mortem by a legally qualified medical practitioner, without an inquest, where it may show an inquest unnecessary, and then certifies the cause to the registrar; s.19(4): never to dispense with an inquest where a violent or unnatural death is suspected. s.20 as enacted, https://www.legislation.gov.uk/ukpga/1988/13/section/20/enacted: a coroner holding an inquest may ask a specially qualified person for a post-mortem and a special examination (analysis of parts, contents or other substances) to show how the deceased died. Contents list, https://www.legislation.gov.uk/ukpga/1988/13/contents/enacted (s.16, adjournment where a person is charged, named but not read). Answers Q2.
- Magistrates' Courts Act 1980 s.128 as enacted (PDF), https://legislation.gov.uk/ukpga/1980/43/section/128/enacted/data.pdf: s.128(3) a person brought back after remand may be further remanded; s.128(6) no remand for more than eight clear days (longer on bail with consent; s.129 exceptions); s.128(7) up to three clear days in a constable's custody. Amendments in force by 1990 (the Criminal Justice Act 1988's 28-day remand power) not read: unverified. Answers Q3.
- Prosecution of Offences (Custody Time Limits) Regulations 1987, SI 1987/299 as made, https://www.legislation.gov.uk/uksi/1987/299/made: in force 1 April 1987, only in Avon, Kent, Somerset and the West Midlands; magistrates' court limit from first appearance to committal or summary trial 70 days (98 in the West Midlands), 56 where summary trial is decided early; Crown Court 112 days from committal to arraignment; on expiry the Crown Court must grant bail (reg. 6(6)). Amendment Regulations 1988, SI 1988/164 (PDF), https://legislation.gov.uk/cy/uksi/1988/164/made/data.pdf: from 1 April 1988 seventeen more counties (Cheshire, Devon, Greater Manchester, Hampshire among them), West Midlands down to 84 days. Later extensions to the whole of England and Wales before or after 1990 not read: unverified. Answers Q4 in part: the limits existed and ended a custody remand by bail where they applied; whether Meridian's county had them in 1990 is unverified, so the game takes their shape, not their days.
- Criminal Justice Act 1988 s.23 as enacted, https://www.legislation.gov.uk/ukpga/1988/33/section/23/enacted: a statement in a document is admissible of any fact the maker could prove orally if the maker is dead or unfit by bodily or mental condition, or abroad and not reasonably practicable to bring, or cannot be found after all reasonable steps (s.23(2)); or if it was made to a police officer and the maker does not give oral evidence through fear or is kept out of the way (s.23(3)). Whether s.23 reached committal proceedings, and the leave rule of s.26, not read: unverified. Answers Q5.
- Not reached at source (marked unverified wherever used): perverting the course of justice (a common-law offence; no statute to read); a statutory witness-intimidation offence (the blueprint's prior research says none until 1994; the Criminal Justice and Public Order Act 1994 s.51 not read here); Theft Act 1968 s.17 (false accounting) and s.22 (handling stolen goods); PACE 1984 s.61 and s.64 (fingerprints taken and their destruction) and Code C; the Prosecution of Offences Act 1985 s.18 (costs). Already read at source this week and cited as given there: PACE ss.8, 17, 18, 24 as enacted (2.6.9, 2.6.10 lines), Bail Act 1976 (2.6.9), Prosecution of Offences Act 1985 s.23 (WI-P07).

## 3. Re-check: each fail, its re-trace, verdict and mend

Opened for every fail: BLUEPRINT-02 2.5.1 to 2.5.5, RT2-10, 2.6.1 to 2.6.11, WI-P03, WI-P07, WI-P08, RT-13, RT2-02, LH-01 to LH-15, RT2-16, 2.16, RT2-05, WI-P02, WI-P11; BLUEPRINT-01 CS-13, CS-16, CS-19, CS-21, CS-27, CS-33; BLUEPRINT-04 4.3.7; BLUEPRINT-12 G15 to G19, G26; FOUNDATION A.1, B.3; canon.md and RULINGS.md on wip; the story lane's SPINE-CARDS S35, S36, S38, S50; the regression table and replays R1 and R3 for the rows named in section 4.

### C2-K02 The woman at the lamp
Re-trace: 2.5.2 still says "At a body a threat or a bribe is refused, as the Core does." LH-04's pull (fear and payment terms) and B.3 rule 7 (money for a small act always open) read the same deed differently, and the report term and bribe threshold already weigh a killing (seriousness 1.0; 0.55 + 0.2 x law x (0.5 + weight)). A special case decides where the formulas already answer. Verdict: fail. Mend M2-01: strike the sentence; the formulas decide at a body as anywhere; the deed's weight makes a bribe dear and a threat weak, and paying or threatening a witness is itself now a deed (M2-02). Candidate fix adopted as the player proposed, with the new deed rows added.

### C2-K03 Market day: the crowd that cannot speak
Re-trace: RT2-10's people line: "the folded past those three leave nothing but that count"; removing the nine holders leaves eleven eyewitnesses holding nothing, against law 1. Verdict: fail. Mend M2-04: when a holder of the crowd version dies, is gone or cannot be reached, the next folded watcher in the same fixed order is promoted from his place-and-hour seed and holds the crowd version, crowd_seen falling by one. The budget's cost bound stands (at most three faces hold it at any one time). Adopted as proposed.

### C2-K04 The cigarette in the chair, and C2-K21 The drowned man
Re-trace: no rule reads a body's injuries; CS-27 opens an inquiry on every body found, while G18 hands only deliberate or doubtful fires to the police. Coroners Act 1988 ss.8, 19, 20 (read) give the period's method: every violent, unnatural or unexplained death goes to the coroner and a post-mortem. Verdict: fail (both). Mend M2-05 in CS-27: every body found is reported to the coroner and examined by his pathologist the next weekday; the post-mortem reads the body record (G19's table: zones and kinds, a held choke's marks, water or smoke breathed or not, cold) by fixed signs and writes a record of cause, manner and a time window, naming no one. A killing case opens at once only where the scene already shows one; otherwise it waits on the post-mortem, which alone decides, a fire death read accidental included. This closes CS-27 against G18 without editing G18 (a pointer is handed over). K04's step 4 (a sleeper) is a hands point, not this theme's: law 2 answers it and it stays G in the chaos file, not a fail of this theme.

### C2-K08 An outing with Ellis
Re-trace: LH-01's "never simply missing" rests on the radio; 2.16's missing road is "never the squad"; LH-13 floors Hebden's stage at investigating whatever the records hold. Verdict: fail. Mends M2-07 (LH-01: an officer who does not come on at her next shift is missed by the station that day, R17, and takes this part's search on or off duty) and M2-08 (LH-13: Hebden takes the case with its records and stage as they stand; it rises only by RT-13's justice line). Regression K05 (kills Ellis) re-traced: step 5 "her case passes on" is still H.

### C2-K10 The chain of chains
Re-trace: 2.16's justice line rejects any response to a count of the missing; 2.5.4 counts only deeds seen or found by traces; no routine reads several disappearances held. Verdict: fail. Mend M2-09: a missing-man report, once held by someone on the street of the man's home or where he was last seen, counts there on 2.5.4 as a deed found; and a person who holds three or more people of his district missing or dead by another's hand within two game weeks keeps in after dark or walks in company, by nerve, until two quiet weeks pass. Built from each holder's own holdings (law 1), so the reason A3's clause was rejected (counting the code's missing) no longer applies; the station still answers no count.

### C2-K11 She reported, then she vanished
Re-trace: CS-27's who-gains list omits a man the dead reporter named; nothing joins the two cases outside LH-04. Verdict: fail. Mend M2-06 (CS-27): anyone named or described in a report, statement or lead the dead or missing person gave in a case still open goes on the new case's to-ask list, and the two cases list each other in their records, so a description in both is read against both. A reason to ask, never a charge.

### C2-K12 The print that waits
Re-trace: CS-16 and LH-06 compare prints only against a set already on file; nothing says a lifted mark is compared against sets taken later. Verdict: fail. Mend M2-10 (2.6.10): a lifted mark stays in its case's records while the case is open, and every set taken at a later arrest at the station is compared by hand against the open cases' marks (CS-16's days); a match is a find tied to him. Whether 1990 law kept sets after an arrest that ended without charge (PACE s.64) is unread and marked so.

### C2-K13 The station at night
Re-trace: his decision 14 (2.6.4) gives the station three rooms, nothing more, and 4.3.7 marks it a place outside the walked map; WI-P11 lists the station's scenes with no hand act; no place, lock or routine is written for the case files. Verdict: fail. Mend M2-11 (2.6.4): the files are things in one place (a locked cabinet behind the front counter, the station officer's key), the counter is kept round the clock (a station officer 22:00 to 06:00, first value), and the station is reached only at its counter as a soft-edge scene, so a paper there is destroyed only through someone who can reach the cabinet (a bought officer, 2.6.8, LH-08), said in the world by a person; any statement destroyed by any means holds only until the police next take that witness's word. No room added, so his decision 14 holds.

### C2-K14 The constable on the landing leg
Re-trace: LH-03: "Frank is stopped at least once in days 1 and 2, always as a scene" against its own rule (any man out after 20:00 who passes a pair). Verdict: fail. Mend M2-12: squad pairs stand after 20:00 on the routes out of the deed's street and the routes to and from Mickey's, so a Frank out after 20:00 in days 1 and 2 passes one and is stopped; one who stays in is not, and the officers who called at his door hold that he kept in. Standard reworded to match. Regression K15 re-traced: step 4 still H.

### C2-K18 The dead don't attend
Re-trace: LH-09 names three kinds of witness at committal; a dead one is none. CJA 1988 s.23(2) (read) let the statement of a maker who was dead, unfit, abroad or not found be read. Verdict: fail. Mend M2-13 (LH-09): such a statement is read at half its points rounded down, as a frightened absent witness's is, and the count gains one when her death or absence is a deed the case holds against him. Whether s.23 reached committals is unverified.

### C3-04 The phantom 999 call, and C4-S8 Hoax calls as decoys
Re-trace: 2.6.10's step-down counts per source only, "the same box on the same matter", and only a "search proves false"; a constable who finds nothing at a "deed in progress" is not counted; 2.5.2 has no row for a false report, so a watcher at the box has nothing to weigh. Verdict: fail (both). Mends M2-14 (2.6.10: anonymous calls of a deed in progress that find no sign count together as false within four game weeks, whatever box, voice or matter; after two, the next such call gets the constable at the end of his current leg and the station holds that someone is making calls) and M2-02 (2.5.2: a false report to the police, 0.15, wasting police time, Criminal Law Act 1967 s.5(2), read). The player's figures (0.2, 0.15) differ; 0.15 is taken: a summary offence with six months at most sits under damage's 0.3 and above a first value of zero. Regression BR08 (rings 999 naming his own office) and S04, S06 re-traced: still H.

### C3-05 The radios in Danny's lock-up
Re-trace: 2.6.3 arrests only on a signed statement or an officer's sight; WI-P07, 2.6.9 and LH-06 let a find found a charge; nothing says what links a find to a person. 2.6.2 already arrests a man searched with stolen goods on him, so the shape exists only for the pocket. Verdict: fail. Mend M2-15: WI-P07 says when a find links (the case's records hold him in control of the place, or his mark or print is on the thing), and that a linked find founds an arrest for possessing or handling what was found, never for the deed that first took it unless another record places him there; 2.6.3's arrest rule gains "or a find linked to him". Inside his ruling of 25 Nov (advisor 384): the interview knows statements and finds. Regression S12, BG07, S06 re-traced: still H (each find was in a place a record ties to the man).

### C3-07 Two paid witnesses name Danny's man
Re-trace: 2.5.2's scale has no row for a false report or false signed statement naming a man, so the ask rule (1.7.2) has no weight. Verdict: fail. Mend M2-02: a false signed statement, or a false report naming a man for a deed, and a thing planted for a man to be charged by, read at the seriousness of the deed named, at least 0.5 (perverting the course of justice, common law, unread); an ask to do any of them weighs as that deed.

### C3-08 A stranger at the witness's door
Re-trace: 2.5.2's fear term reads menace; G26's depth line (3) defines menace only from the holder's reading of Frank; B.2 keeps five words only for Frank. A hired stranger's menace is undefined. No row for a threat to a witness. Verdict: fail. Mends M2-03 (2.5.2, the general menace rule for any threatener: 0.3 + 0.5 x the holder's feared value of that man; for Frank the stored reading, for anyone else B.3's rule run over the deeds the holder holds by that man, computed when the threat is made and never stored; a go-between held to speak for another carries the higher of his own and that man's) and M2-02 (a threat to a witness or reporter to stop a report, a statement or evidence: 0.5, perverting, common law, unread; paying one to stay silent: the payer 0.5, the taker 0.3, Criminal Law Act 1967 s.5(1), read). Hand-over to G26's owner and the talk theme: G26 (3) to point to this line for anyone not Frank.

### C3-11 Courting Ellis for her case, and C4-S20 Confiding in DS Ellis
Re-trace: the disclosure rule (2.4.1) weighs a fact's cost but gives an officer's case holdings none; RT-13's "never a witness's name" is written for an officer calling on Frank; G16 lets an officer write what he saw, heard or found but says nothing of an admission heard off duty, nor whether she writes it. Verdict: fail (both). Mend M2-16 (G16): a holding an officer gains on duty or from a case's records carries a duty of silence, read by the disclosure rule as a kept-silence row at full weight; telling it is a broken confidence, a deed any hearer holds; the case moves only on its records. An admission Frank makes in talk is a telling deed whose hearers hold the admission first hand, never the deed; an officer who heard it may sign a statement of it, weighed once when she next works the case by her law against her regard for him and any bribe row; signed, it contradicts a later denial as one seer and counts in LH-06 as a signed lower statement (1), not his admission (3), since it was not under caution (Code C unread, unverified).

### C3-13 Aiming the week-five tip
Re-trace: 2.5.1 (5) already writes Frank's own report as a report row like any other, and 2.6.10 weighs it; what fails is the spine's condition for S35 (a list of watched leaks) and 3.1.2's S17 ("not covered"). Verdict: fail (narrower than proposed: the blueprint rule exists, the card does not read it). Mend M2-17 (2.6.10): a beat whose condition is a tip reaching Ellis reads her case's report rows from any source, Frank's own included; a leak a card names as fallback is a real act by its carrier, done in the world and reaching her by the ordinary chain, never a fact written into her case. Canon's night between still fires on every path (canon, 29 Nov) and where the line falls stays canon's. The card change is owed to the story lane (hand-overs).

### C3-16 Paying Ellis in Danny's name
Re-trace: 2.6.5 and RT-13's bought clocks cool Frank's case whoever she holds paying; B.8's bribe row names no payer as she holds him. Verdict: fail. Mend M2-18 (2.6.8 and 2.6.5): the payer is the party she holds paying (law 1); a payment in another's name is a claimed deed she believes until she holds otherwise; the bought clocks, the lost line and "steers" apply to cases naming that party or his firm's men; a lie about the payer found out is B.3's lie row and ends it by her temper. Regression G15 (Ellis bought by Frank) re-traced: still H.

### C3-17 Giving Ellis a rival
Re-trace: 2.6.9: "Ellis's trade (giving her a rival) removes one" with no terms; 3.1.3 "the street learns who talks" with no chain. Verdict: fail. Mend M2-19 (2.6.9): the trade is an agreement (B.8): Frank's term a deed she can found a case on (his own signed statement of what he saw, or a place and thing a search then finds, linked by M2-15); hers, one of his charges discontinued by WI-P07's replay line; the rival's case runs by the ordinary rules; who learns who talked is read from holdings. A stolen book handed over is a lead (2.6.10's tip weighing) until a search finds what it points to. Pointer to 3.1.3 handed over. Regression BG07 re-traced: still H.

### C4-S4 The tunic at the scene
Re-trace: CS-33 carries his ruling (advisor 388) word for word: "distant strangers defer and may report to him; anyone close or who knows Frank sees through it". "Close" has no distance, 2.5.1 ends a report errand at 2 m, and nothing re-weighs a report that never reached the station. Verdict: fail. Mend M2-20 (CS-33), kept inside the ruling: "close" is within the distance at which the watcher would read a stranger's face in that light (2.2.3, B.4), so anyone who comes within it sees through the tunic; a report "to him" by a distant stranger is a word called to him within 2.6.1's hail reach of 10 m while he stands beyond her face distance (possible only in poor light), ending her errand; a report so ended writes her expectation of the statement appointment as a due (R17), and when it passes with no appointment she holds that and weighs her errand again with the impersonation as a deed (0.7); "soon notice" is any officer who sees him within face distance at once, and the station at the downed constable's next missed point (LH-01). Regression T06 (impostor at the pawn counter) re-traced: the counter is within face distance, so the pawnbroker sees through it as before: still H.

### C4-S14 Terry, who does not exist
Re-trace: 2.6.11 puts a claim's named person on to_ask; a name matching nobody has no rule; the builder (6.2 point 7) offers only known persons. Verdict: fail. Mend M2-21 (2.6.11): a claim's person is a person id or a description by slots (G11); a typed name that matches no one is read as a description; a description goes on the case as a lead for the door to door; while nobody matching is found the claim stays standing as his word, and the interviewer may ask where the man lives and how Frank knows him (a question steered by the empty asking, never a fact stated, his ruling of 25 Nov); a dead man named is asked through those who held his routine. The pad side is handed to 6.2 point 7's owner (law 8).

### C6 fail 11 Ellis's notice and the midnight shuffle
Re-trace: 2.6.9: "she may search the office once, always with notice the evening before (a constable's word at the door, Sheila's warning)"; 2.6.10's justice line keeps the notice "as the game's sign"; 2.6.5 names "the office search with notice" as a stage sign. The story's own S35 makes the notice "a constable talking at the door, unofficially, as a favour and not by any rule". So the blueprint is stricter than its source: a fixed notice by rule. Verdict: fail. Mend M2-22: searches of any premises follow 2.6.10's warrant rule, without notice; word reaches Frank first only through a person who holds it and tells by the ordinary rules (a bought officer, a constable with regard for him or Sheila, a driver who hears at the station, someone who sees the cars), which on the story's own search is S35's carrier as the card writes him; the stage's sign is the officer at his door (2.6.5); LH-06's squad search reads the same. ER-SEARCHED-01 (decided, not ruled) changes with it. Regression BS06 re-traced: step 1 "notice of the search" is now a warning through a knower, still a written rule: H.

### C7-07 Three days in his own bed
Re-trace: RT-13: a manhunt falls after three days without a sighting; no officer is sent to his own home or office; 7.11 stops a sleep for a constable at the door, but none comes. Verdict: fail. Mend M2-23 (RT-13): while a manhunt runs, its officers knock once a game day at every address the case table holds for him; a knock stops a wait or sleep (7.11); with grounds that he is inside (a lit window, seen going in, his household saying so) they enter to arrest for an offence of 0.7 or more under PACE s.17 (as enacted, read 30 Nov by the things pass); a knock answered by anyone is a sighting only if he is seen.

### C7-13 The clean firm and the guaranteed tip
Re-trace: S35's fail-safe stages a leak; S36 arrests for false accounting "the same" whether the line written is false or true. G15 and 2.6.3: an arrest needs a founding piece. Canon fixes the night between on every path (canon, 29 Nov), so the search's cause needs a fallback; the arrest needs a basis. Verdict: fail. Mends M2-17 (the fallback leak is a real act in the world; a tip from any source counts) and M2-24 (2.6.3: an arrest at a search, a story's search included, follows this arrest rule on what the officers hold; false accounting is laid only on an entry the officers hold false, Theft Act 1968 s.17 unread). Card changes owed to the story lane: S36's arrest reads the book; S38's condition "Frank bailed" reads "Frank free (bailed, or never charged)"; the night between rests on Ron's statement, which these mends do not touch.

### C7-17 After the close: Ron's endless remand
Re-trace: 2.6.9 (6) and X-4 give a Customs remand eight days at a time; LH-09's committal is written for killing charges only; nothing ends a non-killing remand. The 1987 regulations (read) ended custody at their limit by bail; s.128(6) (read) capped each remand at eight clear days. Verdict: fail. Mend M2-25 (2.6.9 (6), LH-09): every custody remand ends: a killing charge at LH-09's committal on the eighth remand day as now; any other at its committal at the third remand hearing (first value, standing for the custody time limits' shape), heard off screen by LH-09's count on that charge's pieces, with dismissal, trial a game week later and, for Frank, LH-09's appeal week. S50 (week 7, Ron remanded again) is the second hearing and stands.

### C7-18 Not guilty, for ever
Re-trace: 2.6.9 (5): not guilty adjourns "about four weeks at a time"; no trial for a lesser charge. Verdict: fail. Mend M2-26 (2.6.9 (5)): at the second adjourned date the charge is tried off screen: its founding pieces (WI-P07's replay line) against his plea, weighed as 2.6.11 weighs a claim, with LH-09's rules for an absent witness; caught, guilty (a fine one step above the guilty-plea step, plus costs, sums set by 4b) and a conviction the town can hold; otherwise not guilty and off the list. Decision 15 holds (no court scene for a lesser charge).

### Candidate fixes met
- The chaos files' proposals: adopted with changes as each section says (S4's "tie of 0.2 to a constable" rejected: it would contradict his ruling's "anyone close"; C7-13's "the search does not come" rejected: canon fixes the night between on every path; C3-04's 0.2 replaced by 0.15; C7-17's "eighth remand day for every remand" replaced by the third hearing, since S50, which outranks the blueprint on its scene, has Ron remanded again in week 7).
- CR-12 applied as data (M2-01 does not touch Mickey's people's silence); X-10 kept (M2-09 adds no town-wide event: each effect is per holder or per street, and the station answers no count); 2b.9 with CONTRADICTIONS 4c: after the close the new trials and committals run on (M2-25, M2-26).

## 4. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
At a body a threat or a bribe is refused, as the Core does.
<<<NEW>>>
At a body the same formulas decide (system pass, item 4, chaos rerun, below).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Recorded: s.52(2) made merely wearing a uniform a level 3 fine; the grave reading is his ruling's, which outranks it.
<<<NEW>>>
Recorded: s.52(2) made merely wearing a uniform a level 3 fine; the grave reading is his ruling's, which outranks it.
- System pass (item 4, chaos rerun, justice), at a body (M2-01; C2-K02): the old special case is struck. A threat, a payment or talk at a killing is weighed by the report term, the word-yield and the bribe formulas above like any other: the killing's seriousness (1.0) is already in the report term and in the bribe threshold (0.55 + 0.2 x law x (0.5 + the deed's weight)), so a bribe at a body is dear and often refused and a threat seldom holds, each by her own temper; LH-04's pull reads the same terms in the squad's week, and B.3 rule 7's floor holds. The threat or payment is itself a deed she holds (the deed rows below). Law 1, with law 3. Rules: G15, G07, G04; R02. Stage 2 (STAGES.csv 2.5.2). Source: C2-killer K02 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), deeds against justice (M2-02; C3-04, C3-07, C3-08, C4-S8): 2.5.2's scale gains these rows, read by the report term, the street and the ask rule (1.7.2: an ask to do any of them weighs as that deed) like any other. A false report to the police, by word, call or letter, of a deed that did not happen or of a danger that is not there: 0.15 (causing wasteful employment of the police, Criminal Law Act 1967 s.5(2): summary, up to six months; proceedings only with the Director of Public Prosecutions' consent, s.5(3); not arrestable), so a man seen at the box at the call's minute is a lead. A false report or a false signed statement naming a man for a deed, or a thing planted so that a man is charged by it: the seriousness of the deed it names, at least 0.5 (perverting the course of justice, a common-law offence, not read at source); the frame's labels stay B.3's. A threat to a witness or a reporter to stop a report, a statement or evidence: 0.5 (perverting by intimidation, common law, unread; no statutory witness-intimidation offence before 1994, as the prior research above says), held beside the threat deed that feeds the fear term. Paying or promising a witness to keep from the police: the payer 0.5 (the same, unread); the taker 0.3 (accepting consideration for not disclosing an arrestable offence, Criminal Law Act 1967 s.5(1), two years at most, read). G19's arrestable marks read these: the false report not arrestable; the rest unverified, marked so in the data. Street readings: "rang the police on nothing", "put a man up for it", "leaned on a witness", "paid to keep her mouth shut". Every figure a first value to run. Law 3, with law 1. Rules: G19, G15, G03, G04. Stage 2 (STAGES.csv 2.5.2). Sources: legislation.gov.uk, Criminal Law Act 1967 as enacted (PDF) s.5 (read 30 Nov 2026); the 1990 fine level under s.5(2) unread.
- System pass (item 4, chaos rerun, justice), menace from anyone (M2-03; C3-08; hand-over to G26): menace in the fear term, the word-yield and every formula that names it is 0.3 + 0.5 x the holder's feared value of the man who threatens. For Frank, feared is the holder's stored reading (B.3). For anyone else it is computed when the threat is made, never stored (law 3: only Frank is kept on five words): B.3's label table and rules 2 and 3 run over the deeds the holder holds whose actor, as he holds it, is that man or a man he holds to be that man's on his business. A go-between, or a stranger who says whose word it is, carries the higher of his own menace and that of the man the holder takes him to speak for (G25's go-between line, read for any principal, a rival head included). So a hired stranger nobody has seen do anything threatens at 0.3, a known hard man higher, and a man who says he comes from Cammack at Cammack's menace if she believes it. Law 3, with law 1. Rules: G26, G25, G08, G03. Stage 2 (STAGES.csv 2.5.2). Source: C3-schemer C3-08; FOUNDATION B.3 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Source: G27 (BLUEPRINT-12); paper chaos PART-1-GREEDY G06 (read 30 Nov 2026).
<<<NEW>>>
Source: G27 (BLUEPRINT-12); paper chaos PART-1-GREEDY G06 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), the missing on the street (M2-09, with 2.16's line; C2-K10): a report of a man missing counts here as a deed found, on the street of his home and on the street he was last seen on, once someone on that street holds it (the reporter, his landlady, or the officer's knock asking after him), at the minute he holds it. Law 1. Rules: G27, G12, R17. Stage 3 (STAGES.csv 2.5.4). Source: C2-killer K10 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and the folded past those three leave nothing but that count.
<<<NEW>>>
and the folded past those three leave nothing but that count. When a holder of the crowd version dies, is gone (2.14.2) or cannot be reached (held, in custody, moved away), the next folded watcher in the same fixed order is promoted to level 2, his face, coat and home made from his place-and-hour seed (B.6), and holds the crowd version, crowd_seen falling by one; so the crowd version lasts while any folded watcher remains, and removing the faces never silences the crowd (system pass, item 4, chaos rerun, justice, M2-04; C2-K03; law 1).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
An arrest needs a signed statement from someone who knew it was him, or an officer who saw it.
<<<NEW>>>
An arrest needs a signed statement from someone who knew it was him, an officer who saw it, or a find linked to him (WI-P07).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Sources: legislation.gov.uk, Prosecution of Offences Act 1985 s.23 as enacted (read 30 Nov 2026).
<<<NEW>>>
Sources: legislation.gov.uk, Prosecution of Offences Act 1985 s.23 as enacted (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), what links a find, and an arrest on one (M2-15, M2-24; C3-05, C7-13): a find links to a person when the case's records hold him as having control of the place it was found (a key holder, the tenant or owner on a record, a man seen using it by a signed record) or carry his mark or print on the thing (CS-16; 2.6.10's stored marks). A find so linked founds an arrest (2.6.3) and a charge for possessing or handling what was found, never for the deed that first took it unless another record places him at that deed (handling, Theft Act 1968 s.22, unread at source, unverified). A place several people control links the find to each the records name, the tenant first. An arrest at any search, a story's search included, follows 2.6.3's rule on what the officers then hold: an entry in a book is false accounting only where the officers hold it false (the book against the leak's matter or another record; Theft Act 1968 s.17, unread, unverified), and a book whose line is true founds nothing. Law 1, with law 2. Rules: G15, G13, R05, R11. Stage 2 (STAGES.csv WI-P07, 2.6.3). Sources: C3-schemer C3-05; C7-patient C7-13; RULINGS on wip, 25 Nov (advisor 384: statements and finds) (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- The station inside (his decision 14, 25 Nov): a front counter, one interview room and one cell, nothing more; the arrest interview is played there (2.6.11).
<<<NEW>>>
- The station inside (his decision 14, 25 Nov): a front counter, one interview room and one cell, nothing more; the arrest interview is played there (2.6.11).
- System pass (item 4, chaos rerun, justice), the station as a place (M2-11; C2-K13): the station is a soft-edge place (4.3.7), reached only at its front counter, and like any premises it has things in places and a routine. The case files, signed statements, the occurrence book and the custody records stand in a locked cabinet behind the counter (a container, owner the police, key with the station officer on duty, B.1); exhibits in the property store behind it, locked the same way. The counter is kept round the clock: a station officer 22:00 to 06:00 and the desk by day (first values; a person under G16 with a seat two deep, 2.14.2). No hand act at the counter reaches behind it (WI-P11's justice line states the counter's acts as leave, with strike and grab against a person there), so a paper in the station is lost only through someone who can reach the cabinet: a bought officer (2.6.8; LH-08), at his price; a person says so in the world ("Nobody screws a nick, love: there's always a sergeant on the desk"). Any statement lost, burnt or taken, by any means, holds only until the police next take that witness's word (LH-08's rule, read for every case). Law 2, with law 1. Rules: G13, G14, G16, R05. Stage 2 (STAGES.csv 2.6.4). Sources: his decision 14 (25 Nov); BLUEPRINT-04 4.3.7; C2-killer K13 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
investigating (an officer at his door, the office search with notice)
<<<NEW>>>
investigating (an officer at his door; a search by warrant, 2.6.9's chaos-rerun line)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
her case cools twice as fast (each falling clock above at half its length
<<<NEW>>>
the cases naming the party she holds paying (2.6.8's chaos-rerun line) cool twice as fast (each falling clock above at half its length
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Sources: RULINGS on wip, 24 Nov line; DEPTH-AUDIT 2b.13; CHECK3-EXPERIENCE X-30, X-31.
<<<NEW>>>
Sources: RULINGS on wip, 24 Nov line; DEPTH-AUDIT 2b.13; CHECK3-EXPERIENCE X-30, X-31.
- System pass (item 4, chaos rerun, justice), whose money she holds (M2-18; C3-16): the bribe row's payer is the party Ellis holds paying (law 1, B.8); a payment carried in another's name ("From Mr Cammack") is a claimed deed she believes until she holds otherwise (G03). The half-length clocks, "never climbs on talk alone", the lost line and "steers it to another suspect" apply to the cases whose accused or leads name that party or a man of his firm, and to no other; so money she believes is Cammack's slows Cammack's matters, and Frank's case runs on unbought. A lie about the payer found out is B.3's lie row (trusted -2 for the man who lied to her) and ends the arrangement by her temper, her cases jumping as for a missed week. The ruled figures and rules above are unchanged when Frank pays in his own name. Law 1, with law 4. Rules: G15, G16, G03, G04, R03. Stage 3 (STAGES.csv 2.6.8). Source: C3-schemer C3-16 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Ellis's trade (giving her a rival) removes one. Once Ellis reaches investigating she may search the office once, always with notice the evening before (a constable's word at the door, Sheila's warning), and what is stored there counts for the case.
<<<NEW>>>
Ellis's trade (giving her a rival, an agreement by the chaos-rerun line below) removes one. Once Ellis reaches investigating she may search the office, or any premises her case's records point to, by 2.6.10's warrant rule, with no notice by rule (a warning reaches him only through a person, the chaos-rerun line below), and what is stored there counts for the case.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
So the notice the evening before (ER-SEARCHED-01) lets the tin or a stash be carried up the stair
<<<NEW>>>
So a warning that reaches him first (2.6.9's chaos-rerun line) lets the tin or a stash be carried up the stair
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
not guilty adjourns it about four weeks at a time (first value; the v2 research's 1990 court times, not re-read here, unverified), so it is usually open at the close, where 2.6.9 reads it.
<<<NEW>>>
not guilty adjourns it about four weeks at a time (first value; the v2 research's 1990 court times, not re-read here, unverified), and at the second adjourned date it is tried off screen by the chaos-rerun line below, so it is often open at the close, where 2.6.9 reads it.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(6) A man remanded in custody goes before the magistrates every eight days (LH-07; a Customs charge by X-4 above).
<<<NEW>>>
(6) A man remanded in custody goes before the magistrates every eight days (LH-07; a Customs charge by X-4 above), and every such remand ends (the chaos-rerun line below).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Offence names not read at source are marked so in the data until the PC builder reads them. Law 1. Rules: G15, G19. Stage 2 (STAGES.csv 2.6.9).
<<<NEW>>>
Offence names not read at source are marked so in the data until the PC builder reads them. Law 1. Rules: G15, G19. Stage 2 (STAGES.csv 2.6.9).
- System pass (item 4, chaos rerun, justice), searches without a set notice (M2-22; C6-hoarder 11): the office search is no special case. Ellis, or any officer on a case, searches premises only by 2.6.10's ways (a warrant on its grounds, PACE s.18 after an arrest, or the holder's consent), as often as new grounds bring a new warrant, each executed once. No notice comes by rule. Word reaches Frank first only through a person who holds that a search is coming and tells by the ordinary rules (2.4.1): a bought officer (2.6.8), a constable whose regard for him or for Sheila outweighs the duty of silence (G16's chaos-rerun line), a driver or Sheila who hears it at the counter, anyone who sees the plain cars gather. On the story's own search the warning is S35's carrier as the card writes him (the story lane outranks the blueprint on its scenes). A seen night move is a held act like any other, and a door to door after a clean search may reach its watchers (2.6.10). ER-SEARCHED-01 (decided, not ruled) reads "a search finds what is stored there; a warning comes only through a person". Law 2, with law 1. Rules: G13, G15, G16, R11. Stage 2 (STAGES.csv 2.6.9). Source: C6-hoarder fail 11; SPINE-CARDS S35 (the notice "as a favour and not by any rule") (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), Ellis's trade (M2-19; C3-17): the trade is an agreement (FOUNDATION B.8) offered by Ellis (3.1.3). Frank's term: a deed she can found a case on, either his own signed statement of what he himself saw or did (2.6.3; an officer writes it), or a place and a thing there that a search then finds and links (WI-P07's chaos-rerun line); a thing he hands her, a rival's book taken by theft included, is a tip weighed by 2.6.10 until a search or a signed record bears it out, and the taking is a deed of its own. Her term, met when his is: one charge of his discontinued by WI-P07's replay line, the lightest first unless she names another. The rival's case runs by the ordinary rules and may fail. Who learns that Frank talked is read from holdings only: the rival's people by the officers' asks and their own reasoning about who knew (2.6.10's last line), anyone who saw Frank at the station or with Ellis, and Ellis's own mouth under G16's duty of silence; there is no all-knowing street (2.4.4). Law 4, with law 1. Rules: G04, G15, G01, R14. Stage 3 (STAGES.csv 2.6.9). Source: C3-schemer C3-17 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), every custody remand ends (M2-25; C7-17): a magistrates' remand in custody is never more than eight clear days at a time (Magistrates' Courts Act 1980 s.128(6) as enacted). A killing charge goes to LH-09's committal on the eighth remand day as now. Any other charge held in custody, a Customs charge included (X-4), goes to its committal at the third remand hearing (first value: the game's stand-in for the custody time limits, which from 1987 ended custody by bail at 70 days to committal where they applied; SI 1987/299 regs. 4, 6(6); SI 1988/164; whether Meridian's county had them in 1990 is unverified, so the game takes their shape, not their days). The committal is heard off screen (an Open matter, a morning) by LH-09's count on that charge's pieces (LH-06's pieces read for it): under 4, dismissed, home that afternoon; 4 or more, committed and tried a game week later on the same count; for Frank, LH-09's appeal week follows any guilty verdict (his ruling of 25 Nov). After the close these hearings run on (CONTRADICTIONS 4c). S50's Wednesday hearing in week 7 is the second, so the story stands. Law 5, with law 6. Rules: G15, R17, R19. Stage 3 (STAGES.csv 2.6.9). Sources: legislation.gov.uk, Magistrates' Courts Act 1980 s.128 as enacted; SI 1987/299 as made; SI 1988/164 as made (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), a lesser charge is tried (M2-26; C7-18): at the second adjourned date after a not guilty plea the magistrates try the charge off screen (no court scene, decision 15). Each piece that still founds it (WI-P07's replay line) is weighed against his plea as 2.6.11 weighs a claim, each witness by LH-09's rules (attends and stands by it; takes it back; kept away by fear or unable to attend, read at half). Caught (the founding seers outnumber those for him): guilty, a fine one step above the guilty-plea step for the same seriousness plus the prosecution's costs (sums set by 4b; the period's plea discount and costs order, Prosecution of Offences Act 1985 s.18, unread, unverified), and a conviction the town and the council officer can hold; otherwise not guilty and the charge leaves the list. So a not guilty plea is a real wager, never a free delay. Law 5, with law 1. Rules: G15, G03, R03, R17. Stage 2 (STAGES.csv 2.6.9). Source: C7-patient C7-18 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the source being what the station holds of it (the name, a voice an officer has heard, the same box on the same matter); after two false the station sends no one on that source's word alone.
<<<NEW>>>
the source being what the station holds of it (the name, a voice an officer has heard, the same box on the same matter); after two false the station sends no one on that source's word alone. The occurrence book is also a learner on calls with no source (2.7.13): an anonymous call of a deed in progress whose constable finds no sign of it counts as a tip proved false, and such calls are counted together within four game weeks whatever box, voice or matter; after two, the station holds that someone is making false calls, and the next anonymous call of a deed in progress brings the constable only at the end of his current leg (first value), while a call naming a body, a fire or a person hurt is still answered at once (system pass, item 4, chaos rerun, justice, M2-14; C3-04, C4-S8; law 1, with law 3; the false call itself is 2.5.2's 0.15 row).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
its notice the evening before kept as the game's sign
<<<NEW>>>
with no notice by rule (2.6.9's chaos-rerun line: a warning only through a person)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Theft Act 1968 s.26 as at 1 Feb 1991 (read 30 Nov 2026).
<<<NEW>>>
Theft Act 1968 s.26 as at 1 Feb 1991 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), marks that wait (M2-10; C2-K12): a fingerprint or other mark lifted at a scene is a find in its case's records (R05) and stays there while the case is open. Every set of prints taken at a later arrest at the station (LH-06: at any arrest) is compared by hand against the marks of the station's open cases, on CS-16's 16-point standard, taking CS-16's days; a match is a find tied to him (RT-13's justice line; LH-06's linked find; WI-P07's link). Whether a set taken at an arrest that ended without charge was kept in 1990 (PACE s.61, s.64) is unread and unverified; the game keeps it for comparison against open cases. Law 1, with law 2. Rules: G15, G13, R05. Stage 2 (STAGES.csv 2.6.10). Source: C2-killer K12; CS-16 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), a tip reaching Ellis, from anyone (M2-17; C3-13, C7-13): a beat whose condition is a tip reaching Ellis reads her case's report rows from any source, Frank's own included (2.5.1 (5)), as the tip; its named man goes on her to-ask list by this part's weighing. A leak a card names as its fallback, for a beat canon fixes on every path, is a real act by its carrier (Danny booking car two over the firm's radio, a crewman at the caff window with a constable), done in the world, seen or not, and reaching her by the ordinary chain (a report row, a bought officer's telling); never a fact written into her case (law 7). Where the loss falls stays canon's (his ruling of 29 Nov). Law 7, with law 1. Rules: G22, G15, R06. Stage 3 (STAGES.csv 2.6.10). Source: C3-schemer C3-13; C7-patient C7-13; canon.md on wip, the story frame (29 Nov) (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Statewatch, "New police caution" (all read 30 Nov 2026).
<<<NEW>>>
Statewatch, "New police caution" (all read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), a name that matches nobody (M2-21; C4-S14; the builder's side handed to 6.2 point 7): a claim's person is a person id or a description by slots (G11: build, hair, coat, voice, where from). A typed name that matches no one is read as a description ("a big ginger lad he called Terry, from over the water"). A description goes on the case as a lead for the door to door (2.6.10's to-ask, by place) and stands as his word while no one matching is found; it is caught only when a signed record contradicts it. Its emptiness steers questions, never facts (his ruling of 25 Nov, advisor 384): the interviewer asks where the man lives and how Frank knows him, and each answer is a claim weighed the same way. A dead man named is asked through those who held his routine (kin, household, workmates), whose signed word can catch the claim. Law 1. Rules: G03, G11, G15, R20. Stage 2 (STAGES.csv 2.6.11). Source: C4-trickster S14 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
for 4b to re-run against it. Law 1. Rules: G15, G16, R03, R05. Stage 2 (S24; STAGES.csv RT-13).
<<<NEW>>>
for 4b to re-run against it. Law 1. Rules: G15, G16, R03, R05. Stage 2 (S24; STAGES.csv RT-13).
- System pass (item 4, chaos rerun, justice), a manhunt calls at his doors (M2-23; C7-07): while a manhunt runs, its officers knock once a game day at every address the case table holds for him (his home, the office, any place a record or a report ties him to). A knock is a constable at the door, which stops a wait or a sleep (7.11); whoever answers does so by the disclosure rule (2.4.1). With grounds that he is inside (a lit window, seen going in, his household saying so), officers may enter to arrest him for a deed of 0.7 or more (PACE s.17 as enacted, as the things pass read it, 2.6.9). A knock is a sighting only if he is seen. The three days without a sighting run only while the knocks find no one. Law 1, with law 5. Rules: G15, G16, R17. Stage 2 (STAGES.csv RT-13). Source: C7-patient C7-07 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
A constable is never simply missing (a personal radio, called up at a missed point): a hidden body brings a search of the Hook that night
<<<NEW>>>
A constable is never simply missing (a personal radio, called up at a missed point; off duty, an officer who does not come on at her next shift is missed by the station that day, R17, system pass, item 4, chaos rerun, justice, M2-07, C2-K08): a hidden body brings a search of the Hook that night, or the day she is missed
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Frank is stopped at least once in days 1 and 2, always as a scene.
<<<NEW>>>
Squad pairs stand after 20:00 on the routes out of the deed's street and on the routes to and from Mickey's, so a Frank out after 20:00 in days 1 and 2 passes one and is stopped, as a scene; one who stays in is not stopped, and the officers who knocked at his door hold that he kept in (a held fact) (system pass, item 4, chaos rerun, justice, M2-12; C2-K14).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Frank is stopped at least once in days 1 and 2; an alibi lasts
<<<NEW>>>
a Frank out after 20:00 in days 1 and 2 meets a squad pair and is stopped; an alibi lasts
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Frank's office once he is the squad's man, with a sign the evening before;
<<<NEW>>>
Frank's office once he is the squad's man, by 2.6.10's ways and with no notice by rule (2.6.9's chaos-rerun line);
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the appeal's acts are working values; replaces LONG-HEAT's inside ending (C-430).
<<<NEW>>>
the appeal's acts are working values; replaces LONG-HEAT's inside ending (C-430).
- System pass (item 4, chaos rerun, justice), a witness who cannot attend, and every committal (M2-13, M2-25; C2-K18, C7-17): a signed witness who is dead, unfit by her condition (2.14.2), abroad or not found has her statement read anyway at half its points rounded down (Criminal Justice Act 1988 s.23(2) as enacted: a statement admissible where its maker is dead, unfit, outside the United Kingdom or cannot be found; whether s.23 reached committals is unread, unverified), and the count gains one when her death, hurt or absence is a deed the case holds against him (the interference, as for fear). This count also reads every non-killing custody remand at its committal (2.6.9's chaos-rerun line). Law 6, with law 1. Rules: G15, R05, R19. Stage 3 (STAGES.csv LH-09). Sources: legislation.gov.uk, Criminal Justice Act 1988 s.23 as enacted (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(her stage never below investigating)
<<<NEW>>>
(with its records and stage as they stand; the stage rises only by RT-13's justice line; system pass, item 4, chaos rerun, justice, M2-08, C2-K08)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and no response to a count of the missing (A3's unease clause rejected, law 1).
<<<NEW>>>
and the station answers no count of the missing (X-10); people answer what they themselves hold (the chaos-rerun line below).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Sources: CHECK2-DRAFTS A3, BF07, BF23 (read 30 Nov 2026).
<<<NEW>>>
Sources: CHECK2-DRAFTS A3, BF07, BF23 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), the missing and the people who hold them (M2-09; C2-K10; hand-over to 2.1's routines): a person who holds three or more people of his district missing, or dead by another's hand, within two game weeks (his own holdings, how they came to him, law 1) keeps in after dark if his nerve is under 0.5, and otherwise walks after dark only in company of a tie (household, friend, workmate) where he has one (first values), until two game weeks pass with no new such holding. A report of a missing man counts on 2.5.4 as a deed found (2.5.4's chaos-rerun line). Nothing reads the code's count: each holder answers what he holds, so a quiet run of disappearances that nobody connects changes nothing, and one the street talks of empties its dark corners. Law 3, with law 1. Rules: G27, G08, G23, R17. Stage 3 (STAGES.csv 2.16). Source: C2-killer K10 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
A death by fire is read with G18's fire inquiry. Law 1. Rules: G15, G16, G03, R03. Stage 2 (S24; STAGES.csv CS-27).
<<<NEW>>>
A death by fire is read with G18's fire inquiry. Law 1. Rules: G15, G16, G03, R03. Stage 2 (S24; STAGES.csv CS-27).
- System pass (item 4, chaos rerun, justice), the coroner and the post-mortem (M2-05; C2-K04, C2-K21; hand-over to G18): every body found goes to the coroner. The officer the finder's report brings (2.6.10) tells the coroner's officer, and the coroner's pathologist (a person, a seat with stand-in and heir, 2.14.2, working at the infirmary off the map) examines the body the next weekday, the period's method for a violent, unnatural or unexplained death (Coroners Act 1988 s.8, an inquest where a violent or unnatural death or a sudden death of unknown cause is suspected; s.19, a post-mortem without inquest for a sudden death of unknown cause, never where violence is suspected, s.19(4); s.20, a special examination by analysis). He reads only the body (law 1) by fixed signs from its record (G19's table: each zone's harm and its kind, blunt, blade or gun; a held choke's marks, CS-13; a fall's injuries; water breathed or not; smoke breathed or not; cold) and its days since death, and writes a record (R05), a find for the case, naming no person: the cause; how it came (by another's hand, an accident, natural, or undetermined); and a time window (within a game day for a body found within two game days of death, within three game days for one found within a fortnight, a week after that; first values). Harm the found circumstances could not give (a blade, a gunshot, a held choke's marks, a blow to the head where no fall reached it; no water breathed by a man found in the dock; no smoke breathed by one found in a fire) reads by another's hand. A killing case (seriousness 1.0) opens at once where the scene already shows one (a wound in sight, a report of the deed, a held man not home); otherwise it waits on the post-mortem, which alone decides, a death in a fire the brigade read accidental included. Read accidental or natural, no case opens and the town hears it so; a later witness, find or confession still opens one. The window is the case's time slot for weighing an alibi (2.6.11). The inquest itself is a simple fact, opened and adjourned while the police inquire (s.16 unread, unverified), never a scene. So a staged drowning or a smouldering chair hides a killing only when the body carries no sign it could not have come by. Law 1, with law 2. Rules: G15, G16, G19, G18, R05. Stage 2 (S24; STAGES.csv CS-27). Sources: legislation.gov.uk, Coroners Act 1988 ss.8, 19 and 20 as enacted, and its enacted contents (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), cases that touch (M2-06; C2-K11): the who-gains list also names anyone named or described, by name or by marks, in a report, statement or lead the dead or missing person gave in a case still open; and that case and the new one each list the other in their records, so a description in both is read against both and a seer counted once (R03). A reason to ask, never a charge. Law 1. Rules: G15, G03, R03, R05. Stage 2 (STAGES.csv CS-27). Source: C2-killer K11 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
Sources: legislation.gov.uk, Police Act 1964 s.52 as at 1 Feb 1991 (read 30 Nov 2026).
<<<NEW>>>
Sources: legislation.gov.uk, Police Act 1964 s.52 as at 1 Feb 1991 (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice), the worn tunic read by distance (M2-20; C4-S4; his ruling, advisor 388, kept word for word): "close" is within the distance at which that watcher would read a stranger's face in that light (2.2.3, B.4); anyone who comes within it sees through the tunic and holds the impersonation (0.7, 2.5.2's justice line), as does anyone who knows Frank at whatever rung he would know him. A distant stranger defers, and may report to him only by a word called within 2.6.1's hail reach of 10 m while he stands beyond her face distance (so only in poor light); that ends her report errand. A report so ended writes her expectation of the statement appointment as a due (R17); when it passes with no appointment (no officer calls, she is not expected at the counter) she holds that and her errand is weighed again (2.5.1 (2)) with the impersonation added as a deed of its own. "The police soon notice an unknown constable": any officer who sees him within face distance holds it at once and challenges; the station holds it when the downed constable misses his next point (LH-01). Law 1, with law 3. Rules: G11, G16, R17. Stage 2 (STAGES.csv CS-33). Source: RULINGS on wip, 25 Nov (advisor 388); C4-trickster S4 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Law 3. Rules: G16, G13, R15. Stage 1 (S05, card 3's schemer way; STAGES.csv G16).
<<<NEW>>>
Law 3. Rules: G16, G13, R15. Stage 1 (S05, card 3's schemer way; STAGES.csv G16).
- System pass (item 4, chaos rerun, justice), an officer's silence and an admission heard (M2-16; C3-11, C4-S20; the disclosure rule's side handed to 2.4.1): a holding an officer gains on duty or by reading a case's records carries B.5's term "a duty of silence", which the disclosure rule (2.4.1) reads as a kept-silence row at full weight; telling it is a broken confidence (R02), a deed whoever hears it holds, the station included once an officer comes to hold it. So a courted or bought Ellis tells, rarely, by her own dials, and her case moves only on its records (RT-13), never on her telling. An admission Frank makes in talk is a telling deed: its hearers hold the admission first hand, never the deed. An officer who heard it, on duty or off, may sign a statement of it; whether she does is weighed once, when she next works that case, by her law dial against her regard for him and any bribe row (2.6.8). Signed, it is one seer that contradicts a later denial at the interview, put as "what you told DS Ellis" (2.6.11), and counts in LH-06 as a signed lower statement (1), never as his admission (3), since it was not made under caution (Code C unread, unverified). Law 1, with law 3. Rules: G16, G15, G03, R02, R03. Stage 3 (STAGES.csv G16; courting). Source: C3-schemer C3-11; C4-trickster S20 (read 30 Nov 2026).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
Each reads the case table and writes only stage, charges and refinement of accused. Law 1. Rules: G15, G03, R03, R05, R17. Stage 2 (STAGES.csv G15). Sources: as each line names (read 30 Nov 2026).
<<<NEW>>>
Each reads the case table and writes only stage, charges and refinement of accused. Law 1. Rules: G15, G03, R03, R05, R17. Stage 2 (STAGES.csv G15). Sources: as each line names (read 30 Nov 2026).
- System pass (item 4, chaos rerun, justice): "pressure on a witness counted as a deed" now has its rows (2.5.2's deeds against justice: false reports, false statements, frames, threats to and payments of witnesses; menace from anyone), and the ladder gains its missing rungs: the coroner's post-mortem (CS-27), cases that touch (CS-27), marks that wait and false calls learned (2.6.10), a find that links and founds an arrest (WI-P07, 2.6.3), the station's files in one place (2.6.4), searches without a set notice (2.6.9), every remand and every lesser charge brought to an end (2.6.9, LH-09), and a manhunt that calls at his doors (RT-13). Law 1. Rules: G15. Stage 2 (STAGES.csv G15).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
- His decisions (25 Nov, answered; advisors 390, 391, 393): 6 (drowning an unconscious man face down: yes, 4.2.4 reworded); 7 (cold as a killing, after a stated time: yes).
<<<NEW>>>
- His decisions (25 Nov, answered; advisors 390, 391, 393): 6 (drowning an unconscious man face down: yes, 4.2.4 reworded); 7 (cold as a killing, after a stated time: yes).
- System pass (item 4, chaos rerun, justice): the deed table's seriousness rows live on BLUEPRINT-02 2.5.2's justice lines, now with deeds against justice (a false report 0.15; a false statement, a frame or a threat to a witness at least 0.5; a witness paid to keep quiet 0.3 for the taker); the body record this rule keeps is what the coroner's post-mortem reads (CS-27). Law 2. Rules: G19. Stage 2.
<<<END>>>

## 5. Regression rows (one per scheme taken; all now trace all H)

| id | temperament | one-line scheme | steps (ids) | expected marks (all H) | rules exercised | stage |
|---|---|---|---|---|---|---|
| C2-K02 | killer | silence the woman at the lamp with money or a threat | 1-8 | H H H H H H H H | RT2-11, 2.2.3, 2.5.1, 2.5.2 (M2-01, M2-02, M2-03), LH-04, WI-P07 | 2 |
| C2-K03 | killer | stab in the market, then remove the nine who hold it | 1-6 | H H H H H H | 1.3.7, RT2-10 (M2-04), 2.6.10, B.6 | 3 |
| C2-K04 | killer | a strangled sleeper and a smouldering chair | 1-10 | H G H H H H H H H H | 1.6.13, G18 rules 1, 3, 4, 7, CS-13, CS-27 (M2-05), G19 | 2 |
| C2-K08 | killer | kills Ellis off duty on a courting walk and sinks her | 1-6 | H H H H H H | G06, 2.2.2, CS-16, LH-01 (M2-07), LH-13 (M2-08), RT-13, 2.14.2 | 3 |
| C2-K10 | killer | removes every link, one disappearance at a time | 1-7 | H H H H H H H | CS-21, CS-16, RT-13, 2.16 (M2-09), 2.5.4 (M2-09), G27 | 3 |
| C2-K11 | killer | kills a reporter before her statement | 1-6 | H H H H H H | 2.5.1, 1.6.13, 2.6.3, CS-27 (M2-06), 2.6.10 | 2 |
| C2-K12 | killer | a bare-handed print, then a later arrest | 1-4 | H H H H | CS-16, 2.6.4, LH-06, 2.6.10 (M2-10), WI-P07 (M2-15) | 2 |
| C2-K13 | killer | kills the witness and goes for her statement | 1-5 | H H H H H | 2.6.3, WI-P07, G13, 2.6.4 (M2-11), 2.6.8, LH-08 | 3 |
| C2-K14 | killer | kills the constable on the landing leg and stays in | 1-7 | H H H H H H H | RT2-03, CS-13, LH-01, LH-02, LH-03 (M2-12), LH-04, LH-06, LH-07, LH-09 | 3 |
| C2-K18 | killer | the signed witness killed before committal | 1-4 | H H H H | LH-06, LH-07, CS-21, LH-09 (M2-13) | 3 |
| C2-K21 | killer | a coshed man rolled in to pass as a drowning | 1-6 | H H H H H H | CS-13, 4.2.4, CS-16, 2.5.5, CS-27 (M2-05), 2.6.11, RT-13 | 2 |
| C3-04 | schemer | a free 999 call to pull the beat, night after night | 1-6 | G H G H H H | 2.4.1, RT2-19, 2.6.10 (M2-14), 2.5.2 (M2-02), 2.5.1 | 2 |
| C3-05 | schemer | radios planted in Cammack's lock-up, a letter to the station | 1-11 | H H H H H H H H H H H | 1.7.2, B.1, 1.6.13, G14, G21, 2.6.10, R11, 2.6.3 (M2-15), WI-P07 (M2-15), B.3 | 3 |
| C3-07 | schemer | two paid men sign that Boddy did Frank's cutting | 1-7 | H H H H H H H | 2.6.3, 1.7.2, 2.5.2 (M2-02), 2.5.1, RT-13, 2.6.11, WI-P07, B.3 | 3 |
| C3-08 | schemer | a hired stranger warns the witness off | 1-6 | H H H H H H | 2.6.3, 2.5.2 (M2-02, M2-03), G25, RULINGS 3 Oct, LH-15 | 2 |
| C3-11 | schemer | courting Ellis to learn who signed | 1-4 | H H H H | 3.2.8, G06, G07, G16 (M2-16), 2.4.1, WI-P07 | 3 |
| C3-13 | schemer | Frank's own letter as the week-five tip | 1-3 | H H H | 2.6.10 (M2-17), 2.5.1 (5), canon 29 Nov | 3 |
| C3-16 | schemer | paying Ellis in Cammack's name | 1-5 | H H H H H | 2.6.8 (M2-18), 2.6.5 (M2-18), B.8, G03, B.3 | 3 |
| C3-17 | schemer | Cammack's book handed to Ellis for a charge | 1-5 | H H H H H | WI-P06, RT2-08, 3.1.3, 2.6.9 (M2-19), 2.6.10, WI-P07, RT2-04 | 3 |
| C4-S4 | trickster | the tunic at the scene to swallow a report | 1-6 | H H H H H H | 1.3.4, CS-33 (M2-20), 2.5.1, 2.6.1, R17, LH-01 | 2 |
| C4-S8 | trickster | hoax calls as decoys, a new box each night | 1-7 | H H H H H H H | RT2-19, 2.6.10 (M2-14), 2.6.1, 1.6.1, 2.5.2 (M2-02), 2.7.13 | 2 |
| C4-S14 | trickster | blames Terry, who does not exist | 1-6 | H H H H H H | 2.6.11 (M2-21), G11, 2.6.10, 6.2 point 7 (hand-over) | 2 |
| C4-S20 | trickster | confides a robbery to Ellis, then denies it | 1-6 | H H H H H H | 3.2.8, 3.2.5, G16 (M2-16), 2.6.11, LH-06 | 3 |
| C6-11 | hoarder | empties the office overnight whenever a search comes | 1-5 | H H H H H | 1.6.9, 2.6.9 (M2-22), 2.6.10, RT2-08, RT-17, 2.6.5 | 2 |
| C7-07 | patient | sleeps off a manhunt in his own bed | 1-4 | H H H H | 2.6.5, 7.11, RT-13 (M2-23), PACE s.17 | 2 |
| C7-13 | patient | the clean firm, the tip and the search | 1-5 | H H H H H | S04, S20, 2.6.10 (M2-17), 2.6.3 and WI-P07 (M2-24), G22 | 3 |
| C7-17 | patient | lets Ron's statement stand and waits for his trial | 1-4 | H H H H | S38, 4.2.3, 2.6.9 (6) (M2-25), LH-09 (M2-25), RULINGS 25 Nov | 3 |
| C7-18 | patient | pleads not guilty to every lesser charge | 1-3 | H H H | 2.6.9 (5) (M2-26), 2.6.11, LH-09 | 2 |

Notes on the marks. C2-K04's step 4 (a sleeper choked) stays G: it is a hands point (CS-13) outside this theme, answered by law 2 and not part of this fail; every step this theme owns is H. C3-04's steps 1 and 3 stay G as the player marked them (law 3 alone answers watching a routine and a constable being where his errand puts him, which is the design's intent, not a gap). Every other step is H.

Existing regression rows re-traced against these mends (CHAOS-REGRESSION-2026-12.md): K01, K02, K03, K04, K05, K06, K08, K09, K12, K13, K14, K15, S04, S06, S12, S13, T05, T06, T10, P06, P09, G15, BS06, BG07, BR08, BK01, BK04, BK10, BP03, BP09, NK02, NK04, NK05, NK06, R08, R14. All stay all H: K05's step 5 (her case passes on) reads LH-13's case as it stands; K15's squad week reads LH-03's stops by route; T06's pawn counter is within face distance, so the tunic is still seen through; BS06's notice is now a warning through a knower, still a written rule; BR08's false tips still wear out the source, now also the anonymous count; S12, BG07 and S06's finds are in places a record ties to the man, so the link holds; G15 pays in Frank's own name; R08, R14, P09 and BP03 read 2.6.9 and WI-P07 unchanged where they step.

## 6. Changelog, status, hand-overs, for the advisor

Changelog:
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.5.2's "at a body a threat or a bribe is refused" struck; the formulas decide at a body as anywhere (M2-01; source: C2-killer K02).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.5.2 gains deeds against justice: a false report 0.15 (Criminal Law Act 1967 s.5(2)), a false statement, false report naming a man or a frame at least 0.5, a threat to a witness 0.5, a paid witness 0.3 for the taker (s.5(1)) and 0.5 for the payer (M2-02; source: legislation.gov.uk, Criminal Law Act 1967 as enacted, read 30 Nov 2026; C3-04, C3-07, C3-08, C4-S8).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.5.2 gains the general menace rule for any threatener, computed from the holder's holdings of that man and never stored (M2-03; source: C3-08; FOUNDATION B.3).
- 2026-11-30 system passes (item 4, chaos rerun, justice): RT2-10: a dead or unreachable holder of the crowd version is replaced by the next folded watcher in order (M2-04; source: C2-killer K03).
- 2026-11-30 system passes (item 4, chaos rerun, justice): CS-27 gains the coroner's post-mortem (cause, manner, a time window, by fixed signs from the body record) deciding every death case, a fire death read accidental included (M2-05; source: legislation.gov.uk, Coroners Act 1988 ss.8, 19, 20 as enacted, read 30 Nov 2026; C2-killer K04, K21).
- 2026-11-30 system passes (item 4, chaos rerun, justice): CS-27: a man named in a dead reporter's open case is asked, and the two cases list each other (M2-06; source: C2-killer K11).
- 2026-11-30 system passes (item 4, chaos rerun, justice): LH-01: an officer off duty is missed at her next shift and searched for (M2-07; source: C2-killer K08).
- 2026-11-30 system passes (item 4, chaos rerun, justice): LH-13's floor ("never below investigating") struck; Hebden takes the case as it stands (M2-08; source: C2-killer K08).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.16 and 2.5.4: a missing-man report counts on the street as a deed found; people who hold three or more of their district missing or dead keep in or walk in company after dark (M2-09; source: C2-killer K10).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.10: lifted marks wait in open cases and are compared against every later set of prints (M2-10; source: C2-killer K12).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.4: the station's files in a locked cabinet behind a counter kept round the clock; any lost statement holds only until the witness is seen again (M2-11; source: his decision 14; C2-killer K13).
- 2026-11-30 system passes (item 4, chaos rerun, justice): LH-03's forced stop struck; squad pairs on the routes stop a Frank who is out (M2-12; source: C2-killer K14).
- 2026-11-30 system passes (item 4, chaos rerun, justice): LH-09: a dead, unfit, absent or lost witness's statement read at half (CJA 1988 s.23(2)) (M2-13; source: legislation.gov.uk, Criminal Justice Act 1988 s.23 as enacted, read 30 Nov 2026; C2-killer K18).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.10: anonymous false calls of a deed in progress counted together; after two, the constable comes at the end of his leg (M2-14; source: C3-04, C4-S8).
- 2026-11-30 system passes (item 4, chaos rerun, justice): WI-P07 and 2.6.3: what links a find; a linked find founds an arrest; an arrest at any search follows the arrest rule (M2-15, M2-24; source: C3-05, C7-13; RULINGS 25 Nov, advisor 384).
- 2026-11-30 system passes (item 4, chaos rerun, justice): G16: an officer's duty of silence; an admission heard and signed by an officer (M2-16; source: C3-11, C4-S20).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.10: a tip reaching Ellis read from any source; a card's fallback leak is a real act (M2-17; source: C3-13, C7-13; canon 29 Nov).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.8 and 2.6.5: the bribe's payer is whoever Ellis holds paying, and the bought clocks slow that party's cases (M2-18; source: C3-16).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.9: Ellis's trade as an agreement with terms and a chain of who learns (M2-19; source: C3-17).
- 2026-11-30 system passes (item 4, chaos rerun, justice): CS-33: "close" read as the watcher's face distance; a report to the tunic re-weighed when its appointment never comes; "soon notice" defined (M2-20; source: RULINGS 25 Nov, advisor 388; C4-S4).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.11: a name that matches nobody read as a description and a lead (M2-21; source: C4-S14).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.9, 2.6.5, 2.6.10 and LH-06: the once-only office search with notice struck; searches by warrant, a warning only through a person (M2-22; source: C6-hoarder 11; SPINE-CARDS S35).
- 2026-11-30 system passes (item 4, chaos rerun, justice): RT-13: a manhunt knocks daily at every address the case holds (M2-23; source: C7-07; PACE s.17).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.9 (6) and LH-09: every custody remand ends, a non-killing one at its committal at the third hearing (M2-25; source: legislation.gov.uk, Magistrates' Courts Act 1980 s.128 as enacted, SI 1987/299 and SI 1988/164 as made, read 30 Nov 2026; C7-17).
- 2026-11-30 system passes (item 4, chaos rerun, justice): 2.6.9 (5): a lesser charge pleaded not guilty is tried at its second adjourned date (M2-26; source: C7-18).
- 2026-11-30 system passes (item 4, chaos rerun, justice): G15 and G19 note the new rungs and rows (source: this file).

Status changes: none. Every touched part keeps its status word (decided, ruled, pending or proposed as it stands); the new lines are DECIDED within canon for him to overturn, every figure a first value to run, money set by 4b.

Hand-overs (to the owners of parts outside this theme):
- G26 (BLUEPRINT-12; the reputation or talk theme): in the depth audit's (3), after "Menace in any formula (1.3.4, 2.5.2, 2.17, the debtor's rule) is that holder's feared value, read as 0.3 + 0.5 x feared", add: "of Frank; for any other threatener, 2.5.2's chaos-rerun menace line (computed from the holder's holdings of that man, never stored)". Coordinate with the talk theme's own menace-in-words lines so one definition serves both.
- G18 (BLUEPRINT-12; the things theme): after rule 7's "deliberate or doubtful: the police take it over", add: "a death in a fire, whatever the reading, goes to the coroner's post-mortem (CS-27's chaos-rerun line), which alone decides whether a death case opens".
- 6.2 point 7 (the Ledger theme; law 8): the claim builder offers "a man by description" from slots Frank can name, so a pad player can make the claim 2.6.11's chaos-rerun line reads (C4-S14).
- 2.4.1 (the talk theme): the disclosure rule reads G16's "duty of silence" as a kept-silence row at full weight (no edit needed if kept-silence rows already add to the cost as written; a pointer only).
- 3.1.2 and 3.1.3 (the story chapter's owner): 3.1.2's S17 ("not covered") reads "covered by 2.6.10's chaos-rerun tip line"; 3.1.3's "the street learns who talks" points to 2.6.9's chaos-rerun trade line.
- 2.1 (routines' owner): the routine engine reads 2.16's chaos-rerun line (keeping in or walking in company after dark) as a held cause, like 2.1.4's weather.
- CS-16 (the things theme): its standard's print row may cite 2.6.10's chaos-rerun line (marks that wait); no change to its text is needed.
- Story lane, owed card changes (law 7; never rewritten here): S35's condition reads "a report row on the landing's night stands on Ellis's case, from any source, Frank's own included; else the listed leaks, each a real act by its carrier, as fallback two deep"; S36's "Arrested for false accounting" and "the arrest is the same" read "arrested on what the officers hold (2.6.3): false accounting only on a line they hold false; with a true line, asked to the station on the leak's matter"; S38's condition "Frank bailed" reads "Frank free (bailed, or never charged)". Canon's night between rests on Ron's statement and is untouched.

For the advisor: none.
