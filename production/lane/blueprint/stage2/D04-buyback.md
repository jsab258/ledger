# D04 Buyback: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gaps it closes: BLUEPRINT-11-conflicts-and-gaps.md line 1034 (1.6.3: what buyback covers, pawned, fenced or hot goods, is not placed beyond "fences hold nothing"; no standard text) and line 1049 (2.7.6: buyback, ruled on 24 Nov, has no part of its own; what is bought back and from whom is not written). Both are items of STAGE2-READINESS-1 gap 6 as the job names it.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. STAGE2-READINESS-1 and AUDIT-1-DEEP-stage2-schedule.md are not in this checkout; the gaps are taken from BLUEPRINT-11 lines 1034 and 1049 and the job line.
2. The ruling itself is one line: "buyback (7 game days, price plus a quarter; fences hold nothing)" (RULINGS.md line 14; BLUEPRINT.md line 149). Everything past that line is design, marked first value where it is a number.
3. The 1990 pawn law in the repository is the economy pass's reading of the Consumer Credit Act 1974 ss.116 and 120 (economy/ECONOMY-PASS-2026-12.md line 159). Who may redeem a pledge (the holder of the pawn-receipt, and what happens when it is lost) was not read at source by any file found; it is own knowledge here, unconfirmed.
4. The 1990 pawn interest rate is unverified (economy pass line 160: about 6% a month, no 1990 rate found).
5. Rita's line "Fourteen pound and the fortnight" (CAST.md, Rita Welburn) is read here as the loan plus a fortnight's interest. That reading is a guess.
6. Two pawns stand in data (places.json open_points item 2: Rita's at 5 Quay Street, Wayne Harrison's at 16 North Road), but CAST.md (line 303 and the table at line 451) now has Wayne as Rita's back-room hand, layer 3. This design does not settle which is right; it is story choice 1.
7. No shipped game's buyback or pawn redemption is in the repository's research.

## The part

Proposes a new part, 2.7.14 Buyback, pledges and the fence's run, in BLUEPRINT-02 after 2.7.13. It takes the buyback lines now scattered in 1.6.3 (BLUEPRINT-01 line 959), 2.7.6 (BLUEPRINT-02 lines 875, 880, 881, 885 and 887), 2.7.13's buyback row (line 1045, row 4), G13 rule 8 (BLUEPRINT-12 line 179) and EC-10 (economy/ECONOMY-DESIGN-2026-11-26.md line 162), keeps every one of them, and adds what they leave open: which door a thing goes through, the pledge as its own road, who may buy back, and the hours.

1.6.3 and 2.7.6 keep their own subjects (the hot mark; the fence's rate and the buyers) and point to 2.7.14 for buyback.

Stories it serves:
- S14 Lifts and the fence (ONE-SHOT-PROMPT.md line 283; STAGE2-MUST-HAPPEN-DRAFT.md line 123): selling to Rita, walking away, a second day.
- Side card D19 Looking costs nothing (SIDE-CARDS.md line 263): Mickey's watch, pawned by Ron, redeemable for six months, shown in Rita's window.
- Side card D24 The back room (line 331): Rita's next stock day, three game days.
- Spine S38 The night between (SPINE-CARDS.md line 685): the watch redeemed that night opens a cheaper way; CAST.md line 303 has it "redeemed at two in the morning".
- S23 The week's end (ONE-SHOT line 420) reads the flows ledger, which a buyback moves.

## How it works

1. Three doors, one thing each time. Whatever Frank offers a buyer goes through exactly one of three doors, chosen by the buyer and said aloud before the price:
   - the counter: a sale to a shop or pawn, at the shop's rate, kept in place (G13 rule 8) and offered back for seven game days (rule 3);
   - the pledge: a loan on the thing at a pawn, held in the pawn's store and redeemed by the pledge rule (rule 6);
   - the back room: a sale to a fence, at the fence's rate (about 0.33 of retail, 2.7.6), held nothing past his next run (rule 7), never bought back.
2. Which door. The buyer reads the thing by FOUNDATION B.1's one hot rule (marks, and her belief from what she holds). Read clean, a pawn offers the counter or the pledge, and Frank picks. Read hot, a pawn or shop never offers the counter or the pledge: a fence (Rita from rung 2) offers the back room or refuses; any other buyer refuses (2.7.5's seller rule). So hot goods are never bought back, and that is why: they only ever go through the back room. Frank cannot choose the counter for a thing the buyer reads hot.
3. Buyback at the counter (his ruling, 24 Nov). For seven game days from the minute of sale, the buyer keeps the thing on the shelf or in the window and sells it back only to the man who sold it, at what she paid plus a quarter, rounded up to the next 50p (first value). The price is spoken, never shown as a number on screen (2.7.5). At day 7 and one minute it is no longer offered back and stands at the shop's board price until anyone buys it (G13 rule 8; EC-10's test: a radio sold for £12 is £15 on day 6 and on the shelf at board price on day 8).
4. Who may buy back. The seller in person. A man the buyer holds to be sent by the seller (he names the thing, the day and the price paid, and she believes him by G03) buys back for him, as 2.7.13 row 5 reads a buyer for another (first value). Nobody else buys it while it is held: anyone else may buy it at the board price only once the seven days are out.
5. What ends a buyback early. The owner's claim: an owner who recognises his thing on the shelf (B.1's recognition rule) and claims it is weighed by the buyer (G03); believed, she hands it over and holds a loss; reported, the police take it to the property store (R11), and the buyback ends either way (2.7.6 line 881 (2)). A buyer who has once sold a thing back to a man refuses that same thing from him again (2.7.13 row 4).
6. The pledge. A pawn lends about a third of the thing's second-hand value (economy pass line 160, unverified) and gives a ticket, a thing of kind paper (B.1) naming the thing and the sum. The pledge is held in the pawn's store, not on sale, for six months (CCA 1974 s.116, economy pass line 159), which outlasts the game, so every pledge stays redeemable to the end. It is redeemed by whoever brings the ticket and pays the loan plus interest by the fortnight begun (first value: 3% a fortnight, so about 6% a month; unverified). A pledger who has lost his ticket redeems it in person; anyone else without the ticket cannot (own knowledge of the period's practice, unconfirmed). A pawnbroker may show a pledge in her window as a thing in a place (D19's watch); it is still not for sale.
7. The fence's run. A fence holds what he bought only until his next run, when it leaves by a carry seen like any act to his named outlet off the map and is a fact of his from then (G13 rule 8; G21). First values: Rita's back room runs on her stock day, every three game days (D24's "Rita's next stock day (3 game days)"); the man at the back of the caff after each Thursday market. Before the run the thing is in the back room, a place that can be searched (R11) and seen by anyone let in.
8. Other buyers. The second-hand shop is a shop: counter only, by rules 2 to 5 (places.json second_hand already lists the buyback). The scrap yard is neither a shop nor a pawn: it breaks a car within two days (2.7.6 line 877 (1)) and offers nothing back (first value; G13 rule 4: scrapping beats everyone but the yard man). A passer-by who buys from a box or a boot keeps what he bought (2.7.6 line 881 (1)); no buyback.
9. Hours. Buyback and redemption are trade at the counter in the shop's hours (places.json: Rita's front keeps the Quay Street shops' hours; the back room by knock to 22:00). Out of hours they happen only at the keeper's door by WI-P09's knock rule (from 23:00 to 06:00 she opens only to a voice she knows), and then only if she chooses by temper (greed, regard); no right to it.
10. Money and record. A buyback or a redemption moves cash by hand (R10) from Frank to the buyer's till, rises her purse (2.7.5) and is a line in the flows ledger (2.7.7). Every counter sale, pledge and redemption is a line in the pawn's book, a record (R05) the police can read with cause: so a thing bought back or redeemed leaves a trace of who brought it in and who took it out; a back-room purchase writes no book line, only what Rita holds.
11. Who hears. The buyer holds who sold or pledged what, and when (G01). Rita, as Danny's eyes (CAST.md line 302), tells Danny by the rule the advisor settles for S14 (the S3 draft's choice 7, not settled here).

## Standard

- Doors. Pass: a thing the buyer reads hot is never offered at the counter or as a pledge. Test: S: Frank offers Rita a lifted watch whose owner told the street (hot) and his own radio (clean) / C: the watch is offered the back room or refused, the radio the counter or the pledge.
- Buyback price and window. Pass: a thing sold at the counter for £12 is offered back to its seller at £15 on day 6 and is at board price on day 8. Test: S: sell, wait 6 days, ask; reload, wait 8 days, ask / C: the spoken price and the shelf state (EC-10's test).
- Only the seller. Pass: inside the seven days a stranger cannot buy the held thing and the seller can. Test: S: Ron asks for Frank's radio unsent, then sent with the day and the price / C: refused, then sold.
- Owner's claim. Pass: an owner who recognises and claims his thing ends the buyback. Test: S: a clean-read thing that is in fact the newsagent's, seen by him on day 3 / C: the buyback row closed, a claim or a report row written.
- Fence holds nothing. Pass: nothing sold to the back room is ever bought back, and it leaves on the next run. Test: S: sell a hot clock on day 1, ask for it on day 2 and day 4 / C: refused both times, the run's carry logged on day 3.
- Pledge. Pass: a pledge is redeemed by the ticket's bearer for the loan plus interest by the fortnight begun at any time to the game's end, and is never sold. Test: S: Ron pledges the watch for £14; Frank redeems with the ticket in week 2 and week 6 on reloads / C: £14 plus one or more fortnights at the first value; the watch never on sale.
- Flows ledger. Pass: every buyback and redemption balances. Test: C: the flows ledger after each run of the tests above; tin down and till up by the spoken sum (S14's Must-happen line).
- Hours. Pass: no counter trade out of hours except at the keeper's door by her choice. Test: S: Frank knocks at 02:00 with a voice she knows and one she does not / C: WI-P09's rule decides.

## Data

Reads: places.json (ritas, waynes_pawn, hours, open_points item 2); people/rita_welburn.json (temper greed 0.8, law 0.05; routine); economy/pass-2026-12/money-figures.json and figures-table.md (pawn rows, the fence's third); FOUNDATION B.1 (kinds, owners, recognition).

Needs (named, not written):
- A buyers table (2.7.6 line 877 (1) already asks for one): per buyer, doors offered (counter, pledge, back room), rate per door, purse, run day for a fence.
- Thing record fields: door (counter, pledge, back room), sold_at_minute, price_paid, seller, buyback_until_minute, ticket_id for a pledge.
- A kinds row: pawn_ticket (paper, pocket size, names thing and sum).
- tune.json keys: buyback.days 7, buyback.markup 0.25, buyback.round_to_pence 50, pledge.loan_share 0.33, pledge.interest_per_fortnight 0.03, fence.run_days.rita 3.
- The pawn's book as a record row in the records data (R05).

## Rules by id

- Law 2 Things: every sold thing stays in one place until bought back, sold or run; nothing leaves by a timer.
- Law 4 Exchange: the sale, the pledge and the buyback are stated acts on the one ledger; prices are the buyer's own.
- Law 1 Knowing: the hot read and the owner's claim come only from what the buyer and owner hold.
- G13 rule 4 and rule 8: what change beats whom; where a sold thing goes.
- G01: the buyer holds who sold what.
- G03: a claim to be sent, or to own a thing, is weighed.
- G04: a pledge is a loan on the ledger of obligations.
- G21: the fence's outlet stays off the map.
- G27 and 2.7.13 row 4: a buyer adapts; the same thing is not bought back twice.
- R05: the pawn's book is a record.
- R10: cash moves by hand.
- R11: the property store takes a claimed thing; the back room can be searched.
- R17: a pledge's term is a due with a time.

## Reference game method

From the repository's own research only:
- Fences pay less and ask no questions: RDR2's fences buy without asking where goods came from and refuse a wanted man (production/research/lane/refmech-2026-11-20/RDR2.md lines 135 and 136); KCD2's traders offer lower prices for stolen items (KCD2.md line 117; REFERENCE-MECHANICS-2026-11-20.md M2.92 and M2.94).
- A stolen mark on goods: KCD2's stolen items carry a tag everyone can read, decaying in one to two in-game weeks (production/research/coverage-audit-kcd2/DELIVERY.md, B8). LEDGER keeps the mark without a timer (FOUNDATION B.1).
- Pawn shops as fences: GTA VI's mechanics list names "pawn shops as fences" (production/research/lane/gtavi/MECHANICS.md line 87); GTA VI is read there from first reads and trailers, not a measured shipped game.
- Buying back a thing sold, and redeeming a pledge, in any shipped game: not researched.

## From S2's research

None. None of the five files in production/research/lane/stage2/ treats pawns, fences or stolen goods.

## Story choices for the advisor

1. One pawn or two. Data keeps Rita's and Wayne's (places.json open_points item 2; 1.6.3 and 2.7.6 still say "Wayne's pawn takes goods too"), while CAST.md has Wayne as Rita's back-room hand. Recommendation: one pawn, Rita's, with Wayne in her back room as CAST has him; the North Road plot (nr_wayne) keeps its building as another trade or a shop to let, a data row owed, and its hold-up row moves with it. (The second-hand shop already stands on the quay, places.json second_hand, and already lists the buyback.)
2. How Frank redeems Mickey's watch without Ron's ticket (D19's steps name "the ticket" but not who holds it). Recommendation: Ron keeps the ticket in his coat; Frank gets it by asking Ron (he hands it over, ashamed) or finds it by Hal's word and Rita lets the nephew of the dead man redeem at her choice, by her greed 0.8 and his money in her hand.
3. The two in the morning redemption (CAST.md line 303; S38). Rule 9 puts it at her door by WI-P09. Recommendation: the beat stands as written, read as her choice: she opens because she knows his voice by then, or because he names the watch and the sum through the door; if neither holds, she redeems it at eight in the morning and the cheaper way is shut.
4. Rita's "Fourteen pound and the fortnight": the loan plus a fortnight's interest (this design) or a sum fixed by the card. Recommendation: the loan plus interest, so the line and the rule agree.
5. Whether a buyback tells Danny (the S3 draft's choice 7 asks it of sales). Recommendation: a buyback tells nothing new; Rita already told him of the sale, if she did.

## For him

None. His ruling of 24 Nov sets the term and the price; the doors, the pledge and the hours follow from his rulings on hot goods (FOUNDATION B.1, decision 16) and the 1990 pawn law the economy pass read.

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md lines 1034 and 1049.
- BLUEPRINT-01-hands.md 1.6.3 (lines 957 to 966).
- BLUEPRINT-02-town.md 2.7.5 (855 onward), 2.7.6 (873 to 888), 2.7.13 (1037 to 1045); WI-P09 (the knock follow-up).
- BLUEPRINT-12-general-rules.md G13 rules 4, 6 and 8 (164 to 180).
- BLUEPRINT-03-story.md line 409 (3.5.4's buyback line); BLUEPRINT.md line 149.
- RULINGS.md line 14 (his lists of 24 Nov).
- economy/ECONOMY-DESIGN-2026-11-26.md line 93 and EC-10 (line 162); economy/ECONOMY-PASS-2026-12.md lines 40, 77, 158 to 160; economy/PRICES-WAGES-1990.md lines 101 and 102; economy/pass-2026-12/figures-table.md lines 35 to 37.
- story/paper/CAST.md Rita Welburn (299 to 306), the cast table (451, 463), Ron's ties (59); SIDE-CARDS.md D19 (263) and D24 (331); SPINE-CARDS.md lines 332 and 685.
- ONE-SHOT-PROMPT.md S14 (283 to 297); story/STAGE2-MUST-HAPPEN-DRAFT.md S14 (123 to 143) and section 3 choices 7 and 8.
- data/places.json (ritas, waynes_pawn, open_points); data/people/rita_welburn.json.
- production/research/lane/refmech-2026-11-20/RDR2.md and KCD2.md; REFERENCE-MECHANICS-2026-11-20.md; coverage-audit-kcd2/DELIVERY.md; research/lane/gtavi/MECHANICS.md.
- production/research/lane/stage2/ (all five files: none applies).
