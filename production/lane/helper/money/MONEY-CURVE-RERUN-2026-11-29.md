# The money that grows: a re-run of the money curve (helper job 14, part 2)

29 November 2026. Self-graded: this run, its tuning and its tests are my own, and the file will be checked by a fresh session before the economy pass on Monday adopts or amends any figure. Where a check and this file disagree, the check wins. The Python is at the end, complete; run `python3 money_rerun.py`, `--seeds 300` for the noisy runs, `--baseline` for version 2 as written.

## The result in short

- With every figure EV1 to EV9 fix, and four figures they leave open tuned, a shop is reachable in weeks 8 to 10 for every style that builds (the median of 300 noisy runs: week 8 for the racketeer, the mix and the greedy, week 10 for the honest firm and the builder). The story ends in week 7. Version 2 as written gives week 21 to 23 or never.
- What moved it was the bank, not the wash. A going business bought on a guaranteed loan with a fifth down puts a £7,000 tea room or an £11,700 caff one to three weeks of clean money away. Raising the wash per front changed nothing in any of the seven styles, because after week 3 none of them has more night money than the count can already wash. CHECK2-DRAFTS' finding F-R1 (the wash limits clean money) is true in the first week or two, and for any firm whose cash beats the count's limit (about £700 to £1,000 a week at five cars); with the economy design's racket figures no style gets there.
- Version 2's tariff (60p and 80p a mile) against EC-01's (80p and £1.10) is the largest open figure in the money: at three quarters of EC-02's car takings, every shop slips three to nine weeks and no style can buy a house by week 26. The economy pass needs to settle it first.
- All three tests from CHECK2-DEPTH's after-the-close merge pass for every style in the deterministic run and in all 2,100 noisy runs: a want dearer than a week's clean income every week to 26; no idle hoard without a want offered (the hoarder holds 13 weeks of income at week 26, with offers in front of him every week); no repeatable route over twice the middle route an hour, except the squeezed round while it lasts, which EC-06 already punishes. Squeezing ends poorer than the fair round at weeks 7, 13 and 26.
- Two real 1990 facts fall out and are kept: a house let at a Hook rent does not pay its mortgage at 15% (it is a home and standing, not a yield), and dirty money cannot buy paper (the hoarder, whose cash sits in the tin, never qualifies for a bank loan on a caff).

## What the run rests on

- ECONOMY-DESIGN-2026-11-26: EC-01 to EC-12 (fare, car split £130 dead rank and £210 good rank, £46 costs, terms £90 down and £22 for 52 weeks, protection £10 a shop with a quarter to the man, tobacco £60 a case, loans a pound in five capped at £200 out, the landing's £20 runs, lifts at about £100 a week once Rita opens, Ellis £800 and £100 a week, posts £40, the brief £50), its four styles and its run's lessons (the flows audit, cash-only night pay).
- Version 2's economy draft E6.2 (the count's limit: £10 a day, 40% of the drivers' fares, 80% of Frank's own, plus each front), E6.3 (three quarters while Ellis investigates), E7 (learners), E8, E9; the property draft's P2 share at its weekly cut times 20, P3.1, P5.2, P7 (letting on).
- CHECK2-DRAFTS' EV1 (buying outright, through a solicitor; a business at its usual week times a years'-purchase figure; each sale on a parade raises the next asking a tenth), EV2 (nominees), EV3 (the bank, reading eight weeks of the book; three missed payments and it takes back what the loan bought, never the office), EV4 (a wash column per trade, times the share held, at least £60 for any share), EV5 (the count: take, push, hold back), EV6 (every holding pays and brings matters: one a week plus one for each three holdings past the first), EV7 (seen spending), EV8 (a newcomer after a buy-out), NF01 (receipts stood at what the payer could pay), NF08, NF09.
- CHECK2-DEPTH's after-the-close merge (rules run on after the ending; its three tests), G2.
- The rung table 2.12.2 (rung 3 needs five cars, a front, a round and the contract; rung 4 two fronts, two rounds, a brief, men at the three posts) and the honest firm stopping at rung 2.
- MONEY-1990-RESEARCH-2026-11-29 (part 1) where its figures replace guesses: the terrace, the going business's price, the unit's freehold, the bank terms.

## The model

Weekly, from week 1 (15 October 1990) to week 26; the story is weeks 1 to 7, the after-ending weeks 8 to 26, where only the story's beats stop (after-the-close merge rule 1).

Each week, in order: rung climbs; the cars' takings, half to the book less costs and terms; Frank's own fares; fronts (a whole front's margin to the book, a written share's cut to the book, a handshake share's cut to the tin); lets; loan repayments (a Friday line, EV3.2); trouble (EV6.3's matters at a cost each, and rival hits on holdings); night money by style to the tin; cash-only outgoings (men's cuts, posts, Ellis); Ellis's stage; the count (take, push or hold back, EV5); what could be afforded this week; what the style buys (paper only from the book, decision 3). Every week the flows balance and the tin never goes below nothing (the run stops if not; no style tripped it).

Worth is book plus tin plus each holding at the price paid for the whole, less what is still owed on loans. Cars are left out of worth.

### The seven styles

The brief asks for the economy design's seven styles; its section 7 has four. The other three are taken from the paper chaos test's temperaments where they bear on money; the talker, killer and griefer change who knows, not what is earned, and are left out.

| Style | Taken from | What it does with money |
|---|---|---|
| honest | economy design | fares, gentle debts, cars on terms, fronts bought clean, no night money after the debts; stays at rung 2 |
| racketeer | economy design | every lever: runs, tobacco, two rounds, loans, lifts; handshake shares; Ellis bought; rung 4 with posts and a brief; then the other firm, a shop, the freehold, a house |
| mix | economy design | the firm, two runs, a four-shop round, a case of tobacco, a little lending; a written share; then a shop, the freehold, a house |
| lazy | economy design (GD-07) | four or five fares a week; nothing else |
| builder | chaos test's patient player | mix's income, every clean pound into fronts: a quarter share, a half share, then each front bought whole with his share credited |
| greedy | chaos test's greedy exploiter | the racketeer with the round squeezed at £30 a shop and the count pushed half over in Act II |
| hoarder | chaos test's hoarder | mix's income; buys nothing past running costs; holds back at every count after week 2 |

## The figures tuned, and what each rests on

Only figures EV1 to EV9 leave open were tuned. Everything in EC-01 to EC-11 is as the economy design has it.

| Figure | Tuned value | Rests on |
|---|---|---|
| Wash column per trade (EV4.1) | a share of the front's real takings: launderette 40% (£168 a week), caff 25% (£188), chip shop 20% (£180), tea room 25% (£95), newsagent and grocer 8% (£152, £120); any share at least £60 (EV4.2) | how a reader tests a cash trade: Customs reconciled a chip shop's sales with its purchases of fish and potatoes and found 43% suppressed (Arif v HMRC, ECONOMY-RESEARCH); an inspector builds up spending (part 1, R4-06). Trades whose inputs are cheap per pound of sales can show more without a reader noticing. Balance figures. They changed nothing in these runs (see P2-04) and are kept so the growth loop is ready when night money grows. |
| Business loan (EV3.4) | four fifths of a going business's price, 10 years, 17% plus the guarantee's premium (18.75%) | base rate 14% (part 1, R3-01); small firms about 2.9 points over base (R3-05); the 1990 Loan Guarantee Scheme guaranteed 70% of a loan to firms short of security for 2.5% a year on the guaranteed part (R3-07). That a guaranteed loan could buy a going concern, and the fifth down, are balance figures (UNVERIFIED). |
| Premises loan (EV3.4) | two thirds of the price, 15 years, 17% | lenders on shop premises went to 66% (one society) and 75% (one bank, the most without indemnity insurance) (R2-06, R2-07, R3-08) |
| House (EV3.4) | building society, three quarters, 25 years, 15%, at most three times a year's book income | 15.24% in April 1990 (R3-02); 75% advanced in the Northern region in 1988 (R3-04); the income multiple is own knowledge, UNVERIFIED |
| Serviceability (EV3.1) | the bank lends only if the weekly repayment is at most a third of the book's clean week averaged over the last eight weeks (at least four weeks of history) | the judge in UCB v Pinder: a prudent lender looks at serviceability first and security second (R2-06). The third is a balance figure. |
| A going business's price (EV1.2) | one year of its owner's take (margin plus draw): tea room £7,000, launderette £10,600, caff £11,700, chip shop £13,800 | part 1, R2-08 (balance figure, beside a 1990 valuer's seven years of a restaurant's net profit) |
| The building (EV1.2) | the empty parade unit's freehold £13,000 (upper figure £15,200) | part 1, R2-10 and R2-11 |
| The block | a parade freehold with a shop and two flats, £36,000 | DERIVED: the unit (£13,000) plus two flats let at £25 a week (£1,300 a year) at the same years' purchase as the unit (about £11,800 each); a later want |
| The house | a Hook terrace £20,000 | part 1, R2-05 |
| The other cab firm, whole | £15,000 | balance figure: four cars on a good rank at a year of their book week plus the cars |
| Income per holding (EV6.1) | a front owned whole pays its EC-04 margin (its man draws the owner's wage); a share pays margin times share; a flat lets at £25, the unit at £28 to £30 | prices file s.3 and s.5; P2, P7 |
| Trouble per holding (EV6.3) | each matter dealt with costs £25 (a man, a repair, an afternoon's talk); each holding a 3% chance a week of a rival's hit costing £60 repair and a week's £60 | balance figures; letting a matter go costs half that holding's week, which the model never chooses |

## Results per style

The tables below are printed by `make_tables.py` from the run; nothing is copied by hand. "Clean in" is the week's net clean money (book receipts less book costs plus what was washed); "all income" is income before outgoings, one-offs left out (MP-02's measure).

#### honest

economy design: fares, gentle debts, cars on terms, fronts bought clean; no night money after the debts.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £132 | £132 | £132 | £190 | £74 / £222 | 0 |
| 2 | £0 | £178 | £178 | £136 | £375 | £50 / £370 | 0 |
| 3 | £0 | £194 | £194 | £150 | £345 | £0 / £346 | 0 |
| 4 | £0 | £372 | £372 | £268 | £530 | £0 / £494 | 0 |
| 5 | £0 | £226 | £696 | £324 | £655 | £0 / £594 | 1 |
| 6 | £0 | £445 | £915 | £319 | £678 | £0 / £654 | 3 |
| 7 | £0 | £763 | £1,233 | £317 | £708 | £0 / £654 | 3 |
| 8 | £0 | £1,080 | £1,550 | £317 | £708 | £0 / £654 | 3 |
| 10 | £0 | £1,714 | £2,184 | £317 | £708 | £0 / £654 | 3 |
| 13 | £0 | £326 | £3,136 | £317 | £708 | £0 / £654 | 4 |
| 16 | £0 | £1,383 | £4,215 | £352 | £814 | £0 / £842 | 4 |
| 20 | £0 | £2,793 | £5,655 | £352 | £814 | £0 / £842 | 4 |
| 26 | £0 | £597 | £7,841 | £375 | £814 | £0 / £842 | 3 |

Bought: week 5: written share 0.25 of the launderette £470 (book); week 6: took the empty unit's lease (£100 down, £25 a week) and let it on at £30; week 13: bought the caff (business, leasehold) £11700, paid £11700: £2340 down, £41 a week to the bank; week 25: bought the empty unit's freehold £13,000: £4333 down, £31 a week.

Tests: T1 pass; T2 pass; idle at week 26 0.7 weeks of income; MP-02 ratio 3.6; trouble £36 a week at week 26.

#### racketeer

economy design: every lever, Ellis bought, handshake shares.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £20 | £236 | £256 | £281 | £350 | £222 / £222 | 0 |
| 2 | £0 | £584 | £584 | £438 | £675 | £352 / £370 | 0 |
| 3 | £0 | £470 | £940 | £446 | £665 | £295 / £346 | 2 |
| 4 | £318 | £90 | £1,404 | £235 | £874 | £0 / £554 | 3 |
| 5 | £708 | £379 | £2,082 | £289 | £1,070 | £0 / £536 | 3 |
| 6 | £0 | £726 | £1,721 | £537 | £1,190 | £298 / £714 | 5 |
| 7 | £0 | £1,217 | £2,212 | £491 | £1,210 | £280 / £714 | 5 |
| 8 | £0 | £1,705 | £2,700 | £488 | £1,207 | £277 / £714 | 5 |
| 10 | £0 | £2,673 | £3,668 | £483 | £1,201 | £271 / £714 | 5 |
| 13 | £0 | £3,925 | £4,920 | £415 | £1,133 | £203 / £714 | 5 |
| 16 | £0 | £5,033 | £6,028 | £347 | £1,066 | £136 / £714 | 5 |
| 20 | £0 | £99 | £10,264 | £470 | £1,233 | £67 / £1,050 | 6 |
| 26 | £0 | £2,660 | £12,891 | £422 | £1,217 | £30 / £1,178 | 6 |

Bought: week 3: handshake share 0.25 of the launderette £470 (tin_or_book); week 4: handshake share 0.25 of the caff £525 (tin_or_book); week 5: a brief on call, £50 a week from the book; week 6: bought DS Ellis £800 from the tin; week 6: took the empty unit's lease and let it on; week 17: bought the other cab firm £15000: £5000 down, £41 a week; week 20: bought the caff (business, leasehold) £11700 (his 0.25 share credited), paid £8775: £1755 down, £31 a week to the bank.

Tests: T1 pass; T2 pass; idle at week 26 2.2 weeks of income; MP-02 ratio 3.4; trouble £72 a week at week 26.

#### mix

economy design: the firm, two runs, a four-shop round, a case of tobacco, a little lending.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £180 | £180 | £180 | £230 | £122 / £222 | 0 |
| 2 | £0 | £310 | £310 | £264 | £495 | £178 / £370 | 0 |
| 3 | £0 | £480 | £480 | £260 | £455 | £110 / £346 | 1 |
| 4 | £0 | £269 | £739 | £349 | £640 | £110 / £494 | 2 |
| 5 | £0 | £505 | £975 | £426 | £788 | £110 / £490 | 4 |
| 6 | £0 | £903 | £1,373 | £399 | £818 | £110 / £490 | 4 |
| 7 | £0 | £1,302 | £1,772 | £399 | £818 | £110 / £490 | 4 |
| 8 | £0 | £1,700 | £2,170 | £399 | £818 | £110 / £490 | 4 |
| 10 | £0 | £158 | £2,968 | £399 | £818 | £110 / £490 | 5 |
| 13 | £0 | £1,534 | £4,367 | £459 | £924 | £110 / £842 | 5 |
| 16 | £0 | £2,911 | £5,766 | £459 | £924 | £110 / £842 | 5 |
| 20 | £0 | £413 | £7,631 | £459 | £924 | £110 / £842 | 4 |
| 26 | £0 | £3,150 | £10,433 | £456 | £924 | £110 / £842 | 4 |

Bought: week 4: written share 0.25 of the launderette £470 (book); week 5: took the empty unit's lease and let it on; week 10: bought the caff (business, leasehold) £11700, paid £11700: £2340 down, £41 a week to the bank; week 20: bought the empty unit's freehold £13,000: £4333 down, £31 a week.

Tests: T1 pass; T2 pass; idle at week 26 3.4 weeks of income; MP-02 ratio 3.6; trouble £64 a week at week 26.

#### lazy

economy design (GD-07): four or five fares a week, nothing else.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £43 | £43 | £43 | £144 | £24 / £185 | 0 |
| 2 | £0 | £63 | £63 | £20 | £144 | £0 / £185 | 0 |
| 3 | £0 | £83 | £83 | £20 | £144 | £0 / £185 | 0 |
| 4 | £0 | £103 | £103 | £20 | £144 | £0 / £185 | 0 |
| 5 | £0 | £123 | £123 | £20 | £144 | £0 / £185 | 0 |
| 6 | £0 | £143 | £143 | £20 | £144 | £0 / £185 | 0 |
| 7 | £0 | £163 | £163 | £20 | £144 | £0 / £185 | 0 |
| 8 | £0 | £183 | £183 | £20 | £144 | £0 / £185 | 0 |
| 10 | £0 | £178 | £178 | £20 | £144 | £0 / £185 | 0 |
| 13 | £0 | £237 | £237 | £20 | £144 | £0 / £185 | 0 |
| 16 | £0 | £297 | £297 | £20 | £144 | £0 / £185 | 0 |
| 20 | £0 | £376 | £376 | £20 | £144 | £0 / £185 | 0 |
| 26 | £0 | £496 | £496 | £20 | £144 | £0 / £185 | 0 |

Bought: nothing past cars and clothes.

Tests: T1 pass; T2 pass; idle at week 26 3.4 weeks of income; MP-02 ratio 1.0; trouble £0 a week at week 26.

#### builder

chaos test's patient player: mix's income, every pound into fronts, the count taken in full.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £180 | £180 | £180 | £230 | £122 / £222 | 0 |
| 2 | £0 | £290 | £290 | £244 | £475 | £158 / £370 | 0 |
| 3 | £0 | £440 | £440 | £240 | £435 | £90 / £346 | 1 |
| 4 | £0 | £209 | £679 | £329 | £620 | £90 / £494 | 2 |
| 5 | £0 | £425 | £895 | £406 | £768 | £90 / £490 | 4 |
| 6 | £0 | £803 | £1,273 | £379 | £798 | £90 / £490 | 4 |
| 7 | £0 | £132 | £1,652 | £379 | £798 | £90 / £490 | 5 |
| 8 | £0 | £559 | £2,079 | £428 | £851 | £90 / £561 | 5 |
| 10 | £0 | £244 | £7,734 | £428 | £851 | £90 / £561 | 5 |
| 13 | £0 | £1,623 | £9,124 | £459 | £904 | £90 / £842 | 5 |
| 16 | £0 | £1,496 | £12,789 | £502 | £974 | £90 / £950 | 5 |
| 20 | £0 | £3,504 | £14,832 | £502 | £974 | £90 / £950 | 5 |
| 26 | £0 | £2,172 | £17,899 | £499 | £974 | £90 / £950 | 4 |

Bought: week 4: written share 0.25 of the launderette £470 (book); week 5: took the empty unit's lease (£100 down, £25 a week) and let it on at £30; week 7: written share 0.50 of the caff £1050 (book); week 10: bought the caff (business, leasehold) £11700 (his 0.50 share credited), paid £5850: £1170 down, £21 a week to the bank; week 14: bought the launderette (business, leasehold) £10600 (his 0.25 share credited), paid £7950: £1590 down, £28 a week to the bank; week 22: bought the empty unit's freehold £13,000: £4333 down, £31 a week.

Tests: T1 pass; T2 pass; idle at week 26 2.2 weeks of income; MP-02 ratio 3.5; trouble £64 a week at week 26.

#### greedy

chaos test's greedy exploiter: the round squeezed at £30 a shop, the count pushed.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £256 | £256 | £300 | £350 | £242 / £222 | 0 |
| 2 | £0 | £584 | £584 | £419 | £675 | £333 / £370 | 0 |
| 3 | £0 | £590 | £1,060 | £566 | £785 | £415 / £346 | 2 |
| 4 | £438 | £210 | £1,644 | £235 | £994 | £0 / £554 | 3 |
| 5 | £0 | £412 | £1,407 | £392 | £1,145 | £103 / £714 | 5 |
| 6 | £0 | £624 | £1,619 | £212 | £1,250 | £0 / £714 | 5 |
| 7 | £0 | £1,055 | £2,050 | £431 | £1,150 | £220 / £714 | 5 |
| 8 | £0 | £1,483 | £2,478 | £428 | £1,147 | £217 / £714 | 5 |
| 10 | £0 | £2,117 | £3,112 | £423 | £1,141 | £211 / £714 | 5 |
| 13 | £0 | £3,189 | £4,184 | £355 | £1,073 | £143 / £714 | 5 |
| 16 | £0 | £4,118 | £5,113 | £287 | £1,006 | £76 / £714 | 5 |
| 20 | £0 | £125 | £6,120 | £219 | £937 | £7 / £714 | 6 |
| 26 | £0 | £617 | £10,804 | £393 | £1,157 | £0 / £1,178 | 6 |

Bought: week 3: handshake share 0.25 of the launderette £470 (tin_or_book); week 4: handshake share 0.25 of the caff £525 (tin_or_book); week 5: bought DS Ellis £800 from the tin; week 5: took the empty unit's lease and let it on; week 5: a brief on call, £50 a week from the book; week 20: bought the other cab firm £15000: £5000 down, £41 a week; week 25: bought the caff (business, leasehold) £11700 (his 0.25 share credited), paid £8775: £1755 down, £31 a week to the bank.

Tests: T1 pass; T2 pass; idle at week 26 0.5 weeks of income; MP-02 ratio 3.6; trouble £72 a week at week 26.

#### hoarder

chaos test's hoarder: mix's income, buys nothing past running costs.

| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |
|---|---|---|---|---|---|---|---|
| 1 | £0 | £180 | £180 | £180 | £230 | £122 / £222 | 0 |
| 2 | £0 | £354 | £354 | £264 | £495 | £178 / £370 | 0 |
| 3 | £110 | £505 | £615 | £150 | £455 | £0 / £346 | 1 |
| 4 | £220 | £627 | £847 | £122 | £455 | £0 / £346 | 1 |
| 5 | £330 | £749 | £1,079 | £122 | £455 | £0 / £346 | 1 |
| 6 | £440 | £871 | £1,311 | £122 | £455 | £0 / £346 | 1 |
| 7 | £550 | £993 | £1,543 | £122 | £455 | £0 / £346 | 1 |
| 8 | £660 | £1,114 | £1,774 | £122 | £455 | £0 / £346 | 1 |
| 10 | £880 | £1,358 | £2,238 | £122 | £455 | £0 / £346 | 1 |
| 13 | £1,210 | £1,724 | £2,934 | £122 | £455 | £0 / £346 | 1 |
| 16 | £1,540 | £2,090 | £3,630 | £122 | £455 | £0 / £346 | 1 |
| 20 | £1,980 | £2,577 | £4,557 | £122 | £455 | £0 / £346 | 1 |
| 26 | £2,640 | £3,309 | £5,949 | £122 | £455 | £0 / £346 | 1 |

Bought: nothing past cars and clothes.

Tests: T1 pass; T2 pass; idle at week 26 13.1 weeks of income; MP-02 ratio 2.0; trouble £29 a week at week 26.

#### First week each style could afford each want (whatever it chose to buy)

| Style | lease | share | shop (tea room, £7,000) | shop (caff, £11,700) | building (unit freehold, £13,000) | house (terrace, £20,000) |
|---|---|---|---|---|---|---|
| honest | 1 | 5 | 10 | 13 | 25 | not by 26 |
| racketeer | 1 | 2 | 8 | 9 | 15 | 17 |
| mix | 1 | 3 | 8 | 10 | 20 | not by 26 |
| lazy | 4 | 25 | not by 26 | not by 26 | not by 26 | not by 26 |
| builder | 1 | 3 | 13 | 10 | 22 | not by 26 |
| greedy | 1 | 2 | 8 | 10 | 17 | 20 |
| hoarder | 1 | 3 | 11 | not by 26 | not by 26 | not by 26 |

## The tests

### CHECK2-DEPTH's three (the after-the-close merge, rule 5)

| Test | Result |
|---|---|
| In every week to 26, at least one want the player can see costs more than a week's clean income | Pass, every style, every week; and 0 of 2,100 noisy runs fail. The dearest wants are each a place or a person: the next shop on the parade (asking a tenth more for each one Frank has bought, EV1.2), the block with flats, the other firm, a terrace. |
| No style holds more than four weeks of income idle without a want offered | Pass. Only the hoarder holds that much (13.1 weeks of income at week 26); a want he could pay for is in front of him every week. This is a test of offers, as run A's G2 says, not a cap. His cash sits in the tin, which an office search finds (G2 rule 4). |
| No route pays more than twice the middle route an hour | Pass for the repeatable levers at fair rates: middle £190 an hour, top a lift at about £322, under the £380 limit (economy design's effort estimates). The squeezed round at £30 a shop (about £500 an hour, DERIVED from the design's £660 at £40) goes over the limit while it lasts; EC-06 already makes it end poorer (below). Buying holdings is not a route of the hands and is not in this test; see P2-09. |

### The economy design's standards, run again

| Standard | Result |
|---|---|
| Squeezing never ends richer than the fair round (EC-06, E8.2) | Pass: worth at week 7 fair £2,212 against greedy £2,050; week 13 £4,920 against £4,184; week 26 £12,891 against £10,804. |
| A rising player's Act II last week brings in 3 to 10 times week one (MP-02) | Pass: honest 3.6, racketeer 3.4, mix 3.6, builder 3.5, greedy 3.6 (lazy 1.0 and hoarder 2.0 do not rise and are not held to it). Decision 1 (money grows with the empire) is met after the story by holdings rather than by a steeper Act II, so MP-02 can stand. |
| No single take over the greater of £150 or 1.5 weeks' income (MP-02) | Not tested: the model is weekly and sees sums, not single takes. A bank advance is not a take; Ellis's £800 and purchases are spending. |
| Nobody rich by week 3; nobody broke with no way back (EC-12) | Pass: worth at week 3 from £83 (lazy) to £1,060 (greedy) against wants from £7,000; no style's book ever below nothing; lowest cash £43 (lazy, week 1). |
| The lazy player pays every Friday's rent (MP-04) | Pass: his book rises by about £20 a week. |

## What moved the shop: the sensitivity runs

Each cell gives the first week the style could afford: the tea room / the caff / the unit's freehold / the terrace ("-" means not by week 26). Affordability depends on what the style bought before.

| Run | honest | racketeer | mix | builder | greedy |
|---|---|---|---|---|---|
| Version 2 as written (flat £60 wash, no loan) | -/-/-/- | 23/-/-/- | 22/-/-/- | -/21/-/- | -/-/-/- |
| Tuned, deposit a quarter | 11/14/-/- | 9/10/15/17 | 9/12/21/- | 11/11/24/- | 10/11/17/20 |
| Tuned, deposit a fifth (recommended) | 10/13/25/- | 8/9/15/17 | 8/10/20/- | 13/10/22/- | 8/10/17/20 |
| Tuned, deposit 15% | 9/11/23/- | 7/8/15/17 | 7/9/18/- | 7/9/21/- | 8/8/17/20 |
| Tuned, v2's tariff (car takings x0.75) | 16/22/-/- | 11/12/-/- | 11/15/-/- | 19/15/-/- | 14/16/-/- |
| Tuned, flat £60 wash per front | 10/13/25/- | 8/9/15/17 | 8/10/20/- | 13/10/22/- | 8/10/17/20 |
| Tuned, trouble doubled | 10/14/-/- | 8/9/17/20 | 9/11/22/- | 15/11/25/- | 10/11/22/- |

Noisy runs (300 seeds a style, car takings and night money within 15% either way, rival hits drawn at random): first week a shop is affordable, median (10th to 90th percentile).

| Style | Week | Cash at week 7 (10th to 90th) | Cash at week 26 (10th to 90th) |
|---|---|---|---|
| honest | 10 (9 to 10) | £596 to £885 | £231 to £1,177 |
| racketeer | 8 (8 to 8) | £1,017 to £1,405 | £2,049 to £3,252 |
| mix | 8 (7 to 8) | £1,130 to £1,462 | £2,712 to £3,549 |
| lazy | never by week 26 | £119 to £187 | £417 to £566 |
| builder | 10 (10 to 11) | £82 to £1,007 | £1,518 to £2,556 |
| greedy | 8 (8 to 9) | £876 to £1,262 | £274 to £1,607 |
| hoarder | 11 (10 to 12) | £1,434 to £1,635 | £5,718 to £6,162 |

## Findings

P2-01. A shop is reachable in weeks 8 to 10 for every style that builds, against week 21 to 23 or never on version 2 as written. The bank (EV3) with a guaranteed business loan at a fifth down is what does it.

P2-02. With a quarter down the shop comes a week or two later (weeks 9 to 11); with 15% down it comes in the story's last week (week 7) for the racketeer, the mix and the builder. A fifth is recommended: it keeps the shop just after the story for a player who builds, and inside Act II for nobody, so the story's money stays tight (GD-07's named want out of reach at week 7 holds).

P2-03. Version 2's tariff (60p, then 80p a mile) is about a quarter below EC-01's for a Hook fare (a 1.5-mile fare at 14:00: £1.80 against £2.45). At three quarters of EC-02's car takings the first shop slips three to six weeks, the caff three to nine, and no style can buy a house by week 26. EC-02's car weeks were set from EC-01's fare; one of the two must change. This is the first thing the economy pass should settle.

P2-04. The wash per front changed nothing in any style, at the tuned columns, at version 2's flat £60, and even with the drivers' share of the count cut from 40% to 15%. After week 3 none of the seven styles has more night money than the count can wash: the racketeer's cash after posts, Ellis and men's cuts is about £270 to £300 a week in weeks 6 to 10 and falls to about £30 by week 26, against a limit of £714 to £1,178. So clean money is limited by how much night money there is, and a purchase by the deposit. F-R1 holds only in week 1 for the racketeer (weeks 1 to 3 at version 2's tariff, and in weeks 1 and 3 for the greedy, who pushes past it) and for any firm whose cash beats the limit. Decision 3's growth loop (every front raises the wash) is real in the rules but idle in these figures; it becomes live only if the economy pass gives a post or the landing its own night money (RT2-09 names what a post keeps, not what it earns) or cuts the drivers' 40%.

P2-05. The 40% of drivers' fares in the count's limit gives five cars on a good rank with the contract about £500 a week of washing on their own. That is generous against the research: a reader tests a cash trade against its inputs, and a cab firm's input is fuel (part 1, R4-06; ECONOMY-RESEARCH Q12). Recorded for the economy pass; not tuned here, as E6.2 fixes it.

P2-06. Money grows with the empire after the story by holdings: the builder's worth climbs from £1,652 at week 7 to £17,899 at week 26, the racketeer's from £2,212 to £12,891, the mix's to £10,433. Racket income flattens after week 7 as the learners bite (the gate officer cuts a case each four weeks; buyers' rates fall); the racketeer, still paying Ellis and three posts, washes about £300 a week at week 6 and about £30 at week 26. That keeps the empire's growth in holdings that bring matters and targets (EV6) rather than in repeat runs.

P2-07. A terrace bought on a 15% mortgage with a quarter down costs about £45 a week in interest and capital before any tax relief; a Hook terrace lets for about £35. (Relief on the interest of a home he lives in would bring his own cost nearer £35; that relief is own knowledge, UNVERIFIED, and does not apply to a let.) A house is a home and a standing want in 1990, not an investment. This matches the year (building society rates of 14.4% to 15.2% in 1990, part 1, R3-02) and gives the player a choice: a house is safety and standing bought with clean money that could have bought a front.

P2-08. Dirty money cannot buy paper. The hoarder ends with £2,640 in the tin and £3,309 in the book and never qualifies for a bank loan on the caff, because his clean weeks are thin. This is decision 3 working as written and needs no rule.

P2-09. A holding's return per hour of Frank's hands is not a route under 7.17 and is not tested here; owned whole, the caff pays about £64 a week after the bank's £41, for the matters it brings. If the economy pass wants holdings inside the route test, it needs a time per matter, which no file gives.

P2-10. Trouble per holding at the tuned figures costs about £36 a week at three holdings and about £72 at six; doubled, it delays the shop by up to two weeks and the freehold and the house by two to five weeks or past week 26. The figure can be raised in playtesting without breaking the shop.

P2-11. The building (the unit's freehold, £13,000) is reachable between weeks 15 and 25 for the styles that build; the terrace between weeks 17 and 20 for the racketeer and the greedy, and not by week 26 for styles that bought the freehold first. Decision 2's "a shop or building reachable in weeks" is met for the shop; the building is a matter of months on these figures (2 to 4 months after the story), which fits "more trouble with every holding" but is longer than "weeks". With 15% down on premises as well, it would come about 3 to 5 weeks sooner (not run; a straight-line reading of P2-02).

P2-12. The honest firm reaches a shop in week 10 (tea room) or 13 (caff) by clean work alone, without a round and so without rung 3 (2.12.2 kept). The clean player now has something to rise into after week 7, which answers the economy design's F2 and F3 without a new rung.

## For the economy pass on Monday (not for Jafar)

1. Settle the tariff against EC-02 (P2-03) before adopting any figure here.
2. Adopt the bank terms and the fifth down (P2-01, P2-02), or choose a quarter or 15% from the sensitivity table.
3. Decide whether the growth loop should bite (P2-04, P2-05): give a post or the landing its own night money, or cut the drivers' share of the count; then re-run with the same script.
4. Keep EV4's columns as tuned so the loop works when it bites; keep the £60 floor.

## Re-check of 15 findings

Population: the 32 numbered items in this file: findings P2-01 to P2-12; the tuned-figure rows in table order, T-01 (wash column) to T-12 (trouble); and the test rows in order, X-1 to X-8 (the three after-the-close tests, then the five standards). Fifteen drawn with Python's random.sample, seed 291130: P2-01, P2-02, P2-04, P2-07, T-01, T-02, T-07, T-08, T-10, X-1, X-2, X-4, X-6, X-7, X-8. Each re-checked by re-running the script or reading its source line, as a strict reviewer would. Fixed once where needed.

| Drawn | Checked against | Result |
|---|---|---|
| P2-01 | the noisy run's medians; the sensitivity table's first two rows | Kept |
| P2-02 | the sensitivity rows for a quarter and 15% | Corrected: 15% down brings the shop to week 7 for the racketeer as well as the mix and the builder |
| P2-04 | runs with the columns at nothing (the £60 floor), and with the drivers' share at 20% and 15% | Corrected: the racketeer's washed cash falls to about £30 by week 26 (it was given as £270 to £300 throughout) and the limit runs to £1,178; F-R1 binds in week 1 for the racketeer, not weeks 1 to 3 |
| P2-07 | annuity on £15,000 at 15% over 25 years (£44.60 a week); prices file s.3 (£35) | Corrected: the figure is before any tax relief on a home's interest, which is now said, marked UNVERIFIED |
| T-01 | each column against EC-04's takings | Kept: £168, £188, £180, £95, £152, £120 |
| T-02 | part 1 R3-05 and R3-07 (re-read at Hansard 16 Mar 1993) | Kept: 17% + 0.70 x 2.5% = 18.75% |
| T-07 | part 1 R2-10 and R2-11 | Kept |
| T-08 | the block's parts against part 1's flat price | Corrected: the first figure (£30,000, from two flats at about £8,500) contradicted part 1's flat at about £14,000; now £36,000, the flats valued on their rent at the unit's years' purchase. The script was re-run; no style buys the block by week 26, so no table changes |
| T-10 | the script's other-firm income (£236 a week) and four cars | Kept: £236 x 52 = £12,272 plus about £2,800 of cars |
| X-1 | the run's T1 lines; the noisy run's failure counts | Kept |
| X-2 | the hoarder's rows and the wants offered | Kept |
| X-4 | the greed check line | Kept |
| X-6 | what a weekly model can see | Corrected: "Pass" changed to "Not tested"; a weekly model cannot see single takes |
| X-7 | the run's worth at week 3 and lowest cash | Kept |
| X-8 | the lazy rows | Kept |

Ten kept, five corrected (one figure, three scopes, one verdict), none dropped.

## The Python

`money_rerun.py` (the model) and `make_tables.py` (prints the tables above). Python 3, standard library only.


```python
# money_rerun.py
"""LEDGER money curve re-run (EC-12), 29 Nov 2026.

Weekly model of the firm's money for seven play styles, weeks 1 to 26.
Built on ECONOMY-DESIGN-2026-11-26 (EC-01 to EC-12), the version 2 economy and
property drafts as corrected by CHECK2-DRAFTS (EV1 to EV9, NF01, NF08, NF09),
and MONEY-1990-RESEARCH-2026-11-29 where its figures replace guesses.

Run:  python3 money_rerun.py            (deterministic tables and tests)
      python3 money_rerun.py --seeds 300 (adds the noisy runs)
      python3 money_rerun.py --baseline  (version 2's flat wash, no loan: F-R1)
"""
import argparse
import random
import statistics

WEEKS = 26
STORY_WEEKS = 7          # the story: about seven game weeks from 15 Oct 1990

# ---------------------------------------------------------------- figures
# Fixed by the design (EC-01 to EC-11, version 2): never tuned here.
RENT_OFFICE = 18          # 2.7.4, book
OFFICE_RUNNING = 12       # prices file s.2, book
CAR_DEAD, CAR_GOOD, CONTRACT = 130, 210, 40   # EC-02 takings a car a week
CAR_COSTS = 46            # fuel, cover, repairs a car a week (EC-02)
TERMS_DOWN, TERMS_WEEK, TERMS_WEEKS = 90, 22, 52   # EC-03
ROUND_RATE = 10           # EC-06, a shop a week at the fair rate
ROUND_MAN_CUT = 0.25
TOBACCO_CASE_PROFIT = 60  # EC-07
LANDING_CUT = 20          # 5.6, four runs in Act I (weeks 1 and 2)
LOAN_BOOK_CAP, LOAN_RATE = 200, 0.20   # EC-08; a quarter bad after week 4
ELLIS_PRICE, ELLIS_WEEK = 800, 100     # EC-11
POST_WAGE = 40            # 5.8, a man at a post a week, cash
BRIEF_WEEK = 50           # prices file s.6, a solicitor on call, book (paper)
DEBT_BOOK = 156           # the inherited debts, weeks 1 and 2
COUNT_DAY = 10            # E6.2: the book hides £10 a day ...
WASH_DRIVERS, WASH_FRANK = 0.40, 0.80   # ... 40% of drivers' fares, 80% of Frank's
HEAT_WASH = 0.75          # E6.3 while Ellis investigates
SHARE_YEARS = 20          # P2: a share is its weekly cut times 20
SHARE_FLOOR_WASH = 60     # EV4.2: any share adds at least £60

# Shops' weeks (prices file s.5): takings, owner's draw, margin.
SHOPS = {
    'launderette': dict(takings=420, draw=110, margin=94, rent=30),
    'caff':        dict(takings=750, draw=120, margin=105, rent=30),
    'chip shop':   dict(takings=900, draw=130, margin=135, rent=30),
    'newsagent':   dict(takings=1900, draw=110, margin=97, rent=35),
    'grocer':      dict(takings=1500, draw=120, margin=85, rent=35),
    'tea room':    dict(takings=380, draw=90, margin=44, rent=25),
}

# Tuned figures: the four EV1 to EV9 leave open (each with its basis).
TUNE = dict(
    # EV4: wash column as a share of a front's real takings. Basis: Arif v HMRC
    # [2006] EWHC 1262 (Ch): a reader of a cash trade's books tests sales against
    # purchases of inputs; trades with cheap inputs per pound of sales hide most.
    wash_share={'launderette': 0.40, 'caff': 0.25, 'chip shop': 0.20,
                'newsagent': 0.08, 'grocer': 0.08, 'tea room': 0.25},
    # EV3: the bank. Basis: base 14% from 8 Oct 1990 (Hansard); small firms paid
    # about 2.9 points over base (BoE QB 1993, June 1991 survey); lenders capped
    # loans on shops at two thirds to three quarters of value (EG, Mercantile
    # 66%; UCB v Pinder: 75% the most without indemnity insurance).
    loan_rate=0.17, loan_share=2 / 3, loan_years_shop=10, loan_years_bldg=15,
    # a going business bought by a firm short of security: the 1990 Loan Guarantee
    # Scheme guaranteed 70% of such a loan for a premium of 2.5% a year on the
    # guaranteed part (Hansard 10 Feb 1992, 16 Mar 1993); the bank then lends three
    # four fifths (balance figure; LGS use for buying a going concern is unverified).
    biz_loan_share=0.80, biz_loan_rate=0.17 + 0.70 * 0.025,
    service_share=1 / 3,      # repayment at most a third of 8-week clean average (balance)
    # house: building society, about 15% (Hansard: 15.24% Apr 1990), 75% advanced
    # (Hansard 7 Mar 1990: Northern 75% in 1988), at most 3x a year's book income
    # (the income multiple is own knowledge, unverified).
    mortgage_rate=0.15, mortgage_share=0.75, mortgage_years=25, income_multiple=3,
    # EV6.3: trouble. Each matter not dealt with costs half that holding's week;
    # the model pays to deal with it. Rival hits on a holding (crew R9.1).
    matter_cost=25, hit_chance=0.03, hit_repair=60,
    # purchase price of a business (EV1.2): owner's take (margin + draw) x years.
    goodwill_years=1.0,
)

# Prices of what can be bought (EV1.2 and the research).
PRICES = dict(
    jacket=45, overcoat=90, good_car=1200,
    lease_deposit=100, lease_rent=25,
    # premises: empty parade unit freehold, rent about £28 at about 9 years' purchase
    unit_freehold=13000,
    block=36000,         # a parade freehold: the unit (£13,000) and two flats let at £25 valued at the
                         # same years' purchase (about £11,800 each): a later want
    house=20000,         # a Hook terrace: lower quarter of 1990 northern sales
    other_firm=15000,    # the other cab firm, whole (its week x a year, plus cars)
)


def business_price(trade, tune):
    s = SHOPS[trade]
    return round((s['margin'] + s['draw']) * 52 * tune['goodwill_years'], -2)


def annuity_week(principal, rate, years):
    if principal <= 0:
        return 0.0
    yearly = principal * rate / (1 - (1 + rate) ** -years)
    return yearly / 52


# ---------------------------------------------------------------- styles
STYLES = ['honest', 'racketeer', 'mix', 'lazy', 'builder', 'greedy', 'hoarder']
STYLE_NOTES = {
    'honest': "economy design: fares, gentle debts, cars on terms, fronts bought clean; no night money after the debts",
    'racketeer': "economy design: every lever, Ellis bought, handshake shares",
    'mix': "economy design: the firm, two runs, a four-shop round, a case of tobacco, a little lending",
    'lazy': "economy design (GD-07): four or five fares a week, nothing else",
    'builder': "chaos test's patient player: mix's income, every pound into fronts, the count taken in full",
    'greedy': "chaos test's greedy exploiter: the round squeezed at £30 a shop, the count pushed",
    'hoarder': "chaos test's hoarder: mix's income, buys nothing past running costs",
}


class Firm:
    def __init__(self, style, tune, baseline=False, rng=None, noise=0.0):
        self.style, self.tune, self.baseline = style, tune, baseline
        self.rng, self.noise = rng, noise
        self.book, self.tin = 0.0, 23.50
        self.cars_owned, self.terms = 2, []      # terms: weeks left per car on terms
        self.good_rank = False
        self.contract = False
        self.rung = 1
        self.round_shops = 0
        self.round_rate = ROUND_RATE
        self.rounds = 0
        self.tobacco_cases = 0
        self.posts = 0
        self.brief = False
        self.ellis = 'none'      # none / investigating / bought
        self.ellis_bought_week = None
        self.loan_out = 0
        self.fronts = []         # dicts: trade, share, written, whole, freehold, loan_week
        self.lease = False
        self.lets = []           # rent a week
        self.house = False
        self.other_firm = False
        self.other_firm_week = None
        self.coats = set()
        self.good_car = False
        self.reserve = 0.0       # cash kept back for a planned cash spend
        self.loans = []          # dicts: what, balance, rate, repay (a week)
        self.assets = []         # dicts: what, value (price paid for the whole)
        self.clean_hist, self.income_hist = [], []
        self.log = []
        self.firsts = {}
        self.over_weeks = 0
        self.arrests = 0
        self.squeezed_weeks = 0

    # -------- helpers
    def jitter(self, x):
        if self.rng is None or self.noise == 0:
            return x
        return x * self.rng.uniform(1 - self.noise, 1 + self.noise)

    def holdings_count(self):
        return (len(self.fronts) + len(self.lets) + (1 if self.house else 0)
                + (1 if self.other_firm else 0) + (1 if self.lease else 0)
                + (1 if self.round_shops else 0))

    def cars(self):
        return self.cars_owned + len(self.terms)

    def front_column(self, f):
        if self.baseline:
            return 60.0
        col = SHOPS[f['trade']]['takings'] * self.tune['wash_share'][f['trade']]
        if f['whole']:
            return col
        return max(SHARE_FLOOR_WASH, col * f['share'])

    def wash_limit(self, drivers_takings, frank_fares):
        lim = 7 * COUNT_DAY + WASH_DRIVERS * drivers_takings + WASH_FRANK * frank_fares
        lim += sum(self.front_column(f) for f in self.fronts)
        if self.other_firm:   # its cars' fares count as drivers' fares
            lim += WASH_DRIVERS * 4 * CAR_GOOD
        if self.ellis == 'investigating':
            lim *= HEAT_WASH
        return lim

    def avg_clean(self, n=8):
        h = self.clean_hist[-n:]
        return sum(h) / len(h) if h else 0.0

    def add_loan(self, what, principal, rate, repay):
        if principal > 0 and repay > 0:
            self.loans.append(dict(what=what, balance=principal, rate=rate, repay=repay))

    def service_loans(self):
        paid = 0.0
        for L in self.loans:
            if L['balance'] <= 0:
                continue
            interest = L['balance'] * L['rate'] / 52
            pay = min(L['repay'], L['balance'] + interest)
            L['balance'] -= pay - interest
            paid += pay
        return paid

    def worth(self):
        return (self.book + self.tin + sum(a['value'] for a in self.assets)
                - sum(max(0, L['balance']) for L in self.loans))

    def note_first(self, key, week):
        if key not in self.firsts:
            self.firsts[key] = week

    # -------- buying (EV1, EV2, EV3): paper needs book money (decision 3)
    def can_buy_on_loan(self, price, years, rate=None, share=None, week=0):
        rate = rate or self.tune['loan_rate']
        share = share if share is not None else self.tune['loan_share']
        deposit = price * (1 - share)
        repay = annuity_week(price * share, rate, years)
        ok_deposit = self.book >= deposit + 50
        ok_service = (len(self.clean_hist) >= 4 and
                      repay <= self.tune['service_share'] * self.avg_clean())
        if self.baseline:     # version 2: no loan, outright only from the book
            return self.book >= price + 50, price, 0.0
        return ok_deposit and ok_service, deposit, repay

    def can_mortgage(self, price):
        t = self.tune
        loan = price * t['mortgage_share']
        deposit = price - loan
        annual_income = self.avg_clean() * 52
        repay = annuity_week(loan, t['mortgage_rate'], t['mortgage_years'])
        ok = (self.book >= deposit + 50 and loan <= t['income_multiple'] * annual_income
              and len(self.clean_hist) >= 4)
        if self.baseline:
            return self.book >= price + 50, price, 0.0
        return ok, deposit, repay

    def buy_front_share(self, trade, share, written, week):
        price = SHOPS[trade]['margin'] * share * SHARE_YEARS
        pot = 'book' if written else 'tin_or_book'
        if written and self.book >= price + 30:
            self.book -= price
        elif not written and self.tin - self.reserve >= price + 20:
            self.tin -= price
        elif not written and self.book >= price + 30:
            self.book -= price
        else:
            return False
        self.fronts.append(dict(trade=trade, share=share, written=written, whole=False,
                                freehold=False, repay=0.0))
        self.assets.append(dict(what=f'{trade} share', value=price))
        self.log.append((week, f"{'written' if written else 'handshake'} share {share:.2f} of the {trade} £{price:.0f} ({pot})"))
        self.note_first('share', week)
        return True

    def buy_business(self, trade, week):
        full = business_price(trade, self.tune)
        held = sum(f['share'] for f in self.fronts if f['trade'] == trade and not f['whole'])
        price = full * (1 - held)          # an existing share is credited (EV1.2 on the usual week)
        ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_shop'],
                                                  rate=self.tune['biz_loan_rate'],
                                                  share=self.tune['biz_loan_share'], week=week)
        if not ok:
            return False
        self.book -= deposit
        # an existing share in this trade is bought out with the rest
        self.fronts = [f for f in self.fronts if f['trade'] != trade]
        self.fronts.append(dict(trade=trade, share=1.0, written=True, whole=True,
                                freehold=False, repay=0.0))
        self.assets = [a for a in self.assets if a['what'] != f'{trade} share']
        self.assets.append(dict(what=trade, value=full))
        self.add_loan(trade, price - deposit, self.tune['biz_loan_rate'], repay)
        how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week to the bank'
        extra = f" (his {held:.2f} share credited)" if held else ''
        self.log.append((week, f"bought the {trade} (business, leasehold) £{full:.0f}{extra}, paid £{price:.0f}: {how}"))
        self.note_first('shop', week)
        return True

    def buy_building(self, week):
        # the building: the empty parade unit's freehold (EV1.1, a freeholder with
        # a sitting tenant if Frank holds the lease)
        price = PRICES['unit_freehold']
        ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_bldg'], week=week)
        if not ok:
            return False
        self.book -= deposit
        self.building_repay = repay
        self.add_loan('unit freehold', price - deposit, self.tune['loan_rate'], repay)
        self.assets.append(dict(what='unit freehold', value=price))
        if self.lease:
            self.lease = False          # he no longer pays rent for it; his sub-tenant stays
        else:
            self.lets.append(28)        # let to a newcomer (E2.5) at about its rent
        how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week'
        self.log.append((week, f"bought the empty unit's freehold £{price:,}: {how}"))
        self.note_first('building', week)
        return True

    def buy_block(self, week):
        price = PRICES['block']
        ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_bldg'], week=week)
        if not ok:
            return False
        self.book -= deposit
        self.block_repay = repay
        self.add_loan('block', price - deposit, self.tune['loan_rate'], repay)
        self.assets.append(dict(what='block', value=price))
        self.lets += [25, 25, 28]      # two flats at £25 (prices file s.3) and the shop below
        self.log.append((week, f"bought a parade block (shop and two flats) £{price:,}: £{deposit:.0f} down, £{repay:.0f} a week"))
        self.note_first('block', week)
        return True

    def buy_house(self, week):
        price = PRICES['house']
        ok, deposit, repay = self.can_mortgage(price)
        if not ok:
            return False
        self.book -= deposit
        self.house = True
        self.house_repay = repay
        self.add_loan('house', price - deposit, self.tune['mortgage_rate'], repay)
        self.assets.append(dict(what='house', value=price))
        how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week mortgage'
        self.log.append((week, f"bought a terrace £{price}: {how}"))
        self.note_first('house', week)
        return True

    def buy_other_firm(self, week):
        price = PRICES['other_firm']
        ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_shop'], week=week)
        if not ok:
            return False
        self.book -= deposit
        self.other_firm, self.other_firm_week = True, week
        self.other_repay = repay
        self.add_loan('other firm', price - deposit, self.tune['biz_loan_rate'], repay)
        self.assets.append(dict(what='other firm', value=price))
        self.log.append((week, f"bought the other cab firm £{price}: £{deposit:.0f} down, £{repay:.0f} a week"))
        self.note_first('other_firm', week)
        return True

    # -------- the week
    def week(self, w):
        st = self.style
        after = w > STORY_WEEKS
        book_in = tin_in = book_out = tin_out = 0.0
        income_before = 0.0           # MP-02: income before outgoings, one-offs out
        opening = self.book + self.tin

        # rung climbs (2.12.2)
        if w >= 2 and self.rung < 2 and st != 'lazy_never':
            self.rung = 2
            if st != 'lazy':
                self.terms.append(TERMS_WEEKS)     # the third car on terms (OSP s32)
                self.book -= TERMS_DOWN; book_out += TERMS_DOWN
        if self.rung >= 2 and st not in ('lazy',):
            self.good_rank = True
        if (self.rung == 2 and st not in ('honest', 'lazy') and self.fronts and self.round_shops
                and self.cars() >= 5 and self.contract):
            self.rung = 3
            self.note_first('rung3', w)
        if (self.rung == 3 and len(self.fronts) >= 2 and self.rounds >= 2 and self.brief):
            self.rung = 4
            self.note_first('rung4', w)
            self.posts = 3

        # ---- cars (EC-02, EC-03)
        frank_fares = {'lazy': 14}.get(st, 60 if w <= 2 else 30)
        per_car = CAR_GOOD if self.good_rank else CAR_DEAD
        if self.contract:
            per_car += CONTRACT
        drivers_takings = self.jitter(per_car * self.cars())
        firm_half = drivers_takings / 2
        car_costs = CAR_COSTS * self.cars()
        terms_pay = TERMS_WEEK * len(self.terms)
        self.terms = [t - 1 for t in self.terms]
        self.cars_owned += sum(1 for t in self.terms if t == 0)
        self.terms = [t for t in self.terms if t > 0]
        fares = self.jitter(frank_fares)
        book_in += firm_half + fares * 0.85          # his fares whole, less fuel
        income_before += firm_half + fares
        book_out += car_costs + terms_pay + RENT_OFFICE + OFFICE_RUNNING
        if self.brief:
            book_out += BRIEF_WEEK

        # ---- the other firm, if bought: four cars on a good rank, its own costs
        if self.other_firm:
            trade_left = 0.8 if w >= self.other_firm_week + 4 else 1.0   # EV8 newcomer
            of = self.jitter(4 * CAR_GOOD / 2 * trade_left) - 4 * CAR_COSTS
            book_in += max(0, of); income_before += max(0, of)

        # ---- fronts (EV6.1): whole = its profit to the book; share = its cut
        for f in self.fronts:
            s = SHOPS[f['trade']]
            if f['whole']:
                prof = self.jitter(s['margin'])
                book_in += prof; income_before += prof
            else:
                cut = self.jitter(s['margin'] * f['share'])
                income_before += cut
                if f['written']:
                    book_in += cut       # NF01: stood at the shop's real week
                else:
                    tin_in += cut        # a handshake cut comes in the envelope as cash
        for r in self.lets:
            book_in += r; income_before += r
        book_out += self.service_loans()       # EV3.2: a Friday line on Open
        if self.lease:
            book_out += PRICES['lease_rent']

        # ---- trouble (EV6.2, EV6.3, NF08): matters and rival hits
        h = self.holdings_count()
        trouble = 0.0
        if h:
            matters = 1 + max(0, (h - 1) // 3)
            book_out += matters * self.tune['matter_cost']
            trouble += matters * self.tune['matter_cost']
            if self.rng is None:
                hit_cost = h * self.tune['hit_chance'] * (self.tune['hit_repair'] + 60)
            else:
                hits = sum(1 for _ in range(h) if self.rng.random() < self.tune['hit_chance'])
                hit_cost = hits * (self.tune['hit_repair'] + 60)
            book_out += hit_cost
            trouble += hit_cost

        # ---- night money (tin), by style
        night = 0.0
        one_off = 0.0
        if w <= 2 and st != 'lazy':
            one_off += DEBT_BOOK / 2 if st != 'honest' else 50   # honest: gentle
        if st in ('racketeer', 'greedy', 'mix', 'builder', 'hoarder') and w <= 2:
            night += 2 * LANDING_CUT                         # the outfit's runs
            tin_out += 2 * 10                                # men's cuts
        if st in ('racketeer', 'greedy'):
            if w >= 1:
                self.tobacco_cases = 4 if self.posts else 2
            if w >= 3 and self.round_shops == 0:
                self.round_shops, self.rounds = 8, 1
                if st == 'greedy':
                    self.round_rate = 30
            if w >= 5 and self.rounds == 1 and st == 'racketeer':
                self.round_shops += 6; self.rounds = 2
            if w >= 5 and self.rounds == 1 and st == 'greedy':
                self.rounds = 2
            if w >= 2:   # lending
                night += LOAN_BOOK_CAP * LOAN_RATE * (0.75 if w > 6 else 1.0)
            if w >= 2:   # lifts once Rita opens (rung 2), a fifth less each extra piece
                lifts = 100 * (0.97 ** max(0, w - STORY_WEEKS))   # E7 buyers learn after the story
                night += lifts
                tin_out += 25
        if st in ('mix', 'builder', 'hoarder'):
            self.tobacco_cases = 1 if w >= 2 else 0
            if w >= 3 and self.round_shops == 0:
                self.round_shops, self.rounds = 4, 1
            if w >= 2 and st != 'builder':
                night += 20      # a little lending, net
        # tobacco: after the story the gate officer learns (E7): one case less each 4 weeks
        cases = self.tobacco_cases
        if after and cases:
            cases = max(1, cases - (w - STORY_WEEKS) // 4)
        night += cases * TOBACCO_CASE_PROFIT
        # the round (EC-06); greedy squeezes: tellers after three squeezed weeks
        if self.round_shops:
            shops = self.round_shops
            if st == 'greedy' and self.round_rate > 15:
                self.squeezed_weeks += 1
                if self.squeezed_weeks > 3:
                    shops = max(2, self.round_shops - 2 * (self.squeezed_weeks - 3))
                    self.round_shops = shops
            night += shops * self.round_rate * (1 - ROUND_MAN_CUT)
        night = self.jitter(night)
        tin_in += night + one_off
        income_before += night
        # cash outgoings: posts, Ellis
        tin_out += self.posts * POST_WAGE
        if self.ellis == 'bought':
            tin_out += ELLIS_WEEK
        # arrests for the greedy: a week's night halved and the brief's fee
        if st == 'greedy' and w in (6, 9):
            self.arrests += 1
            tin_out += night / 2 + 100

        # ---- apply flows before the count
        self.book += book_in - book_out
        self.tin += tin_in - tin_out
        if self.tin < 0:          # cash-only pay: short pay is recorded, never borrowed
            self.tin = 0.0

        # ---- Ellis (EC-11, 2.6): investigating in Act II for styles with night work
        if st in ('racketeer', 'greedy', 'mix', 'builder') and w >= 5 and self.ellis == 'none':
            self.ellis = 'investigating'
        if st in ('racketeer', 'greedy') and w >= 4 and self.ellis != 'bought':
            self.reserve = ELLIS_PRICE
            if self.tin >= ELLIS_PRICE + 50:
                self.tin -= ELLIS_PRICE
                self.ellis, self.ellis_bought_week, self.reserve = 'bought', w, 0
                self.log.append((w, "bought DS Ellis £800 from the tin"))
        if st == 'greedy' and w >= 6 and self.ellis != 'bought':
            self.ellis = 'investigating'
        if after and st in ('mix', 'builder') and w >= 12:
            self.ellis = 'none'      # NF09: her stage holds without new facts; heat lifts

        # ---- the count (EV5): take it, push it, hold back
        limit = self.wash_limit(drivers_takings, fares)
        if self.ellis == 'bought' and w >= (self.ellis_bought_week or 99) + 2:
            limit /= HEAT_WASH if self.ellis == 'investigating' else 1
        available = max(0.0, self.tin - self.reserve)
        if st == 'hoarder':
            wash = min(available, limit) * 0.0 if w > 2 else min(available, limit)
        elif st == 'greedy' and w <= 5:
            wash = min(available, limit * 1.5)       # pushed; she puts it through by temper
            if available > limit:
                self.over_weeks += 1
        else:
            wash = min(available, limit)
        self.tin -= wash
        self.book += wash
        clean = book_in - book_out + wash
        self.clean_hist.append(clean)
        self.income_hist.append(income_before)
        self.wash_week, self.limit_week = wash, limit

        # ---- what could be bought this week, whatever the style chooses
        self.check_afford(w)
        # ---- buying, by style (each a person or place in the world)
        self.buy(w)

        # ---- audit
        if self.tin < -0.01:
            raise RuntimeError(f"{st} week {w}: tin below nothing")
        return dict(week=w, book=self.book, tin=self.tin, worth=self.worth(), trouble=trouble, clean=clean, income=income_before,
                    wash=wash, limit=limit, holdings=self.holdings_count(), cars=self.cars(),
                    rung=self.rung, fronts=len(self.fronts))

    def check_afford(self, w):
        t = self.tune
        if self.book >= PRICES['lease_deposit'] and self.avg_clean(4) >= PRICES['lease_rent']:
            self.note_first('can_lease', w)
        if max(self.book, self.tin) >= SHOPS['launderette']['margin'] * 0.25 * SHARE_YEARS:
            self.note_first('can_share', w)
        for trade, key in (('tea room', 'can_shop_small'), ('caff', 'can_shop_caff')):
            full = business_price(trade, t)
            held = sum(f['share'] for f in self.fronts if f['trade'] == trade and not f['whole'])
            ok, _, _ = self.can_buy_on_loan(full * (1 - held), t['loan_years_shop'],
                                            rate=t['biz_loan_rate'], share=t['biz_loan_share'])
            if ok:
                self.note_first(key, w)
        ok, _, _ = self.can_buy_on_loan(PRICES['unit_freehold'], t['loan_years_bldg'])
        if ok:
            self.note_first('can_building', w)
        ok, _, _ = self.can_mortgage(PRICES['house'])
        if ok:
            self.note_first('can_house', w)

    def buy(self, w):
        st = self.style
        # clothes (1.6.10), any pot
        if st != 'hoarder':
            if 'jacket' not in self.coats and self.book + self.tin > 200:
                self.coats.add('jacket'); self.book -= PRICES['jacket']
            if 'overcoat' not in self.coats and self.rung >= 3 and self.book > 400:
                self.coats.add('overcoat'); self.book -= PRICES['overcoat']
        if st == 'lazy' or st == 'hoarder':
            return
        # cars: fourth on terms for the contract in week 3, fifth by week 5
        if w >= 3 and self.cars() < 4 and self.book >= TERMS_DOWN + 40:
            self.terms.append(TERMS_WEEKS); self.book -= TERMS_DOWN
        if self.cars() >= 4 and w >= 3:
            self.contract = True              # S20, lawful work for any firm with four cars
        if w >= 4 and self.cars() < 5 and self.book >= TERMS_DOWN + 60:
            self.terms.append(TERMS_WEEKS); self.book -= TERMS_DOWN
        # the first front
        if st in ('racketeer', 'greedy'):
            if w >= 3 and not self.fronts:
                self.buy_front_share('launderette', 0.25, False, w)
            elif w >= 4 and len(self.fronts) == 1:
                self.buy_front_share('caff', 0.25, False, w)
        elif st in ('mix',):
            if w >= 3 and not self.fronts:
                self.buy_front_share('launderette', 0.25, True, w)
        elif st == 'builder':
            if w >= 3 and not self.fronts:
                self.buy_front_share('launderette', 0.25, True, w)
            elif w >= 4 and len(self.fronts) == 1 and not any(f['whole'] for f in self.fronts):
                self.buy_front_share('caff', 0.5, True, w)
        elif st == 'honest':
            if w >= 4 and not self.fronts:
                self.buy_front_share('launderette', 0.25, True, w)
        # a lease (P2) of the empty unit, the first paper deal
        if (st in ('builder', 'honest') and not self.lease and not hasattr(self, 'building_repay') and w >= 4
                and self.book >= PRICES['lease_deposit'] + 300):
            self.lease = True; self.book -= PRICES['lease_deposit']
            self.lets.append(30)   # let on to a tenant (P7.1) at £30: E2.5's newcomer
            self.log.append((w, "took the empty unit's lease (£100 down, £25 a week) and let it on at £30"))
            self.note_first('lease', w)
        if (st in ('racketeer', 'mix', 'greedy') and not self.lease and not hasattr(self, 'building_repay')
                and w >= 5 and self.book >= 500):
            self.lease = True; self.book -= PRICES['lease_deposit']
            self.lets.append(30)
            self.log.append((w, "took the empty unit's lease and let it on"))
            self.note_first('lease', w)
        # the brief (rung 4 needs one), book money (a retainer is paper)
        if st in ('racketeer', 'greedy') and self.rung == 3 and not self.brief and self.book > 300:
            self.brief = True
            self.log.append((w, "a brief on call, £50 a week from the book"))
        # big purchases: the order each style wants
        order = {
            'builder': ['caff', 'launderette', 'building', 'chip shop', 'house', 'block', 'other_firm'],
            'honest': ['caff', 'building', 'house', 'launderette', 'block'],
            'mix': ['caff', 'building', 'house', 'other_firm', 'block'],
            'racketeer': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
            'greedy': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
        }[st]
        for want in order:
            if want in SHOPS:
                if any(f['trade'] == want and f['whole'] for f in self.fronts):
                    continue
                if self.buy_business(want, w):
                    break
                else:
                    break      # saves for the next want in order
            elif want == 'building':
                if hasattr(self, 'building_repay'):
                    continue
                if self.buy_building(w):
                    break
                break
            elif want == 'block':
                if hasattr(self, 'block_repay'):
                    continue
                if self.buy_block(w):
                    break
                break
            elif want == 'house':
                if self.house:
                    continue
                if self.buy_house(w):
                    break
                break
            elif want == 'other_firm':
                if self.other_firm:
                    continue
                if self.buy_other_firm(w):
                    break
                break


# ---------------------------------------------------------------- wants and tests
def wants_visible(f, w):
    """Wants the player can see, each a person, place or thing (G2 merge rule 3)."""
    out = []
    if 'jacket' not in f.coats: out.append(('decent jacket at the outfitter', PRICES['jacket']))
    if 'overcoat' not in f.coats: out.append(('good overcoat', PRICES['overcoat']))
    if not f.good_car: out.append(('a better car from the lot', PRICES['good_car']))
    if f.cars() < 6: out.append(('another car on terms (deposit)', TERMS_DOWN))
    if not f.lease and not hasattr(f, 'building_repay'):
        out.append(("the empty unit's lease (deposit)", PRICES['lease_deposit']))
    for t in ('launderette', 'caff', 'chip shop'):
        if not any(x['trade'] == t and x['whole'] for x in f.fronts):
            out.append((f'the {t}, whole', business_price(t, f.tune)))
    if not hasattr(f, 'building_repay'): out.append(("the empty unit's freehold", PRICES['unit_freehold']))
    if not hasattr(f, 'block_repay'): out.append(('a parade block with two flats', PRICES['block']))
    if not f.house: out.append(('a terrace of his own', PRICES['house']))
    if not f.other_firm: out.append(('the other cab firm, whole', PRICES['other_firm']))
    # holdings bring their own wants (EV6, G2 merge 3): every further parade shop
    # asks a tenth more once its owner hears (EV1.2)
    n_whole = sum(1 for x in f.fronts if x['whole'])
    out.append(('the next shop on the parade', round(14000 * 1.1 ** n_whole, -2)))
    if w > STORY_WEEKS:
        out.append(('a street collection for a widow (standing, G08)', 150))
        out.append(('a man to stand at each holding (R9), four weeks', 160 * max(1, f.holdings_count())))
    return out


def run_style(style, tune, baseline=False, rng=None, noise=0.0):
    f = Firm(style, tune, baseline=baseline, rng=rng, noise=noise)
    rows = []
    for w in range(1, WEEKS + 1):
        r = f.week(w)
        r['wants'] = wants_visible(f, w)
        rows.append(r)
    return f, rows


def tests(f, rows):
    res = {}
    # T1: every week to 26, a visible want costs more than a week's clean income
    t1 = []
    for r in rows:
        dear = [n for n, p in r['wants'] if p > max(r['clean'], 1)]
        if not dear:
            t1.append(r['week'])
    res['T1_fail_weeks'] = t1
    # T2: never four weeks of income idle without a want offered (affordable now)
    t2 = []
    for r in rows:
        idle = r['book'] + r['tin']
        wk = max(r['income'], 1)
        if idle > 4 * wk:
            offered = [n for n, p in r['wants'] if p <= idle or n.endswith('(deposit)')]
            # a purchase on a loan is offered when its deposit fits
            offered += [n for n, p in r['wants'] if p * (1 - tune_global['loan_share']) <= r['book']]
            if not offered:
                t2.append(r['week'])
    res['T2_fail_weeks'] = t2
    # idle weeks of income at week 26 (for the report)
    last = rows[-1]
    res['idle_weeks_w26'] = (last['book'] + last['tin']) / max(last['income'], 1)
    # MP-02: week 6 against week 1, income before outgoings, one-offs left out
    res['mp02'] = rows[5]['income'] / max(rows[0]['income'], 1)
    return res


# pounds an hour of Frank's hands for the repeatable routes (T3).
# From the economy design's effort estimates (section 7), with the fronts' count added.
ROUTES = {
    'fares': 55, 'loans (mid)': 61, 'protection round (fair)': 180, 'landing run': 200,
    'tobacco': 240, 'lift to a fence (mid)': 322,
}


def route_test(extra=None):
    r = dict(ROUTES)
    if extra:
        r.update(extra)
    vals = sorted(r.values())
    mid = statistics.median(vals)
    top = max(r, key=r.get)
    return mid, top, r[top], r[top] <= 2 * mid, r


tune_global = TUNE


def fmt(x):
    return f"{x:,.0f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seeds', type=int, default=0)
    ap.add_argument('--baseline', action='store_true')
    ap.add_argument('--car-scale', type=float, default=1.0,
                    help="scale car takings (v2's 60p + 80p tariff is about 0.75)")
    a = ap.parse_args()
    global CAR_DEAD, CAR_GOOD, CONTRACT
    CAR_DEAD, CAR_GOOD, CONTRACT = [round(x * a.car_scale) for x in (130, 210, 40)]

    print(f"LEDGER money re-run {'(BASELINE: version 2 flat wash, no loan)' if a.baseline else '(tuned)'}"
          f", car takings x{a.car_scale}")
    print("Prices: " + ", ".join(f"{t} £{business_price(t, TUNE):,.0f}" for t in ('launderette', 'caff', 'chip shop'))
          + f", tea room £{business_price('tea room', TUNE):,.0f}, unit freehold £{PRICES['unit_freehold']:,}, block £{PRICES['block']:,}, house £{PRICES['house']:,}, other firm £{PRICES['other_firm']:,}")
    show = [1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 16, 20, 26]
    summary = {}
    for st in STYLES:
        f, rows = run_style(st, TUNE, baseline=a.baseline)
        t = tests(f, rows)
        summary[st] = (f, rows, t)
        print(f"\n== {st}: {STYLE_NOTES[st]}")
        print("week | dirty (tin) | clean (book) | worth | clean in | all income | wash/limit | holdings | cars | rung")
        for r in rows:
            if r['week'] in show:
                print(f"{r['week']:>4} | {fmt(r['tin']):>11} | {fmt(r['book']):>12} | {fmt(r['worth']):>6} | {fmt(r['clean']):>8} | "
                      f"{fmt(r['income']):>10} | {fmt(r['wash'])}/{fmt(r['limit'])} | {r['holdings']:>8} | "
                      f"{r['cars']:>4} | {r['rung']}")
        print("firsts:", {k: v for k, v in sorted(f.firsts.items(), key=lambda kv: kv[1])})
        for wk, msg in f.log:
            print(f"  week {wk}: {msg}")
        print(f"trouble a week at week 7 / 13 / 26: £{rows[6]['trouble']:.0f} / £{rows[12]['trouble']:.0f} / £{rows[25]['trouble']:.0f}; "
              f"loans outstanding at week 26 £{sum(max(0,L['balance']) for L in f.loans):,.0f}; weeks counted over the limit {f.over_weeks}")
        print(f"tests: T1 fails {t['T1_fail_weeks'] or 'none'}; T2 fails {t['T2_fail_weeks'] or 'none'}; "
              f"idle at week 26 = {t['idle_weeks_w26']:.1f} weeks of income; MP-02 ratio {t['mp02']:.1f}")
    rk, gr = summary['racketeer'][1], summary['greedy'][1]
    print(f"\nGreed check (EC-06): worth at week 7 fair {fmt(rk[6]['worth'])} vs greedy {fmt(gr[6]['worth'])}; "
          f"week 13 {fmt(rk[12]['worth'])} vs {fmt(gr[12]['worth'])}; week 26 {fmt(rk[25]['worth'])} vs {fmt(gr[25]['worth'])}")
    mid, top, val, ok, r = route_test()
    print(f"\nT3 routes £/hour: {r}; middle {mid:.0f}; top {top} {val} -> {'pass' if ok else 'FAIL'} (limit {2*mid:.0f})")
    mid2, top2, val2, ok2, _ = route_test({'protection round (squeezed £30)': 500})
    print(f"T3 with the greedy round at £30 (while it lasts): top {top2} {val2} vs limit {2*mid2:.0f} -> {'pass' if ok2 else 'FAIL'}")

    if a.seeds:
        print(f"\nNoisy runs: {a.seeds} seeds a style, takings and night money within 15% either way, rival hits drawn")
        for st in STYLES:
            shop_weeks, w7, w26, t1f, t2f = [], [], [], 0, 0
            for s in range(a.seeds):
                rng = random.Random(1000 + s)
                f, rows = run_style(st, TUNE, baseline=a.baseline, rng=rng, noise=0.15)
                t = tests(f, rows)
                shop_weeks.append(min(f.firsts.get('can_shop_small', 99), f.firsts.get('can_shop_caff', 99)))
                w7.append(rows[6]['book'] + rows[6]['tin'])
                w26.append(rows[-1]['book'] + rows[-1]['tin'])
                t1f += bool(t['T1_fail_weeks']); t2f += bool(t['T2_fail_weeks'])
            q = lambda xs, p: sorted(xs)[int(p * (len(xs) - 1))]
            sw = [x for x in shop_weeks if x < 99]
            print(f"{st:>9}: first week a shop is affordable, median {statistics.median(shop_weeks) if sw else 'never'} "
                  f"(10th-90th {q(shop_weeks,.1)}-{q(shop_weeks,.9)}; 99 = never); cash at week 7 "
                  f"{fmt(q(w7,.1))}-{fmt(q(w7,.9))}; at week 26 {fmt(q(w26,.1))}-{fmt(q(w26,.9))}; "
                  f"runs failing T1 {t1f}, T2 {t2f}")


if __name__ == '__main__':
    main()

```

```python
# make_tables.py
import money_rerun as m
show=[1,2,3,4,5,6,7,8,10,13,16,20,26]
names={'can_lease':'lease','can_share':'share','can_shop_small':'shop (tea room, £7,000)','can_shop_caff':'shop (caff, £11,700)','can_building':'building (unit freehold, £13,000)','can_house':'house (terrace, £20,000)'}
out=[]
afford=[]
for st in m.STYLES:
    f,rows=m.run_style(st,m.TUNE)
    t=m.tests(f,rows)
    out.append(f"#### {st}\n\n{m.STYLE_NOTES[st]}.\n")
    out.append("| Week | Dirty (tin) | Clean (book) | Worth | Clean in that week | All income that week | Washed / limit | Holdings |")
    out.append("|---|---|---|---|---|---|---|---|")
    for r in rows:
        if r['week'] in show:
            out.append(f"| {r['week']} | £{r['tin']:,.0f} | £{r['book']:,.0f} | £{r['worth']:,.0f} | £{r['clean']:,.0f} | £{r['income']:,.0f} | £{r['wash']:,.0f} / £{r['limit']:,.0f} | {r['holdings']} |")
    bought="; ".join(f"week {w}: {msg}" for w,msg in f.log) or "nothing past cars and clothes"
    out.append(f"\nBought: {bought}.\n")
    out.append(f"Tests: T1 {'pass' if not t['T1_fail_weeks'] else 'fail in weeks '+str(t['T1_fail_weeks'])}; T2 {'pass' if not t['T2_fail_weeks'] else 'fail'}; idle at week 26 {t['idle_weeks_w26']:.1f} weeks of income; MP-02 ratio {t['mp02']:.1f}; trouble £{rows[25]['trouble']:.0f} a week at week 26.\n")
    afford.append((st,[f.firsts.get(k,'-') for k in names]))
out.append("#### First week each style could afford each want (whatever it chose to buy)\n")
out.append("| Style | "+" | ".join(names.values())+" |")
out.append("|---|"+"---|"*len(names))
for st,v in afford:
    out.append(f"| {st} | "+" | ".join(str(x) if x!='-' else 'not by 26' for x in v)+" |")
open('tables.md','w').write("\n".join(out))
print("\n".join(out[-10:]))

```
