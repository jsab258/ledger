# The economy pass (queue item 4b)

30 November 2026, Swiss time, lane-2026-11. Brief: production/lane/queue-briefs/Q04b-economy-pass.md, with the advisor's job text of 30 Nov (his ruling of 30 Nov 16:25, advisor 413: holdings off the walked map, priced here; item 4's and the menders' open sums; item 3's licence fine). Every figure below is SOURCED (a dated page, linked), RULED (his ruling), DESIGN (a blueprint figure kept), BALANCE (set against the money run, no source claimed) or UNVERIFIED; nothing is "as far as I know". The run beside this file: pass-2026-12/economy_pass.py, its output economy_pass-output-deterministic.txt and economy_pass-output-300-seeds.txt (seeds 1000 to 1299; the 300-seed output reproduces byte for byte, sha1 cead43e2). The figures' one home: pass-2026-12/money-figures.json (80 figures), rendered as the table in section 7 by make_figures.py. Research files: pass-2026-12/research/R-A to R-E. State and resume notes: pass-2026-12/STATE.md.

## The result in short

- One reproducible model passes T1s and T2s for every building style in every one of 300 noisy runs (the lazy player fails T1s in 10 and T2s in 21 runs of 300 by his own choice, as G2 allows the hoarder; section 6), and the greed check at EC-06's own £40: squeezing the street leaves the player poorer than the fair round at weeks 3 to 7, 13 and 26 deterministically, and at week 7 in 296 of 300 noisy runs.
- A focused builder agrees his first outright buy (the tea room, whole, on a guaranteed loan) in week 6, inside Act II, deterministically and in 299 of 300 noisy runs; the keys come in week 8. The mix agrees the caff in week 10, the builder in week 12, the honest firm in week 13 (it can buy: the Exchange's conveyancing solicitor is open to anyone).
- The player gets reasonably rich: by week 26 a building player is worth £9,000 to £11,000 net of loans and takes in £900 to £1,300 a week, four to five times a 1990 manual man's £227 (SOURCED), with every front adding weekly money (his decision 1).
- His tariff of 24 Nov stays the starting board: the sources found agree with it (60p plus 80p a mile against an England and Wales mean of about 80p a mile in Nov 1991 and London's about £1.03 a mile); no keep-or-change line is needed.
- Shortfalls, plainly: no 1990 source gives a local firm's weekly take or clearance, a small business's sale price or its multiple, or rides a cab did in a week (D1's "figures from research into what a 1990 local firm cleared" cannot be met; those figures are balance figures, so marked). Whether the 1990 Loan Guarantee Scheme lent to buy a going concern, and what deposit its lenders asked, were not found; the 15% deposit is a balance figure.

## 1. What is new against the existing economy files

Against ECONOMY-DESIGN-2026-11-26 (EC-01 to EC-12), PRICES-WAGES-1990, the 300-run economy run of 24 Nov (economy_run.py), the AAA study MONEY-AND-PROGRESSION and the Money page in BLUEPRINT-06 (6.2.4):

1. The tariff: EC-01's 80p plus £1.10 a mile is replaced by his ruling of 24 Nov (60p plus 80p a mile, a quarter more at night and on Sundays) in ECONOMY-DESIGN, PRICES-WAGES and fares.json; the void test figures (a 1.5-mile ride at £2.45 and £3.06) become £1.80 and £2.25.
2. A car's week comes from the ride mix (rides a week times a £3.20 mean fare), not from the old wage's £85 to £95; the drivers' half on a dead rank stays over EC-02's £60 line.
3. Purchase is in (his decision 2): the run of 24 Nov had no purchase, no bank and no nominee; this model buys shares, whole businesses, premises, a house, the other firm and a business off the walked map, on book money and the bank (his decision 3).
4. One price basis for shares and wholes (CHECK3-MONEY M-08): a share is its fraction of the whole's price.
5. Act I's runs pay nothing (the story lane: S03, S04); the first wash is in week 2 or 3 (S19).
6. The count's limit is lowered so that it binds for night work and fronts raise it (his decision 3's growth loop, idle at the older figures: M-25).
7. EC-05's bearing line moves from 60% to a quarter of a shop's margin, and EC-05 and 2.17's fold rule run shop by shop, so a squeeze at EC-06's £40 is a squeeze for eight of nine shops (M-04).
8. Tests: T1s and T2s replace T1 and T2, which could not fail (M-02); the two unpriced wants leave the list (M-23); T3 is still not computed by any model (M-03) and is reported from the design's effort table, so marked.
9. Research: five helper files (section 2), the 1990 standard scale of fines, the pound's removal charge, the pawn limit, police pay for 1990, the loan scheme's terms and the cheque card limit sourced; the games' money claims re-checked and filled; Steam counts reached only through a third-party copy (unverified).
10. Every sum item 4 and its menders left "set by 4b" has a value (section 7); the item 3 licence fine is £200.
11. The Money page's three lines are set to his decision 5's wording (clean in the book, dirty in the tin, what she can put through this week), and MONEY-HANDS H-01 to H-09 enter BLUEPRINT-06 with M-30 to M-35 (section 8).

What stays from the older files: the two pots, the count scene, purses and boards, the fence's third and the buy-back, cars on terms, EC-04's shops' weeks (still inferred, now balance figures), Ellis's price (his ruling), the posts, the Widow's tax, the debt book, MP-02's band and GD-07's test.

## 2. Research (step 2)

Written questions, before searching (the helpers got the problem, not a theory): (a) 1990 taxi and minicab tariffs in the north, a driver's week and the firm's split; (b) office and shop rents; (c) a detective sergeant's 1990 pay; (d) the pawn limit, pawn loans, a fence's fraction, cash pay, cheque cards, tobacco duty and smuggling, how cash businesses hid takings and what the Revenue and Customs saw; (e) café, chip shop, launderette, used car prices and shop wages; (f) a small firm's weekly take and a small business's sale price; (g) the 1990 Loan Guarantee Scheme's terms, deposit, security and whether it financed a going concern, and building society multiples; (h) other games' money from the outside. Five Sonnet 5.5 helpers worked in parallel; I judged their files, and read three legal pages through a page reader myself. Every page was found by our own searches this session and read on 30 November 2026.

Results that set figures (detail and links in research/ and the table in section 7):
- Tariffs (R-A): no northern 1990 tariff was found. London from 8 Jun 1990: £1.00 minimum including a 40p hire charge, then 20p per 340.5 yards, about £1.03 a mile (HC Deb 18 May 1990, SOURCED, London only). The blueprint's dated basis (3.4.1): mean fares in Nov 1991 across England and Wales districts of £2.12 to £2.49 for 2 miles and £3.69 to £4.22 for 4 miles (ITS Leeds working paper 382), about 80p a mile and a 55p to 75p flag. A 1991 Sefton card at about 80p a mile was seen on one blog (UNVERIFIED). Minicabs had no regulated tariff (HC Deb 1 Mar 1991). Verdict: the sources agree with his 60p plus 80p a mile; the second outside reading's "flag falls ran £1.00 to £1.20" is London's minimum, which covers the first 0.58 mile, not a flag; his ruling stays without a keep-or-change line.
- A driver's week, the operator's split, a small firm's takings, office and shop rents: not found (R-A Q3, Q4; R-C Q3). The £18 rent (his ruling) and the "too low" readings of the office rent cannot be tested and stand.
- Police pay (R-A): sergeant £17,346 to £20,896 a year from Sep 1990, constable £10,866 to £18,132 (HC Deb 29 Apr 1991, SOURCED); Ellis's £800 is about two to two and a half weeks of her pay.
- Pawn (R-B): a pledge of £25 or less passed to the pawnbroker after six months in 1990 (Consumer Credit Act 1974 s.120, £15 as enacted, £25 from SI 1983/1571, £75 from 1998; SOURCED); a 1990 pawn rate was not found (2010 rates 5% to 12% a month). The second reading's "£14 pawn" is one loan on one pledge and is not a price; it stands.
- A fence's fraction in 1990 Britain: not found; the design's third (later studies) stays DESIGN.
- Cash (R-B): about 39% of wage payments in cash in 1986 (Hansard, the Wages Bill); cheque guarantee cards mostly £50, with £100 and £250 cards new (Levi and others 1991); both SOURCED.
- Tobacco (R-B): 10p on 20 cigarettes in the March 1990 Budget; with 161p in February, about £1.70 (SOURCED); smuggling, seizures and dock pilferage figures for 1990: not found.
- Laundering law (R-B): in 1990 reporting was tied to drug proceeds (Drug Trafficking Offences Act 1986; HL Deb 26 Feb 1990), so the bank manager talks only as any person may (M-31, already in 2.7.11).
- Prices and wages (R-C): manual men outside factories £227.10 and women £143.40 a week, Apr 1990 (SOURCED); the wages council catering minimum £2.33 an hour (an MP's figure); premium petrol 40.89p a litre in Oct 1989, about £1.86 a gallon. Café, chip shop, launderette and used-car prices: not found.
- Loans (R-D): 70% guaranteed, 2.5% premium, £100,000 maximum from Apr 1989, two to seven years, retail inside (Hansard, SOURCED); the average guaranteed loan £31,000 in 1989-90 and £25,000 in 1990-91. Not found: a going-concern purchase allowed or barred, the borrower's own contribution, building society multiples.
- Fines and the pound (my reading): the standard scale as at 1 Feb 1991, level 1 £50, level 2 £100, level 3 £400, level 4 £1,000, level 5 £2,000 (Criminal Justice Act 1982 s.37, amounts from SI 1984/447); a police removal £80 from 1 Jun 1990 (SI 1990/955). The private hire offence's level under the 1976 Act s.46 was not shown on the page read (UNVERIFIED).

Other games (R-E, gameplay only, from the outside; checked 30 claims of the 28 Nov file at their sources, most held, four corrected): KCD2's stolen mark lapses in one to two game weeks in a chest, its fence holds about 200 to 240 groschen and restocks "after a while", haggling is a meter with an impatience bar driven by reputation and Speech, a brand stops all trade and halves reputation gains; RDR2's honour discounts reach 50%, bounties are paid at a post office, death costs part of carried money; GTA V's businesses pay weekly and critics say money stops mattering after the first heist; GTA VI's pocket cash is capped and lost when wasted or busted, its fences pay their own rates and marked bills must be fenced (systems only, no story); Scarface's laundering cut rises with heat; The Godfather's extortion pays about 80% of a business's maximum when paid willingly; Empire of Sin's rackets cost upkeep and late money "generates itself"; Yakuza 0's real estate runs on managers. Players praise a cost that is a choice, standing that opens doors and one place to see money; they call repeated collecting, waiting for money, menus spread over screens and money that stops mattering chores. Steam: store pages came back as age gates; counts from a third-party copy only (KCD2 Very Positive, about 185,000 reviews; RDR2 Very Positive, about 865,000; Yakuza 0 Overwhelmingly Positive, about 77,000), UNVERIFIED; Empire of Sin, The Godfather, Scarface and GTA VI not found. What LEDGER takes from this is already in the rules: cash as a thing that can be lost (RT-17), fences with purses and learners (2.7.6, 2.7.13), standing bending willingness not hidden prices (2.7.5), laundering slowed by heat (2.7.3), upkeep only where it makes a choice (2.7.4), one place to see money in words (6.2.4), and holdings that keep mattering through trouble (2.7.12).

Not reached (no evidence drawn from any): northern council taxi tariffs and minutes for 1988 to 1992; any 1990 driver's weekly take or settle; NES 1990 Part D occupation tables; RPI average price tables for 1990 as text; business-for-sale adverts (British Newspaper Archive, by subscription); the DTI leaflet and the NERA and Robson Rhodes evaluations of the loan scheme; the 1990 guidance notes on money laundering; Steam's own review pages; any 1990 dock pilferage or smuggling figure.

## 3. Two clashes settled first (step 3)

The solicitor at rung 3 against EV1.1 (M-16): already settled by item 4 with the advisor's reading (2.12.2 and 2.7.9 as they stand): a conveyancing solicitor at the Exchange is open to anyone; rung 3 opens a solicitor on call of his own. The run applies it: the honest firm, held at rung 2, agrees the caff in week 13. Nothing more to change.

2.9.1's night-one cut against the lane's empty envelope (M-24): the lane wins (his decision 11). S03 ends with "an empty envelope returned", S04 has Sheila write "Mickey's account. No charge.", and canon on wip has the envelope hold a carbon, never money. So the outfit's Act I runs pay Frank nothing: 2.9.1's "Frank's cut comes back into the tin" and the economy design's £20 a run (5.6) are struck. The inherited debt book is the firm's own receivable on its own record, so collected debts go to the book (2.7.7), never the tin. The first money in the tin that no fare explains is then a round's first collection, a lift sold, a carry for pay or a front's handshake cut, which comes in week 2 at the earliest (Rita opens with rung 2) and usually week 3, where S19 stamps the first wash. S19's condition list stays as world state; "a run's cut" in it reads any later paid carry (2.9.2).

## 4. One basis, the greed check, the car week (step 4)

One basis (M-08). A business's price is a year of its owner's take, margin plus draw (EC-04's shop rows); a share is its fraction of that; a share held is credited at what was paid when the whole is bought, which is now the same as its slice. Buyer and holder are paid on one basis per pound: whole or share, Frank receives the margin times the share, because the business keeps its man, who draws the owner's wage (EV1.5). The old basis priced a share at twenty weeks of its cut, about a fifth of the whole's price per pound, which put £4,800 of false worth into the re-run's builder. Effect: a tenth share is now the small door (a tenth of the tea room £700, of the launderette £1,060); a quarter share is dear; whole businesses cost £7,000 to £16,400. Prices are not sourced (no 1990 sale price or multiple was found) and are balance figures.

The greed check (M-04). EC-05's bearing line is a quarter of a shop's margin (was 60%), so the fair £5 to £15 sits inside every shop's line and EC-06's £40 is past it for eight of nine shops (all but the pawn, which is on no round). The model runs EC-05 and 2.17 shop by shop: an owner who does not fold (about half, by 2.17's nerve line at a middling menace) refuses at once and may tell; one who folds pays, with half the excess on his board (at most a quarter over) and trade lost by 2.7.5's demand rule; a folder with a grudge refuses and tells after three squeezed weeks; six squeezed weeks in all shut a shop; a squeezed round gives Ellis a case point a week and each teller one more; each three case points is a stage, an arrest stand-in (a week's night halved and the brief's fee) and Ellis at investigating. The greedy style is the racketeer exactly except for the round's rate, so the check isolates the squeeze; worth counts Ellis's £800 once paid (both styles buy her; the squeeze only delays the greedy). Result: greedy poorer at weeks 3 to 7 (week 7: £1,932 against £2,527), 13 (£3,624 against £4,369) and 26 (£7,084 against £8,458); in 300 noisy runs the greedy is worth at least the fair round in 4 at week 5, 4 at week 7, none at week 13 and 8 at week 26. EC-06's standard holds as written; no restatement is needed.

The car week (M-15). A car's week is rides times the mean fare: 3 miles at 60p plus 80p a mile is £3.00, and with 27% of rides at the quarter more (fares.json: 12 of 80 written rides start between 22:00 and 06:00; Sundays about another 12%) the mean is £3.20. Rides a week are a balance figure (no source): 40 on a dead rank (about £128), 65 on a good rank (about £208), 12 more with the cold-store contract (about £38). The old ×0.75 tariff row is dropped (it compared a 1.5-mile ride the ruling calls untypical). 3.4.1's "about £85 to £95 a week" from the drivers is the stale wage-model figure; recomputed, the drivers' fares bring the book about £64 a car before its costs on a dead rank (half of £128), about £128 for Mickey's two cars, and Frank's own fares (about 18 rides in Act I's first two weeks, about £58) pay Friday's £18.

## 5. The eight design points (step 5)

Each point names its rule's home; the rules were written by items 2b and 4 and are kept; this pass adds the figures (section 7) and the checks.

1. Cash as a thing. Frank's pocket, a stash he chooses (G14), the firm's tin at the office and any safe the map places are things: findable, stealable, seizable (RT-17, the one search rule; 2.7.2). Bulk lines: a pocket to £300, a coat thing to £3,000, a two-hand thing to £30,000. A search holds cash past last week's book takings plus £20 against a receipt for three game days. No cap on the pocket; loss comes by acts (a mugging takes half to all by the robber's greed), never a percentage on death (GTA VI's and RDR2's flat losses are not copied). Stage 1 (S05, S06).
2. Prices from people. Every business has its own board (his decision 17), the firm's his tariff; haggling is three offers, standing moves the opening and the giving way, never a hidden discount; regard and fear bend willingness (2.7.5 (5)); demand moves at business level by the one demand rule (a fifth of trade per quarter over the starting price, a tenth per tenth against the cheapest seller, both in proportion; worked checks re-run: a ring at double keeps a fifth; a quarter over a rival keeps about three fifths). Stage 2 (S14, S20, S23).
3. Stolen goods and fences. Owners know their things (FOUNDATION B.1); a fence pays about a third of retail, a fifth less each further piece the same week, a tenth less each week the same kind arrives (2.7.6, 2.7.13); the scrap yard a fifth of a car's value; the pawn by the 1990 law (£25 small-pledge line, six months, SOURCED); buy-back seven days at plus a quarter (his ruling). Stage 2 (S14).
4. The firm's books. Fares by the ride mix; drivers' half; terms £90 and £22; rent £18; office £12; wages and the driver split; men's cuts £10 to £40 and posts £40 a week from the tin, short pay lowering loyalty (payroll as loyalty, 2.11.4); protection at £5 to £15; loans at a pound in five a week; the bank's Friday line. Growth over the weeks is the run's (section 6). Stage 1 for the firm, rent and the debt book (S02 to S06); stage 2 for terms, drivers and the round (S06, S20, S23); stage 3 for the bank (S26).
5. Dirty money and the wash. The count's one rule (2.7.3) with the lowered limit (£10 a day, 10% of drivers' fares, 25% of Frank's, each front's column times its share); heat at three quarters; Pauline at half; spending beyond the books seen and read by Ellis and the inspector (2.7.2, RT-01); Customs' debt row for weeks over, 15% of the sum over plus the same again. The limit binds for night work in weeks 1 to 6 (the racketeer's count is at its limit in four weeks), so fronts matter to a criminal firm, which is his decision 3's growth loop. Stage 1 (S06, N01); the first wash in week 2 or 3 (S19).
6. What money buys over the whole game. Act I rent, debts, coal and kindnesses; Act II cars, drivers, men, shares, a lease, a first whole business on the bank (the focused builder in week 6), Ellis's £800, a solicitor; Act III bail, briefs, repairs and loyalty (money cannot buy the books clean, MP-06); after the close more holdings, the other firm, businesses off the map, standing in the street (GD-07). T1s holds for every building style in every noisy run: there is always something worth saving for that saving can reach.
7. The town's own economy with causes. Friday purses, tick books, cheques with a £50 card (SOURCED), shops' weeks moving only for a cause the town can name (EC-04), squeezed closures (six weeks), the newcomer rule (four weeks; two for cheap premises), learners on every repeat income (2.7.13). No town-wide event is added (X-10).
8. Upkeep only where it makes a choice. Rent, terms, the drivers' half, cuts and posts, Ellis's week, a retainer, a lease, the bank's Friday, an empty holding's rate and upkeep (about a fifth of its rent); hospital costs days, never money (his rule). Nothing else is modelled (2.7.4).

Off the walked map (advisor 413): a business elsewhere in Meridian costs what its trade costs on the map, pays a cheque by letter at its usual week less its man's skim (a tenth while unwatched), takes matters by letter and no rival hits. The run's check (2.7.12): on-map wholes return £0.735 a week per £100 of price, the off-map caff £0.732, so off the map pays no more per pound and the walked town stays the better place to grow; the margin is thin and rests on the skim, so the general levers named in 2.7.12 (its man's greed, the matters' price) are where a later run would move it.

## 6. The model and its results (step 5)

economy_pass.py starts from CHECK3-MONEY's checker (money_rerun.py with switches C1 to C8, rebuilt here from its appendix and reproduced exactly, then every correction turned on) and adds sections 3 to 5. Python 3, standard library; python3 economy_pass.py prints the deterministic tables and checks; --seeds 300 adds the noisy runs (takings and night money within 15% either way, rival hits and owners' nerve drawn).

Deterministic, by style (first deal / keys, rung 3, worth at weeks 3, 7, 13, 26, income at weeks 1, 6, 26, MP-02):

| Style | Deal / keys | Rung 3 | Worth w3 / w7 / w13 / w26 | Income w1 / w6 / w26 | MP-02 |
|---|---|---|---|---|---|
| honest | 13 / 15 (caff) | never | £272 / £1,205 / £2,966 / £7,273 | £186 / £675 / £790 | 3.6 |
| racketeer | 16 / 18 (other firm) | 5 | £968 / £1,727 / £3,569 / £7,658 | £306 / £935 / £1,101 | 3.1 |
| mix | 10 / 12 (caff) | 5 | £518 / £1,668 / £3,869 / £9,155 | £186 / £760 / £953 | 4.1 |
| lazy | none | never | £79 / £152 / £217 / £456 | £143 / £143 / £143 | 1.0 |
| builder | 12 / 14 (caff) | 6 | £478 / £1,574 / £3,583 / £10,567 | £186 / £740 / £1,273 | 4.0 |
| greedy | 20 / 22 (other firm) | 5 | £743 / £1,932 / £2,824 / £6,284 | £306 / £924 / £936 | 3.0 |
| hoarder | none | never | £613 / £1,445 / £2,694 / £5,400 | £186 / £431 / £431 | 2.3 |
| focused | 6 / 8 (tea room) | 8 | £478 / £1,763 / £3,961 / £9,550 | £186 / £735 / £912 | 4.0 |

Checks (deterministic; noisy over 300 seeds):
- T1s and T2s: every style passes deterministically; in noisy runs every building style passes in all 300; the lazy player fails T1s in 10 and T2s in 21 (his clean week of about £18 straddles the lines; he chooses to do nothing, as G2 allows the hoarder), the hoarder passes.
- Greed check at £40: holds (section 4).
- A focused builder's deal inside Act II: week 6, keys week 8; 299 of 300 noisy runs agree in weeks 2 to 6 (median 6, 10th to 90th 5 to 6).
- Nobody rich by week 3: the richest worth at week 3 is £968, under the cheapest whole business's deposit (£1,050).
- Nobody broke: no book below nothing in any noisy run of any style (the bank's take-back never fires).
- The lazy player pays every Friday's rent (MP-04): his book never falls.
- MP-02: rising styles 3.0 to 4.1, inside 3 to 10.
- GD-07: a named want (the terrace's or the freehold's deposit) out of reach at week 7 for every style, in every noisy run.
- Drivers: no week in which a driver's half falls under £60.
- The count binds: for the racketeer and the greedy in weeks 1 to 6; for the building styles never (their night money is small), so for them the gate is the deposit, as M-25 found.
- Off-map holdings pay no more per pound than on-map (section 5).
- T3 (pounds an hour of Frank's hands): not computed by this model (M-03); the design's effort table gives a middle of £190 and a top (a lift to a fence) of £322, under twice the middle.

What the run does not model (stated, not hidden): the posts' and rivals' own ladders, Ellis's case beyond case points, the justice road beyond an arrest stand-in, single takes (MP-02's cap is a bot test on takes the run does not make), the nominee's own temper, the walk-out ending and anything after week 26.

## 7. The figures (step 6)

Wash columns are balance figures (M-14). Every 4b sum named in item 4's and the menders' lists has a value here. Rendered from money-figures.json:

| Figure | Value | Status | Basis and source | Parts that read it |
|---|---|---|---|---|
| The firm's starting board (fare) | 60p, then 80p a mile; a quarter more 22:00 to 06:00 and Sundays | RULED | his ruling of 24 Nov (advisor 372); the quarter more is the economy design's (DESIGN). Checked against: ITS Leeds working paper 382, mean fares Nov 1991 across England and Wales districts, 2 miles £2.12 to £2.49, 4 miles £3.69 to £4.22 (3.4.1's dated basis, about 80p a mile and a 55p to 75p flag); London from 8 Jun 1990 £1.00 minimum (40p hire charge) then 20p per 340.5 yards, about £1.03 a mile (https://api.parliament.uk/historic-hansard/written-answers/1990/may/18/london-taxi-fares, SOURCED, London only); a 1991 Sefton card at about 80p a mile (one blog, UNVERIFIED). Sources do not argue against the ruling: keep | 3.4.1, 2.15.3, EC-01 |
| Mean fare a ride | £3.20 | BALANCE | derived: 3 miles (3.4.1's 2 to 4) at the tariff, 27% of rides at the quarter more (fares.json: 12 of 80 rides start 22:00 to 06:00, plus Sundays about 12%) | EC-02, 3.4.1 |
| A car's week (takings before the half) | 40 rides on a dead rank (about £128), 65 on a good rank from rung 2 (about £208), 12 more with the cold-store contract (about £38) | BALANCE | rides a week are not sourced (no 1990 driver's week found, R-A Q3); set so a driver's half stays over EC-02's £60 line on a dead rank; replaces EC-02's £130 / £210 / £40 by the ride mix (M-15) | EC-02, 2.7.1, 3.4.1, GD-07 |
| Frank's own fares | about 18 a week in Act I's first two weeks, 9 later; the lazy player 4 or 5 | BALANCE | at least 7 in week one (RULED, 24 Nov) | 3.4.1, MP-04 |
| Fuel, cover and repairs a car a week | £46 (£26, £12, £8) | DESIGN | petrol £1.86 a gallon Oct 1989 (https://api.parliament.uk/historic-hansard/written-answers/1990/feb/13/petrol-prices, SOURCED); cover and repairs judgement | EC-02, 2.7.4 |
| A car on terms | £90 down, £22 a week for a year | DESIGN | EC-03 | EC-03 |
| A tired saloon at the lot | £600 to £1,200 | DESIGN | no 1990 used-car price reached (R-C) | 2.7.8 |
| Office and flat | £18 every Friday | RULED | his ruling (2.7.4, 6.2.4); no 1990 northern office rent found (R-A Q4), so the second reading's 'too low' cannot be tested: kept | 2.7.4, RT-16 |
| Office running | £12 a week | DESIGN | radio licence £120 a year (cab research S11) | 2.7.4 |
| A driver leaves | his half under £60 two weeks running | DESIGN | EC-02 | EC-02, 2.15.1 |
| The count's limit (the one wash rule) | £10 a day, plus 10% of the drivers' fares and 25% of Frank's own since the last count, plus each front's column times the share held | BALANCE | lowered from NUMBERS-RUN M4's 40% and 80%, at which the limit never bound after week 3 (CHECK3-MONEY M-25), so that night money needs fronts and his decision 3's growth loop works; S19's 'Thirty-five I can do' fits | 2.7.3, RT-01, 2.17, FIT-F24 |
| Each trade's wash column (share of its real takings) | launderette 40%, caff and tea room 25%, chip shop 20%, fishmonger, ironmonger and pawn 10%, grocer and newsagent 8% | BALANCE | ordered by input share (cheap inputs hide more); not supported by Arif v HMRC (M-14); called balance figures | 2.7.3, EC-04 data |
| Heat on the count | three quarters of the limit while Ellis is at investigating or later or a Customs letter is out; £10 a day only while the licence is suspended | BALANCE | 2.7.3 | 2.7.3 |
| Pauline's safe amount | half the limit | BALANCE | WI-P02 first value kept | WI-P02, 2.7.3 |
| Each payer's ceiling (2.7.7) | fares as driven; a front's cut at its share of the usual week; rent at the premises' market rent (a shop unit £25 to £35, a flat £25); a sale at the price book; a nominee at his means band's weekly money times 52 | BALANCE | 2.7.7 names each payer; the bands are data (people) | 2.7.7 |
| Customs' debt row for weeks over | 15% of the sum put through over the limit, plus a penalty of the same again | BALANCE | VAT at 15% in 1990 (prices file s.6, SOURCED earlier); the penalty is a game rule (1990 assessment powers not read) | 2.7.3 |
| The search's cash line (RT-17) | cash past last week's book takings plus £20 is held against a receipt | BALANCE | a game rule inside PACE s.54's shape (item 4) | RT-17, WI-P03 |
| Cash bulk lines | a pocket thing to £300; a coat thing to £3,000; a two-hand thing to £30,000; each further £30,000 one more | BALANCE | RT-17, things M6 | RT-17, things |
| A search with no arrest: the receipt's day | three game days | BALANCE | M1 | RT-17 |
| Cheque guarantee card | £50 on most cards; £100 and £250 cards new | SOURCED | Levi and others, 1991 report: most cards £50, £100 and £250 'recently introduced'; 36 million cards in 1990 (https://popcenter.asu.edu/sites/default/files/problems/credit_card_fraud/PDFs/Levi_etal_1991.pdf, R-B) | 2.7.5 |
| Wages paid in cash | about two in five wage payments (1986) | SOURCED | https://api.parliament.uk/historic-hansard/commons/1986/feb/11/wages-bill (39%; no 1990 figure) | 2.7.5 |
| Demand rule, the other way | a fifth of trade per quarter a board stands over its starting price, in proportion | BALANCE | 2.7.5; worked check re-run: a ring at double keeps a fifth | 2.7.5 |
| Demand rule, the sellers | a tenth of trade per tenth over or under the cheapest seller, in proportion | BALANCE | 2.7.5; worked check: a quarter over a rival keeps about three fifths | 2.7.5 |
| EC-05's bearing line | a quarter of a shop's margin (fishmonger £18, grocer £21, newsagent £24, launderette £24, caff £26, chip shop £34, ironmonger £12, tea room £11, pawn £44) | BALANCE | was 60%, under which £40 was no squeeze for seven of nine shops (M-04); a quarter leaves the fair £5 to £15 inside every shop's line | EC-05, 2.17, 2.7.5 |
| A squeezed board | half the excess over the line goes on the board, at most a quarter over | DESIGN | EC-05 | EC-05 |
| Squeezed closure | six squeezed weeks in all | BALANCE | 2.7.5 (4) | 2.7.5 |
| Protection, the fair rate | £5 to £15 a shop a week by what it bears (the run uses £10); the man keeps a quarter | DESIGN | EC-06 | EC-06, 2.17 |
| Owners who fold to a squeeze | about half at a middling menace | BALANCE | 2.17's fold rule (nerve under 0.4 + 0.3 x menace - 0.1 x grudge) on a spread of nerve | 2.17 |
| A squeezed round's case points | one a week while any shop on it is squeezed, one for each owner who tells | DESIGN | economy design 5.7; three case points to a stage (justice pass stand-in) | 2.6, 2.17 |
| Haggling | three offers at most; standing moves the opening, never a hidden discount | DESIGN | 2.7.5 (5) | 2.7.5 |
| A fence's rate | about a third of retail (0.2 jewellery to 0.4 a video recorder), a fifth less for each further piece the same week; the buyers' rate a tenth lower for each week the same kind arrives | DESIGN | CLOUD-FIGURES B3 (later studies); no 1990 British fence fraction found (R-B Q2) | 2.7.6, 2.7.13 |
| Scrap yard, a whole car | a fifth of its value | BALANCE | 2.7.6 (1) | 2.7.6 |
| Buy-back | 7 game days, price plus a quarter | RULED | his ruling of 24 Nov | 2.7.6, EC-10 |
| Pawn: small pledges | a pledge for £25 or less, unredeemed after six months, passes to the pawnbroker; larger ones are sold after notice, any surplus to the owner | SOURCED | Consumer Credit Act 1974 s.120 (£15 as enacted, £25 from SI 1983/1571, £75 from 1998: legislation.gov.uk, R-B); s.116 six months | 2.7.6, 4.3 |
| Pawn: a loan on a pledge | about a third of second-hand value at about 6% a month | UNVERIFIED | no 1990 rate found; 2010 rates 5% to 12% a month (Bristol PFRC, R-B) bracket it; the second reading's '£14 pawn' is one loan on one pledge, fine under the £25 line | 2.7.6 |
| 20 cigarettes | about £1.70 | SOURCED | 161p on 12 Feb 1990 (https://api.parliament.uk/historic-hansard/written-answers/1990/feb/14, prices file) plus 10p in the March 1990 Budget (R-B) | 2.7.8, EC-07 |
| A case of smuggled tobacco | £100 off the boat, £160 sold on (a fence's rate for packs 30% to 47% of retail) | DESIGN | EC-07; no 1990 smuggling price found (R-B Q4) | EC-07, 4.2.3 |
| A man's night cut | £10 to £40 a job | DESIGN | 2.7.8 | 2.11.4, crew |
| A man posted (retainer) | £40 a week from the tin | DESIGN | 5.8; a part-time wage beside the £227 manual week (https://api.parliament.uk/historic-hansard/written-answers/1990/nov/01/earnings, SOURCED) | crew, RT2-09 |
| The Widow's tax | £5 a car a week from five cars until a post answers it | DESIGN | lane S16, economy design 5.8 | 2.10, RT2-09 |
| The inherited debt book | £156, five names (Darren £22; Lee £15; Julie £9, Dennis Iveson £80 and Wayne Harrison £30 in goods) | DESIGN | the lane's S03 to S05 (outranks helper files, D11) | 2.8.1 |
| The outfit's runs in Act I | pay Frank nothing (the envelope holds a carbon; 'Mickey's account. No charge.') | RULED | the lane wins (his decision 11): S03, S04; canon on wip | 2.9.1, S19 |
| Shop or caff pay | about £90 to £120 a week | SOURCED | wages council catering minimum £2.33 an hour in 1990, about £91 for 39 hours (https://api.parliament.uk/historic-hansard/commons/1990/oct/22/wages-councils, an MP's figure); women's manual week £143 (Nov 1990 answer) | 2.7.5 data |
| DS Ellis | about £800, then £100 a week | RULED | his ruling of 24 Nov; about two to two and a half weeks of a sergeant's 1990 pay (£17,346 to £20,896 a year from Sep 1990: https://api.parliament.uk/historic-hansard/written-answers/1991/apr/29/police-incomes, SOURCED) | EC-11, 2.6.8 |
| A bought constable | £50 to look away once, £200 to lose a statement once | DESIGN | a constable's week £209 to £349 in 1990 (same answer) | 2.6.8 |
| The rival head's ask in the squad's week | £200 | DESIGN | LH-05; every non-lazy style holds it by week 5 in the run | LH-05 |
| Magistrates' fines by seriousness step | level 1 £50, level 2 £100, level 3 £400, level 4 £1,000, level 5 £2,000 at most; a guilty plea's fine half the cap of its level, a contested one three quarters, plus £25 costs | SOURCED | Criminal Justice Act 1982 s.37 standard scale as at 1 Feb 1991 (legislation.gov.uk point-in-time, amounts from SI 1984/447); the halves and costs are BALANCE | J-steps, 2.6 |
| The licence letter's fine (RT2-18) | £200 | BALANCE | within level 3 (£400 at most in 1990); the private hire offence's level under the 1976 Act s.46 was not confirmed at source (UNVERIFIED) | RT2-18 |
| A car in the pound | £80 to remove, then £5 a day kept | SOURCED | removal £80 from 1 Jun 1990 (SI 1990/955, legislation.gov.uk); the daily storage sum was not read (BALANCE) | things, 2.6 |
| Customs' compound and restoration | compound £100 per case of goods; car two restored next day for £150 | BALANCE | CEMA s.152 powers (docks pass); no 1990 sum read | 4.2.3, RT2-06 |
| A patch-up (the retired doctor) | £20 and the same days | DESIGN | 2.7.8; hospital costs days, never money (his rule) | 2.7.8, justice |
| A solicitor's brief on call | £50 a week; a piece of work (reading an off-map holding's books, a letter) £25 | DESIGN | prices file s.6; the piece is BALANCE | 2.12.2, 2.17.6 |
| The Fixer's settling price | £50, the second time £100, no third | BALANCE | crew pass | crew |
| A rival's paid hold renewed | a tenth dearer each renewal | BALANCE | 2.7.13 (3) | 2.7.13 |
| A base radio set replaced | £350, delivered next day | BALANCE | M4 (no 1990 dealer price read) | RT2-06 |
| A lock-up let | £3 a week | BALANCE | M6 | things |
| A loss that brings the insurer | over £200 | BALANCE | docks pass | 4.2.3, 2.17.4 |
| Theft by value for seriousness | under £50 low, £50 to £500 middle, over £500 high | BALANCE | justice pass | 2.5.2, justice |
| A business, whole | a year of its owner's take (margin plus draw): tea room £7,000, ironmonger £8,200, fishmonger £9,900, launderette £10,600, grocer £10,700, newsagent £10,800, caff £11,700, chip shop £13,800, pawn £16,400 | BALANCE | no 1990 sale price or multiple found (R-C Q4); UCB v Pinder's net profit x 7 for a restaurant was found too high (CHECK3 M-10) | 2.7.9, EC-04 data |
| A share | its fraction of the whole's price (one basis, M-08); credited at what was paid | BALANCE | replaces P2's twenty weeks of cut | 2.7.9, 2.17 |
| Each sale to one buyer in a district | raises the next owner's asking a tenth | BALANCE | EV1.2 | 2.7.9 |
| From an agreed price to the keys | two game weeks | BALANCE | EV1.1 | 2.7.9 |
| Notes offered: the law dial gate | 0.4 | BALANCE | 2.7.9 | 2.7.9 |
| Notes over this are a fact the inspector can ask about | £1,000 | BALANCE | property P2.4 | 2.7.9 |
| A nominee's signature in the ask rule | a lawful favour (0.1) for a share, lease or car; 0.2 for a building or a whole business | BALANCE | 1.7.2's deed table | 2.7.10 |
| A going business on a guaranteed loan | 15% down, the rest over seven years at 18.75% (base 14% plus 3, plus the guarantee's 2.5% on its 70%) | BALANCE | base 14% (https://api.parliament.uk/historic-hansard/written-answers/1990/oct/15/interest-rates); small firms 2.91% over base June 1991 (https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/1993/bank-lending-to-small-businesses.pdf); 70% guaranteed, 2.5% premium, two to seven years, max £100,000 from Apr 1989, retail and taxi inside in 1990 (Hansard, R-D, CHECK3 M-11, M-12): SOURCED; the 15% deposit and lending to buy a going concern UNVERIFIED (R-D Q2, Q3 not answered) | 2.7.11 |
| Premises on a loan | a third down, 15 years at 17% | BALANCE | lenders two thirds to three quarters on shops (CHECK3 M-10, UCB v Pinder 75% the most uninsured) | 2.7.11 |
| A house | a quarter down, 25 years at 15%, the loan at most three times a year's book income | BALANCE | building society rate 15.24% Apr 1990 (https://api.parliament.uk/historic-hansard/written_answers/1994/feb/23/mortgage-interest-rates, SOURCED); 75% advanced North 1988 (SOURCED); the multiple UNVERIFIED (R-D Q6) | 2.7.11 |
| The manager reads | the book's last eight weeks (Mickey's before Frank's); a repayment at most a third of their average clean week | BALANCE | EV3.1 | 2.7.11 |
| The bank's take-back | a letter at one missed Friday, its solicitor's at two, the part taken at three; redeemed within four game weeks for the arrears plus £25 a letter | BALANCE | 2.7.11 | 2.7.11 |
| Matters from holdings | one a week plus one for each three holdings past the first; letting one go costs half that holding's week, then its man's regard | BALANCE | 2.7.12 (the run uses £25 a matter) | 2.7.12 |
| The newcomer rule's time | four game weeks; two for premises at or under their usual rent | BALANCE | 2.7.12 | 2.7.12 |
| A holding off the walked map | the same price basis and week as its trade on the map; its man skims a tenth while unwatched; matters by letter; no rival hits | BALANCE | advisor 413 (RULED shape); the run checks it pays no more per pound of price than an on-map holding (2.7.12) | 2.7.12, 2.17.6 |
| A business started on a lease (P3.1) | £100 deposit, £25 a week, about £600 of second-hand kit; opens in a week at half its usual week, a tenth more each week | BALANCE | property P3.1 | 2.17.3 |
| Premises held empty | the business rate and upkeep as one weekly line, about a fifth of the premises' rent | BALANCE | LGFA 1988 s.45 shape (item 4) | 2.7.12 |
| Learners' steps (2.7.13) | buyers a tenth a week; a gap halves what a learner holds each four game weeks; a shop's guard step one per taking held | BALANCE | 2.7.13; from the first repeat (M-09) | 2.7.13 |
| A Hook terrace | about £20,000 | BALANCE | lower quarter of 1990 northern sales: under £20,000 were 29% of North and 22% of Yorkshire and Humberside transactions (https://api.parliament.uk/historic-hansard/written-answers/1991/may/13/housing-statistics, SOURCED) | 2.7.8, 2.7.9 |
| The empty parade unit's freehold | £13,000; a parade block with two flats £36,000 | BALANCE | about nine years' purchase of a £28 rent; North secondary shop yields 8.9% to 9.6% in 1994 to 1995 (Hillier Parker, CHECK3 M-10) | 2.7.9 |
| The other cab firm, whole | £15,000 | BALANCE | its week times a year plus cars | 2.15.3, 2.7.12 |
| Unpriced wants (M-23) | a street collection and a man to stand at each holding leave the money tests; standing bought in the street is priced in talk by the giver | BALANCE | M-23: price or drop | GD-07 |

## 8. How the player manages it (step 7)

The count scene (2.7.3, his decision 5): once a day at the counter, under a minute; Sheila counts the tin and says the safe amount in one line ("Thirty-five I can do", S19); Frank takes it, pushes it or holds back by suggested lines or his own words. Pushed, she warns, then by her temper puts it through and thinks less of him (a week over recorded) or puts through the safe amount and says why; a push never costs the safe amount. Absent, she washes the safe amount, never over and never "less a margin" (X-31 strikes it), and says so next time. Under heat she says why it is less. As fronts come in, her figure grows and she says so, from the rule's own sum.

The Money page (6.2.4) in three lines, his decision 5's wording: the book ("Book: about four hundred clean"), the tin ("Tin: about two hundred and forty, Tuesday"), and what Sheila can put through this week ("Sheila: about ninety more this week"). How the books stand for the inspector moves under the third line as her words when a week is over ("Two weeks over since October, love"), not as a line of its own. No totals, no graph, the tin always "about".

Buying by talk with a person, never a menu (2.7.9, H-03): he asks the owner at his counter ("Would you sell?"); the owner names a price in words ("Eleven thousand seven hundred, and that's the urn and the tables in"), takes three offers at most, remembers who asked; the conveyancing solicitor at the Exchange does the paper; keys in about two weeks. The bank manager (H-04, corrected by M-30 and M-31): "Eighty-five in the hundred, Mr Nowak, seven years, three over base and the Department's guarantee. Fifty-one pounds every Friday" (the caff); refused, he says when he would lend; missed Fridays bring his letter, his solicitor's, then the part he lent on, never the office or car two; he may talk of Frank as anyone may (no 1990 duty to report money that was not drug money). The deposit line (M-33, already in 6.2.4): when Frank has asked a price, Sheila says once at a count when the book would stand its deposit at the bank's usual share (15% for a going business, a third for premises, a quarter for a house). Repeated Friday lines fold into one (M-35, already in 6.2.4). H-01's launderette line becomes the rule's own sum (M-32): a whole launderette adds its column, about £168 a week; a tenth share about £17. H-08's "every Friday for ten years" reads seven.

The newcomer measure (for item 5 and stage 1's finish check, written into 6.2.4): after its first count, the newcomer bot says in its own words three things: the tin is money he cannot show, the book is money he can, and Sheila decides how much moves across in a day and pushing her costs her good opinion (H-06); by its first purchase, a fourth: anything with paper is paid from the book, through someone's name or on the bank. If the bot cannot say the first three after its first count, the pass fails at that check.

## 9. Where each piece lives in the stages (step 8, STAGES.csv)

| Piece | Stage | Card |
|---|---|---|
| The firm, rent, fares, the drivers' half, the debt book to the book | 1 | S02, S04, S05 |
| The count scene and the wash's lowered limit; the Money page's three lines | 1 | S06, N01 |
| Cash as a thing, the search's cash line and bulk | 1 (custody at 2) | S05, S11 |
| The first wash from night money | 2 (week 2 or 3) | S19 |
| Terms, the third to fifth cars, the contract | 2 | S06, S20 |
| Fences, lifts, buyers' learners, the pawn | 2 | S14 |
| Boards and demand, the round at the fair rate, the squeeze's consequences | 2 to 3 | S14, S23, S26 |
| Ellis's price and the bought constable | 2 to 3 | S24, S27 |
| Shares, purchase, the solicitor, the bank loan, nominees | 3 | S26 |
| Matters from holdings, the newcomer rule, off-map holdings | 3 | S26, S27 |
| Customs' debt row, fines, the licence fine | 3 | S33, RT2-18 |

## 10. Against his decisions

- D1 (money grows with the empire, figures from research and a re-run): every front, racket, post and car adds weekly money in the run; income at week 26 is £900 to £1,300 for building styles. Shortfall: no source for what a 1990 local firm cleared; those are balance figures.
- D2 (real 1990 prices; outright purchase; a focused builder's first buy inside Act II): prices sourced where a source exists (houses, rents, wages, petrol, cigarettes, fines, pound charges, pawn law) and balance figures elsewhere, never lowered to pass a test; the focused builder agrees in week 6. Met if a week-6 deal counts; the keys come in week 8, after Act II, as the brief foresaw.
- D3 (clean money gates paper; every front raises the wash): every paper deal is paid from the book, a nominee or the bank; the lowered limit binds for night work, so fronts raise what a criminal firm can wash.
- D4 (trouble grows with holdings): matters, rival hits, knowers, the squeeze's tellers and arrests are in the run; off-map holdings take matters by letter.
- D5 (washing easy, understood, fun): the count scene, three lines, buying by talk, the newcomer measure (section 8).
- D17 (every business its own board; his tariff the starting price): kept.

## 11. For the advisor (none blocking; recommendations marked)

1. His tariff of 24 Nov: sources agree; keep (recommended). No question for him.
2. The Money page's three lines follow the 28 Nov 18:17 wording (clean in the book, dirty in the tin, what she can put through this week); item 4 had put the books-for-the-inspector line third. Recommended as written here.
3. The office rent of £18 and his ruling stand; no 1990 northern office rent was found to test the outside reading's "too low".

## 12. Sources (all read 30 November 2026)

In research/R-A to R-E (each with its links), and read by this session's page reader:
- Criminal Justice Act 1982 Part III, standard scale, as at 1 Feb 1991: https://www.legislation.gov.uk/ukpga/1982/48/part/III/crossheading/introduction-of-standard-scale-of-fines/1991-02-01/data.pdf
- SI 1990/955, removal sum £80 from 1 Jun 1990: https://www.legislation.gov.uk/uksi/1990/955/made/data.html
- Local Government (Miscellaneous Provisions) Act 1976 s.46 (text without penalty level): https://democracy.spelthorne.gov.uk/documents/s26513/Appendix%20K%20-%20section%2046%20LGMA.pdf
Carried from the blueprint and CHECK3-MONEY (read there 29 and 30 Nov): ITS Leeds working paper 382 (3.4.1), HC Deb 15 Oct 1990 (base rate), HC Deb 23 Feb 1994 (mortgage rates), HC Deb 13 May 1991 (house sales by band), HC Deb 2 Jun 1981, 10 Feb 1992, 14 Dec 1992, 22 Mar 1996 (the loan scheme), Bank of England Quarterly Bulletin 1993 (small firm margins), Hillier Parker via Legal 500 (shop yields), UCB v Pinder (Estates Gazette), PACE 1984 ss.21, 22, 54 (item 4), SI 1990/1359 (the land register).
