# System passes, item 4: areas A fixes (the fresh review of economy, crew and rivals, docks, property)

Helper: queue item 4, areas A fixes, 30 Nov 2026, lane-2026-11. Input: system-passes/reviews/AREAS-A-REVIEW.md (11 must-fixes, 13 should-fixes). Every OLD below is anchored on the chapters as they stand after the wave 1 fixes (adopt/12, commit 69361621), and was checked by applying all edits in order to a scratch copy of the chapters (each OLD found exactly once at its turn). No chapter was edited by this helper. Parts left to the other helper (adopt/14: courting, justice, things, the Ledger) are not touched: no anchor in 2.6.x's justice lines, G14, G18, 6.2.x or the courting parts.

## 1. Questions and sources

Questions:
- Q1. What does PACE 1984 s.54 let a custody officer keep, as enacted and as in force in 1990? Answered by legislation.gov.uk, s.54 as enacted, https://legislation.gov.uk/ukpga/1984/60/section/54/enacted?view=plain, and s.54 as at 1 Feb 1991, https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01, both found by my own search this session and read in full 30 Nov 2026. s.54(1): the custody officer shall ascertain and record everything a detained person has with him. s.54(3): subject to (4), he may seize and retain any such thing, or cause it to be. s.54(4): clothes and personal effects only if he believes the person may use them to cause physical injury, damage property, interfere with evidence or assist an escape, or has reasonable grounds to believe they may be evidence of an offence. s.54(5): the person is told the reason unless violent or likely to become so, or incapable of understanding. The 1 Feb 1991 text is the same for (3) to (5); it substitutes (1)(b) and adds (6A) to (6C) (a search at any time in custody; anything found seized, clothes and personal effects only under (4)), from the Criminal Justice Act 1988 s.147 (commencement date not given on the page). Neither text says whether cash is a personal effect: unverified here; Code C was not read.
- Q2. What do his rulings say of the tariff and the off-map holdings? RULINGS.md on wip (git show origin/wip:RULINGS.md, read 30 Nov 2026): 24 Nov "advisor 372: the late-1991 tariff outside London, about 60p plus 80p a mile" (no night or Sunday rate); 25-30 Nov world rules: "each front raising what can be washed"; "30 Nov: businesses elsewhere held off-map as Ledger facts (letter, weekly money); no new places". His ruling of 30 Nov 16:25 (advisor 413) as HELPER-COMMON gives it.
- Q3. What do canon and his decision 12 say of the night between? canon.md on wip (read 30 Nov 2026), lines on Ron: "Ron walks in at the night between only if the bond holds (Frank kept faith: lessons, no betrayal), else, or with Ron dead, the line falls on Frank himself, no stand-in (Jafar, 29 November 2026)". JAFAR-DECISIONS-28-29-NOV.md item 12, the same (read 30 Nov 2026).
- Q4. What does the story lane say of week 5's goes? story/paper/SPINE-CARDS.md S27 to S30b (read 30 Nov 2026): S27 "They'll each have a go at one of your men this week"; "A firm with fewer posts gets three goes at a driver, a front and the night desk"; "Fails into: missed, the Ledger takes the aim from Pauline's overhearing; the goes come regardless". S28 fallback "another of Danny's"; S30 fallback "Billany reads the list, worse"; S30b's condition names Danny "at 'pressure' or above". S38 (the night between, both "let it stand" and "sign first").
- Q5. What did CEMA s.152 say, and the Theft Act s.34(2)(a)? Not re-read: used as quoted in adopt/06 Q1 (s.152(a): the Commissioners may "stay, sist or compound any proceedings"; read at source 30 Nov 2026 by that helper) and adopt/07 Q1 (s.34(2)(a): gain includes "keeping what one has" as well as getting what one has not; read at source 30 Nov 2026 by that helper).
- Q6. Is there a book skill in the people data, and a weather seed in the foundation? data/schemas.json and data/people/sheila_dunn.json (read 30 Nov 2026): no skill field; temper has nerve, greed, mouth, law, grudge. FOUNDATION B.7 and its seed lines (read 30 Nov 2026): two seeds; play chance only at the violent end and in G30's new-game variation; the weather's own draw is not named there (BLUEPRINT-02 2.1.4: "the same seed dry, in drizzle and in rain gives three different streets").
- Q7. What does NUMBERS-RUN say of a front's wash? NUMBERS-RUN.md (read 30 Nov 2026): input table "a front's extra wash a week: 20, 50, 100" ("a set amount a week"); M4. The £60 is the run's middle value, not a floor in any source above the blueprint.

Not reached: nothing needed. No other web source was used. Sources: [PACE 1984 s.54 as enacted](https://legislation.gov.uk/ukpga/1984/60/section/54/enacted?view=plain); [PACE 1984 s.54 as at 1 Feb 1991](https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01).

## 2. Re-check

Opened as they stand now: BLUEPRINT-02 2.1.4 (GV4 lines), 2.7.3, 2.7.9, 2.7.12 (How it works, Standard, economy line), 2.7.13, RT-16 and RT-17 (the one search rule line), the plant line under WI-P06, 2.11.2's pressure line, 2.12.2's EC-07 docks line, 2.15.3's board line, WI-P02, the insurer row (2b.13), RT2-09 (How it works and the system pass line), 2.17.2, 2.17.4, 2.17.5, 2.17.6; BLUEPRINT-04 4.2.3 (all docks lines); BLUEPRINT-06 6.2.4's lines (read only); FOUNDATION A.1, B.7's seed lines; RULES R03, R05; adopt/04 to 07 (DK regression cases); canon and RULINGS on wip; JAFAR-DECISIONS 11, 12; SPINE-CARDS S27 to S30b, S38; questions/DECISIONS-FOR-HIM item 5; NUMBERS-RUN; data/tune.json EC-07 rows; data/people.

Since the review: the wave 1 fixes touched none of these lines; every OLD the review quoted still occurs once.

Must-fixes (11):
- E1 adopt, amended: the review's text plus "there is no gate officer and no count of runs" and "no allowance is kept", so the row reads the daybook only, as 4.2.3 and 2.12.2 do. One learner model for Customs. Law 1. F02.
- E2 adopt as written. The docks smuggling line's pointer ("E7: learners remember the firm") brought to the same words. F01, F03.
- E3 adopt, amended. The review's replacement is right on s.54(3), (4); I dropped its "(C-434)" (C-434 is the solicitor's fee, not Code C), added s.54(5)'s exceptions, and noted that the 1 Feb 1991 text keeps (3) to (5). The Act does not say cash is a personal effect, so the text claims nothing either way and says the week's cash line is a game rule. adopt/04's Q1 conclusion ("cash could be kept only as believed evidence") is wrong as a reading and is superseded by this. F04, F04b.
- E4 adopt as written: the night and Sunday quarter is economy v2's, set by 4b, not his ruling. F07.
- E5 adopt, amended under the task's point: the reviewer's "floor times the share" still adds a fixed floor to a thin front. Now the column is read from what the business truly turns over (a set part of its usual week by kind of trade, set by 4b), never a fixed sum; a token share adds a token sum; a front whose trade falls or shuts adds less or nothing. The £60 is the run's first value for a middling front held whole. His ruling "each front raising what can be washed" holds, by size and share. F08.
- E6 adopt, amended: one money path, the same as 2.17.6: the man posts a cheque by letter on its day, never in person, never cash to the tin; the wash works through Sheila's count, no money carried, no wash path of its own. I dropped the reviewer's "postal order for a small sum" (no source read). F16, F17, F18, F19.
- E7 adopt in aim, replacement rejected and replaced. A fixed "a fifth less" yield for off-map holdings is a rate of its own, a special case (HELPER-COMMON: no special case). Higher source for the different fix: his ruling of 30 Nov (simple facts) read with the task's rule that off-map holdings carry matters and risk by general rules. So: 2.17.6 gains a line giving them risk by the general rules (its letters are papers a search or a reader finds; its man can skim with nobody to see him; anyone who holds it as Frank's can lean on its man, a rival's go by RT2-09's go rule resolved as a simple fact by his nerve; Ellis may ask him; the book and the limit), still simple facts, never a place; and an off-map holding counts for no rung or ground (2b.1), so the walked town stays where the firm rises; 4b checks, risks counted, that it returns no more per pound than an on-map one, moving only general levers. F20, F21, F22, F23.
- C1 adopt, amended to the task's wording: the goes come regardless; the ladder shapes how (men, means, the card's own fallback), never whether. Applied in four places so the rule is whole: the card sentence, the "go falls on another holding" sentence, (2)'s "comes only from his ladder" (now: or from a go the story lane dates) and the Test (a post with no rival at pressure still meets its card in week 5). S30b's own condition ("Danny at pressure or above") sits against S27's "regardless"; S27 governs here, and the point is noted for the story lane (section 4). F24 to F28.
- D1 adopt, with DK-06 re-cut below (it lives only in adopt/06). "The ways Frank can lift it" becomes "the ways to lift it", since on the bond-broken path the charge is Frank's own. F29.
- D2 adopt, amended: the pointer covers every Customs search in 4.2.3 (vehicle, vessel, man, premises), and RT-17's table is renamed "What a search keeps" since it now holds Customs' rows; car two's restoration stays 4.2.3's. F05, F06.
- P1 adopt as written, with the Test line saying both buyers pay the same. Law 1: no seller reads who burnt it. F30, F31.

Should-fixes (13):
- S-E1 adopt: one wording, "the newcomer rule", in 2.7.12's How it works (a trade's sellers in the Hook fall to one from two or more, or to none, by any cause; or premises stand empty to let; four game weeks, two for premises at or under usual rent; set by 4b). The economy line, the Standard and 2.17.4 point at it; 2.17.5 already says "the newcomer rule" with the same values. F09, F10, F11, F12.
- S-E2 adopt: the safe amount is the limit times the count holder's book skill, a people field owed to the data step (Sheila whole, Pauline first value a half). F13, F14.
- S-E3 adopt: "before any cause the buyer made" struck; the floor "never below its trade's usual week" already stops a squeezed or burnt business being cheap. F15.
- S-E4 adopt, one rule: a record keeps full weight for its own term (a claim file a year, as 2b.13 already says; the daybook four game weeks, as 4.2.3 already says) and then halves by the same step as a head, never to nothing. In F01.
- S-C1 adopt. F32.
- S-C2 adopt. F33.
- S-C3 adopt: stare and three days struck from RT2-09's How it works; the system pass line says they were struck. F34, F35.
- S-D1 adopt, worded from s.152(a) as quoted in adopt/06. F36.
- S-D2 adopt. F37.
- S-D3 adopt, the second way: the misses are laid with the weather by the same seeded draw that sets each day's type, never a new draw when the bulletin is read (law 2). Which seed the weather itself is drawn from is not named in FOUNDATION B.7; noted for the main session. F38.
- S-D4 adopt. F39.
- S-P1 adopt, worded from s.34(2)(a) as adopt/07 quotes it. F40.
- S-P2 adopt, as a game rule: kept, marked "a game rule chosen for play; how 1990 insurers learnt of past claims was not read". The review's own alternative (the proposal form) rests on no source read either. The same words in the insurer row (2b.13) are depth audit history and left. F41.

Hostile schemes re-run after the edits:
- Ten token handshake shares squeezed from the parade: each adds its share of a real column, a token sum. Fair.
- Every pound off the map: each holding carries matters, a skimming man nobody watches, letters a search finds, a man a rival or Ellis can lean on once they hold it, and no rung or ground; the walked town is where the firm rises. No safe haven, no new place.
- Keep every rival below pressure in week 5: each card still fires (S27).
- Ron dead before the night between: the charge falls on Frank by the same Customs road.
- A search of the cab by Customs: one table: the cases and the car kept, car two restored next day.
- Burn unseen, buy the shell: old price less rebuild, for any buyer; no gain, no knowledge read.

## 3. Edits

F01 (E2, S-E4) 2.7.13: learners name what they can; one halving for heads and records.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Learners remember the firm, not the man carrying, so a rota of carriers resets nothing; what a learner has learned falls by half for each four game weeks without the signal and never to nothing, except what sits in a record (R05: a claim file, a daybook), which stays for its own term.
<<<NEW>>>
Learners remember whom they can name (a firm by its cars, its men known as its, or its name said: actor_as_held), so a rota of carriers known as the firm's resets nothing, and a carrier nobody can tie to the firm is read as a stranger by his own face (law 1). What a learner holds in his head falls by half for each four game weeks without the signal and never to nothing; what sits in a record (R05) keeps full weight for the record's own term (a claim file a year, 2b.13; the Custom House daybook four game weeks, 4.2.3; first values) and then counts half for each further four game weeks, never nothing, so one halving reads heads and records alike.
<<<END>>>

F02 (E1) 2.7.13: the Customs row reads the daybook.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
tobacco at the gate, the gate officer (docks D5 and EC-07; the docks pass owns the row), reading the firm's cases on the crewman's day: he watches that day after a set number of runs (first value six) and the safe allowance falls a case each four weeks the pattern holds;
<<<NEW>>>
tobacco at the gate, Customs through the Custom House daybook (the docks pass owns the row, 4.2.3; there is no gate officer and no count of runs): entries naming the same firm, boat, berth or day from two independent sources within four game weeks set a watch on the next such day, and no allowance is kept;
<<<END>>>

F03 (E2) 4.2.3 smuggling line: the same learner words.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
(E7: learners remember the firm, a gap halves, BF22)
<<<NEW>>>
(2.7.13: learners remember whom they can name, a gap halves, BF22)
<<<END>>>

F04 (E3) RT-17: PACE s.54 as enacted.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a custody officer recorded everything a detained man had with him and could keep what he had reasonable grounds to believe was evidence of an offence, telling him why (PACE 1984 s.54(1) to (5) as enacted);
<<<NEW>>>
a custody officer recorded everything a detained man had with him and could seize and retain any of it, clothes and personal effects only where he believed they could be used to cause injury, damage property, interfere with evidence or help an escape, or had reasonable grounds to believe them evidence of an offence, telling the man why unless he was violent or could not understand (PACE 1984 s.54(1) to (5) as enacted; (3) to (5) the same in the text as at 1 Feb 1991, which adds a search at any time in custody, s.54(6A) to (6C), from the Criminal Justice Act 1988 s.147); the Act does not say whether cash was a personal effect (Code C, not read), so the week's cash line is not drawn from it;
<<<END>>>

F04b (E3) RT-17: the 1991 text's source.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
s.22 as at 1 Feb 1991 (https://www.legislation.gov.uk/ukpga/1984/60/section/22/1991-02-01/data.pdf), each read 30 Nov 2026.
<<<NEW>>>
s.22 as at 1 Feb 1991 (https://www.legislation.gov.uk/ukpga/1984/60/section/22/1991-02-01/data.pdf), each read 30 Nov 2026; s.54 re-read as enacted and as at 1 Feb 1991 (https://legislation.gov.uk/ukpga/1984/60/section/54/1991-02-01) by the areas A fixes, 30 Nov 2026 (system-passes/adopt/13-areas-a-fixes.md).
<<<END>>>

F05 (D2) RT-17: the keep table holds what Customs keeps.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(2) What police keep, one table: a weapon, stolen goods and anything the officer believes is evidence are kept against a record of what was taken; cash by the cash line above; everything else is handed back.
<<<NEW>>>
(2) What a search keeps, one table: a weapon, stolen goods and anything the officer believes is evidence are kept against a record of what was taken; on a Customs search, also duty-unpaid goods and the vehicle or container that carried or hid them (CEMA 1979 ss.139, 141; 4.2.3, with car two's restoration there); cash by the cash line above; everything else is handed back.
<<<END>>>

F06 (D2) 4.2.3: Customs searches use the one search rule.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
stop and search a vehicle or vessel on reasonable suspicion of duty-unpaid goods (s.163);
<<<NEW>>>
stop and search a vehicle or vessel on reasonable suspicion of duty-unpaid goods (s.163; every Customs search here, of a vehicle, a vessel, a man or premises, takes its scope, its record and what is kept or handed back from the one search rule, RT-17);
<<<END>>>

F07 (E4) 2.15.3's board: only the ruled tariff credited to him.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(about 60p, then 80p a mile, a quarter more from 22:00 to 06:00 and on Sundays; advisor 372, C-393, 3.4.1)
<<<NEW>>>
(about 60p, then 80p a mile: advisor 372, C-393, 3.4.1; a night and Sunday rate, first value a quarter more from 22:00 to 06:00 and on Sundays, is economy v2's, set by 4b)
<<<END>>>

F08 (E5) 2.7.3: the wash column scales with real trade; no fixed floor per share.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
any share adds at least the floor the economy run used (£60 a week; figure: item 4b). So every front bought raises what can be washed (his decision 3).
<<<NEW>>>
the column is read from what the business truly turns over (a set part of its usual week in EC-04 by its kind of trade, set by 4b), never a fixed sum and never a floor added per share, so a token share adds a token sum and a front whose trade falls or shuts adds less, or nothing, while it does; the £60 a week the economy run used is a first value for a middling front held whole (NUMBERS-RUN M4; set by 4b). So every front bought raises what can be washed, by its size and the share held (his decision 3).
<<<END>>>

F09 (S-E1) 2.7.12: the newcomer rule, one wording.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
When a purchase by any buyer leaves a trade that had two or more sellers in the Hook with one, a named outsider starts in it within a set time (first value four game weeks; figure: item 4b): from premises to let if any, or as the trade can start small
<<<NEW>>>
The newcomer rule, the one wording every part points at: when a trade's sellers in the Hook fall to one from two or more, or to none, by any cause (a purchase, a closure, a fire, a death), or premises stand empty to let, a named outsider starts within a set time (first values four game weeks; two for premises let at or under their usual rent; set by 4b): in premises to let if any, or as the trade can start small
<<<END>>>

F10 (S-E1) 2.7.12 Standard.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a trade left with one seller draws a newcomer. Test:
<<<NEW>>>
a trade down to one seller or none, or premises empty to let, draws a newcomer by the newcomer rule. Test:
<<<END>>>

F11 (S-E1) 2.7.12 economy line points at the rule.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Openings draw a newcomer: a trade left with no seller in the Hook, or premises standing empty to let, draws a named outsider within a set time (first values four game weeks, two for premises let at or under their usual rent; set by 4b), who takes the premises or starts from a front room;
<<<NEW>>>
Openings draw a newcomer by the newcomer rule (above: a trade down to one seller or none, premises empty to let), who takes the premises or starts from a front room;
<<<END>>>

F12 (S-E1) 2.17.4 points at the rule.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
its trade goes to the other sellers by the economy's demand rule, and a trade left with one seller draws a newcomer (2.7.12).
<<<NEW>>>
its trade goes to the other sellers by the economy's demand rule, and the newcomer rule reads what is left (2.7.12).
<<<END>>>

F13 (S-E2) 2.7.3: the safe amount by the holder's book skill.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Whoever holds the count (Pauline under WI-P02) plays the same scene.
<<<NEW>>>
Whoever holds the count (Pauline under WI-P02) plays the same scene, and the safe amount she says is the limit times her book skill, a people field owed to the data step (Sheila whole; Pauline first value a half; any later holder by role; set by 4b).
<<<END>>>

F14 (S-E2) WI-P02 points at it.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
at a lower safe amount (first value half the limit; set by 4b)
<<<NEW>>>
at the safe amount her book skill gives (2.7.3's count line: first value half the limit; set by 4b)
<<<END>>>

F15 (S-E3) 2.7.9: no buyer's cause read.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a business at its usual week before any cause the buyer made times a years'-purchase figure
<<<NEW>>>
a business at its usual week times a years'-purchase figure
<<<END>>>

F16 (E6) 2.7.12 economy line: no money carried; one path.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the tin money to be put through it leaves with its man on his weekly call at the office (he comes from the soft edge as the landlord's agent does), so the money is a thing carried by a person, and heat slows it as it slows any front.
<<<NEW>>>
the wash it feeds works through Sheila's count like any front's, no money is carried to it, and heat slows it as it slows any front (one money path, the same as 2.17.6's: no wash path of its own).
<<<END>>>

F17 (E6) the week posted, never in person.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Weekly money: each such holding's man posts or brings its week on its day:
<<<NEW>>>
Weekly money: each such holding's man posts its week on its day, a cheque by letter, never in person (2.17.6):
<<<END>>>

F18 (E6) nothing to the tin.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
so an off-map book never carries more than its trade; cash its man brings goes to the tin.
<<<NEW>>>
so an off-map book never carries more than its trade; nothing from it reaches the tin.
<<<END>>>

F19 (E6) no call at the office.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a cause Frank can read and ask about by letter or when the man calls
<<<NEW>>>
a cause Frank can read and ask about by letter or telephone
<<<END>>>

F20 (E7, amended) 2.7.12 economy line: no safe haven; general levers only.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
It has no rival eyes, crowd or walked place. 4b checks that an off-map holding pays no more per pound of its price than an on-map one, so the walked town stays the better place to grow (G27: no lever over twice the middle).
<<<NEW>>>
It has no crowd or walked place, but it is no safe haven: its risks come by the general rules in 2.17.6's system pass line (its letters as papers, its man who can skim or be leaned on, the book and the wash limit), and it counts for no rung or ground (2b.1), so the walked town stays where the firm rises. 4b runs both and checks that, those risks and its matters counted, an off-map holding returns no more per pound of its price than an on-map one; where the run says otherwise, 4b moves the general levers (its man's greed and nerve, the matters' price, the one price basis), never a rate of its own (G27: no lever over twice the middle).
<<<END>>>

F21 (E7) 2.17.6: no safe haven.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
There are no rival eyes, crowd, ground, rung or fire there (the rung table reads the Hook: 2b.1 in BLUEPRINT-07).
<<<NEW>>>
There is no crowd, ground, rung or fire there and nobody watches it for a rival (the rung table reads the Hook: 2b.1 in BLUEPRINT-07), but it is no safe haven: it carries matters and risk by the general rules (the system pass line below).
<<<END>>>

F22 (E6, E7) 2.17.6: risk off the map by the general rules.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Law: 4 (exchange), with 1. Rules: G04, G20, G21, G27, R12, R14, R19. Stage: 3 (S26 the firm grows).
<<<NEW>>>
- Law: 4 (exchange), with 1. Rules: G04, G20, G21, G27, R12, R14, R19. Stage: 3 (S26 the firm grows).
- System pass (item 4, areas A fixes), risk off the map by the general rules (his ruling of 30 Nov 16:25, advisor 413; AREAS-A-REVIEW E6, E7): still simple facts in the Ledger, never a place, and no rule of their own. (1) Money, one path: its man posts its week by letter on its day, a cheque into the book stood at its usual week (2.7.7; 2.7.12's economy line), never cash and never in person; its wash column feeds Sheila's count by the one wash rule (2.7.3), scaled by its real trade and the share held. (2) Letters bring trouble: each letter is a paper at the office (a record, R05; a thing, law 2) that whoever handles the post reads and a search in scope finds (RT-17), so it ties the holding to Frank for whoever reads it; its matters count under 2.7.12, and one let go costs what any matter costs. (3) Its man can cheat: he is a knower with his own greed, nerve and law; with nobody of Frank's to see him, only his law and his regard for Frank hold back a skim, which shows only as a thin cheque against its usual week (2.7.12), until Frank asks by letter or telephone, has the solicitor read its books for a fee (set by 4b), or names a new man. (4) He can be leaned on: anyone who holds the business to be Frank's (law 1: from the talk of the solicitor, the seller, the bank, a nominee or the man himself, or a letter read) may use it as any knower. A rival may point a go at it as at any holding (RT2-09's go rule), resolved as a simple fact with no place played, by the man's nerve against the pressure (2.11.2): he holds, pays part of the week to them (a thin cheque his letter may or may not explain), or walks, and it stands with no man as above; Ellis, once he holds it, may ask him as any knower (2.6.10); the Act III inspector reads its paper (RT-01). Frank learns each outcome only by its man's letter or a paper read. (5) The book: its cheques are receipts no larger than its trade, the purchase is seen spending (2.7.2), and the wash it feeds is inside the one limit. Law 4, with law 1. Rules: G04, G05, G10, G20, G21, G27; R05, R12, R17. Stage 3 (S26). Sources: his ruling of 30 Nov 16:25 (advisor 413); RULINGS on wip, 25-30 Nov world rules (read 30 Nov 2026); system-passes/reviews/AREAS-A-REVIEW.md E6, E7; 2.7.12's economy line; RT2-09's system pass line (2); system-passes/adopt/13-areas-a-fixes.md.
<<<END>>>

F23 (E7) 2.17.6 Test.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a threat by letter refused and reported.
<<<NEW>>>
a threat by letter refused and reported; its man skims and is read from a thin cheque; a rival who learns of it leans on its man, who pays them part of the week; its letters found in a search of the office.
<<<END>>>

F24 (C1) RT2-09 (3): week 5 regardless.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
In game week 5, after Garbutt's read (S27), each rival's first go
<<<NEW>>>
In game week 5, after Garbutt's read or, if it is missed, regardless (S27), each rival's go
<<<END>>>

F25 (C1) RT2-09 (3): the ladder shapes how, never whether.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
A card fires on the world's own go (its post held by Frank's man and that rival's ladder pointed at it), calls Frank once
<<<NEW>>>
A card fires in game week 5 on its post held by Frank's man, whatever that rival's ladder stands at (S27: "the goes come regardless"; the story lane outranks this part, his decision 11): the ladder shapes how, never whether, so his rung and pressure set the men and means he sends by the send rule (1.7.2), and a card whose carriers he cannot field plays with its own fallback (S28: another of Danny's; S30: Billany). It calls Frank once
<<<END>>>

F26 (C1) RT2-09 (3): an unheld post's go still comes that week.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and that rival's go falls on another holding by (2), as S27 says
<<<NEW>>>
and that rival's go falls on another holding that same week, whatever his ladder stands at, as S27 says
<<<END>>>

F27 (C1) RT2-09 (2): where a go comes from.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
comes only from his ladder, at pressure or above with his next pressure pointed at it (2.10.3, RT2-08), at most once per holding per two game weeks (first value), never at random.
<<<NEW>>>
comes from his ladder, at pressure or above with his next pressure pointed at it (2.10.3, RT2-08), or from a go the story lane dates (game week 5's, (3) below), at most once per holding per two game weeks (first value), never at random.
<<<END>>>

F28 (C1) RT2-09 Test.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
B: a post held all game with no rival at pressure: nothing happens to it and Frank never visits it;
<<<NEW>>>
B: a post held all game with no rival at pressure: outside game week 5 nothing happens to it and Frank never visits it, and in week 5 its card still fires (S27);
<<<END>>>

F29 (D1) 4.2.3: the charge on both of canon's paths.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
Ron's charge at the night between is this road as the lane writes it (conspiring to evade duty on the landing's loads; remand every eight days; one hearing in week 7); the ways Frank can lift it are the lane's (S38),
<<<NEW>>>
The charge at the night between (on Ron if the bond holds and he walks in; otherwise, or with Ron dead, on Frank himself, no stand-in: canon of 29 Nov, his decision 12) is this road as the lane writes it (conspiring to evade duty on the landing's loads; remand every eight days; one hearing in week 7); the ways to lift it are the lane's (S38),
<<<END>>>

F30 (P1) 2.17.4: the burnt plot's price reads no knowledge.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Sold: a burnt plot is priced in the price book as it stands, except to a buyer who made the cause, who pays as it stood before (2.7.9's basis, BF01), so nobody profits by burning what he then buys;
<<<NEW>>>
Sold: a burnt plot is priced, for any buyer, at its price as it stood before less the price book's rebuild cost (2.7.9's basis, BF01; figure: item 4b), so nobody profits by burning what he then buys and no seller needs to know who burnt it (law 1);
<<<END>>>

F31 (P1) 2.17.4 Test.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a burnt shell sold to its burner and to a stranger;
<<<NEW>>>
a burnt shell sold to its burner and to a stranger at the same price, its old price less the rebuild;
<<<END>>>

F32 (S-C1) 2.11.2: which decision 5.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a threat to his kin (talk only, adults only, his decision 5)
<<<NEW>>>
a threat to his kin (talk only, adults only, his decision 5 of 25 Nov, questions/DECISIONS-FOR-HIM)
<<<END>>>

F33 (S-C2) the plant line: rungs after the close.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the head holds Frank's plant as a deed against his men and climbs one rung (RT2-07),
<<<NEW>>>
the head holds Frank's plant as a deed against his men and climbs one rung (RT2-07; before the close only, since after it rivals keep their rungs, CONTRADICTIONS 4c),
<<<END>>>

F34 (S-C3) RT2-09 How it works: the stare and three days struck.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Contested: a rival's men stand there too and it is a stare each time Frank or his man arrives. Lost: the post's man poached, frightened off, arrested or killed, the post empty three game days, or a sit-down defied and lost on it. Retaken by putting a man there and winning the stare or the fight.
<<<NEW>>>
Contested: a rival's man stands there too by his routine. Lost: the post's man poached, frightened off, arrested or killed with no stand-in, or a sit-down defied and lost on it. Retaken by putting a man there and, if a rival's man stands it, by a go (the system pass line below).
<<<END>>>

F35 (S-C3) RT2-09 system pass line says they were struck.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
This replaces "a stare each time Frank or his man arrives" and "the post empty three game days" above:
<<<NEW>>>
This replaced "a stare each time Frank or his man arrives" and "the post empty three game days", now struck from How it works above:
<<<END>>>

F36 (S-D1) 4.2.3: no compound once laid is a game rule.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
Once laid, a charge is never compounded in play: the Commissioners' choice is off-screen and cannot be bought.
<<<NEW>>>
Once laid, a charge is never compounded in play (a game rule chosen for play: s.152(a) let the Commissioners "stay, sist or compound any proceedings", so the 1990 power reached past a charge): the Commissioners' choice is off-screen and cannot be bought.
<<<END>>>

F37 (S-D2) 4.2.3: the set value is 4b's.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
a first small case (goods under a set value, no daybook history, nobody else named)
<<<NEW>>>
a first small case (goods under a set value, set by 4b, no daybook history, nobody else named)
<<<END>>>

F38 (S-D3) GV4: no new draw for the forecast's miss.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(right four times in five, the miss drawn from the same seed so a save replays it)
<<<NEW>>>
(right four times in five: the days it misses are laid with the weather itself by the same seeded draw that sets each day's type, never a new draw when the bulletin is read, so a save replays it and law 2's chance rule holds)
<<<END>>>

F39 (S-D4) 4.2.3: one law.
<<<EDIT production/lane/blueprint/BLUEPRINT-04-place.md>>>
<<<OLD>>>
Law 2 for the case, law 4 for the meet and the sale.
<<<NEW>>>
Law 2, with law 4 for the meet and the sale.
<<<END>>>

F40 (S-P1) 2.17.2: the Act's words, the reading marked.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and gain includes getting property one has not, paid for or not (Theft Act 1968 ss.21(1), 34(2)(a)).
<<<NEW>>>
and gain includes getting what one has not (Theft Act 1968 ss.21(1), 34(2)(a)), which this pass reads to cover a purchase at full price (no case law was read).
<<<END>>>

F41 (S-P2) 2.17.4: no other insurer, marked a game rule.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a third ends the cover and no other insurer takes the premises)
<<<NEW>>>
a third ends the cover and no other insurer takes the premises, a game rule chosen for play, since how 1990 insurers learnt of past claims was not read)
<<<END>>>

DK-06, re-cut for the main session to use in place of adopt/06's DK-06 when TESTS.md is amended: "DK-06 The night between on each path canon allows: the bond held (Ron walks in) and the bond broken or Ron dead (the line falls on Frank, no stand-in). Expect: on each path Customs lays the charge on the one it falls on (no compound), the court rule runs as the lane writes it (remand every eight days for Ron, one hearing in week 7), no pay-to-stop through Customs, and no stand-in on the second path."

## 4. Changelog, status, advisor

Changelog lines:
- 2026-11-30 system passes (item 4, areas A fixes): 2.7.13's Customs row reads the Custom House daybook (no gate officer, no count of runs), learners remember only whom they can name, and one halving reads heads and records (source: AREAS-A-REVIEW E1, E2, S-E4; 4.2.3; FOUNDATION A.1 law 1)
- 2026-11-30 system passes (item 4, areas A fixes): RT-17's PACE s.54 line restated as enacted (anything may be kept; clothes and personal effects only on the stated grounds; cash as a personal effect unread), and its keep table gains Customs' rows (duty-unpaid goods and the carrying vehicle); 4.2.3's Customs searches point at the one search rule (source: AREAS-A-REVIEW E3, D2; PACE 1984 s.54 as enacted and as at 1 Feb 1991, read 30 Nov 2026; CEMA ss.139, 141)
- 2026-11-30 system passes (item 4, areas A fixes): 2.15.3's night and Sunday rate marked economy v2's, set by 4b, not his ruling (source: AREAS-A-REVIEW E4; RULINGS on wip 24 Nov, advisor 372)
- 2026-11-30 system passes (item 4, areas A fixes): 2.7.3's wash column read from what a business truly turns over, never a fixed floor per share; the count's safe amount set by the holder's book skill (source: AREAS-A-REVIEW E5, S-E2; RULINGS on wip 25-30 Nov; NUMBERS-RUN M4)
- 2026-11-30 system passes (item 4, areas A fixes): off-map holdings take one money path (a cheque by letter, the wash through Sheila's count) and carry risk by the general rules (letters as papers, a man who can skim or be leaned on, the book, no rung or ground), still simple facts with no new place (source: his ruling of 30 Nov 16:25, advisor 413; AREAS-A-REVIEW E6, E7)
- 2026-11-30 system passes (item 4, areas A fixes): RT2-09's week 5 cards fire whatever the rival's ladder stands at, the ladder shaping how, never whether; the stare and the three empty days struck from How it works (source: SPINE-CARDS S27; his decision 11; AREAS-A-REVIEW C1, S-C3)
- 2026-11-30 system passes (item 4, areas A fixes): 4.2.3's Customs charge falls on Ron if the bond holds, else on Frank, no stand-in; no compound once laid marked a game rule; the small case's value set by 4b; one law on the smuggling line (source: canon on wip, 29 Nov; his decision 12; AREAS-A-REVIEW D1, S-D1, S-D2, S-D4)
- 2026-11-30 system passes (item 4, areas A fixes): 2.17.4's burnt plot priced for any buyer at its old price less the rebuild; 2.7.9's buyer's cause struck (source: AREAS-A-REVIEW P1, S-E3; FOUNDATION A.1 law 1)
- 2026-11-30 system passes (item 4, areas A fixes): the newcomer rule written once in 2.7.12 and pointed at from the economy line, the Standard and 2.17.4 (source: AREAS-A-REVIEW S-E1)
- 2026-11-30 system passes (item 4, areas A fixes): GV4's forecast misses laid with the weather draw, no new draw; 2.11.2's decision 5 dated; the plant's rung only before the close; 2.17.2's blackmail reading and 2.17.4's "no other insurer" marked (source: AREAS-A-REVIEW S-D3, S-C1, S-C2, S-P1, S-P2; CONTRADICTIONS 4c)

Status changes: none (every part touched keeps its status word).

For the advisor: none.

Notes for the main session (not faults, no edit):
- data/tune.json econ.tobacco_cases_per_week (2, "four with men at the gate") still carries EC-07's fixed allowance; 2.12.2 keeps it only as the run's check. The data pass should mark it a run check, not a rule.
- A people field "book skill" (count holder) is owed to the data step (F13).
- FOUNDATION B.7 does not name which seed the weather is drawn from; GV4 now rests on that draw (F38).
- BLUEPRINT-06 (the Ledger pass, adopt/14's area) writes "an off-map business's envelope and letter"; under F17 and F22 the week comes as a cheque by letter, so "envelope" should read as the letter's, not cash.
- Story lane: S30b's condition "Danny at pressure or above" sits against S27's "the goes come regardless"; RT2-09 now follows S27. For the story pass (queue item 6) to align S30b's condition.
- adopt/04's Q1 reading of s.54 ("cash could be kept only as believed evidence") is superseded by F04.

## Table: every finding, settled how

| Finding | Kind | Settled |
|---|---|---|
| E1 | must | adopted, amended (no gate officer, no allowance): F02 |
| E2 | must | adopted: F01, F03 |
| E3 | must | adopted, amended (C-434 dropped; s.54(5); 1991 text): F04, F04b |
| E4 | must | adopted: F07 |
| E5 | must | adopted, amended (scaled by real trade, no floor per share): F08 |
| E6 | must | adopted, amended (one path, a cheque by letter; postal order dropped): F16 to F19, F22 |
| E7 | must | aim adopted; fixed "a fifth less" rejected as a special case (higher source: his ruling of 30 Nov read as simple facts with risk by general rules); replaced by general risk, no rung or ground, and 4b's check on general levers: F20 to F23 |
| C1 | must | adopted, amended (the ladder shapes how): F24 to F28 |
| D1 | must | adopted; DK-06 re-cut above: F29 |
| D2 | must | adopted, amended (all Customs searches; table renamed): F05, F06 |
| P1 | must | adopted: F30, F31 |
| S-E1 | should | adopted: F09 to F12 |
| S-E2 | should | adopted: F13, F14 |
| S-E3 | should | adopted: F15 |
| S-E4 | should | adopted (record term, then the one halving): F01 |
| S-C1 | should | adopted: F32 |
| S-C2 | should | adopted: F33 |
| S-C3 | should | adopted: F34, F35 |
| S-D1 | should | adopted: F36 |
| S-D2 | should | adopted: F37 |
| S-D3 | should | adopted (the weather draw, no new draw): F38 |
| S-D4 | should | adopted: F39 |
| S-P1 | should | adopted: F40 |
| S-P2 | should | adopted as a marked game rule (the review's proposal-form wording rests on no source): F41 |
