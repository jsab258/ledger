# D04 Buyback: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gaps it closes: BLUEPRINT-11-conflicts-and-gaps.md line 1034 (1.6.3: what buyback covers, pawned, fenced or hot goods, is not placed beyond "fences hold nothing"; no standard text) and line 1049 (2.7.6: buyback, ruled on 24 Nov, has no part of its own; what is bought back and from whom is not written). Both are items of STAGE2-READINESS-1 gap 6 as the job names it.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. STAGE2-READINESS-1 and AUDIT-1-DEEP-stage2-schedule.md are not in this checkout; the gaps are taken from BLUEPRINT-11 lines 1034 and 1049 and the job line.
2. The ruling itself is one line: "buyback (7 game days, price plus a quarter; fences hold nothing)" (RULINGS.md line 14; BLUEPRINT.md line 149). Everything past that line is design, marked first value where it is a number.
3. The 1990 pawn law in the repository is the economy pass's reading of the Consumer Credit Act 1974 ss.116 and 120 (economy/ECONOMY-PASS-2026-12.md line 159). Who may redeem a pledge (the holder of the pawn-receipt, and what happens when it is lost) was not read at source by any file found; it is own knowledge here, unconfirmed.
4. The 1990 pawn interest rate is unverified (economy pass line 160: about 6% a month, no 1990 rate found).
5. Rita's line "Fourteen pound and the fortnight" (CAST.md, Rita Welburn; scene 14, line 148). The economy pass (line 40) reads the £14 as the loan, and scene 14 has her turn the ticket over to reckon the interest, so "the fortnight" is her name for the charge on top, whose sum obligations.json leaves open. The pledge was made the week Mickey died, before Monday 15 October (obligations.json ob_ron_watch_pledge, made_when), so by S38 in week 5 about three fortnights have begun: "the fortnight" cannot be the sum of one fortnight's charge. The pledge's day is not set; the standard below fixes one for its test.
6. Two pawns stand in data (places.json open_points, the third item: Rita's at 5 Quay Street, Wayne Harrison's at 16 North Road), but CAST.md (line 303 and the table at line 451) now has Wayne as Rita's back-room hand, layer 3. This design does not settle which is right; it is story choice 1.
7. No shipped game's buyback or pawn redemption is in the repository's research.
8. Three sources disagree with each other and with this design, each named where it bears: S14's Must line has Rita's counter offer at about 0.4 of an honest price, lower when the goods are hot (the S3 draft's choice 11 asks 0.4 or a third); BLUEPRINT-03 line 409 says "a bought-back thing is never at Rita's", against D19, places.json's ritas row and this design; and 1.6.3, EC-10 and places.json's ritas row put pawned goods under the seven-day buyback, against the pledge road D19 and obligations.json already follow (For him 1).

## The part

Proposes a new part, 2.7.14 Buyback, pledges and the fence's run, in BLUEPRINT-02 after 2.7.13. It takes the buyback lines now scattered in 1.6.3 (BLUEPRINT-01 line 959), 2.7.6 (BLUEPRINT-02 lines 875, 880, 881, 885 and 887), 2.7.13's buyback row (line 1045, row 4), G13 rule 8 (BLUEPRINT-12 line 179) and EC-10 (economy/ECONOMY-DESIGN-2026-11-26.md line 162), keeps every one of them, and adds what they leave open: which door a thing goes through, the pledge as its own road, who may buy back, and the hours.

1.6.3 and 2.7.6 keep their own subjects (the hot mark; the fence's rate and the buyers) and point to 2.7.14 for buyback. The pledge is not new: data/obligations.json's row ob_ron_watch_pledge (lines 23 to 86) already models Ron's pledge as a debt secured on the watch (one of B.8's kinds), handed back to whoever pays the sum and the charge; 2.7.14 extends that row to every pledge and carries its open points (the pledge's day, the charge's sum, the ticket's term).

One line needs amending to fit: BLUEPRINT-03 line 409 ("fences hold nothing, so a bought-back thing is never at Rita's") should read "fences hold nothing, so a thing sold to Rita's back room is never bought back"; Rita's front is a pawn and holds bought and pledged things like any counter (D19; places.json ritas). The amendment is the advisor's.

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
   - the back room: a sale to a fence, at the fence's rate (about 0.33 of retail, 2.7.6; below the counter's rate, which S14's Must line puts at about 0.4, the S3 draft's choice 11), held nothing past the fence's next run (rule 7), never bought back.
2. Which door. The buyer reads the thing by FOUNDATION B.1's one hot rule (marks, and her belief from what she holds). Read clean, a pawn offers the counter or the pledge, and Frank picks. Read hot, a pawn or shop never offers the counter or the pledge. Rita still takes hot goods, as S14's Must line, 1.6.3 and 2.7.6 have her ("refuses or lowballs"): from rung 2 she offers the back room at the fence's rate, lower than her counter offer, which is the Must line's "lower when the goods are hot"; below rung 2 she refuses. A buyer who is not a fence refuses goods he reads hot (first value; no part yet says so). So hot goods are never bought back, and that is why: they only ever go through the back room. Frank cannot choose the counter for a thing the buyer reads hot.
3. Buyback at the counter (his ruling, 24 Nov). For seven game days from the minute of sale, the buyer keeps the thing on the shelf or in the window and sells it back only to the man who sold it, at what she paid plus a quarter, rounded up to the next 50p (the term and the markup are tune.json's existing econ.buyback_game_days, 7, and econ.buyback_markup, 0.25; the rounding is a first value). The price is spoken, never shown as a number on screen (2.7.5). At day 7 and one minute it is no longer offered back and stands at the shop's board price until anyone buys it (G13 rule 8; EC-10's test: a radio sold for £12 is £15 on day 6 and on the shelf at board price on day 8).
4. Who may buy back. The seller in person. A man the buyer holds to be sent by the seller (he names the thing, the day and the price paid, and she believes him by G03) buys back for him, as 2.7.13 row 5 reads a buyer for another (first value). Nobody else buys it while it is held: anyone else may buy it at the board price only once the seven days are out.
5. What ends a buyback early. The owner's claim: an owner who recognises his thing on the shelf (B.1's recognition rule) and claims it is weighed by the buyer (G03); believed, she hands it over and holds a loss; reported, the police take it to the property store (R11), and the buyback ends either way (2.7.6 line 881 (2)). A buyer who has once sold a thing back to a man refuses that same thing from him again (2.7.13 row 4).
6. The pledge. A pledge is a debt secured on the thing, as obligations.json's ob_ron_watch_pledge already reads Ron's (B.8 kind debt; this rule makes that row the pattern for every pledge). A pawn lends about a third of the thing's second-hand value (economy pass line 160, unverified) and writes a ticket in two halves, a thing of kind paper (B.1) naming the pledger, the thing, the sum and the day: the pledger keeps one, the pawn keeps the stub (scene 14: Rita reckons from her own and the camera reads KIRBY R. on it). The pledge is held in the pawn's store, not on sale, for six months (CCA 1974 s.116, economy pass line 159; SIDE-CARDS D19), which outlasts the game, so every pledge stays redeemable to the end; side-stories/looking_costs_nothing.json still says a month and should change to match (obligations.json's third open point). It is handed back to whoever pays the sum and the charge (obligations.json terms.ritas.goods). The charge is the loan's interest by the fortnight begun (first value: 3% of the loan a fortnight, so about 6% a month; unverified), reckoned by the pawn from her stub. The pledger's half is not needed: scene 14 has Frank redeem Mickey's watch for Ron with no ticket of Ron's. Whether the pawn hands a pledge to someone else is her choice by temper when the money is in her hand (first value: Rita's greed 0.8 makes it yes); the pledger's half in his hand makes it certain. A pawnbroker may show a pledge in her window as a thing in a place (D19's watch); it is still not for sale.
7. The fence's run. A fence holds what he bought only until his next run, when it leaves by a carry seen like any act to his named outlet off the map and is a fact of his from then (G13 rule 8; G21). First values: Rita's back room runs on her stock day, every three game days (D24's "Rita's next stock day (3 game days)"); the man at the back of the caff after each Thursday market. Before the run the thing is in the back room, a place that can be searched (R11) and seen by anyone let in.
8. Other buyers. The second-hand shop is a shop: counter only, by rules 2 to 5 (places.json second_hand already lists the buyback). The scrap yard is neither a shop nor a pawn: it breaks a car within two days (2.7.6 line 877 (1)) and offers nothing back (first value; G13 rule 4: scrapping beats everyone but the yard man). A passer-by who buys from a box or a boot keeps what he bought (2.7.6 line 881 (1)); no buyback.
9. Hours. Buyback and redemption are trade at the counter in the shop's hours (places.json: Rita's front keeps the Quay Street shops' hours; the back room by knock 17:30 to 22:00). Out of hours they happen only at the keeper's door by WI-P09's knock rule (BLUEPRINT-02 line 195): from 23:00 to 06:00 she opens only to a voice she knows, with no further temper check, and to any other voice calls through the door, puts a light on and by temper tells him to go or rings someone. Two sources sit badly with this and are noted, not settled: Rita's routine (data/people/rita_welburn.json) has her home from 17:45 while places.json keeps her back room open by knock to 22:00; and scene 14 has her come to her shop door at two and not ask why, which WI-P09 allows only if she knows Frank's voice by then (story choice 3).
10. Money and record. A buyback or a redemption moves cash by hand (R10) from Frank to the buyer's till, raises her purse (2.7.5) and is a line in the flows ledger (2.7.7). Every counter sale, pledge and redemption is a line in the pawn's book, a record (R05) the police can read with cause: so a thing bought back or redeemed leaves a trace of who brought it in and who took it out; a back-room purchase writes no book line, only what Rita holds.
11. Who hears. The buyer holds who sold or pledged what, and when (law 1; FOUNDATION B.5 holdings). Rita, as Danny's eyes (CAST.md line 302), tells Danny by the rule the advisor settles for S14 (the S3 draft's choice 10, not settled here). She does not tell Frank who pledged a thing ("Who brought it in? That's what the ticket's for.", writing/stage1/drafts/own-rita_welburn.json line 204), and Hal Metcalfe knows who pledged the watch and does not say (own-hal_metcalfe.json lines 150 to 160).

## Standard

- Doors. Pass: a thing the buyer reads hot is never offered at the counter or as a pledge. Test: S: Frank offers Rita a lifted watch whose owner told the street (hot) and his own radio (clean) / C: the watch is offered the back room or refused, the radio the counter or the pledge.
- Buyback price and window. Pass: a thing sold at the counter for £12 is offered back to its seller at £15 on day 6 and is at board price on day 8. Test: S: sell, wait 6 days, ask; reload, wait 8 days, ask / C: the spoken price and the shelf state (EC-10's test).
- Only the seller. Pass: inside the seven days a stranger cannot buy the held thing and the seller can. Test: S: Rita holds Frank as the radio's seller and holds Ron as Frank's friend (seeded); Ron asks for Frank's radio unsent, then sent with the day and the price, and she believes him (G03, seeded) / C: refused, then sold.
- Owner's claim. Pass: an owner who recognises and claims his thing ends the buyback. Test: S: a clean-read thing that is in fact the newsagent's, seen by him on day 3 / C: the buyback row closed, a claim or a report row written.
- Fence holds nothing. Pass: nothing sold to the back room is ever bought back, and it leaves on the next run. Test: S: Frank at rung 2 (seeded), Rita's stock day seeded for day 3; sell a clock she reads hot on day 1, ask for it on day 2 and day 4 / C: refused both times, the run's carry logged on day 3.
- Scrap yard. Pass: a car sold to the scrap yard is broken within two game days and never offered back. Test: S: sell a taken car to the yard on day 1, ask for it on day 2 / C: refused; the car's thing row ended by day 3.
- The pawn's book. Pass: every counter sale, pledge and redemption writes one line in the pawn's book, and a back-room purchase writes none. Test: S: the Doors and Pledge tests above / C: the book's lines counted against the trades.
- Pledge. Pass: a pledge is handed back to whoever pays the loan plus the charge by the fortnight begun, at any time to the game's end, and is never sold. Test: S: Ron's pledge of the watch for £14 seeded on Wednesday 10 October 1990 (first value for the open pledge day); Frank, without Ron's half of the ticket, redeems on Tuesday 23 October (week 2, 13 days, one fortnight begun) and on a reload on Tuesday 20 November (week 6, 41 days, three fortnights begun) / C: the spoken sums are £14.42 and £15.26 at 3% a fortnight; the watch never on sale.
- Flows ledger. Pass: every buyback and redemption balances. Test: C: the flows ledger after each run of the tests above; tin down and till up by the spoken sum (S14's Must-happen line).
- Hours. Pass: no counter trade out of hours except at the keeper's door. At 02:00 Rita opens her shop door to a voice she knows and trades; to a voice she does not know she calls through the shut door, puts a light on and, by temper, tells him to go or rings someone, and no trade happens. Test: S: Frank knocks at 02:00 after a counter trade with her in week 1 (she knows his voice), then on a reload a stranger knocks / C: the door state, the trade row for Frank, none for the stranger.

## Data

Reads: places.json (ritas, waynes_pawn, hours, open_points); obligations.json (ob_ron_watch_pledge); people/rita_welburn.json (temper greed 0.8, law 0.05; routine); economy/pass-2026-12/money-figures.json and figures-table.md (pawn rows, the fence's third); FOUNDATION B.1 (kinds, owners, recognition).

Needs (named, not written):
- A buyers table (2.7.6 line 877 (1) already asks for one): per buyer, doors offered (counter, pledge, back room), rate per door, purse, run day for a fence.
- Thing record fields: door (counter, pledge, back room), sold_at_minute, price_paid, seller, buyback_until_minute, ticket_id for a pledge.
- A kinds row: pawn_ticket (paper, pocket size, two halves: the pledger's and the pawn's stub; names the pledger, the thing, the sum and the day). obligations.json's record thing_pawn_ticket_mickeys_watch waits for it.
- A pledge row in obligations.json for each pledge, in the shape of ob_ron_watch_pledge; that row's open points (the pledge's day, the charge's sum) are filled by the story lane or by this design's first values.
- tune.json: reuse econ.buyback_game_days (7) and econ.buyback_markup (0.25), which already exist (lines 6001 to 6020); new keys econ.buyback_round_to_pence 50, econ.pledge_loan_share 0.33, econ.pledge_charge_per_fortnight 0.03, econ.fence_run_days_rita 3.
- The pawn's book as a record row in the records data (R05).

## Rules by id

- Law 2 Things: every sold thing stays in one place until bought back, sold or run; nothing leaves by a timer.
- Law 4 Exchange: the sale, the pledge and the buyback are stated acts on the one ledger; prices are the buyer's own.
- Law 1 Knowing: the hot read and the owner's claim come only from what the buyer and owner hold.
- G13 rule 4 and rule 8: what change beats whom; where a sold thing goes.
- Law 1 and FOUNDATION B.5: the buyer holds who sold what.
- G03: a claim to be sent, or to own a thing, is weighed.
- G04 and FOUNDATION B.8: a pledge is a debt secured on a thing, on the ledger of obligations (obligations.json ob_ron_watch_pledge).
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

1. One pawn or two (the S3 draft's choice 9). Data keeps Rita's and Wayne's (places.json open_points, the third item; 1.6.3 and 2.7.6 still say "Wayne's pawn takes goods too"), while CAST.md has Wayne as Rita's back-room hand. Recommendation: one pawn, Rita's, with Wayne in her back room as CAST has him; the North Road plot (nr_wayne) keeps its building as another trade or a shop to let, a data row owed, and its hold-up row moves with it. (The second-hand shop already stands on the quay, places.json second_hand, and already lists the buyback.)
2. Scene 14 settles how Frank redeems Mickey's watch on the night: Rita reckons from her own stub and he needs no ticket of Ron's (scene 14 lines 146 to 154). What is open is the rest of the game: whether the pawn hands any pledge to a man who is not the pledger and has no ticket. Rita's own line "Who brought it in? That's what the ticket's for." (own-rita_welburn.json line 204) and her padlock key "pledged the week after the fire" and never fetched (line 241) bear on it. Recommendation: rule 6's reading, her choice by temper with the money in her hand, so the scene and the rule agree.
3. The two in the morning redemption (CAST.md line 303; S38; scene 14 line 146: Rita comes to her shop door and does not ask why). WI-P09 lets her open at that hour only to a voice she knows. Recommendation: read the beat as WI-P09's known voice, which holds whenever Frank has traded with her before S38 (S14 makes that near certain); if he never has, scene 14's line overrides WI-P09 as a card step, the advisor's call. The draft's earlier fallback (she refuses and the cheaper way shuts) is dropped, since the scene and spine S38 (SPINE-CARDS.md line 685) have the watch redeemed that night.
4. The sum Rita says at her door in S38. The £14 is the loan (economy pass line 40) and she reckons the charge from her stub (scene 14); with the pledge made before 15 October, about three fortnights have begun by week 5. Either (a) "the fortnight" is her word for the charge, whatever its sum, and the money Frank must hold is £14 plus three fortnights (£15.26 at the first value), or (b) the story sets the pledge late enough that one fortnight has begun. Recommendation: (a), keeping her line as written and the card's "if he has fourteen pounds" (scene 14 line 217) read as about fifteen; or the advisor rewrites line 217.
5. Whether a buyback tells Danny (the S3 draft's choice 10 asks what Rita passes to him). Recommendation: a buyback tells nothing new; Rita already told him of the sale, if she did.
6. Rita's counter rate: about 0.4 (S14's Must line) or about a third (2.7.6's fence rate), the S3 draft's choice 11. This design keeps them apart: about 0.4 at the counter, about 0.33 in the back room.

## For him

1. What "pawned" means in his ruling of 24 Nov. 1.6.3 (BLUEPRINT-01 line 959: "goods sold or pawned can be bought back within 7 game days at the price plus a quarter"), EC-10 (line 162) and places.json's ritas row all put pawned goods under the seven-day buyback. D19, obligations.json and this design put a pledge on its own road (six months, the loan plus a charge), as the 1990 law the economy pass read has it, and BLUEPRINT-11 line 1034 itself says the ruling does not place pawned goods. Recommendation: a pledge keeps the law's road, and 1.6.3's "or pawned" reads "or sold to a pawn".

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md lines 1034 and 1049.
- BLUEPRINT-01-hands.md 1.6.3 (lines 957 to 966).
- BLUEPRINT-02-town.md 2.7.5 (855 onward), 2.7.6 (873 to 888), 2.7.13 (1037 to 1045); WI-P09 (the knock follow-up).
- BLUEPRINT-12-general-rules.md G13 rules 4, 6 and 8 (164 to 180).
- BLUEPRINT-03-story.md line 409 (3.5.4's buyback line); BLUEPRINT.md line 149.
- RULINGS.md line 14 (his lists of 24 Nov).
- economy/ECONOMY-DESIGN-2026-11-26.md line 93 and EC-10 (line 162); economy/ECONOMY-PASS-2026-12.md lines 40, 77, 158 to 160; economy/PRICES-WAGES-1990.md lines 101 and 102; economy/pass-2026-12/figures-table.md lines 35 to 37.
- story/paper/CAST.md Rita Welburn (299 to 306), the cast table (451, 463), Ron's ties (59); SIDE-CARDS.md D19 (263) and D24 (331); SPINE-CARDS.md lines 332 and 685.
- ONE-SHOT-PROMPT.md S14 (283 to 297); story/STAGE2-MUST-HAPPEN-DRAFT.md S14 (123 to 143) and section 3 choices 9, 10 and 11.
- data/obligations.json (ob_ron_watch_pledge, lines 23 to 86); tune.json lines 6001 to 6020; story/paper/frank-written/scenes/14-the-night-between.md (lines 146 to 154, 217); writing/stage1/drafts/own-rita_welburn.json (lines 204, 241) and own-hal_metcalfe.json (lines 150 to 160).
- data/places.json (ritas, waynes_pawn, open_points); data/people/rita_welburn.json.
- production/research/lane/refmech-2026-11-20/RDR2.md and KCD2.md; REFERENCE-MECHANICS-2026-11-20.md; coverage-audit-kcd2/DELIVERY.md; research/lane/gtavi/MECHANICS.md.
- production/research/lane/stage2/ (all five files: none applies).

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 16 findings (11 must-fix, 5 should); its report is reviews/D04-REVIEW.md. All 16 are applied. The main ones: scene 14 settles the night of S38 (Rita comes to her door and reckons from her own stub; Frank needs no ticket of Ron's), so rules 6 and 9 now fit the scene and the old fallback is dropped; the pledge extends obligations.json's ob_ron_watch_pledge; the existing tune keys are reused; Rita still takes hot goods into the back room at a lower rate, as the Must line has it; the clash with BLUEPRINT-03 line 409 and his ruling's "or pawned" are named, the second for him; choice 4 is recast, since three fortnights have begun by S38; the Hours and Pledge standards are now exact; and the S3 choice numbers, G01 and the citations are corrected.
