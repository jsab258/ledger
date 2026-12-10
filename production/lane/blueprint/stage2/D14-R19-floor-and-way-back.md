# D14 R19 Every holding has a floor and a way back: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the R19 item of STAGE2-READINESS-1 gap 6 (production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness, line 122). Candidate rule R19 (production/lane/blueprint/questions/angles/RULES-R01-R23.md line 113): losing any holding leaves a stated floor and a named way back, and every cost, floor and way back comes from one table of what losing costs that every part cites instead of restating. It sits under law 6 (FOUNDATION A.3), whose last sentence already says every holding Frank can lose has a stated floor and a named way back (FOUNDATION A.1, law 6). BLUEPRINT-STATUS.json lists R19 in rulings_to_revisit_open (with R15 to R18, R20 and R22). NEW-STORIES N05 says "R19's single table of what losing costs does not exist" (production/lane/build-plan/NEW-STORIES.md line 129). This file gives the table its shape and its stage 2 rows.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: FAIL-FORWARD-AUDIT and its rules 1 and 8; the K4-01 and K4-09 rows RANKING cites for R19; DEFINITIONS RT2-06; the economy pass's money figures (every sum here left "set by 4b" as its part leaves it).
2. BLUEPRINT-STATUS.json lists R19 as open with no text saying why; read as "not yet designed".
3. Each row restates its part's cost in one line and cites the part, which decides. Where a part and a story card disagree (spine S09 against RT-16), the row follows the part and the difference is choice 1.
4. Stage 1's rows (N05's six failures: the envelope, hours, a bruise, Sheila's regard, a barred door, a lost word) and stage 3's (the licence, fronts, posts, the bank's parts, remand days, the firm whole) are named only; the shape fits them.
5. First values: the row id scheme, the file name, rule 5's carrying of word and LOSS-06's "mark". RT-17's week line of £20 is RT-17's own first value, in its text only; tune.json has no key for it. Nothing measured.
6. Reviewed by a fresh helper; see The fresh review at the end.

## The part

- What it is: one data table of what losing costs, one row per kind of loss (never per incident), which the Ledger, the person who tells Frank and the bots read, and which every part cites by row id.
- Part ids: no new blueprint part. Proposed as shared data under the foundation, FOUNDATION B.9 "What losing costs (law 6)", in a new file data/losses.json (name proposed). It feeds BLUEPRINT-06 6.2 (e), the Holdings page's struck line for a holding lost (line 153: "a holding lost, taken or sold stays as one struck line with the day, how, and its way back as he was told it (R19; law 6)"). Parts already cite "R19's table" without one (BLUEPRINT-02 line 1016, the bank loan's parts).
- Recommendation on R19: merge. Its first half says the same as law 6's last sentence; its second half is data, as foundation/RANKING.md judges it (line 124, new kind 14: "Content, not a rule... it is R19's data table"; line 118, new kind 8: "it is law 6's working form"). Record R19 as absorbed into law 6, as G17 absorbed the held condition (BLUEPRINT-12 line 251), with B.9 as its table. R19 sits in his rulings_to_revisit_open (BLUEPRINT-STATUS.json line 424), so taking it off that list is his (For him 1).
- Stage: RANKING line 82 puts R19 light in stage 2 ("the car, the licence, the flat (S19)") and full in stage 3 ("one table every part cites"). STAGES.csv row 722 puts R19 in stage 1, because N05 (stage 1) proves it. This file builds the table's shape now so stage 1's and stage 2's rows share it.
- Stories served: S11 (the arrest), S17 (beaten and mended), S19 (a taken car and a chase), S20 (a car hurts; fares to the other firm), S22 (a friend's door), S23 (the week's end, the rent) (production/lane/ONE-SHOT-PROMPT.md lines 234 to 435); N05 (stage 1) reads the same table.

## How it works

1. A row has these fields: id (LOSS-nn); holding (what Frank has); lost by (the deeds that cost it, by the part that writes them); cost (what goes, in the part's own terms); floor (what no rule can take, whatever happens); way back (named acts, each a verb Frank has); said by (the person who tells Frank, two deep, law 6 and law 7); opens (the person, route or lead it opens, fail forward); Ledger (the struck line's words); part (the part that owns the rule); stage.
2. A floor is enforced at the writer, never refunded afterwards: no rule may write a holding below its row's floor, and a lint fails any writer that can. Every holding on the Holdings page (6.2 (a) to (d)) and every standing Frank keeps with a person names one row; a holding with no row is a build error.
3. The person in "said by" tells it only once he holds the loss (law 1), in his own words, and the Ledger line is written then. The bots' forced-failure check (FF-08, FAILURE-AND-FRUSTRATION.md line 93: two beatings and two arrests in one Act II week) passes when, the next week, two jobs are offered, one person outside the police still deals with Frank, the Friday rent is payable from the book, and two brakes are open. Each row's own way back runs on its own clock (rule 1's field "way back" names it).
4. Stage 2's rows (first values where marked):

| Id | Holding | Lost by | Cost | Floor | Way back | Said by | Part |
|---|---|---|---|---|---|---|---|
| LOSS-01 | A car on the board | a crash past 35 mph, or a dent | that car's takings for the day it is off the road; a dent until mended | RT2-06's floor: somewhere to trade (2.17.4), a telephone and a car (the lot car by the next morning) | the firm fetches it, the yard mends a dent overnight | the driver (Kevin or Terry), else Ron, else Pauline | 1.2.4, RT2-06 |
| LOSS-02 | A car in hand | pounded for obstruction, seized as evidence, or taken | the car until the charge is paid, no charge stands, or it is found | as LOSS-01 | pay at the station counter (sum by 4b); seized, back when no charge stands; taken, find who holds it (G13; who names the lead is unconfirmed: no rule on it was found) | the station desk; Pauline | 2.6.7, WI-P03, G13 |
| LOSS-03 | Fares (the firm's name) | a hit-and-run, a refused caller, a fare driven the long way, a tale believed | a share of the trade, to the other firm | never more than half the remaining trade (2.7.5's name clause (3)); the office phone and the rank | told holders return as the talk cools (2.4.2); first-hand ones after four game weeks; the harmed only by amends (B.3 rule 5); kindness at work wins back up to a quarter | Pauline ("Mrs Hale rang Station Cars"), else Sheila at the count | 2.7.5, 2.15.3 |
| LOSS-04 | His hours and his night | an arrest | 2.6.4's hours (sourced, CUSTODY-DURATIONS-1990; the assault's 6 an open value); the night's fares he would drive; appointments inside the hours (missed, settled by the clock, WI-P04); cash past the week's line held on a receipt; the envelope if it is evidence; the charge joining Ellis's case (2.6.9, line 579); the tin, if a search of the premises he occupies finds it (2.6.9's PACE s.18 line, lines 577 to 580; FF-02, line 87) | never the game; the firm runs (Pauline dispatches, drivers drive); nothing from the book; the coat kept if he wore it | release; the receipt's cash back when no charge stands or its source is shown (RT-17); the envelope a week later if it is the firm's (WI-P03); rule 5's carried word for appointments | the custody sergeant at release; Pauline at the office | 2.6.4, WI-P03, WI-P04, RT-17 |
| LOSS-05 | A friend's door | a lie found out, a broken word, a cooler door, a courtship ended (3.2.7, 3.2.8 points 8 to 10) | calls meet the cooler door; her unasked acts stop; the ending's friendship terms at risk | canon's other friends stay readable by 3.2.5's terms; ended honestly by Frank, she keeps her regard; anything but a killing held as fact stays readable; the three ways that always remain with anyone (B.3 rule 7) | an amends, then two quiet game weeks (B.3 rule 5); owning a lie before she hears it counts as an amends; once forgiven, courting may be asked again once | the friend, at her door; else her letter (G21) | 3.2.5, 3.2.7, 3.2.8, B.3 |
| LOSS-06 | The flat above the office (the rent) | a Friday short | arrears; a mark (first value, pending choice 1: a line in the rent book in D.P.'s hand, a record, R05); at two missed, a letter and notice; at three, the flat let | never the office (RT-16); two days' grace, Friday to Monday; whether S09's "never the keys" means the office's keys or all keys is pending choice 1 | pay the arrears at any time, which ends the ladder; once let, take the flat back through the agent when the tenant leaves; meanwhile sleep in the office or any bed he holds a right to (4.3.2) | pending choice 1: Dawn Pybus at the counter (S09), or Leonard Askew (RT-16; timetables.json); else Sheila reading the book | RT-16 |
| LOSS-07 | His days and body | a beating, a wound, cold | days by D11's table, hurt at home or in hospital; seats to stand-ins; appointments missed | never money (RULINGS.md line 116); the firm on its floor; a stay is a wait that stops for what reaches him; he may leave on his feet | the days end; leave early, hurt | the ward sister, else Ron visiting; on the pavement, whoever finds him | 1.3.9, 1.3.11, 2.14.2, D11 |
| LOSS-08 | Cash in the pocket, the tin | robbed when beaten; the tin stolen in a break-in | the paper money in his pocket; the envelope, a weapon or goods he carries (RT2-13, BLUEPRINT-01 line 696); a taken envelope becomes a debt to the landing men, said by Ron; the tin's contents | coins, the Ledger, his coat and the office keys are never taken (RT2-13); the book never below zero and never taken by a failure (FF-02) | front the takers, send men, or let it go: they are named men with routines (RT2-13); the tin is "then gone, said in words" (RT-17), with no way back but the book (a way back for it would change RT-17: choice 5) | Ron the next day, else the man who saw it | RT2-13, RT-17 |
| LOSS-09 | Standing with one person | a deed he holds against Frank | his regard and words fall (G07, B.3); doors he controls close (G26) | told marks halve over two quiet weeks; first-hand ones stay, answered or not; three ways always remain (B.3 rule 7) | an amends, then two quiet weeks (B.3 rule 5) | the person himself, at his door or counter | G07, G26, B.3 |

   Opens and Ledger, per row, are owed with the lines: each row's "opens" names its lead (LOSS-02: whoever saw the car taken; LOSS-04: who saw him taken, the solicitor; LOSS-08: the takers by name), and its Ledger words follow 6.2 (e)'s form ("Car three: taken by the bank, Friday; theirs to sell unless the arrears are paid").
5. One new piece, for LOSS-04 (first value, a game rule): the carrying of word. On arrest Frank may already have one person told where he is (WI-P03's justice follow-up, about BLUEPRINT-02 line 510, PACE s.56), and a reason that reaches the other in time already releases an appointment (2b.12 rule 5, BLUEPRINT-06 line 112). This design puts the two together: the person told may carry word to the appointments Frank names to him, releasing each. It amends WI-P04's appointment line, which today has appointments inside a hold missed and settled by the clock. So a night in custody costs the hours and the fares, and a missed meeting only where he named no one or chose not to send.
6. Stage 3 rows, named here so the ids are kept free: LOSS-10 the licence (RT2-18), LOSS-11 a front (2.17), LOSS-12 a post (RT2-09), LOSS-13 a part taken by the bank (2.7.11), LOSS-14 remand days (LH-07), LOSS-15 the firm whole (RT2-06; never lost whole, CONTRADICTIONS E-3).
7. Two gap lines close by reading parts that already decide: BLUEPRINT-11 lines 478 and 586 (how many days fares stay away is "[first value] game days" in ER-DRIVE-10) are answered by 2.7.5's name clause (2), LOSS-03's way back; no separate count is needed.

## Standard

- Pass: every holding on the Holdings page names one row. Test: C: a lint over the page's line kinds against data/losses.json.
- Pass: no writer can put a holding below its floor. Test: C: a lint over the writers of car state, trade share, book, office tenancy and friendship rows; S: the forced-failure bot (FF-08) never sees the office lost, the book below zero or more than half the trade gone.
- Pass: every loss is said by its row's person within a game day of his holding it, and its Ledger line is written then. Test: S: N05's branches and the stage 2 rows' scripted losses (a crash at 40 mph, a car pounded, an arrest, the rent short, a lie found out); C: line and speaker per row.
- Pass: with both cars off the road, the firm has a car the next morning. Test: S: S19 with car one pounded and car two crashed; C: a lot car on the board at 07:00.
- Pass: a night in custody with Pauline told and two appointments named releases both. Test: S: N11's save with two appointments added by script; C: both appointment rows released, not missed.
- Pass: the rent short on a Friday costs no keys and gives two days' grace. Test: S: spine S09 short by a waiting fare; C: the agent's word on Monday, the office keys with Frank throughout.
- Pass: FF-08 holds in the week after a forced failure: two jobs offered, one person outside the police still dealing with Frank, the Friday rent payable from the book, two brakes open; and each row's way back open within the week is offered. Test: S: FF-08's bot (two beatings, two arrests in one Act II week); C: the four FF-08 counts; each way-back act for LOSS-01 to LOSS-05, LOSS-08 and LOSS-09 offered at least once (LOSS-06's tenant leaving and LOSS-07's days run on their own clocks and are checked by their own rows).

## Data

- New: data/losses.json, one row per loss with the fields of rule 1; a schema row in schemas.json. Proposed, not written.
- Read: vehicles.json's lot (the lot car's place, hours and terms); police.json's custody rows; timetables.json (the rent, line 25 and the "rent" row at line 868, still £18 and Leonard Askew); obligations.json (appointment rows for rule 5); label-table.json (L10, L11, L14, L21 for LOSS-05 and LOSS-09).
- Owed: a lease row in obligations.json with its late count for LOSS-06 (its line 79 says the rent is "not yet moved here"); timetables.json's rent updated to £45 a week by his decision 39; a tune.json key for RT-17's week line (£20, RT-17's first value).
- Owed: STAGES.csv puts RT2-06 in stage 3 (row 290), but LOSS-01 and 2.6.7's stage 2 line (BLUEPRINT-02 line 541) need its lot-car line in stage 2 (choice 3).

## Rules by id

- Law 6 (recovery): the floor and the way back; R19 merged into it, with B.9 as its table.
- Law 1 (knowing): a loss is said only by one who holds it; the Ledger line is Frank's holding.
- Law 4 (exchange): rent, fares, cash and the lot car's terms are rows of the one ledger of obligations (B.8).
- Law 7 (story): "said by" names two deep.
- Law 8 (the player): way backs are verbs Frank has; nothing on screen shows a worth or a risk (6.2 (e)).
- R19: merged. R12: the conditions behind LOSS-04 and LOSS-07 (D11). R17 (a candidate rule under law 5): dues missed and noticed (the rent, appointments). R05: the rent book and the custody record are records. R14: changes by a stated act only.
- G04: the obligations ladder; G07 and G26 with B.3 rules 5 and 7: standing and amends; G13: a taken car traced through who holds it; G20: the firm and its trade; G15: custody and bail.
- RT2-06, RT-16, RT-17, RT2-13, 2.6.4, 2.6.7, 2.7.5, 2.15.3, 3.2.5, 3.2.7, 3.2.8, WI-P03, WI-P04: the parts each row cites.

## Reference game method

- What failure costs in the reference games (production/research/lane/aaa-studies/FAILURE-AND-FRUSTRATION.md lines 28 to 42): GTA V's death takes 5% of cash, at most $5,000, and keeps the weapons, a stated cap on loss; RDR2's bounty is kept per state and paid off at a post office, a stated way back; KCD2's death returns to the last save. Its reading (line 79): players accept losing money, standing or time in the world and resent losing their own time to replay. The table takes the first two shapes (a stated cap, a named way back) and refuses the third (law 6: never a reload).
- Its standards FF-02 (a failure takes only the money the design names), FF-04 (a cost on his body or standing has an end or a way back) and FF-08 (a worse position stays playable) are the table's tests (lines 86 to 93).
- production/research/failure-after-arrest/SUMMARY.md: in a game without resets, permanent memory builds a spiral of failure unless something pushes back. The floors are what push back.
- One table of losses cited by every part, in a shipped game: not researched.

## From S2's research

- CUSTODY-DURATIONS-1990.md applies to LOSS-04: the hours a night in custody costs are now sourced by offence (its "What this settles": 5.9, 8.2 and 12.3 from HORS 104, and about 22 from HORS 185, a later study of 1993 to 94, line 61, against 2.6.4's 6, 8, 12 and 22), and no hold passes PACE's 24, 36 and 96 hour limits (D11 rule 2). Its line 62 leaves police.json's 6 hours for an assault to the advisor (D11 story choice 1), and LOSS-04's cost depends on it.
- ARM-LEG-GUN-FIGURES.md applies to LOSS-07 only through D11's table, which reads it by direction.
- The other three files: none.

## Story choices for the advisor

1. Spine S09 against RT-16. S09's line is "short, two days' grace and a mark; never the keys"; RT-16 has arrears said on Monday, a letter and notice at two missed, the flat let at three, and the office never lost. Recommendation: read S09 as RT-16's first step: the grace is Friday to Monday, the mark is a line in the rent book in D.P.'s hand, and "never the keys" means the office's keys, so the flat can still go on the third Friday. Also: RT-16 names the agent's man Mr Leonard Askew, while the story uses D.P. as Dawn Pybus and leaves Askew an unnamed landlord's man (CAST-CHANGES.md K13); recommend RT-16 says Dawn collects. S09's "the eighteen pounds" is settled: his decision 39 of 2 December (BLUEPRINT-12 line 534; BLUEPRINT-11 C-558, line 446) sets the rent at £45 a week with the tin holding £27, so £18 is the shortfall.
2. Rule 5's message: the one person told on arrest carries word to named appointments. Recommendation: adopt as a game rule; Pauline is the default person, the player may name another.
3. RT2-06's lot car is stage 3 in STAGES.csv, but LOSS-01 and 2.6.7's stage 2 line need it. Recommendation: move its lot-car line (only) to stage 2.
4. A friend lost for good: a killing held as fact ends a friendship's chance with that friend (3.2.5's fifth term; 3.2.8 point 10), so LOSS-05's way back is per friend, not per person. Recommendation: read law 6's "named way back" for a friendship as the class (the other friends, the three ways of B.3 rule 7), and say so in the row.
5. The stolen tin (LOSS-08): RT-17 has it "then gone, said in words". Recommendation: keep RT-17; the way back is the book and the takers, not the tin itself.

## For him

1. Taking R19 off rulings_to_revisit_open (BLUEPRINT-STATUS.json line 424) and recording it as merged into law 6 with B.9 as its table. Recommendation: merge. His rulings already set the floors the rows read (the bank takes parts, never the firm; hospital costs days, never money; nothing ends a playthrough halfway: RULINGS.md lines 113 and 116); the story choices above are the advisor's.

## Sources read

- production/lane/blueprint/questions/angles/RULES-R01-R23.md R19 (line 113), R12 (line 71).
- production/lane/blueprint/foundation/FOUNDATION.md A.1 (law 6), A.3, B.3 rules 5 and 7, B.8 (line 409); RANKING.md lines 82, 118, 124.
- production/lane/blueprint/BLUEPRINT-STATUS.json rulings_to_revisit_open.
- production/lane/blueprint/BLUEPRINT-02-town.md 2.4.2 (line 289), 2.6.4 (line 490), 2.6.7's obstruction line (line 541), 2.6.9, 2.7.5's name clause (line 860), RT-16 (line 930), RT-17, 2.7.11 (line 1014), 2.15.1 to 2.15.3, RT2-06 (line 1511), WI-P03, WI-P04.
- production/lane/blueprint/BLUEPRINT-01-hands.md 1.2.4 (line 138), RT2-13 (line 694).
- production/lane/blueprint/BLUEPRINT-03-story.md 3.2.5, 3.2.7, 3.2.8 points 8 to 10.
- production/lane/blueprint/BLUEPRINT-06-interface.md 6.2's Holdings line (line 153), 2b.12 (lines 108 to 118).
- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 478, 586.
- production/lane/blueprint/BLUEPRINT-12-general-rules.md line 201 (the hiding-places rule; not a rule on the lead), G26's depth line (line 383), G17 (line 251), decision 39 (line 534); BLUEPRINT-11 C-558 (line 446); BLUEPRINT-01 RT2-13 (line 696); BLUEPRINT-02 2.6.9's PACE s.18 line (577 to 580), WI-P03's justice follow-up (about line 510); BLUEPRINT-STATUS.json line 424; data/timetables.json lines 25 and 868; obligations.json line 79.
- production/lane/story/paper/SPINE-CARDS.md S09; CAST-CHANGES.md K13 and X3.
- production/lane/build-plan/NEW-STORIES.md N05 (line 112); STAGES.csv rows 83, 132, 219, 247, 252, 253, 290, 722; STAGE2-READINESS-1.md on pc2/stage2-readiness line 122 (by git show).
- production/lane/blueprint/data/vehicles.json (lot), label-table.json, obligations.json (keys).
- RULINGS.md lines 113, 116.
- production/research/lane/aaa-studies/FAILURE-AND-FRUSTRATION.md; production/research/failure-after-arrest/SUMMARY.md.
- production/research/lane/stage2/CUSTODY-DURATIONS-1990.md, ARM-LEG-GUN-FIGURES.md.
- production/lane/blueprint/stage2/D11-R12-conditions.md (this job's sibling, for LOSS-07).

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 13 findings (8 must-fix, 5 should); its report is reviews/D14-REVIEW.md. All are applied. The main ones: rule 5 is narrowed to the carrying of word, credits WI-P03 and 2b.12, and is named as an amendment of WI-P04; LOSS-04's floor no longer promises the tin, since a premises search can take it, and the charge joining Ellis's case is a cost; LOSS-08 adds the envelope, weapon and goods and the landing debt, and keeps RT-17's "then gone"; the £18 is settled by decision 39; LOSS-06's cells wait on choice 1; the rent is read from timetables.json and the lease row, the £45 and RT-17's key are owed; the lead for a taken car is unconfirmed; FF-08 is restated and the week test covers only rows open within the week; and the custody test, the merge (now for him), the HORS 185 figure, the assault value and RT2-06's floor are corrected.
