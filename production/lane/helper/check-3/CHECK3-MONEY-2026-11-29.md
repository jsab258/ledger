# Check 3: the money re-run and the money hands (helper job 17, part 1)

29 November 2026, Swiss time. Self-graded: this file is my own check and its own re-check (at the end); it will be checked by a fresh session before the economy pass adopts anything from it. Where it and the files it checks disagree, this check wins until that fresh session rules otherwise.

Checked: helper/money/MONEY-CURVE-RERUN-2026-11-29.md (the re-run), MONEY-1990-RESEARCH-2026-11-29.md (the research), MONEY-HANDS-2026-11-29.md (the hands). Against: ECONOMY-DESIGN-2026-11-26 (EC-01 to EC-12), the version 2 economy and property drafts as CHECK2-DRAFTS corrects them (EV1 to EV9, NF01 to NF09), CHECK2-DEPTH's after-the-close merge and nominee merge, the blueprint (2.9.1, 2.12.2, 3.4.1, chapter 1's damage stages), the lane's cards, his rulings and the evening decisions. Every page named under "Sources" was opened on 29 November 2026.

## The result in short

- The re-run's tables reproduce exactly, deterministic and over 300 seeds. Its arithmetic is sound. Its conclusions are not, on five counts.
- Its tests cannot fail. T1 and T2 still pass with ten times the car takings, when every style holds £116,000 to £184,000 idle. "0 of 2,100 noisy runs fail" tells us nothing. A sharper pair is given below; it passes on the re-run's figures and fails at ten times.
- The greed check (EC-06) passes only because the re-run squeezed at £30. At the design's own £40 the greedy style ends the story richer than the fair round, deterministically and in 191 of 300 noisy runs. Even at £30 it ends week 7 richer in 41 of 300.
- The builder's fast shop and most of its worth come from an arithmetic gap, not a rule: a share is priced at 20 weeks of its cut (P2), a whole business at about 111 weeks of the same margin (EV1.2, R2-08), and the re-run credits a held share at its slice of the whole. A half share bought for £1,050 is credited at £5,850. Credited at what was paid, the builder's week-26 worth falls from £17,899 to £10,454.
- P2-03, the re-run's "largest open figure" (the tariff), is a false alarm. His ruling of 24 November sets fares of £2.50 to £3.50 on rides of 2 to 4 miles; a typical fare is the same £3 that EC-02's car weeks rest on. The ×0.75 row compares a 1.5-mile Hook ride that the ruling says is not typical.
- The rung table opens "a solicitor" at rung 3, and every purchase goes through one (EV1.1). The honest firm stops at rung 2 by his ruling, so it can never buy. P2-12 (the honest firm reaches a shop by week 10) clashes with the blueprint.
- Part (d): on the re-run's own figures, a player who builds fronts with focus already agrees a purchase in week 6, but only through the share-credit gap. With the model corrected (C1 to C8 below) he agrees in week 7. The smallest change that brings him back inside Act II is one figure EV3 leaves open: the deposit on a guaranteed going-business loan, from a fifth to 15%. He then agrees in week 6 (237 of 300 noisy runs; all by week 7), keys in week 8, and ends week 26 poorer than the builder and the mix, so it is no lasting win. Keys inside Act II are impossible without moving rung 3 or the two weeks to keys.

## (a) The run, its tables and its three tests

I extracted both scripts from the file unchanged and ran them with Python 3 (standard library only), deterministic and with `--seeds 300`.

| What | Result |
|---|---|
| Every table in "Results per style" | Reproduced exactly: 128 rows, every "Bought" and "Tests" line, by a line-for-line diff of make_tables.py's output against the file |
| "First week each style could afford" | Reproduced exactly |
| Noisy runs (medians, 10th to 90th, cash at weeks 7 and 26) | Reproduced exactly |
| Greed check line (£2,212 against £2,050; £4,920 against £4,184; £12,891 against £10,804) | Reproduced exactly |

M-01. Confirmed: the tables are what the code prints.

M-02. Corrected: T1 and T2 are vacuous. T1 passes whenever any visible want costs more than one week's clean income; the want list always holds "the next shop on the parade" at £14,000 rising, the block at £36,000 and the other firm at £15,000, so T1 fails only if a week's clean income passes £36,000. T2 counts as "offered" any want whose name ends "(deposit)" (another car on terms, while there are under six) and, after week 7, a £150 street collection and £160 a holding for guards, so it fails only if the idle money is under £150. Measured: with car takings ×10 every style passes both tests while holding 16.6 to 23.7 weeks of income idle (honest £116,394 to racketeer £183,827 at week 26). A sharper pair, run on the same code:
- T1s: in every week 8 to 26, the style has an unbought want that costs more than four weeks of its clean income and whose deposit (a quarter for a loan want) it could reach in 26 weeks of clean income: something worth saving for that saving can reach.
- T2s (run A's G2 wording, the richest style): idle money over four weeks of income needs an offered want whose deposit lies between one week's income and the idle sum.
On the re-run's figures every style passes T1s and the richest passes T2s (the hoarder fails T2s in weeks 9 to 11, by his own choice, which G2 allows). At ×10 car takings six styles fail both. These two can tell a good economy from a broken one; T1 and T2 cannot.

M-03. Corrected: T3 is not computed by the model. ROUTES is a constant table copied from the economy design's effort estimates; nothing in the run changes it. The script itself prints "FAIL" for the squeezed round at £30 (500 against a limit of 400); the file reports "Pass" with an exception. The honest wording is: T3 not tested by this model; the design's own figures fail it for a squeezed round while it lasts.

M-04. Corrected: the greed check (EC-06) is not robust. EC-06's own test is "the greed check at £40". The re-run's greedy squeezes at £30 and does not say why. Measured on the re-run's code:

| Squeeze | Week 7, fair against greedy (deterministic) | Noisy runs (300) where greedy is worth at least the fair round: week 7 / 13 / 26 |
|---|---|---|
| £30, as the re-run | £2,212 against £2,050: pass | 41 / 0 / 0 |
| £40, as EC-06's test | £2,212 against £2,245: fail | 191 / 11 / 2 |
| £30, model corrected (C1 to C8) | £2,146 against £2,163: fail | 127 / 3 / 1 |

The model's squeeze consequences are lighter than the design's run (no board rise under EC-05, no case points, two fixed arrests). There is a deeper problem in the rules' own figures: EC-05 says a shop pays out of up to 60% of its margin before it is squeezed past bearing. In the prices file's section 5 that line is £42 or more for seven of the nine shops (fishmonger £42, grocer £51, launderette £56, newsagent £58, caff £63, chip shop £81, pawn £105); only the tea room (£26) and the ironmonger (£28) are past bearing at £30, and the same seven still bear £40. So on most rounds neither £30 nor £40 is a squeeze in the rules' sense, the tellers and E8.2's closures would not fire, and greed may rightly end richer. The economy pass must either set the round's shops and EC-05's line so that £40 is past bearing, or restate EC-06's standard. None of the part (d) changes below moves this result.

M-05. Code fault: in the week-2 rung climb the third car's £90 deposit is taken from the book and also added to book_out, so it is paid twice. Fixed (switch C1): honest's first affordable shop moves from week 10 to 9, the caff from 13 to 12; other styles by days.

M-06. Code fault: the other firm's loan repayment is sized at 17% (can_buy_on_loan's default) while interest is charged at 18.75%. Fixed (C2): no visible change by week 26.

M-07. Code fault: mix and builder have Ellis's stage set back to "none" at week 12, citing NF09. NF09 says her stage holds without new facts, and the after-the-close merge (CHECK2-DEPTH, rule 1) drops RT2-21's freezes so she keeps running. Neither lets her stage fall. No money effect, because the wash never binds after week 3 (M-25), but the line should go.

M-08. Corrected: worth is inflated by the share credit. A share costs its weekly cut × 20 (property v2, P2); a whole business costs a year of margin plus draw (R2-08), which for the caff is 111 weeks of the margin Frank receives. A share is therefore about a fifth of the price per pound of income. The re-run credits a held share at share × the whole's price, so the builder's half share of the caff, bought for £1,050, is credited at £5,850 and his worth jumps about £4,800 in week 10. P2-06's "builder £17,899" includes about £7,400 of such credit; credited at what was paid (C6) it is £10,454. EV1 says nothing about crediting a held share; the economy pass needs one rule that prices a share and a whole business on the same basis.

M-09. Corrected: learners start only after the story. E7 says every repeat income names its learner from its first repeat ("the buyers' rate falls a tenth for each week it arrives"); the re-run lets lifts fall 3% a week from week 8 only. With E7 as written (lifts from week 2 at ×0.9 a week, switch C3) the racketeer's week-26 worth falls from £12,891 to £11,466 and the greedy's from £10,804 to £7,382; the racketeer's first purchase moves from week 17 to 19. Tobacco's gate officer watches only after six runs, so it does not change inside the story.

## (b) The figures: sourced ones at their sources, tuned ones against what they rest on

M-10. Sourced figures, each opened on 29 November 2026:

| Figure | Source as read | Verdict |
|---|---|---|
| Base rate 14% | HC Deb 15 Oct 1990: "Bank base rates are 14 per cent." | holds |
| Building society rate 14.44% (Jan 1990), 15.24% (Apr 1990) | HC Deb 23 Feb 1994 | holds |
| Small firms 2.91% over base (June 1991) | BoE Quarterly Bulletin 1993: 2.91% June 1991, 2.96% Nov 1992; bulk of term lending 5 to 20 years, some banks none over 10 | holds |
| LGS: 70% guaranteed, 2.5% a year on the guaranteed part | HC Deb 10 Feb 1992 (and 85% guarantee, 2% premium, in task force areas); HC Deb 16 Mar 1993 | holds |
| 75% advanced, Northern, 1988 | HC Deb 7 Mar 1990: Northern 75% in 1988, 69% in 1989 | holds for 1988; the newer 1989 figure, in the same table, is 69%; the deposit column appears to be first-time borrowers' (the page's table is flattened) |
| Under £20,000: North 29%, Y&H 22% (1990) | HC Deb 13 May 1991: freehold properties, percentage of transactions | holds; "properties", not only homes |
| Y&H bands: 5,000 sales at £10,000 to £20,000 averaging £16,000; 15,000 at £20,000 to £30,000 averaging £26,000 | the same answer, tables 2A and 2B (thousands) | holds |
| North £43,655 average, index 48.4 to 93.4 | UK Housing Review 2003/04 tables 47a and 47b | holds |
| North secondary shop yields 8.9% to 9.6% (1994 to 1995) | Hillier Parker via Legal 500 | holds |
| UCB v Pinder: valued 13 Oct 1990 at net profit × 7; 75% lent, the most without indemnity cover; "serviceability first" | Estates Gazette law report | holds, but R2-06 leaves out that the judge found the multiplicand and the ×7 multiplier too high |

M-11. Corrected: the term of a guaranteed loan. The re-run lends four fifths of a going business over 10 years. The Loan Guarantee Scheme's loans were "new term-loans repayable over two to seven years" (HC Deb 2 Jun 1981), and in 1996 "the maximum loan term rises from seven years to ten" (HC Deb 22 Mar 1996). In 1990 the most was seven years. Re-run at seven years, nothing moves (the deposit binds, not the repayment): use seven.

M-12. Added, supports EV3: in 1990 retailing and taxi and cab hire were inside the scheme (they left it in April 1993: HC Deb 14 Dec 1992) and catering left only on 1 September 1996 (HC Deb 22 Mar 1996). A guaranteed loan on a caff, a tea room, a launderette or the other cab firm fits 1990. The average guaranteed loan in 1990-91 was £25,000 and that year's default cost £21.7 million against £84.56 million lent (HC Deb 17 May 1993): such loans often failed, which supports EV3.2's take-back. Whether the scheme lent to buy a going concern stays UNVERIFIED; no page said.

M-13. Arithmetic slip in R2-04: the North's 1990 terrace is 16,700 × 1.05 × (93.4 / 48.4) = about £33,800, not £32,000 (the 5% step was dropped for the North only). No effect on the game's £20,000.

M-14. Tuned figures against what they rest on:
- Wash columns (launderette 40% down to newsagent 8%): the basis given is Arif v HMRC, where Customs reconciled a chip shop's purchases with its sales and found 43% suppressed. That is evidence that a reader catches a gap of that size, the opposite of "shows more without a reader noticing"; it is also money hidden, not money added. The order by input share (cheap inputs hide more) is a fair inference; the percentages are balance figures and should be called so. They change nothing in any run.
- A going business at one year of the owner's take: R2-06 is a restaurant at seven years of net profit that the judge found too high, so it does not support a figure either way. More important: Frank as owner receives only the margin (EV1.5: the business keeps its man, who draws the owner's wage), yet pays for the draw too. That is why whole businesses pay back so slowly against shares (M-08).
- The fifth down, the third of the clean week, the trouble figures: balance figures, marked as such. Fine.
- The house at three times a year's book income: a building society lent on a person's income; the firm's book is not Frank's income. UNVERIFIED either way; flag it.

M-15. Corrected: P2-03 and the ×0.75 row rest on a misreading of his tariff. 3.4.1 (his ruling of 24 Nov, R11, and advisor 372): a fare "pays 2.50 to 3.50 pounds ... at about 60p plus 80p a mile, so a fare is a ride of roughly 2 to 4 miles; most rides run to or from places beyond the Hook". EC-01 gives a Hook fare as "typically £3". The two agree on the money a fare brings. P2-03 compared a 1.5-mile ride (£1.80 against £2.45), which the ruling says is not the typical ride. The main tables stand on this point; the ×0.75 row should be dropped, not used as "the first thing the economy pass should settle". What the pass does need to settle: 3.4.1 says the drivers' fares bring the book about £85 to £95 a week in week one, while EC-02's two cars on a dead rank give the book £130 before costs; the car week should be recomputed from the ride mix, never by scaling.

## (c) The model against the rules

M-16. Clash: the solicitor opens at rung 3. 2.12.2: rung 3 "opens the Harbour Board's counter and a solicitor", and "what opens at each rung opens then and not before" (RT-04). EV1.1 makes every purchase "through a solicitor"; P2 makes a written share "a solicitor if written". So the honest firm, which stops at rung 2 by his ruling of 24 November, can never buy anything, and nobody can take a written share before rung 3. In the re-run the honest, mix and builder styles all take written shares at rung 2 and the honest firm buys the caff and the freehold. With the gate applied (switch C7, written shares falling back to handshakes): the honest firm never buys; the others reach rung 3 on a handshake share and buy as before. MONEY-HANDS' own C-10 cites 2.12.2 for "where the solicitor opens". This is for the keeper, and it is not mine to settle: either rung 3's "solicitor" means one on call (as WI-P03 separates a paid solicitor of his own from the free duty solicitor), so a conveyance at any solicitor in the Exchange is open to all, or the honest firm buys nothing.

M-17. Left out: EV1.1's "about two game weeks from an agreed price to the keys". The model hands over keys the week the price is agreed. Added (C5): income and repayments start two weeks later.

M-18. Modelled beyond the rule: EV3.1's manager "reads the book's last eight weeks"; the model lends after four weeks and averages only Frank's weeks. Counting Mickey's weeks before Frank at about £8 a week (C8) changes nothing, because the deposit binds first.

M-19. Left out: the Widow's tax, £5 a car a week from five cars until answered (economy design 5.8; the lane's S16: "five pound a car a week"). The re-run's own sources list it. Added (C4, paid until a post answers it): the mix's caff moves from week 10 to 11.

M-20. Corrected: P2-08 says "Dirty money cannot buy paper ... needs no rule". The rules give tin money two ways onto paper: a nominee (EV2, with the nominee merge capping what he can front at his believable means), and notes offered to a seller whose law dial is under 0.4, who may take them for a price and holds "paid in notes" (nominee merge, rule 2). Each brings knowers. The hoarder's idle tin is exactly what a player would try these on; the model never offers them, so its claim that the hoarder "never qualifies" is a fact about the model, not the rules.

M-21. Left out: EV1.2's "each sale to Frank on the same parade raises the next owner's asking a tenth" is applied only to a notional "next shop" want, never to the purchases the styles make; EV1.3's willingness (an owner may refuse by temper or attachment) is not modelled; every owner sells at list.

M-22. Cited but left out: P3.1, a business Frank starts on a lease (fitted out in a week, trading from half its usual week and rising a tenth a week). It is the cheapest way to own a front whole in Act II and the obvious first front for a player who wants paper without a solicitor. The re-run lists P3.1 among what it rests on and never uses it.

M-23. Modelled without a rule: two of the wants that carry T2 have prices nowhere in the files: "a street collection for a widow" at £150 and "a man to stand at each holding" at £160 a holding for four weeks. G2 names both as kinds of want, with no price. They should come from data or leave the test.

M-24. Clash between the blueprint and the lane, with money in it: 2.9.1 says that at the landing "Frank's cut comes back into the tin" on night 1; the economy design pays £20 a run; the re-run washes it in weeks 1 and 2. The lane's S03 ends with "an empty envelope returned", S04 has Sheila write "Mickey's account. No charge.", and S19, "the first wash", is stamped week 3 while its conditions name world state only, among them "a run's cut". If 2.9.1 holds, S19 wakes on Tuesday of week 1. Either the runs pay nothing in Act I (and 2.9.1, the economy design's 5.6 and the re-run change) or the first wash is in week 1. Part 2 carries this on (X-09).

M-25. Confirmed with the model corrected: the count's limit never binds after week 3 (P2-04). Decision 3's growth loop (each front raises what can be washed) does no work at these figures; the gate that binds is the deposit, in book money. Decision 3's "clean money is the gate" still bites, through the deposit.

## (d) A first outright buy inside Act II

### What "a first outright buy" is taken to mean

Decision 2 overturned version 2's "no outright purchase": a purchase of a whole business or building, as against a share or a lease, on a loan or not. I count the buy in the week the price is agreed and the deposit paid through the solicitor; the keys follow about two weeks later (EV1.1). Act II is weeks 2 to 6.

### The style

The re-run has no player who builds fronts with focus; its "builder" spends £1,620 on shares and a lease first. I added one, "focused": the builder's income; in week 3 a handshake quarter of the tea room as his first front (£220; a handshake, because no solicitor opens before rung 3); no lease; the count taken in full; then the first whole business the bank will lend on, of the tea room, the launderette and the caff.

### The corrected baseline

Switches C1 to C8 together (M-05, M-06, M-09, M-17, M-08's credit at what was paid, M-16, M-18, M-19). First week each style could afford a shop / first purchase agreed / worth at week 26:

| Run | honest | racketeer | mix | builder | greedy | hoarder | focused |
|---|---|---|---|---|---|---|---|
| Re-run as written | 10/13/£7,841 | 8/17/£12,891 | 8/10/£10,433 | 10/10/£17,899 | 8/20/£10,804 | 11/-/£5,949 | 6/6/£11,197 |
| C1 third car deposit once | 9/12/£7,945 | 8/16/£13,094 | 8/10/£10,543 | 10/10/£18,057 | 8/20/£10,894 | 11/-/£6,039 | 6/6/£11,287 |
| C2 other firm repaid at its rate | 10/13/£7,841 | 8/17/£12,891 | 8/10/£10,433 | 10/10/£17,899 | 8/20/£10,804 | 11/-/£5,949 | 6/6/£11,197 |
| C3 learners from the first repeat | 10/13/£7,841 | 8/19/£11,466 | 8/10/£10,433 | 10/10/£17,899 | 9/23/£7,382 | 11/-/£5,949 | 6/6/£11,197 |
| C4 Widow's tax until a post | 10/13/£7,841 | 8/17/£12,866 | 8/11/£9,814 | 10/10/£17,349 | 8/20/£10,806 | 11/-/£5,949 | 7/7/£10,566 |
| C5 keys two weeks after the deal | 10/13/£7,770 | 8/17/£12,809 | 8/10/£10,361 | 10/10/£17,808 | 8/20/£10,696 | 11/-/£5,949 | 6/6/£11,080 |
| C6 share credited at what was paid | 10/13/£7,841 | 8/17/£10,356 | 8/10/£10,433 | 11/12/£10,454 | 8/20/£8,324 | 11/-/£5,949 | 7/7/£9,502 |
| C7 solicitor at rung 3 | -/-/£7,259 | 8/17/£12,891 | 8/10/£10,433 | 10/10/£17,899 | 8/20/£10,804 | -/-/£5,949 | 6/6/£11,197 |
| C8 the bank reads Mickey's weeks | 10/13/£7,841 | 8/17/£12,891 | 8/10/£10,433 | 10/10/£17,899 | 8/20/£10,804 | 11/-/£5,949 | 6/6/£11,197 |
| All corrections | -/-/£6,826 | 8/18/£9,067 | 8/10/£9,921 | 11/13/£9,921 | 8/22/£7,677 | -/-/£6,039 | 7/7/£8,962 |

(The racketeer's and the greedy's first purchase is the other cab firm, on a premises loan with a third down.)

M-26. On the re-run's own figures the focused player already agrees the tea room in week 6. The re-run's "inside Act II for nobody" holds only for its seven styles, and the focused week-6 buy rests on the share-credit gap: his £220 quarter share is credited at £1,750, cutting the deposit to £1,050.

### The smallest change

Searched with the corrected model over the figures EV1 to EV9 leave open (the deposit on a going business, the weeks to keys, the trouble cost, the share multiple; never the fare and never a price). The binding constraint is the deposit in book money in week 6: the focused player holds £1,163 against £1,406 needed (£1,356 plus a £50 margin). Neither the trouble cost (£25 a week; £100 over weeks 3 to 6) nor a cheaper first share closes the gap; the deposit does.

| Deposit on a guaranteed going-business loan | Focused: deal / keys (deterministic) | Noisy, 300 runs: deal in weeks 2 to 6 | Mix | Builder | Racketeer, greedy | Honest |
|---|---|---|---|---|---|---|
| A fifth (the re-run) | 7 / 9 | 1 of 300 (all by week 8; 246 by week 7) | 10 | 13 | 18, 22 | never (M-16) |
| 15% | 6 / 8 | 237 of 300 (all by week 7) | 9 | 11 | 18, 22 | never |
| 12.5% | 6 / 8 | 292 of 300 | 8 | 11 | 18, 22 | never |
| 10%, keys in one week | 5 / 6 | median 5 (10th to 90th 5 to 6) | 7 | 10 | 18, 22 | never |

M-27. Recommended: 15% down on a guaranteed going-business loan, the one figure changed. Premises loans (two thirds), the house (three quarters), every price and the tariff stay as they are. Side effects by style, corrected model, deterministic: focused deal week 7 to 6, worth at week 26 £8,962 to £9,049; mix 10 to 9 (£9,921 to £9,956); builder 13 to 11 (£9,921 to £10,003); racketeer and greedy unchanged (their first buy is the other firm, on a premises loan; worth +£60 and nil); honest and hoarder unchanged; lazy unchanged. 12.5% is the choice if "inside Act II" must hold in almost every run; it moves the mix to week 8 as well. Keys inside Act II need either keys in one week and 10% down, or rung 3 before week 5; neither is a small change and I do not recommend them.

M-28. What 15% rests on: with the scheme guaranteeing 70% of a loan of 85% of the price, the bank's own money at risk is about 25.5% of the price, the same exposure as an uninsured 75% loan, the most UCB could lend without indemnity cover (R2-06). That a bank lent 85% on a going concern in 1990 is UNVERIFIED; no page reached says what deposit the scheme's lenders asked.

M-29. No style gets an easy lasting win at 15%:
- the focused player ends week 26 poorer than the builder and the mix (£9,049 against £10,003 and £9,956): buying the tea room early is not the best road, only the first;
- no book falls below nothing in any of 300 noisy runs of any building style (no missed bank Friday, so EV3.2's take-back never fires);
- T1s and T2s pass (M-02); GD-07 holds (every style still has a named want, the freehold's or the terrace's deposit, out of reach at week 7); MP-02's ratio for the focused player is 4.0, inside 3 to 10; nobody rich by week 3 (the focused player is worth £490, under the tea room's £1,017 deposit alone);
- the greed check is exactly as before the change (M-04): it fails for reasons the deposit does not touch.

## (e) MONEY-HANDS against the evening decisions

Decision 5 asks for washing that is easy on screen, easy to understand and fun, and his rulings forbid a spreadsheet game. MONEY-HANDS meets most of it: one counter scene with three lines, the Money page in three lines, prices said by people, no totals. Findings:

M-30. Corrected: H-04's bank line says "Four fifths, Mr Nowak, ten years". The scheme's maximum term in 1990 was seven years (M-11). Say seven; "Forty-one pounds every Friday" becomes about £48 for the caff.

M-31. Corrected: H-04 lets the manager "say so to a constable (part 1, R4-02)". R4-02 is the Drug Trafficking Offences Act's s.24, which protects a report about drug proceeds only; Frank's money is never drug money, and in 1990 laundering law reached nothing else (R4-08). The manager may still talk, as any person may (law 1), but the line should not rest on R4-02.

M-32. Corrected: H-01's "With the launderette in, a hundred and twenty" is right only for the launderette owned whole (its column £168 a week, about £24 a day). A quarter share adds the £60 floor, about £9 a day: "a hundred and four".

M-33. Missing, against "easy to understand": nothing tells a player that a purchase is within reach. No totals are shown and Sheila speaks about the deposit only "before he signs" (H-03). A player who never asks an owner "Would you sell?" never learns he could. Rule-level fix (law 1, reusing EV5's count line and H-03): when the book will stand the deposit on something Frank has asked the price of, Sheila says so once at the count, in her words ("The book'd stand the tea room's deposit now, love"). No new screen.

M-34. Corrected in citation: H-09 rests the after-the-story reader on NF09. The after-the-close merge replaces NF09 by dropping RT2-21's freezes, so after the close seen spending is read by EV7.2 with the town running as before. Same effect, right source.

M-35. Easy to understand, measured by counting: a first purchase asks the player to meet five new things at once (the owner's price, three offers, the solicitor, the bank's deposit, two weeks to keys), and under M-16 a sixth (no solicitor before rung 3), which H-03 does not say. Fun holds: H-07 to H-09 are real choices with risk both ways. No spreadsheet: holds; the Friday lines on Open ("Bank, forty-one, Friday") grow one per loan, so a player with five holdings reads five Friday lines; that is still words, but R-03's "repeat as a line" from the experience pass should fold them into one ("The bank, Fridays, as usual") once they are routine.

## What the economy pass should take from this

1. Price a share and a whole business on one basis before anything else (M-08); the share-credit gap is the largest error in the run.
2. Replace T1 and T2 with T1s and T2s (M-02), and model EC-05 and 2.17 before trusting the greed check (M-04).
3. Drop the ×0.75 tariff row (M-15); recompute EC-02's car week from 3.4.1's ride mix.
4. Settle the solicitor at rung 3 against EV1.1 and the honest firm (M-16), and 2.9.1's night-one cut against the lane's S19 (M-24).
5. Adopt 15% down on a guaranteed going-business loan, seven years, if a focused front-builder's buy inside Act II is wanted (M-27).

## Re-check of 15 findings

Population: M-01 to M-35. Drawn with Python's random module, seed 1717 (random.seed(1717); random.sample(range(1, 36), 15)): M-02, M-05, M-08, M-10, M-12, M-14, M-15, M-17, M-18, M-20, M-21, M-23, M-30, M-32, M-34. Each checked again at its source as a strict reviewer would; fixed once where needed.

| Finding | Checked again against | Result |
|---|---|---|
| M-02 | the ×10 run; tests() in the script; G2's wording | Kept |
| M-05 | the rung-climb lines of week(); the C1 run | Kept |
| M-08 | P2's table; business_price(); the C6 run (£10,454) | Kept |
| M-10 | each page re-read | Corrected: the deposit column's owner is now "appears to be first-time borrowers'", as the flattened table cannot show it for certain |
| M-12 | the catering date had been seen only in a search result; HC Deb 22 Mar 1996 fetched and read | Corrected: now read on the page, which also gives "the maximum loan term rises from seven years to ten", so M-11 and M-30 are sourced, not inferred |
| M-14 | Arif row in ECONOMY-RESEARCH; the EG report of UCB v Pinder | Kept |
| M-15 | 3.4.1's full text; EC-01 | Corrected in scope: added the £85 to £95 in 3.4.1 against EC-02, which the pass must reconcile |
| M-17 | EV1.1; buy_business() | Kept |
| M-18 | EV3.1; can_buy_on_loan(); the C8 run | Kept |
| M-20 | the nominee merge, rule 2; EV2.2 | Kept |
| M-21 | EV1.2, EV1.3; wants_visible() | Kept |
| M-23 | a search of every file for a street collection's price and for a guard's weekly price | Kept: neither has a price anywhere |
| M-30 | HC Deb 2 Jun 1981; HC Deb 22 Mar 1996 | Corrected: the repayment at seven years is now worked (about £48) |
| M-32 | the wash column code; H-01 | Kept |
| M-34 | NF09; CHECK2-DEPTH's after-the-close rule 1 | Corrected: the finding first said only "fine"; it now names the right source |

Ten kept, five corrected (one label, one source upgraded, two scopes, one citation), none dropped.

## Sources (all read 29 November 2026)

- HC Deb 15 Oct 1990, interest rates: https://api.parliament.uk/historic-hansard/written-answers/1990/oct/15/interest-rates
- HC Deb 23 Feb 1994, mortgage interest rates: https://api.parliament.uk/historic-hansard/written_answers/1994/feb/23/mortgage-interest-rates
- HC Deb 7 Mar 1990, home ownership: https://api.parliament.uk/historic-hansard/written-answers/1990/mar/07/home-ownership
- HC Deb 13 May 1991, housing statistics: https://api.parliament.uk/historic-hansard/written-answers/1991/may/13/housing-statistics
- UK Housing Review 2003/04, tables 47a and 47b: https://www.ukhousingreview.org.uk/ukhr0304/tables%26figures/03-047ab.pdf
- Bank of England Quarterly Bulletin 1993, bank lending to small businesses: https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/1993/bank-lending-to-small-businesses.pdf
- HC Deb 2 Jun 1981, loan guarantee scheme: https://api.parliament.uk/historic-hansard/written_answers/1981/jun/02/loan-guarantee-scheme
- HC Deb 10 Feb 1992, loan guarantee scheme: https://api.parliament.uk/historic-hansard/written-answers/1992/feb/10/loan-guarantee-scheme
- HC Deb 14 Dec 1992, small firms loan guarantee scheme: https://api.parliament.uk/historic-hansard/written-answers/1992/dec/14/small-firms-loan-guarantee-scheme
- HC Deb 16 Mar 1993, loan guarantee scheme: https://api.parliament.uk/historic-hansard/commons/1993/mar/16/loan-guarantee-scheme
- HC Deb 17 May 1993, loan guarantee scheme: https://api.parliament.uk/historic-hansard/written-answers/1993/may/17/loan-guarantee-scheme
- HC Deb 22 Mar 1996, small firms loan guarantee scheme: https://api.parliament.uk/historic-hansard/written_answers/1996/mar/22/small-firms-loan-guarantee-scheme
- UCB Bank v David J Pinder, Estates Gazette (read to 100,000 of 103,415 characters): https://www.estatesgazette.co.uk/?p=442603
- Hillier Parker secondary property rent index, Nov 1995: https://www.legal500.com/intelligence/united-kingdom/real-estate-and-construction/secondary-property-rent-index-november-1995

Not reached: what deposit a 1990 bank asked on a guaranteed loan; whether the scheme financed buying a going concern; any 1990 northern shop or launderette sale price; a 1990 building society's income multiple for the self-employed.

## Appendix: how to run the checker

The checker is the re-run's own money_rerun.py with switches added (the diff below; every switch off reproduces the re-run exactly), plus five short runners. Python 3, standard library only. Put money_rerun.py (from the re-run file), check_model.py (money_rerun.py with the diff applied) and the runners in one folder, then:

- `python3 corrections.py` prints the corrections table in (d);
- `python3 part_d.py 300` prints the deposit and keys search;
- `python3 part_d_report.py` prints the full evaluation with 300 seeds;
- `python3 sharp_tests.py` prints T1s and T2s on the re-run, at ×10 and at the recommended figures.

### check_model.py: the diff against money_rerun.py

```diff
--- money_rerun.py	2026-11-29 08:58:59.477896425 +0000
+++ check_model.py	2026-11-29 09:09:11.590903034 +0000
@@ -15,6 +15,21 @@
 import statistics
 
 WEEKS = 26
+# Checker's switches (job 17). All False/default reproduces the re-run exactly.
+CFG = dict(
+    fix_terms=False,        # C1: third car's deposit taken once, not twice
+    fix_other_rate=False,   # C2: other firm's repayment sized at the rate it is charged
+    learners_early=False,   # C3: E7 learners from the first repeat, not only after week 7
+    widow_tax=False,        # C4: economy design 5.8, £5 a car from five cars until a post answers it
+    keys_delay=0,           # C5: EV1.1, keys about two weeks after the price is agreed
+    credit_paid=False,      # C6: a held share credited at what was paid, not at its slice of the whole
+    rung3_paper=False,      # C7: 2.12.2, the solicitor opens at rung 3: written shares and purchases need rung 3
+    mickey_weeks=0,         # C8: EV3.1, the manager reads the book's last eight weeks (Mickey's weeks before Frank's)
+    mickey_clean=0.0,
+    hist_min=4,
+    deposit_biz=None,       # part (d): deposit share on a going business (None: the re-run's fifth)
+    share_mult=20,          # P2's share price multiple
+)
 STORY_WEEKS = 7          # the story: about seven game weeks from 15 Oct 1990
 
 # ---------------------------------------------------------------- figures
@@ -104,7 +119,7 @@
 
 
 # ---------------------------------------------------------------- styles
-STYLES = ['honest', 'racketeer', 'mix', 'lazy', 'builder', 'greedy', 'hoarder']
+STYLES = ['honest', 'racketeer', 'mix', 'lazy', 'builder', 'greedy', 'hoarder', 'focused']
 STYLE_NOTES = {
     'honest': "economy design: fares, gentle debts, cars on terms, fronts bought clean; no night money after the debts",
     'racketeer': "economy design: every lever, Ellis bought, handshake shares",
@@ -113,6 +128,7 @@
     'builder': "chaos test's patient player: mix's income, every pound into fronts, the count taken in full",
     'greedy': "chaos test's greedy exploiter: the round squeezed at £30 a shop, the count pushed",
     'hoarder': "chaos test's hoarder: mix's income, buys nothing past running costs",
+    'focused': "checker's front-builder with focus: builder's income, a handshake share of the tea room as the first front, no lease, the first whole business the bank will finance",
 }
 
 
@@ -176,7 +192,7 @@
 
     def wash_limit(self, drivers_takings, frank_fares):
         lim = 7 * COUNT_DAY + WASH_DRIVERS * drivers_takings + WASH_FRANK * frank_fares
-        lim += sum(self.front_column(f) for f in self.fronts)
+        lim += sum(self.front_column(f) for f in self.fronts if f.get('from_week', 0) <= self.cur_week)
         if self.other_firm:   # its cars' fares count as drivers' fares
             lim += WASH_DRIVERS * 4 * CAR_GOOD
         if self.ellis == 'investigating':
@@ -187,14 +203,14 @@
         h = self.clean_hist[-n:]
         return sum(h) / len(h) if h else 0.0
 
-    def add_loan(self, what, principal, rate, repay):
+    def add_loan(self, what, principal, rate, repay, start=0):
         if principal > 0 and repay > 0:
-            self.loans.append(dict(what=what, balance=principal, rate=rate, repay=repay))
+            self.loans.append(dict(what=what, balance=principal, rate=rate, repay=repay, start=start))
 
     def service_loans(self):
         paid = 0.0
         for L in self.loans:
-            if L['balance'] <= 0:
+            if L['balance'] <= 0 or L.get('start', 0) > self.cur_week:
                 continue
             interest = L['balance'] * L['rate'] / 52
             pay = min(L['repay'], L['balance'] + interest)
@@ -217,8 +233,13 @@
         deposit = price * (1 - share)
         repay = annuity_week(price * share, rate, years)
         ok_deposit = self.book >= deposit + 50
-        ok_service = (len(self.clean_hist) >= 4 and
-                      repay <= self.tune['service_share'] * self.avg_clean())
+        hist = [CFG['mickey_clean']] * CFG['mickey_weeks'] + self.clean_hist
+        h8 = hist[-8:]
+        avg8 = sum(h8) / len(h8) if h8 else 0.0
+        ok_service = (len(hist) >= CFG['hist_min'] and
+                      repay <= self.tune['service_share'] * avg8)
+        if CFG['rung3_paper'] and self.rung < 3:
+            ok_service = False
         if self.baseline:     # version 2: no loan, outright only from the book
             return self.book >= price + 50, price, 0.0
         return ok_deposit and ok_service, deposit, repay
@@ -231,13 +252,18 @@
         repay = annuity_week(loan, t['mortgage_rate'], t['mortgage_years'])
         ok = (self.book >= deposit + 50 and loan <= t['income_multiple'] * annual_income
               and len(self.clean_hist) >= 4)
+        if CFG['rung3_paper'] and self.rung < 3:
+            ok = False
         if self.baseline:
             return self.book >= price + 50, price, 0.0
         return ok, deposit, repay
 
     def buy_front_share(self, trade, share, written, week):
-        price = SHOPS[trade]['margin'] * share * SHARE_YEARS
+        price = SHOPS[trade]['margin'] * share * CFG['share_mult']
         pot = 'book' if written else 'tin_or_book'
+        if written and CFG['rung3_paper'] and self.rung < 3:
+            written = False          # no solicitor before rung 3: the same share on a handshake
+            pot = 'tin_or_book'
         if written and self.book >= price + 30:
             self.book -= price
         elif not written and self.tin - self.reserve >= price + 20:
@@ -247,7 +273,7 @@
         else:
             return False
         self.fronts.append(dict(trade=trade, share=share, written=written, whole=False,
-                                freehold=False, repay=0.0))
+                                freehold=False, repay=0.0, paid=price, from_week=0))
         self.assets.append(dict(what=f'{trade} share', value=price))
         self.log.append((week, f"{'written' if written else 'handshake'} share {share:.2f} of the {trade} £{price:.0f} ({pot})"))
         self.note_first('share', week)
@@ -256,20 +282,30 @@
     def buy_business(self, trade, week):
         full = business_price(trade, self.tune)
         held = sum(f['share'] for f in self.fronts if f['trade'] == trade and not f['whole'])
-        price = full * (1 - held)          # an existing share is credited (EV1.2 on the usual week)
+        paid = sum(f.get('paid', 0) for f in self.fronts if f['trade'] == trade and not f['whole'])
+        if CFG['credit_paid']:
+            price = full - paid
+        else:
+            price = full * (1 - held)          # an existing share is credited (EV1.2 on the usual week)
+        bshare = self.tune['biz_loan_share'] if CFG['deposit_biz'] is None else 1 - CFG['deposit_biz']
         ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_shop'],
                                                   rate=self.tune['biz_loan_rate'],
-                                                  share=self.tune['biz_loan_share'], week=week)
+                                                  share=bshare, week=week)
         if not ok:
             return False
         self.book -= deposit
-        # an existing share in this trade is bought out with the rest
-        self.fronts = [f for f in self.fronts if f['trade'] != trade]
+        keys = week + CFG['keys_delay']
+        # an existing share in this trade is bought out with the rest (it pays its cut until the keys)
+        for f in self.fronts:
+            if f['trade'] == trade and not f['whole']:
+                f['until_week'] = keys
         self.fronts.append(dict(trade=trade, share=1.0, written=True, whole=True,
-                                freehold=False, repay=0.0))
+                                freehold=False, repay=0.0, from_week=keys))
         self.assets = [a for a in self.assets if a['what'] != f'{trade} share']
         self.assets.append(dict(what=trade, value=full))
-        self.add_loan(trade, price - deposit, self.tune['biz_loan_rate'], repay)
+        self.add_loan(trade, price - deposit, self.tune['biz_loan_rate'], repay, start=keys)
+        self.note_first('agreed', week)
+        self.note_first('keys', keys)
         how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week to the bank'
         extra = f" (his {held:.2f} share credited)" if held else ''
         self.log.append((week, f"bought the {trade} (business, leasehold) £{full:.0f}{extra}, paid £{price:.0f}: {how}"))
@@ -294,6 +330,7 @@
         how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week'
         self.log.append((week, f"bought the empty unit's freehold £{price:,}: {how}"))
         self.note_first('building', week)
+        self.note_first('agreed', week)
         return True
 
     def buy_block(self, week):
@@ -308,6 +345,7 @@
         self.lets += [25, 25, 28]      # two flats at £25 (prices file s.3) and the shop below
         self.log.append((week, f"bought a parade block (shop and two flats) £{price:,}: £{deposit:.0f} down, £{repay:.0f} a week"))
         self.note_first('block', week)
+        self.note_first('agreed', week)
         return True
 
     def buy_house(self, week):
@@ -323,6 +361,7 @@
         how = 'outright' if repay == 0 else f'£{deposit:.0f} down, £{repay:.0f} a week mortgage'
         self.log.append((week, f"bought a terrace £{price}: {how}"))
         self.note_first('house', week)
+        self.note_first('agreed', week)
         return True
 
     def buy_other_firm(self, week):
@@ -337,12 +376,15 @@
         self.assets.append(dict(what='other firm', value=price))
         self.log.append((week, f"bought the other cab firm £{price}: £{deposit:.0f} down, £{repay:.0f} a week"))
         self.note_first('other_firm', week)
+        self.note_first('agreed', week)
         return True
 
     # -------- the week
     def week(self, w):
         st = self.style
         after = w > STORY_WEEKS
+        self.cur_week = w
+        self.fronts = [f for f in self.fronts if f.get('until_week', 999) > w]
         book_in = tin_in = book_out = tin_out = 0.0
         income_before = 0.0           # MP-02: income before outgoings, one-offs out
         opening = self.book + self.tin
@@ -352,7 +394,9 @@
             self.rung = 2
             if st != 'lazy':
                 self.terms.append(TERMS_WEEKS)     # the third car on terms (OSP s32)
-                self.book -= TERMS_DOWN; book_out += TERMS_DOWN
+                if not CFG['fix_terms']:
+                    self.book -= TERMS_DOWN
+                book_out += TERMS_DOWN
         if self.rung >= 2 and st not in ('lazy',):
             self.good_rank = True
         if (self.rung == 2 and st not in ('honest', 'lazy') and self.fronts and self.round_shops
@@ -392,6 +436,8 @@
         # ---- fronts (EV6.1): whole = its profit to the book; share = its cut
         for f in self.fronts:
             s = SHOPS[f['trade']]
+            if f.get('from_week', 0) > w:
+                continue
             if f['whole']:
                 prof = self.jitter(s['margin'])
                 book_in += prof; income_before += prof
@@ -437,7 +483,7 @@
             if w >= 3 and self.round_shops == 0:
                 self.round_shops, self.rounds = 8, 1
                 if st == 'greedy':
-                    self.round_rate = 30
+                    self.round_rate = CFG.get('greedy_rate', 30)
             if w >= 5 and self.rounds == 1 and st == 'racketeer':
                 self.round_shops += 6; self.rounds = 2
             if w >= 5 and self.rounds == 1 and st == 'greedy':
@@ -446,13 +492,15 @@
                 night += LOAN_BOOK_CAP * LOAN_RATE * (0.75 if w > 6 else 1.0)
             if w >= 2:   # lifts once Rita opens (rung 2), a fifth less each extra piece
                 lifts = 100 * (0.97 ** max(0, w - STORY_WEEKS))   # E7 buyers learn after the story
+                if CFG['learners_early']:
+                    lifts = 100 * (0.9 ** (w - 2))   # E7: the buyers' rate falls a tenth each week the same kind arrives
                 night += lifts
                 tin_out += 25
-        if st in ('mix', 'builder', 'hoarder'):
+        if st in ('mix', 'builder', 'hoarder', 'focused'):
             self.tobacco_cases = 1 if w >= 2 else 0
             if w >= 3 and self.round_shops == 0:
                 self.round_shops, self.rounds = 4, 1
-            if w >= 2 and st != 'builder':
+            if w >= 2 and st not in ('builder', 'focused'):
                 night += 20      # a little lending, net
         # tobacco: after the story the gate officer learns (E7): one case less each 4 weeks
         cases = self.tobacco_cases
@@ -473,10 +521,12 @@
         income_before += night
         # cash outgoings: posts, Ellis
         tin_out += self.posts * POST_WAGE
+        if CFG['widow_tax'] and self.cars() >= 5 and not self.posts:
+            tin_out += 5 * self.cars()        # economy design 5.8: until a post answers it
         if self.ellis == 'bought':
             tin_out += ELLIS_WEEK
         # arrests for the greedy: a week's night halved and the brief's fee
-        if st == 'greedy' and w in (6, 9):
+        if st == 'greedy' and w in CFG.get('greedy_arrests', (6, 9)):
             self.arrests += 1
             tin_out += night / 2 + 100
 
@@ -487,7 +537,7 @@
             self.tin = 0.0
 
         # ---- Ellis (EC-11, 2.6): investigating in Act II for styles with night work
-        if st in ('racketeer', 'greedy', 'mix', 'builder') and w >= 5 and self.ellis == 'none':
+        if st in ('racketeer', 'greedy', 'mix', 'builder', 'focused') and w >= 5 and self.ellis == 'none':
             self.ellis = 'investigating'
         if st in ('racketeer', 'greedy') and w >= 4 and self.ellis != 'bought':
             self.reserve = ELLIS_PRICE
@@ -497,7 +547,7 @@
                 self.log.append((w, "bought DS Ellis £800 from the tin"))
         if st == 'greedy' and w >= 6 and self.ellis != 'bought':
             self.ellis = 'investigating'
-        if after and st in ('mix', 'builder') and w >= 12:
+        if after and st in ('mix', 'builder', 'focused') and w >= 12 and not CFG.get('ellis_holds'):
             self.ellis = 'none'      # NF09: her stage holds without new facts; heat lifts
 
         # ---- the count (EV5): take it, push it, hold back
@@ -541,8 +591,11 @@
         for trade, key in (('tea room', 'can_shop_small'), ('caff', 'can_shop_caff')):
             full = business_price(trade, t)
             held = sum(f['share'] for f in self.fronts if f['trade'] == trade and not f['whole'])
-            ok, _, _ = self.can_buy_on_loan(full * (1 - held), t['loan_years_shop'],
-                                            rate=t['biz_loan_rate'], share=t['biz_loan_share'])
+            paid = sum(f.get('paid', 0) for f in self.fronts if f['trade'] == trade and not f['whole'])
+            price = full - paid if CFG['credit_paid'] else full * (1 - held)
+            bshare = t['biz_loan_share'] if CFG['deposit_biz'] is None else 1 - CFG['deposit_biz']
+            ok, _, _ = self.can_buy_on_loan(price, t['loan_years_shop'],
+                                            rate=t['biz_loan_rate'], share=bshare)
             if ok:
                 self.note_first(key, w)
         ok, _, _ = self.can_buy_on_loan(PRICES['unit_freehold'], t['loan_years_bldg'])
@@ -586,6 +639,9 @@
         elif st == 'honest':
             if w >= 4 and not self.fronts:
                 self.buy_front_share('launderette', 0.25, True, w)
+        elif st == 'focused':
+            if w >= 3 and not self.fronts:
+                self.buy_front_share('tea room', 0.25, False, w)
         # a lease (P2) of the empty unit, the first paper deal
         if (st in ('builder', 'honest') and not self.lease and not hasattr(self, 'building_repay') and w >= 4
                 and self.book >= PRICES['lease_deposit'] + 300):
@@ -610,8 +666,16 @@
             'mix': ['caff', 'building', 'house', 'other_firm', 'block'],
             'racketeer': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
             'greedy': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
+            'focused': ['FIRST', 'building', 'chip shop', 'house', 'block', 'other_firm'],
         }[st]
+        if st == 'focused' and not any(f['whole'] for f in self.fronts):
+            for t in ('tea room', 'launderette', 'caff'):
+                if self.buy_business(t, w):
+                    return
+            return
         for want in order:
+            if want == 'FIRST':
+                continue
             if want in SHOPS:
                 if any(f['trade'] == want and f['whole'] for f in self.fronts):
                     continue
```

### run_checks.py

```python
"""Job 17 checker runs. Imports check_model (the re-run with switches)."""
import sys, json, random, statistics, copy
import check_model as m

BASE = dict(m.CFG)
def run(cfg=None, styles=None, scale=1.0, tune=None):
    m.CFG.clear(); m.CFG.update(BASE); m.CFG.update(cfg or {})
    m.CAR_DEAD, m.CAR_GOOD, m.CONTRACT = [round(x * scale) for x in (130, 210, 40)]
    out = {}
    for st in styles or m.STYLES:
        f, rows = m.run_style(st, tune or m.TUNE)
        t = m.tests(f, rows)
        shop = min(f.firsts.get('can_shop_small', 99), f.firsts.get('can_shop_caff', 99))
        out[st] = dict(shop=shop, agreed=f.firsts.get('agreed', 99), keys=f.firsts.get('keys', f.firsts.get('agreed', 99)),
                       w7=rows[6]['worth'], w26=rows[-1]['worth'], cash26=rows[-1]['book']+rows[-1]['tin'],
                       T1=not t['T1_fail_weeks'], T2=not t['T2_fail_weeks'], mp02=round(t['mp02'],1),
                       idle26=round(t['idle_weeks_w26'],1), log=f.log, firsts=f.firsts,
                       minbook=min(r['book'] for r in rows), rung3=f.firsts.get('rung3', 99),
                       clean26=rows[-1]['clean'], book6=rows[5]['book'], tin6=rows[5]['tin'])
    m.CFG.clear(); m.CFG.update(BASE)
    m.CAR_DEAD, m.CAR_GOOD, m.CONTRACT = 130, 210, 40
    return out

def noisy(cfg, st, seeds=300, key='agreed'):
    m.CFG.clear(); m.CFG.update(BASE); m.CFG.update(cfg or {})
    vals, t1, t2, minbook = [], 0, 0, []
    for s in range(seeds):
        rng = random.Random(1000 + s)
        f, rows = m.run_style(st, m.TUNE, rng=rng, noise=0.15)
        t = m.tests(f, rows)
        vals.append(f.firsts.get(key, 99))
        t1 += bool(t['T1_fail_weeks']); t2 += bool(t['T2_fail_weeks'])
        minbook.append(min(r['book'] for r in rows))
    m.CFG.clear(); m.CFG.update(BASE)
    q = lambda xs, p: sorted(xs)[int(p * (len(xs) - 1))]
    return dict(median=statistics.median(vals), p10=q(vals,.1), p90=q(vals,.9), T1fails=t1, T2fails=t2,
                neg_book_runs=sum(1 for x in minbook if x < 0), min_book=min(minbook))
```

### corrections.py

```python
import run_checks as r
C = [
 ('re-run as written', {}),
 ('C1 third car deposit once', {'fix_terms': True}),
 ('C2 other firm repay at its rate', {'fix_other_rate': True}),
 ('C3 learners from the first repeat (lifts)', {'learners_early': True}),
 ("C4 Widow's tax until a post", {'widow_tax': True}),
 ('C5 keys two weeks after the deal', {'keys_delay': 2}),
 ('C6 share credited at what was paid', {'credit_paid': True}),
 ('C7 solicitor at rung 3 (paper)', {'rung3_paper': True}),
 ("C8 bank reads Mickey's weeks too", {'mickey_weeks': 8, 'mickey_clean': 8.0}),
]
ALL = {}
for _, c in C[1:]: ALL.update(c)
C.append(('all corrections', ALL))
styles = ['honest','racketeer','mix','builder','greedy','hoarder','focused']
def main():
    print('| Run | ' + ' | '.join(styles) + ' |')
    print('|---|' + '---|'*len(styles))
    res = {}
    for name, cfg in C:
        out = r.run(cfg)
        res[name] = out
        cells = []
        for st in styles:
            v = out[st]
            a = v['agreed']; s = v['shop']
            cells.append(f"{s if s<99 else '-'}/{a if a<99 else '-'}/£{v['w26']:,.0f}")
        print(f"| {name} | " + ' | '.join(cells) + ' |')
    import pickle; pickle.dump({k:{s:{kk:vv for kk,vv in v.items() if kk!='log'} for s,v in o.items()} for k,o in res.items()}, open('corr.pkl','wb'))
    o = res['all corrections']
    for st in styles: print(st, o[st]['log'][:3], 'tests', o[st]['T1'], o[st]['T2'], o[st]['mp02'], 'minbook', round(o[st]['minbook']))

if __name__=='__main__':
    main()
```

### part_d.py

```python
"""Part (d): smallest changes to open figures so a focused front-builder buys inside Act II."""
import random, statistics, copy, itertools
import check_model as m
from corrections import ALL
BASE = dict(m.CFG)
TUNE0 = copy.deepcopy(m.TUNE)

def setup(cfg, tune):
    m.CFG.clear(); m.CFG.update(BASE); m.CFG.update(cfg)
    m.TUNE.clear(); m.TUNE.update(copy.deepcopy(TUNE0)); m.TUNE.update(tune)

def evaluate(cfg, tune, seeds=300):
    setup(cfg, tune)
    det = {}
    for st in m.STYLES:
        f, rows = m.run_style(st, m.TUNE)
        t = m.tests(f, rows)
        # GD-07: a named want out of reach at week 7 (the terrace's deposit or the freehold's)
        r7 = rows[6]
        house_dep = m.PRICES['house'] * (1 - m.TUNE['mortgage_share'])
        bldg_dep = m.PRICES['unit_freehold'] * (1 - m.TUNE['loan_share'])
        gd07 = r7['book'] < min(house_dep, bldg_dep) + 50
        det[st] = dict(agreed=f.firsts.get('agreed', 99), keys=f.firsts.get('keys', 99), w7=rows[6]['worth'],
                       w13=rows[12]['worth'], w26=rows[-1]['worth'], T1=not t['T1_fail_weeks'],
                       T2=not t['T2_fail_weeks'], mp02=t['mp02'], gd07=gd07, minbook=min(r['book'] for r in rows),
                       rich3=rows[2]['worth'], log=f.log)
    ec06 = all(det['greedy'][k] < det['racketeer'][k] for k in ('w7', 'w13', 'w26'))
    noisy = {}
    for st in ('focused', 'builder', 'mix', 'racketeer', 'greedy', 'honest'):
        ag, neg = [], 0
        for s in range(seeds):
            f, rows = m.run_style(st, m.TUNE, rng=random.Random(1000 + s), noise=0.15)
            ag.append(f.firsts.get('agreed', 99)); neg += min(r['book'] for r in rows) < 0
        q = lambda xs, p: sorted(xs)[int(p * (len(xs) - 1))]
        noisy[st] = dict(med=statistics.median(ag), p10=q(ag, .1), p90=q(ag, .9), neg=neg)
    setup({}, {})
    return det, ec06, noisy

if __name__ == '__main__':
    import sys
    grid = []
    for dep in (0.20, 0.175, 0.15, 0.125, 0.10):
        for keys in (2, 1):
            for mc in (25,):
                grid.append(({**ALL, 'deposit_biz': dep, 'keys_delay': keys}, {'matter_cost': mc}, f"deposit {dep:.3f}, keys {keys} wk"))
    for cfg, tune, name in grid:
        det, ec06, noisy = evaluate(cfg, tune, seeds=int(sys.argv[1]) if len(sys.argv) > 1 else 300)
        fo = det['focused']; nf = noisy['focused']
        print(f"{name}: focused deal {fo['agreed']} keys {fo['keys']} (noisy deal median {nf['med']}, 10th-90th {nf['p10']}-{nf['p90']}); "
              f"EC-06 {'ok' if ec06 else 'FAIL'}; GD-07 {'ok' if all(d['gd07'] for d in det.values()) else 'FAIL '+str([s for s,d in det.items() if not d['gd07']])}; "
              f"T1/T2 {'ok' if all(d['T1'] and d['T2'] for d in det.values()) else 'FAIL'}; "
              f"neg book runs {sum(v['neg'] for v in noisy.values())}; "
              + ", ".join(f"{s} {det[s]['agreed']}" for s in ('honest','racketeer','mix','builder','greedy')))
```

### part_d_report.py

```python
import part_d as p, check_model as m
from corrections import ALL
configs = [('corrected, a fifth down (as re-run)', {**ALL, 'keys_delay': 2}),
           ('corrected, 15% down on a going business', {**ALL, 'keys_delay': 2, 'deposit_biz': 0.15}),
           ('corrected, 12.5% down', {**ALL, 'keys_delay': 2, 'deposit_biz': 0.125}),
           ('re-run as written, 15% down on a going business', {'deposit_biz': 0.15})]
for name, cfg in configs:
    det, ec06, noisy = p.evaluate(cfg, {}, seeds=300)
    print(f"\n## {name}")
    print("EC-06 (deterministic):", 'ok' if ec06 else 'fails', [(round(det['racketeer'][k]), round(det['greedy'][k])) for k in ('w7','w13','w26')])
    for st in m.STYLES:
        d = det[st]; n = noisy.get(st)
        ns = f"noisy deal median {n['med']} (10th-90th {n['p10']}-{n['p90']}), runs with book below nothing {n['neg']}" if n else ''
        print(f"{st}: first deal {d['agreed'] if d['agreed']<99 else '-'}, keys {d['keys'] if d['keys']<99 else '-'}; worth w7 £{d['w7']:,.0f} w13 £{d['w13']:,.0f} w26 £{d['w26']:,.0f}; "
              f"T1 {d['T1']} T2 {d['T2']} GD-07 {d['gd07']} MP-02 {d['mp02']:.1f} worth w3 £{d['rich3']:,.0f}; {ns}")
        if st == 'focused': print('   ', d['log'])
```

### sharp_tests.py

```python
import check_model as m, run_checks as r
def sharp(style, cfg=None, scale=1.0):
    r.run(cfg or {}, styles=[style], scale=scale)  # sets nothing persistent; re-run below with cfg
    m.CFG.clear(); m.CFG.update(r.BASE); m.CFG.update(cfg or {})
    m.CAR_DEAD, m.CAR_GOOD, m.CONTRACT = [round(x * scale) for x in (130, 210, 40)]
    f, rows = m.run_style(style, m.TUNE)
    t1f, t2f = [], []
    for x in rows:
        if x['week'] <= m.STORY_WEEKS: continue
        wk = max(x['clean'], 1)
        # T1s: a want still unbought that costs over four weeks of clean income and whose deposit
        # (a fifth to a third on a loan, all of it for cash wants) is no more than 26 weeks of clean income
        def dep(n, p):
            if n.endswith('(deposit)') or p < 1000: return p
            return p * 0.25
        ok = [n for n, p in x['wants'] if p > 4 * wk and dep(n, p) <= 26 * wk]
        if not ok: t1f.append(x['week'])
        # T2s: idle over four weeks of income needs an offered want that costs at least a week's income
        idle = x['book'] + x['tin']; inc = max(x['income'], 1)
        if idle > 4 * inc:
            offered = [n for n, p in x['wants'] if inc <= dep(n, p) <= idle]
            if not offered: t2f.append(x['week'])
    m.CFG.clear(); m.CFG.update(r.BASE); m.CAR_DEAD, m.CAR_GOOD, m.CONTRACT = 130, 210, 40
    return t1f, t2f
if __name__ == '__main__':
    from corrections import ALL
    for name, cfg, sc in [('re-run as written', {}, 1.0), ('re-run, car takings x10', {}, 10.0),
                          ('corrected, 15% down', {**ALL, 'keys_delay': 2, 'deposit_biz': 0.15}, 1.0)]:
        res = {st: sharp(st, cfg, sc) for st in m.STYLES}
        print(name, {st: ('pass' if not a else f'T1s fails {a[0]}-{a[-1]}', 'pass' if not b else f'T2s fails {b[0]}-{b[-1]} ({len(b)} wks)') for st, (a, b) in res.items()})
```

