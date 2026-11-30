# A9: fixes from the depth audit's fresh review (parts 1 and 2)

30 November 2026, lane-2026-11. Settles the must-fixes and the clear, cheap should-fixes of production/lane/blueprint/reviews/DEPTH-AUDIT-REVIEW-PART1.md and DEPTH-AUDIT-REVIEW-PART2.md, against the files as they stand after A1 to A8 were applied. Edits only; no chapter was edited by this helper.

## 1. Re-check and settlements

Opened at source: both review parts in full; BLUEPRINT-02 (2.4.1, 2.6.5, 2.7.7, 2.7.9 to 2.7.12, RT-16, RT-17's cash rule, WI-P03, 2.8.2, 2.9.2's landing-men line, 2.10.5, 2.10.6, 2.12.2's EC-07 line, RT2-05, WI-P02, 2.17, 2.17.1); BLUEPRINT-01 (GV-01's boot line, CS-27's who-gains line); BLUEPRINT-03 (3.5.7, 3.6.6 both depth lines, 3.6.1's standard); BLUEPRINT-06 (6.2.3, 6.3, 6.5, 6.7, 6.9); BLUEPRINT-07 (7.7, CLK-06, RT2-21, 7.16); BLUEPRINT-08 (8.11.3); BLUEPRINT-09 (9.13.3); BLUEPRINT-12 (G17, G25, G26, the 25 Nov decisions table rows 1 and 16); BLUEPRINT.md (districts and play-styles lines, the rulings list R10); FOUNDATION A.1 (the eight laws), B.0, B.3 rule 6 and its pointer, B.8 in full; TESTS section 9; RANKING.md row 2 (F28 adopted there in name); DEPTH-AUDIT.md in full; build-plan/NEW-STORIES.md N10; build-plan/STAGES.csv (G17, G18, N09, N10, 1.6.13, CS-22 and the parts given stages below); RULINGS.md on wip (fetched fresh: 23 Sep line "a reply later than 2 s becomes a written line (24 Nov)"; 25 to 28 Nov world rules "no town-wide events beyond canon's, effects stated"); JAFAR-DECISIONS-28-29-NOV.md (D1, D16); paper-chaos PART-4-TALKER.md F28; STORY-PLAYTHROUGHS FX3 ("my brother's lad is coming over from the coast"); depth/STEP2-SOURCES.md Q2(b) to (d), Q4 and the unverified list; data/people for the three rival firms (ages, kinds, tempers, fallback_role).

What I found and decided:
- Part 1 must-fix 1 (kept silence). B.8 is right, 2.4.1 is changed. Law 4 makes the ledger the record of exchanges, changed only by a stated act; law 1 already carries a confidence as the telling's term on the holding (B.5, R02), weighed by 2.4.1's keep term. A row for every "keep this between us" would put one fact in two homes and fill the ledger with what changes no choice (D16). The row earns its place where something was given or promised for the keeping, because then it can be missed, bought again by greed and read by the police (B.8's readers). A keeper who makes an explicit RT-14 promise act is already a promise row by B.8's own making acts, so nothing is lost.
- Part 1 must-fix 2. 2.7.10, 2.7.11, 6.2.3 rule 1 and 2.10.5 rewritten in B.8's fields and states; "held as fact by" now read, never stored; sold and passed to kin as changes of party (R14). Part 2 should-fixes 8 (security) and 14 (due) settled in the same edits, in B.8's 2b.12 and 2b.17 lines.
- Part 1 must-fix 3. 2.7.9 and 2.7.12 now say "the buyer" (law 3, G10), including "unless the buyer names another" for the business's man. The firm's floor (RT2-06) stays Frank's, since it is his firm's floor, not a buying rule.
- Part 1 must-fix 4. F28 is written once as a short rule in 2.4.1 under law 1, worded from PART-4-TALKER's F28 (which RANKING.md row 2 already lists as adopted), with a test; the four citing places now point to it. Its weights are first values to run in temper/temper_sim.py.
- Part 1 must-fix 5. BLUEPRINT.md's "R10" is the label of his ruling of 24 Nov in the rulings list, not candidate rule R10; RULINGS on wip carries it on the 23 Sep line, amended 24 Nov. 3.6.6's citation now names RULINGS directly. 3.6.1's standard and the 24 Nov changelog lines use the same label and are left (the label is defined in BLUEPRINT.md).
- Part 2 must-fix 1. G17 rule 1 and N10 now read "the first 06:00 after the hold begins, or 12 game hours from its start, whichever comes first".
- Part 2 must-fix 2. Chair fallbacks named from the cast: after Fewson, the oldest of Danny's men (Fewson's data; today Wes Akers, 26, older than Boddy 23 and Pinder 20); after Stathers, Mark Billany (Stathers' own data already names him "her next man"; I keep the data's named man rather than the oldest, Steve Brannigan 38, because the data names him); after Ombler, Barry Coult (the oldest of Agar's rival men at 42, older than Spink 37, Varley 33 and Ombler, at 44, is the second himself). A chair fallback is its own data field, apart from fallback_role. For the three rival chairs this replaces WI-P02's generic holder. Coult is a hired bailiff from away; that a muscle man takes Agar's chair is a choice within the cast, flagged for the story lane.
- Part 2 must-fix 3. 2.10.6's "what passes" rewritten as the review gives it: the chair takes what the firm holds as a party; what the head held in his own name passes to his heir (R14, by letter, G21); a taken book is a record, not a claim (B.8, R9.3, R9.5).
- Part 2 must-fix 4. 2.10.5's grudge clause rewritten: a deed breaks it for the wronged side, the deed its own sign; a head who decides to break first shows two signs; a man acting on his own grudge is answered by his head (disowned with amends, or stood by).
- Part 2 must-fix 5. RT2-21 rule 2 and test (c) aligned with 2.10.6; FX3's third holder is a man of the firm's own (FX3's "my brother's lad"), within the same firm, never a new power. RT2-21 rule 1's reason corrected at the same time (should-fix 16).
- F38's plant half: no part writes it; DEPTH-AUDIT section 3 narrowed and the plant half named for item 4 (crew v2 R15). F23, F26, F19 marked adopted in part.
- RT-16: rewritten on s.1 of the Protection from Eviction Act 1977 (a residential occupier, whatever his tenancy). STEP2-SOURCES Q2(c) reads the 1954 Act s.23(1) only as "premises occupied by the tenant ... for the purposes of a business carried on by him"; whether one lease of a flat with the office falls under it was not read, so the line says so and makes the tenancy's kind and start date data, with no ground 8 comparison.
- 2.8.2's legal statements trimmed to what STEP2-SOURCES reads (s.3 for ended tenancies not statutorily protected, s.3A not read; reasonableness only for the discretionary Cases; the unwritten debt as a game simplification, not law). B.8's matching "a county court hears only a debt with a record" marked the same way.
- The boot: walking away is now answered by the world (heard, freed, the hold ends), not refused.

Table of settlements (E = edit number in part 2):

| Review | Point | Settlement |
|---|---|---|
| P1 MF1 | 2.4.1 kept silence against B.8 | E1 (2.4.1 follows B.8), E36 (DEPTH-AUDIT 2b.6 row), E30 (TESTS R9.10) |
| P1 MF2 | obligation fields and states against B.8 | E5 (2.7.10), E6 (2.7.11), E20 (6.2.3), E11 (2.10.5), E28, E29 (B.8 lines), E37 (DEPTH-AUDIT 2b.18 row) |
| P1 MF3 | Frank named in 2.7.9, 2.7.12 | E3, E4 (2.7.9), E7 (2.7.12) |
| P1 MF4 | F28 written nowhere | E2 (written in 2.4.1), E1 (rule 1 pointer), E17 (3.6.6), E26 (G26), E27 (B.8), E30 (TESTS), E41 (DEPTH-AUDIT) |
| P1 MF5 | 3.6.6 cites R10 | E17 |
| P1 MF6 | DEPTH-AUDIT drill paragraph | already settled (skipped as told); N1's evidence cell still quoted the raw 3: E33 |
| P1 SF1 | time basis of the scores | E31 |
| P1 SF2 | drill's lower readings not merged, unstated | already settled: section 1's paragraph now says the drill is a second reading, not a replacement |
| P1 SF3 | worked example header and lesson | E34, E35 |
| P1 SF4 | section 2's order | already settled: section 2 now states "2b items first, then later queue items", and rank 1's row says it is struck and kept for the chapter writing |
| P1 SF5 | D2 and P4 stages | E32, E33 |
| P1 SF6 | law and Rules missing on lines | E44 (7.7), E45 (9.13.3), E8 (landing men), E9 (2.12.2/EC-07), E10 (2.17), E46 (B.3 pointer), E47 (BLUEPRINT.md play styles), E16 (3.6.6 act menu) |
| P1 SF7 | 2b.1 wording | E48 (B.0 counts), E49 (BLUEPRINT.md ruling as written), E50 (8.11.3), E38 (drop -06, -12 from the row) |
| P1 SF8 | decision 16's two meanings | E7 (2.7.12), E51 (2.7.7), E43 (DEPTH-AUDIT open point 1); also E52 (CLK-06), E53 (7.16) |
| P1 SF9 | 6.7 typing box on a late reply | E21 |
| P1 SF10 | B.3 rule 6 superseded clause | E46 |
| P1 SF11 | F23, F26, F19 in part; BH10, P12 seams | E41, E42 |
| P1 SF12 | 2b.16 row lacks B.8 | E39 |
| P1 SF13 | 2.7.12 "half that holding's money" | E7 |
| P1 SF14 | 2.17.1 district id | E15 |
| P1 SF15 | RT-17 cash rule a game rule | E54 |
| P1 SF16 | G25 status "ruled" | already settled (G25's status now reads "his ruling as the story lane stores it; the RULINGS line owed by the builder") |
| P2 MF1 | G17 latest end | E24 (G17 rule 1), E55 (NEW-STORIES N10), E40 (DEPTH-AUDIT 2b.10 row) |
| P2 MF2 | 2.10.6 second deep misread | E12, E14 (test) |
| P2 MF3 | premises and books pass against R14, B.8 | E13, E40 (DEPTH-AUDIT 2b.17 row) |
| P2 MF4 | grudge break with no sign | E11 |
| P2 MF5 | RT2-21 rule 2 and test (c) | E22, E23 |
| P2 SF1 | the boot's refused input | E19 (GV-01 line), E25 (G17 rule 2) |
| P2 SF2 | 2.8.2 s.3 and excluded tenancies | E56 |
| P2 SF3 | 2.8.2 reasonableness only for discretionary Cases | E56 |
| P2 SF4 | 2.8.2 unwritten debt not 1990 law | E56, E27 (B.8 record note) |
| P2 SF5 | RT-16 flat law | E57, E40 (DEPTH-AUDIT 2b.13 row) |
| P2 SF6 | insurer row leans on unadopted P6 | E58 |
| P2 SF7 | 2.10.5 second trigger for rivals against Frank | E11 |
| P2 SF8 | 2.10.5 security against B.8 | E11, E29 |
| P2 SF9 | "in force while every term is" | E11 |
| P2 SF10 | F38's plant half claimed adopted | E41 (narrowed; plant half named for item 4's crew and rivals pass, crew v2 R15) |
| P2 SF11 | the outsider a named person per firm | E12 in part: the outsider is a man of the firm's own and a named row per firm is owed (law 7); left to the data pass (item 3 or 4): it needs three new people rows, which this job does not make |
| P2 SF12 | decision numbers collide | E7, E51, E52, E53, E25, E43 |
| P2 SF13 | Rules lines on 6.3, 6.9, 3.5.7 | E59, E60, E18 |
| P2 SF14 | B.8's appointment due | E28, E20 |
| P2 SF15 | 6.5 first-use person two deep | E61 |
| P2 SF16 | RT2-21 rule 1's reason | E22 |
| P2 SF17 | 7.7 and the story's driving lessons, two records | left: the story lane (it outranks helper files, decision 11) decides whether the spine's lesson count is a story state on Ron or Ron's learner row; the choice touches S12 to S33's cards |
| P2 SF18 | CS-27's "two" a first value | E62 |
| P2 SF19 | 2.6.5 omits "loses her best line once" | E63 |
| P2 SF20 | R19 row after the close | E64 |

Counts: 11 must-fixes in scope (P1 1 to 5, P2 1 to 5, and the N1 cell left over from P1 6): all settled. 36 should-fixes: 31 settled by edits, 3 already settled in the files as they stand (P1 SF2, SF4, SF16), 1 settled in part (P2 SF11, the data rows left to the data pass), 1 left (P2 SF17, story lane).

Not settled here and not in the reviews' must-fix lists: 3.6.1's standard and four 24 Nov changelog lines also cite "R10" in the sense of the rulings list's label; left as they are, since BLUEPRINT.md defines the label.

## 2. Edits

E1. 2.4.1 rule (1) pointer and rule (2), kept silence (P1 MF1, MF4).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Any answer is the disclosure rule (F28); anyone asked who holds nothing names someone who might (R09).
<<<NEW>>>
Any answer is the disclosure rule (the next line, paper chaos F28); anyone asked who holds nothing names someone who might (R09).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and a "kept silence" obligation is written on the ledger of obligations (law 4, G04; its record is 2b.18).
<<<NEW>>>
and, where something was given or promised for the keeping, a "kept silence" obligation is written (law 4, G04; FOUNDATION B.8); a keep agreed with nothing given stays the telling's term on the holding (B.5), weighed by the keep term below.
<<<END>>>

E2. The disclosure rule written once (P1 MF4).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Stage 1: the fact kinds and kept for (week one: Sheila, the tin and Ron, 2.7.2; Frank seen with Ron and the landing men); stage 2: the passing values, "thick" and usually found.
<<<NEW>>>
Stage 1: the fact kinds and kept for (week one: Sheila, the tin and Ron, 2.7.2; Frank seen with Ron and the landing men); stage 2: the passing values, "thick" and usually found.
- Depth audit (30 Nov, review fix), the disclosure rule (paper chaos F28): asked for a fact he holds, by Frank or by anyone (G10), a person tells it if his mouth and his regard for the asker (G26's one goodwill term) outweigh the fact's cost to him and his tie to its subject; a kept-silence row (FOUNDATION B.8) and a keep term (rule 2 above) add to the cost, and make keeping likelier without ever forbidding telling (F19). What he tells is what he holds, at the strength he holds it: seen said plainly, told said as "I heard". The Core decides it in both brain modes, so 2.14.1's choice changes wording, never what is told, and the written floor (3.6.6) answers by the same rule. The weights are first values to run in temper/temper_sim.py. Law 1. Rules: G01, G26, G04, G10; R01, R02; FOUNDATION B.5, B.8. Stage 1. Test: S: the same question about a deed put to a holder of high mouth and warm regard for the asker, who tells, and to one holding a kept-silence row with a tie to the deed's doer, who refuses in his own words; identical results offline and online and in both brain modes (paper chaos T15, blind chaos BT09).
<<<END>>>

E3. 2.7.9, the buyer, not Frank (P1 MF3).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a business at its usual week before any cause Frank made times a years'-purchase figure, a share and a whole priced on one basis (CHECK3-MONEY M-08), never below its trade's usual week in EC-04, so a squeezed, new or dead man's shop is never cheap (BF01); each sale to Frank on the same parade raises the next owner's asking by a set step once he hears (figures: item 4b).
<<<NEW>>>
a business at its usual week before any cause the buyer made times a years'-purchase figure, a share and a whole priced on one basis (CHECK3-MONEY M-08), never below its trade's usual week in EC-04, so a squeezed, new or dead man's shop is never cheap (BF01); each sale to one buyer on the same parade raises the next owner's asking to that buyer by a set step once he hears (figures: item 4b). The rule is the same for any buyer, Frank, a rival or Agar (law 3, G10).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
With a purchase come the business's man (unless Frank names another)
<<<NEW>>>
With a purchase come the business's man (unless the buyer names another)
<<<END>>>

E4. 2.7.9's Standard.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
no purchase discounts a business for a cause Frank made; no sale ever loses the office.
<<<NEW>>>
no purchase discounts a business for a cause its buyer made; no sale ever loses the office.
<<<END>>>

E5. 2.7.10, the nominee row in B.8's fields (P1 MF2).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Ledger of obligations (2b.18): each is an entry of kind "nominee holding": parties, Frank and the nominee; kind, nominee holding; terms, what is held for Frank and any weekly ask; due, the ask's day if any; security, none or the written side agreement; created by, the ask in talk; state, holding, asking more, refused, sold, passed to kin; held as fact by, Frank, the nominee and anyone told or who has read a side agreement.
<<<NEW>>>
- Ledger of obligations (2b.18): each is an obligation of kind "nominee holding" (FOUNDATION B.8): parties, Frank and the nominee; terms, what is held for Frank (the nominee acts on Frank's word) and any weekly ask; due, the ask's day if any, else none; security, none or the written side agreement; on_fall, passes to the nominee's heir (R14); record, the side agreement if written, else none; made_by, the ask in talk; state, open, met, missed or ended, with late for missed asks. Asking more is a new talk act, not a state; refusing Frank's word is a missed term; a sale or the nominee's death is a change of party by a stated act or a party's condition (R14), written to history. Who holds it as fact (Frank, the nominee, anyone told or who has read a side agreement) is read, never stored (B.8).
<<<END>>>

E6. 2.7.11, the loan row in B.8's fields (P1 MF2).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Ledger of obligations (2b.18): each loan is an entry of kind "loan": parties, the bank and the borrower (Frank or his nominee); kind, loan; terms, the sum, weekly repayment and term (figure: item 4b); due, each Friday; security, the named part; created by, the signing at the bank; state, running, one missed, two missed, security taken, paid off; held as fact by, the manager, his deputy, the bank's file, the borrower and whoever keeps the book.
<<<NEW>>>
- Ledger of obligations (2b.18): each loan is an obligation of kind "loan" (FOUNDATION B.8): parties, the bank (acting through its manager) and the borrower (Frank or his nominee); terms, the sum, weekly repayment and term (figure: item 4b); due, each Friday; security, the named part; on_fall, passes to the borrower's heir with its security (R14); record, the loan letter; made_by, the signing at the bank; state, open while repaid, missed at an unpaid Friday, met at the last repayment; late counts the Fridays missed in a row and the letters read it (the bank's letter at late 1, its solicitor's at late 2, the part taken at late 3, each written to history); arrears paid return it to open with late 0. Who holds it as fact (the manager, his deputy, the borrower, whoever keeps the book, anyone who reads the bank's file) is read, never stored (B.8).
<<<END>>>

E7. 2.7.12: the buyer, a first value, the decisions dated (P1 MF3, SF8, SF13; P2 SF12).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- How it works: Each holding adds weekly money by its own rule (his decision 1):
<<<NEW>>>
- How it works: Each holding adds weekly money by its own rule (his decision 1 of 28 Nov):
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a let by its rent (Frank as landlord, his decision 16). Figures: item 4b, which also checks MP-02's band against his decision 1.
<<<NEW>>>
a let by its rent (Frank as landlord, his decision 16 of 25 Nov). Figures: item 4b, which also checks MP-02's band against his decision 1 of 28 Nov.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Each is a choice of time, talk, money, or letting it go at a stated price: half that holding's money that week, then its man's regard. Never a defence set piece. When a purchase by Frank leaves a trade that had two or more sellers in the Hook with one,
<<<NEW>>>
Each is a choice of time, talk, money, or letting it go at a stated price: half that holding's money that week (a first value), then its man's regard. Never a defence set piece. When a purchase by any buyer leaves a trade that had two or more sellers in the Hook with one,
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
It is a simple fact (his decision 16): no rival eyes, crowd or walked place there;
<<<NEW>>>
It is a simple fact (his decision 16 of 28 Nov, depth follows play): no rival eyes, crowd or walked place there;
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Source: his decisions 1, 4 and 16; CHECK2-DRAFTS EV6, EV8;
<<<NEW>>>
- Source: his decisions 1, 4 and 16 of 28 Nov and decision 16 of 25 Nov (Frank as landlord); CHECK2-DRAFTS EV6, EV8;
<<<END>>>

E8. 2.9.2's landing-men line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
ended, those doors and the post are open from that day.
<<<NEW>>>
ended, those doors and the post are open from that day. Law 4. Rules: G04, R14, R17. Stage 2 (2.9.2's stage).
<<<END>>>

E9. 2.12.2's rung 4 and EC-07 line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
taking the gate's post or a door there from her is the deed.
<<<NEW>>>
taking the gate's post or a door there from her is the deed. Law 4 (law 1 for what is seen). Rules: G10, G20, G27. Stage 3.
<<<END>>>

E10. 2.17's 2b.3 line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
front matters come by 2.7.12 (one a week, plus one for each three holdings past the first; figure: item 4b).
<<<NEW>>>
front matters come by 2.7.12 (one a week, plus one for each three holdings past the first; figure: item 4b). Law 4. Rules: G04, G20, R05, R14. Stage 3.
<<<END>>>

E11. 2.10.5: the record in B.8's fields, in force wording, one rule against Frank, betrayal with signs (P1 MF2; P2 MF4, SF7, SF8, SF9).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Its terms are held in the one ledger of obligations as obligations of kind "alliance term", one per term, grouped by the talk act that made them: parties (the two heads, Frank as head of his firm); terms (what each does, which patches, posts and doors each keeps off, what each pays, any joint job, for how long); due (each term's due time and the end date); security (what each holds against the other: money down, a paper, a hook); created by (that talk act); state (in force, kept, missed, broken, lapsed); held as fact by (the two heads and whoever was present or told, Garbutt if he brokered it; anyone else only as law 1 carries it). It is in force while every term is; meanwhile the faction row between the two firms reads truce (B.2), and nothing else is stored.
<<<NEW>>>
Its terms are held in the one ledger of obligations as obligations of kind "alliance term" (FOUNDATION B.8), one per term, grouped by the talk act that made them (their made_by): parties, the two heads standing for their firms (Frank as head of his); terms, what each does, which patches, posts and doors each keeps off, what each pays, any joint job, for how long; due, each term's due time, and the end date; security, what each holds against the other (money down, a paper, a hook), and the truce rung on the faction row, which falls on a breach; record, the written paper if there is one, else none; state, open, met, missed or ended, with late for missed dues. Who holds it as fact (the two heads, whoever was present or told, Garbutt if he brokered it; anyone else only as law 1 carries it) is read, never stored (B.8). It is in force until it is broken, lapses or ends by its terms; meanwhile the faction row between the two firms reads truce (B.2), and nothing else is stored.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
Rivals use the same rule (G10, F38): two heads may ally against Frank once both stand at threat or higher on their ladders toward him, through Garbutt's meeting or a sit-down of their own, and Frank learns of it only through his own people.
<<<NEW>>>
Rivals use the same rule (G10, F38), with Frank's firm as the third firm: for a rival head, Frank's firm stands against him when his ladder toward Frank stands at threat or higher (the ladder read as his row to Frank), so two heads ally against Frank by the same test, through Garbutt's meeting or a sit-down of their own, and Frank learns of it only through his own people.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
by a grudge: any deed of one side against the other's men or property breaks it at once (the frame's rule), and so does a heavy cause newly held;
<<<NEW>>>
by a grudge: a deed by one side against the other's men or property breaks it at once for the wronged side, the deed being its own sign (the frame's rule), and so does a heavy cause newly held; a head who decides to break it himself (a better offer, Frank grown past what he can live with, a missed term he will not forgive) first shows the signs below; a man of the ally's who acts on his own grudge does a deed by his own dials, and his head answers it: he disowns it with an amends, which keeps the alliance, or stands by it, which breaks it;
<<<END>>>

E12. 2.10.6, the chair two deep from the cast; the outsider a man of the firm's own (P2 MF2, SF11 in part).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
two deep by their data (after Fewson, the oldest of Danny's men; after Stathers, the Widow takes the gate herself and her next man is Mark Billany; after Ombler, the agents' senior partner by letter). After two deaths in one chair inside two game weeks, the next holder is sent from outside the map by letter ("a man of the family is coming over from the coast", G21), arriving after two game weeks;
<<<NEW>>>
and second deep a named man of the head's own: after Fewson, the oldest of Danny's men (Fewson's data; today Wes Akers, 26); after Stathers, Mark Billany (Stathers' data names him her next man); after Ombler, Barry Coult, the oldest of Agar's men (42; a choice within the cast for the story lane to confirm). Each head's chair fallback is its own data field, two deep, apart from each man's fallback_role, which says only who does his own job while his head stands (Stathers' "the Widow takes the gate herself" is the gate, never her chair; Ombler's "the senior partner's letters come by post" is the letters, never the firm). For the three rival chairs this replaces WI-P02's generic holder. After two deaths in one chair inside two game weeks, the next holder is a man of the firm's own sent from outside the map by letter (FX3: "my brother's lad is coming over from the coast", G21; a named row per firm is owed by the data pass, law 7), a holder within the same firm and never a new crime power, arriving after two game weeks;
<<<END>>>

E13. 2.10.6, what passes (P2 MF3).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
  What passes, by rules that exist (R14: an obligation passes only by a stated act or a party's condition, a written one with its record, a spoken one only to those who heard it): a fallen head's chair takes his premises, posts, doors and book on the same terms, and each door's owner re-tests the fold rule at the new collector's first call (2.17); a beaten firm's posts and doors are unheld for two game weeks, the first side to put a man on a post holds it (RT2-09) and each door's owner decides by the fold rule whoever asks (2.17.1); its base stays its premises under the next holder unless lost (RT2-08); its book is a record (R05): whoever holds it holds its written claims, each debtor bound once he holds the change and weighing it by ties and custom, and taken in a raid it is also a counter at a sit-down (RT2-08).
<<<NEW>>>
  What passes, by rules that exist (R14: an obligation passes only by a stated act or a party's condition, a written one with its record, a spoken one only to those who heard it): the chair takes what the firm holds as a party (FOUNDATION B.8: a firm acts through its head), its protection rows, posts and the debts owed to the firm, and each door's owner re-tests the fold rule at the new collector's first call (2.17). What the fallen head held in his own name (a lease, a building) passes by R14 to his heir, by letter (G21); if that loses the firm its base, RT2-08's move follows. A beaten firm's posts and doors are unheld for two game weeks, the first side to put a man on a post holds it (RT2-09) and each door's owner decides by the fold rule whoever asks (2.17.1); its base stays its premises under the next holder unless lost (RT2-08). A book in other hands is a record of who owes what (R05; B.8: books hold, they do not decide): the debts stay owed to the firm until a stated act passes them (B.8, TESTS R9.5); its holder can press a debtor, who weighs it by ties, custom and temper as an unwritten claim, and taken in a raid it is a counter at a sit-down (RT2-08).
<<<END>>>

E14. 2.10.6's test, the two new chair cases.
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
a beaten Widow's gate unheld two weeks, contested by Danny's men and Frank's.
<<<NEW>>>
a beaten Widow's gate unheld two weeks, contested by Danny's men and Frank's; the Widow killed, then Stathers: Mark Billany takes her chair and the gate's man is whoever her firm puts there; Agar killed, then Ombler (blind chaos BK03): Barry Coult takes the chair, and Agar's lease and building go to his heir by letter while the firm's debts stay the firm's.
<<<END>>>

E15. 2.17.1's district id (P1 SF14).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
beside the district id (district 1, the Hook)
<<<NEW>>>
beside the district id (district the_hook)
<<<END>>>

E16. 3.6.6's act-menu line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
the menu is there whatever the model does.
<<<NEW>>>
the menu is there whatever the model does. Law 8. Rules: G24, G29; R01 (fallback clause), R20; RT-14; Ledger L5.4. Stage 1.
<<<END>>>

E17. 3.6.6's written floor: the 2 s citation and the disclosure rule's home (P1 MF4, MF5).
<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
late (a reply later than 2 s, R10)
<<<NEW>>>
late (a reply later than 2 s becomes a written line: RULINGS 23 Sep, as amended 24 Nov)
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
by the one disclosure rule, paper chaos F28,
<<<NEW>>>
by the one disclosure rule (2.4.1, paper chaos F28),
<<<END>>>

E18. 3.5.7's line: Rules (P2 SF13).
<<<EDIT production/lane/blueprint/BLUEPRINT-03-story.md>>>
<<<OLD>>>
No job keeps its own lateness rule. Law 5; stage 1.
<<<NEW>>>
No job keeps its own lateness rule. Law 5. Rules: G04, G23; R17 (absorbed into law 5). Stage 1.
<<<END>>>

E19. GV-01's boot line: an answer by the world, not a refusal (P2 SF1).
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
the night is spent in a locked room, never the boot, and walking away from a car with a man in its boot is answered in the holder's own words, not done.
<<<NEW>>>
the night is spent in a locked room, never the boot. The holder may walk away from the car, and the world answers: the held man is heard by the sound rules (2.2.4, WI-P09) and anyone close answers by temper, and he works himself out in a set time (first value 10 game minutes; how, from the car's data) or a hearer lets him out, and the hold ends there (G17 rule 2).
<<<END>>>

E20. 6.2.3 rule 1: the appointment row in B.8's fields (P1 MF2; P2 SF14).
<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
It writes an "appointment" obligation onto the ledger of obligations (G04; the record 2b.18 designs: parties, kind, terms, due, security, created by, state, held as fact by), its due a window of at least 2 game hours (7.11).
<<<NEW>>>
It writes an obligation of kind "appointment" onto the ledger of obligations (G04; FOUNDATION B.8): parties, the two; terms, each "be at this landmark" in the window; due, the window's end, the window at least 2 game hours (7.11); security none; record none; made_by, the agree act; state open until kept (met) or missed at the window's end. Who holds it as fact is read, never stored (B.8).
<<<END>>>

E21. 6.7: the typing box hidden only offline or spent (P1 SF9).
<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
Offline, late or spent (3.6.7, 8.6.1), the typing box is not shown, the menu stays and the written floor answers (3.6.6);
<<<NEW>>>
Offline or spent (3.6.7, 8.6.1), the typing box is not shown, the menu stays and the written floor answers (3.6.6); a reply merely late gives way to the written line for that reply only (3.6.6) and the typing box stays;
<<<END>>>

E22. RT2-21 rule 1's reason and rule 2 (P2 MF5, SF16).
<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
  1. Only the story stops: no new main beats (7.15), and Act II's fail-safe (3.1.2), the only climb on time (RT2-07), does not run, so no rival climbs after the close.
<<<NEW>>>
  1. Only the story stops: no new main beats (7.15), and Act II's fail-safe (3.1.2) does not run. Every rival's ladder is held at its rung after the close whatever the cause, sightings and deeds included (CONTRADICTIONS 4c); a deed against a rival is still held by his people and answered by his weekly pressure and Frank's verbs (G10), and moves regard and readings, never a rung.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
  2. A chair that falls vacant after the close is filled by the rules that fill it in the story: a fallen head by his lieutenant at the same rung (RT2-05, crew v2 R2.1); a beaten firm (crew v2 R2.2) falls to noticed under the role's generic holder (WI-P02) and, with no climbing after the close, stays there; its unheld posts and rackets go to the first side to put a man on them (crew v2 R2.3, RT2-09), another of the three rivals or Frank. Never an outsider who would be a fourth crime power (canon: three rival organisations). A newcomer by E2.5 is a business, not a crime power.
<<<NEW>>>
  2. A chair that falls vacant after the close is filled as 2.10.6 fills it: the named second at the same rung, then the second deep, then, after two deaths in one chair inside two game weeks, a man of the firm's own by letter (FX3), a holder within the same firm and never a new power. A beaten firm stays at noticed under its next holder, since nothing climbs after the close; a second who avenges points his pressure at the man he names, his ladder held. Its unheld posts and doors go to the first side to put a man on them (2.10.6, RT2-09), another of the three rivals or Frank. Never a fourth crime power (canon: three rival organisations); a newcomer by E2.5 is a business, not a crime power.
<<<END>>>

E23. RT2-21 test (c) (P2 MF5).
<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
(c) After each ending a chair is made vacant: it goes to the lieutenant, the generic holder, another rival or Frank, never a fourth power.
<<<NEW>>>
(c) After each ending a chair is made vacant: it goes to the named second, the second deep or the firm's own man by letter (2.10.6), and its unheld posts and doors to another rival or Frank, never a fourth power.
<<<END>>>

E24. G17 rule 1, the latest end (P2 MF1).
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
the latest end: dawn (06:00) of the next day or 12 game hours from the start, whichever comes first.
<<<NEW>>>
the latest end: the first 06:00 after the hold begins, or 12 game hours from its start, whichever comes first (a man taken at 00:30 walks out at 06:00).
<<<END>>>

E25. G17 rule 2, the boot answered by the world; decision dated (P2 SF1, SF12).
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
A car's boot carries him (decision 1) while the car is driven or the holder stands by it, never for the night; walking away from a car with a man in its boot is answered in the holder's own words, not done.
<<<NEW>>>
A car's boot carries him (his decision 1 of 25 Nov) while the car is driven or the holder stands by it, never for the night. The holder may walk away from the car, and the world answers: the held man is heard by the sound rules (2.2.4, WI-P09) and anyone close answers by temper, and he works himself out in a set time (first value 10 game minutes; how, from the car's data) or a hearer lets him out, and the hold ends there; a hold ends at its latest end in any case, so no night is spent in a boot.
<<<END>>>

E26. G26's pointer to the disclosure rule (P1 MF4).
<<<EDIT production/lane/blueprint/BLUEPRINT-12-general-rules.md>>>
<<<OLD>>>
the disclosure rule (F28) and
<<<NEW>>>
the disclosure rule (2.4.1, F28) and
<<<END>>>

E27. B.8: the disclosure rule's home; the court rule marked a simplification (P1 MF4; P2 SF4).
<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
the disclosure rule weighs the row's terms
<<<NEW>>>
the disclosure rule (BLUEPRINT-02 2.4.1, F28) weighs the row's terms
<<<END>>>

<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
a county court hears only a debt with a record
<<<NEW>>>
a county court hears only a debt with a record (the game's simplification, 2.8.2, not a statement of 1990 law)
<<<END>>>

E28. B.8's 2b.12 line: due the window's end (P2 SF14).
<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
due the agreed minute
<<<NEW>>>
due the end of the agreed window (at least 2 game hours, 6.2.3 and 7.11), where a miss is noticed
<<<END>>>

E29. B.8's 2b.17 line: security (P2 SF8).
<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
security the truce rung on B.2's faction ladder, which falls on a breach the other head holds
<<<NEW>>>
security what each holds against the other (money down, a paper, a hook) and the truce rung on B.2's faction ladder, which falls on a breach the other head holds
<<<END>>>

E30. TESTS: the disclosure rule's home in R9.6; R9.10 a keep with nothing given (P1 MF1, MF4).
<<<EDIT production/lane/blueprint/foundation/TESTS.md>>>
<<<OLD>>>
Asked by the police, she keeps quiet by the disclosure rule;
<<<NEW>>>
Asked by the police, she keeps quiet by the disclosure rule (BLUEPRINT-02 2.4.1);
<<<END>>>

<<<EDIT production/lane/blueprint/foundation/TESTS.md>>>
<<<OLD>>>
- R9.9 Across saves and versions (R23). Every row is identical after save and load at random minutes and after a data version change: terms kept as agreed.
<<<NEW>>>
- R9.9 Across saves and versions (R23). Every row is identical after save and load at random minutes and after a data version change: terms kept as agreed.
- R9.10 A keep with nothing given (2b.6). Frank asks Sheila, offering nothing, to keep the tin from Ron, and she agrees by temper: no row is written; she holds the tin kept for Frank as the telling's term (B.5), and when Ron asks her, 2.4.1's keep term and the disclosure rule weigh it. The same ask with £5 given writes a kept silence row.
<<<END>>>

E31. DEPTH-AUDIT section 1: the time basis (P1 SF1).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
- Evidence is cited as file and part.
<<<NEW>>>
- Time basis: the scores are CHECK2-DEPTH's of 28 Nov with (f) re-scored, and measure the blueprint before this job's adoptions; evidence written after adoption says so in its words ("now held", "merged into 2b.6").
- Evidence is cited as file and part.
<<<END>>>

E32. DEPTH-AUDIT section 1: D2's stage (P1 SF5).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
| D2 Theft and the goods trade | 3 | 3 | 3 | 3 | 3 | 4 (2) | 19 | run B D2; drill part 1, area 8 agrees (4, 5, 4, 4, 3); 1.6.13 stage 2 (S14) |
<<<NEW>>>
| D2 Theft and the goods trade | 3 | 3 | 3 | 3 | 3 | 4 (1) | 19 | run B D2; drill part 1, area 8 agrees (4, 5, 4, 4, 3); 1.6.13 stage 1, light (SM-01's played counter lift), full in S14, after the stage review of 30 Nov |
<<<END>>>

E33. DEPTH-AUDIT section 1: P4's stories and N1's converted score (P1 SF5, MF6's left-over cell).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
STAGES G18, CS-22 stage 2 (N09, S13) |
<<<NEW>>>
STAGES G18 stage 2 (first S10 and S13), CS-22 stage 2 (S10); N09 the fire story |
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
drill part 1, area 1 slightly lower on edges (3 on its scale: the dial's town-wide state against law 1);
<<<NEW>>>
drill part 1, area 1 lower on edges (its 3, converted 2, against 4: the dial's town-wide state against law 1) and one lower on rules and hands;
<<<END>>>

E34. DEPTH-AUDIT worked example: the date (P1 SF3).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
How deep the economy really was on 27 Nov, when his questions drilled into it (17:20 to 17:26), and where queue item 4b's planned work takes it:
<<<NEW>>>
How deep the economy was as the runs of 28 Nov scored it, already after his decisions of 28 Nov (his questions drilled into it on 27 Nov, 17:20 to 17:26), and where queue item 4b's planned work takes it:
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
| Criterion | 27 Nov, as found | Evidence then |
<<<NEW>>>
| Criterion | 28 Nov runs (after his decisions of 28 Nov) | Evidence then |
<<<END>>>

E35. DEPTH-AUDIT worked example: the lesson (P1 SF3).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
Criteria (b), (d) and (e) caught it; (f) did not.
<<<NEW>>>
Criteria (b) and (d) caught it, (e) only in part (3 as found); (f) did not.
<<<END>>>

E36. DEPTH-AUDIT section 3, 2b.6 row (P1 MF1).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
"kept for" writes a kept-silence obligation (2b.18) |
<<<NEW>>>
"kept for" writes a kept-silence obligation only where something was given or promised for the keeping (FOUNDATION B.8); a keep with nothing given stays the telling's term on the holding; the disclosure rule (F28) written in 2.4.1 (review fix, A9) |
<<<END>>>

E37. DEPTH-AUDIT section 3, 2b.18 row (P1 MF2).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
| 4 | parties, kind, terms, due, security, created by, state, held as fact by; written by R14's stated acts, missed due acts noticed by law 5; read by Open (6.2.3) |
<<<NEW>>>
| 4 | B.8's fields: obligation_id, kind, parties, terms, due, security, on_fall, record, made_by, state (open, met, missed, ended), late, history; who holds it as fact is read, never stored; written by R14's stated acts, missed due acts noticed by law 5; read by Open (6.2.3); 2.7.10, 2.7.11, 2.10.5 and 6.2.3 cite these fields (review fix, A9) |
<<<END>>>

E38. DEPTH-AUDIT section 3, 2b.1 row (P1 SF7).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
| BLUEPRINT.md, BLUEPRINT-08, -06, -07, -09, -11, -12; FOUNDATION B.6;
<<<NEW>>>
| BLUEPRINT.md, BLUEPRINT-08, -07, -09, -11; FOUNDATION B.0, B.6;
<<<END>>>

E39. DEPTH-AUDIT section 3, 2b.16 row (P1 SF12).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
new parts 2.7.9 to 2.7.12, 2.10.5, 2.10.6, 2.17.1 need STAGES rows
<<<NEW>>>
new parts 2.7.9 to 2.7.12, 2.10.5, 2.10.6, 2.17.1 and FOUNDATION B.8 (stage 1) need STAGES rows
<<<END>>>

E40. DEPTH-AUDIT section 3: 2b.10, 2b.13 and 2b.17 rows (P2 MF1, MF3, SF5).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
| 3, 1 | dawn or 12 game hours, whichever first; the boot for carrying only, the night a locked room;
<<<NEW>>>
| 3, 1 | the first 06:00 after the hold begins, or 12 game hours, whichever first; the boot for carrying only, the night a locked room, walking away from the boot answered by the world;
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
RT-16's flat taken after three Fridays kept as the agent's unlawful act under the Protection from Eviction Act 1977 |
<<<NEW>>>
RT-16's flat taken after three Fridays kept as the agent's unlawful act under s.1 of the Protection from Eviction Act 1977 (a residential occupier, whatever his tenancy); the flat's tenancy kind and start date are data; 2.8.2's legal lines trimmed to what the sources read (review fix, A9) |
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
men join or seek revenge by their dials, ground, premises and books pass by the rules);
<<<NEW>>>
men join or seek revenge by their dials; the chair two deep from the cast, then a man of the firm's own by letter; the chair takes what the firm holds as a party, what the head held in his own name goes to his heir, a taken book is a record, not a claim; betrayal always shows its signs);
<<<END>>>

E41. DEPTH-AUDIT section 3's fix list: F19, F23, F26, F28, F38 as adopted (P1 MF4, SF11; P2 SF10).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
F19 (loyalty a reading, never a flag: kept silences weighed at each asking), F22 and F25 for a held man's demand only (2b.10), F23 (letters use the act builder; an appointment called off by a carried note), F24 (a go-between carries the believed principal's menace, credit by belief, 2b.7), F26 (every hearer of a talk holds what was said, 2b.6 and 2b.17), F28 (one disclosure rule in the floor's answers),
<<<NEW>>>
F19 in part (loyalty a reading, never a flag: kept silences weighed at each asking; 2.5.2's "never about one of their own" flag stands by his ruling of 1 Oct), F22 and F25 for a held man's demand only (2b.10), F23 in part (letters use the act builder; an appointment called off by a carried note; sending a letter, by post next day or by hand and seen, is item 4's), F24 (a go-between carries the believed principal's menace, credit by belief, 2b.7), F26 in part (every hearer of a talk holds what was said, 2b.6 and 2b.17; who answers and who cuts in at a table of several is item 4's), F28 (one disclosure rule, written in 2.4.1 and used by the floor's answers, 3.6.6),
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
F38 (rivals ally, turn and take men by Frank's rules, 2b.17),
<<<NEW>>>
F38 in part (rivals ally, turn and take men by Frank's rules, 2b.17; its plant half, Frank placing his own man in a rival's crew and a plant weighing two loyalties each week, is in no part and is named for item 4's crew and rivals pass, crew v2 R15),
<<<END>>>

E42. DEPTH-AUDIT section 3: the seams named for item 4 (P1 SF11) and the review files named.
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
BF19 (with property P3.1), BF23 (divers, J9.3).
<<<NEW>>>
BF19 (with property P3.1), BF23 (divers, J9.3). Seams the review's replay found, for item 4 or 4b: notes paid into his own bank book against the wash (BH10); starting a trade of his own in premises he owns (P12); the insurers' payout that 2.17's learner row waits on (F03, P6; G07, BK05).
<<<END>>>

<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
The fresh review is production/lane/blueprint/reviews/DEPTH-AUDIT-REVIEW-2026-12.md.
<<<NEW>>>
The fresh review is production/lane/blueprint/reviews/DEPTH-AUDIT-REVIEW-PART1.md and DEPTH-AUDIT-REVIEW-PART2.md; its must-fixes and the cheap should-fixes are settled by depth/adopt/A9-review-fixes.md.
<<<END>>>

E43. DEPTH-AUDIT open point 1: decision dated (P1 SF8).
<<<EDIT production/lane/blueprint/DEPTH-AUDIT.md>>>
<<<OLD>>>
Recommended: yes, as simple facts by letter and weekly money (his decision 16, G21);
<<<NEW>>>
Recommended: yes, as simple facts by letter and weekly money (his decision 16 of 28 Nov, depth follows play; G21);
<<<END>>>

E44. 7.7's rung line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
run A's per-district rungs rejected).
<<<NEW>>>
run A's per-district rungs rejected). Law 7, with law 2. Rules: G21, R23. Stage 3.
<<<END>>>

E45. 9.13.3's stub line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-09-machinery.md>>>
<<<OLD>>>
are proved before any real second district is made.
<<<NEW>>>
are proved before any real second district is made. Law 2, with law 5. Rules: G21, R23. Stage 1.
<<<END>>>

E46. FOUNDATION B.3 rule 6 and its pointer (P1 SF6, SF10).
<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
6. A word counts for that person at 0.5. G26 says what each word opens; menace still meets nerve (it works when feared is at or above his nerve).
<<<NEW>>>
6. A word counts for that person at 0.5. G26 says what each word opens; menace meets nerve as G26 states it (menace 0.3 + 0.5 x feared in every formula; depth audit 2b.5), which supersedes "it works when feared is at or above his nerve".
<<<END>>>

<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
trusted is read only where someone relies on Frank's word.
<<<NEW>>>
trusted is read only where someone relies on Frank's word. Law 3. Rules: G26, G07. Stage 2.
<<<END>>>

E47. BLUEPRINT.md's play-styles line: law and Rules (P1 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT.md>>>
<<<OLD>>>
decides what each allows (7.17, G25).
<<<NEW>>>
decides what each allows (7.17, G25). Law 7, with law 8. Rules: G25, G26. Stage 1.
<<<END>>>

E48. FOUNDATION B.0: one wording for counts (P1 SF7).
<<<EDIT production/lane/blueprint/foundation/FOUNDATION.md>>>
<<<OLD>>>
Counts a rule uses come from the district's own row
<<<NEW>>>
Counts a rule uses come from the records of the district it runs in
<<<END>>>

E49. BLUEPRINT.md: his ruling kept as written (P1 SF7).
<<<EDIT production/lane/blueprint/BLUEPRINT.md>>>
<<<OLD>>>
his ruling of no new town-wide events then holds per district
<<<NEW>>>
his ruling stands as written: no town-wide events beyond canon's, effects stated, and none district-wide either
<<<END>>>

E50. 8.11.3: a district added after a save (P1 SF7).
<<<EDIT production/lane/blueprint/BLUEPRINT-08-technical.md>>>
<<<OLD>>>
A district added after a save loads at its starting state on the save's date: its people hold only what crossing routines, fares and letters carried;
<<<NEW>>>
A district added after a save loads at its starting state on the save's date: its people hold nothing from before the load, and learn from then on by crossing routines, fares and letters;
<<<END>>>

E51. 2.7.7: decision dated (P1 SF8).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
(property P7.1, his decision 16)
<<<NEW>>>
(property P7.1, his decision 16 of 25 Nov, Frank as landlord)
<<<END>>>

E52. CLK-06: decision dated (P2 SF12).
<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
(run A G10; his decision 16)
<<<NEW>>>
(run A G10; his decision 16 of 28 Nov, depth follows play)
<<<END>>>

E53. 7.16: decision dated (P2 SF12).
<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
None is a minigame (his decision 16)
<<<NEW>>>
None is a minigame (his decision 16 of 28 Nov, depth follows play)
<<<END>>>

E54. RT-17's cash rule: a game rule (P1 SF15).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
A robber's take is not a search and follows the robbery rule (economy v2 E1.3, first case).
<<<NEW>>>
A robber's take is not a search and follows the robbery rule (economy v2 E1.3, first case). The week's line and the receipt are a game rule chosen for play, not a 1990 power of search; no source was read for one.
<<<END>>>

E55. NEW-STORIES N10, the latest end (P2 MF1).
<<<EDIT production/lane/build-plan/NEW-STORIES.md>>>
<<<OLD>>>
(G17: dawn or 12 game hours, whichever first, depth audit 2b.10)
<<<NEW>>>
(G17: the first 06:00 after the hold begins, or 12 game hours, whichever first, depth audit 2b.10)
<<<END>>>

E56. 2.8.2: legal statements trimmed to the sources (P2 SF2, SF3, SF4).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
The court reads only what the papers show; a debt nobody wrote down is not the court's.
<<<NEW>>>
The court reads only what the papers show; a debt nobody wrote down is not taken to court in the game, a simplification by depth follows play (his decision 16 of 28 Nov), not a statement of 1990 law, which was not read for spoken debts.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
A home is taken back only by the court's order (Protection from Eviction Act 1977 s.3);
<<<NEW>>>
A home whose tenancy has ended is taken back only by the court's order (Protection from Eviction Act 1977 s.3, for a tenancy not statutorily protected; the Rent Act's s.98 for a protected one); excluded tenancies and licences, such as a lodger sharing the landlord's home (s.3A, added in 1988), were not read at source, so no rule rests on them;
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
the court orders possession only where it thinks it reasonable and the papers show a Case (rent owed, a broken term, nuisance) or another roof is offered (s.98, Schedule 15).
<<<NEW>>>
for the discretionary Cases the court orders possession only where it thinks it reasonable and the papers show a Case (rent owed, a broken term, nuisance) or another roof is offered (s.98, Schedule 15 Part I); the mandatory Cases 11 to 18 (such as a returning owner-occupier) need no reasonableness and are not modelled.
<<<END>>>

E57. RT-16's depth line, rested on s.1 (P2 SF5).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
- Depth audit (30 Nov, 2b.13): the flat above is a home, so in 1990 only a court order could take it back (Protection from Eviction Act 1977 s.3; the county court rule under 2.8.2), and three missed Fridays is far short of ground 8's 13 weeks. The ladder stands as the agent's own doing: letting the flat on the third Friday is an unlawful eviction (s.1) he risks because few on Quay Street go to law.
<<<NEW>>>
- Depth audit (30 Nov, 2b.13): the flat above is a home. Whatever its tenancy, putting a residential occupier out without a court order, or making his life a misery to make him go, was an offence in 1990 (Protection from Eviction Act 1977 s.1), so the ladder stands as the agent's own doing: letting the flat on the third Friday is an unlawful eviction he risks because few on Quay Street go to law. Which Act governs the flat is not settled: the flat and the office are on one £18 lease to Agar & Co's agent (FOUNDATION B.8's starting row), and the 1954 Act Part II covers premises occupied for a business the tenant carries on (s.23(1), STEP2-SOURCES Q2(c)), which may take in one lease of mixed premises; that reading was not confirmed at source. The tenancy's kind and start date are data on the holding, and no ground 8 comparison is made unless the data makes the flat a separate assured tenancy.
<<<END>>>

E58. 2.17's insurer row waits on item 4 (P2 SF6).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
The file is a record (R05), so E7.2's halving does not wipe it within its year. First values to run.
<<<NEW>>>
The file is a record (R05), so E7.2's halving does not wipe it within its year. First values to run. The row waits on item 4's insurers (paper chaos F03, property v2 P6), since no adopted part yet pays a claim; at their adoption a claim whose adjuster is dead or was threatened also goes to the police (blind chaos BK05).
<<<END>>>

E59. 6.3's line: Rules (P2 SF13).
<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
Law 1; stage 3 (the known flag), the map itself stage 2.
<<<NEW>>>
Law 1. Rules: G24, G32. Stage 3 (the known flag), the map itself stage 2.
<<<END>>>

E60. 6.9's line: Rules (P2 SF13).
<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
never one he has not, never a marker. Law 1; stage 3.
<<<NEW>>>
never one he has not, never a marker. Law 1. Rules: G24, G32. Stage 3.
<<<END>>>

E61. 6.5: the first-use person two deep (P2 SF15).
<<<EDIT production/lane/blueprint/BLUEPRINT-06-interface.md>>>
<<<OLD>>>
  5. Showing a verb is not teaching a skill: anyone plausible may show a verb; a skill that makes a verb better is taught only by those who trust him (7.7's depth audit line).
<<<NEW>>>
  5. Showing a verb is not teaching a skill: anyone plausible may show a verb; a skill that makes a verb better is taught only by those who trust him (7.7's depth audit line).
  6. Each row names its person two deep (law 7). The person offers only where his own temper and reading of Frank allow (G26); dead, held, in a cell or hospital, estranged from Frank or unwilling, he passes the row to the second; with neither, the hint above alone.
<<<END>>>

E62. CS-27: the figure a first value (P2 SF18).
<<<EDIT production/lane/blueprint/BLUEPRINT-01-hands.md>>>
<<<OLD>>>
a man who gains from two such deaths or disappearances is a lead
<<<NEW>>>
a man who gains from two such deaths or disappearances (two: a first value to run) is a lead
<<<END>>>

E63. 2.6.5: bought Ellis loses her best line once (P2 SF19).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
and never climbs on talk alone; it still climbs
<<<NEW>>>
and never climbs on talk alone, and she loses her best line once (2.6.8); it still climbs
<<<END>>>

E64. 2.10.6's R19 row (P2 SF20).
<<<EDIT production/lane/blueprint/BLUEPRINT-02-town.md>>>
<<<OLD>>>
way back: it climbs again)
<<<NEW>>>
way back: it climbs again, except after the close, RT2-21)
<<<END>>>

## 3. Changelog lines, status changes, paper-chaos verdicts

Changelog lines:
- 2026-11-30 depth audit review fix (A9): 2.4.1: a kept silence is written only where something was given or promised for the keeping, as FOUNDATION B.8 says; the disclosure rule (paper chaos F28) written once under law 1, with its test, and cited from 3.6.6, G26, B.8 and TESTS (source: DEPTH-AUDIT-REVIEW-PART1 must-fixes 1 and 4; PART-4-TALKER F28; RANKING.md row 2).
- 2026-11-30 depth audit review fix (A9): 2.7.10, 2.7.11, 6.2.3, 2.10.5: obligations cited in B.8's fields and states; who holds it as fact read, never stored; sale and inheritance as changes of party; B.8's appointment due is the window's end and its alliance security what each holds plus the truce rung (source: PART1 must-fix 2; PART2 should-fixes 8, 14).
- 2026-11-30 depth audit review fix (A9): 2.7.9, 2.7.12: buying rules name the buyer, never Frank (law 3, G10); "half that holding's money" a first value; decisions 1 and 16 dated (source: PART1 must-fix 3, should-fixes 8, 13).
- 2026-11-30 depth audit review fix (A9): 3.6.6: the 2 s late reply cites RULINGS 23 Sep as amended 24 Nov; 6.7 hides the typing box only offline or spent (source: PART1 must-fix 5, should-fix 9; RULINGS on wip).
- 2026-11-30 depth audit review fix (A9): G17 and N10: the latest end is the first 06:00 after the hold begins or 12 game hours, whichever first; walking away from the boot is answered by the world, the hold ending when he is out (source: PART2 must-fix 1, should-fix 1).
- 2026-11-30 depth audit review fix (A9): 2.10.6: chair fallbacks two deep from the cast (Fewson then the oldest of Danny's men; Stathers then Mark Billany; Ombler then Barry Coult), apart from fallback_role; the third holder a man of the firm's own by letter (FX3); the chair takes what the firm holds as a party, the head's own holdings go to his heir, a taken book is a record; R19 row except after the close (source: PART2 must-fixes 2, 3, should-fix 20; data/people; STORY-PLAYTHROUGHS FX3).
- 2026-11-30 depth audit review fix (A9): 2.10.5: betrayal always gives its signs, a deed being its own sign for the wronged side; one making rule with Frank's firm as the third; in force until broken, lapsed or ended (source: PART2 must-fix 4, should-fixes 7, 9).
- 2026-11-30 depth audit review fix (A9): RT2-21: a vacant chair filled as 2.10.6 fills it, never a fourth power; ladders held after the close whatever the cause (source: PART2 must-fix 5, should-fix 16; CONTRADICTIONS 4c).
- 2026-11-30 depth audit review fix (A9): 2.8.2, RT-16, B.8: legal lines trimmed to STEP2-SOURCES (s.3 and s.3A, discretionary Cases only, the unwritten debt a game simplification); RT-16 rests on s.1 with the flat's tenancy as data; RT-17's cash rule marked a game rule (source: PART2 should-fixes 2 to 5; PART1 should-fix 15; STEP2-SOURCES Q2).
- 2026-11-30 depth audit review fix (A9): laws and Rules added to the 2.9.2, 2.12.2, 2.17, 3.5.7, 3.6.6, 6.3, 6.9, 7.7, 9.13.3, BLUEPRINT.md and FOUNDATION B.3 lines; B.3 rule 6's old menace clause marked superseded; B.0's counts worded as BLUEPRINT.md's; his town-wide ruling kept as written; 8.11.3's new district holds nothing from before the load; 2.17.1's district id; 6.5's first-use person two deep; CS-27's figure and 2.6.5's best line; 2.17's insurer row waits on item 4 (source: PART1 should-fixes 6, 7, 10, 14; PART2 should-fixes 6, 13, 15, 18, 19).
- 2026-11-30 depth audit review fix (A9): DEPTH-AUDIT: time basis, D2 and P4 stages, N1's converted score, worked example's date and lesson; section 3 rows for 2b.1, 2b.6, 2b.10, 2b.13, 2b.16, 2b.17, 2b.18 corrected; F19, F23, F26, F38 marked in part, F28 written; BH10, P12 and the insurer payout named for item 4 or 4b; the review files named (source: PART1 should-fixes 1, 3, 5, 7, 11, 12; PART2 should-fix 10).

Status changes: none. Every touched part keeps its status (decided, or G17's "designed by the depth audit ... DECIDED within canon").

Paper-chaos and blind-chaos fixes:
- F28 adopted in full: written in 2.4.1 (law 1), the one disclosure rule for every answer in both brain modes; mends T15 and BT09.
- F19 adopted in part (unchanged): kept silences weighed, never a flag; 2.5.2's "one of their own" flag stands by his ruling of 1 Oct, which outranks a helper fix.
- F23, F26 adopted in part (unchanged); the rest named for item 4 in DEPTH-AUDIT.
- F38 adopted in part: its plant half is in no part and is named for item 4's crew and rivals pass (crew v2 R15); writing it here would design a new mechanic, beyond a review fix.
- BK03 (blind chaos): step 6 now handled by 2.10.6's named second deep (Barry Coult). BK05: named in 2.17's insurer row for item 4's adoption. No fix rejected.
