# Economy pass review (queue item 4b)

30 November 2026. A fresh reviewer, working from a clean clone of lane-2026-11 at b6b6af58. This reviewer had not seen how the pass was made.

## What was run and checked

- Fresh clone (depth 30). Ran `python3 economy_pass.py` and `python3 economy_pass.py --seeds 300` in pass-2026-12. Both outputs match the committed files byte for byte. The 300-seed file's sha1 is cead43e2, as the pass says. The run wrote nothing into the repository.
- Compared every figure in ECONOMY-PASS sections 4 and 6, and in the BLUEPRINT-02 and BLUEPRINT-06 lines, against the output. The tables match the output. Where the claims built on them go wrong, it is listed below.
- Read economy_pass.py in full and tried it against deliberately broken settings. A harness outside the repository changed the module in memory only. The settings were:
  - car takings times 10;
  - car takings times 3;
  - a squeeze that pays with no consequence;
  - every owner folding with no grudge;
  - the fold rate at 0.55, 0.7 and 0.85;
  - half of the non-folders telling;
  - the greed check on plain worth, with Ellis's £800 not counted.
- Read the brief (Q04b section 4), his decisions D1 to D5, D11, D16 and D17, CHECK3-MONEY M-01 to M-35, and SPINE-CARDS S03, S04, S05 and S19.
- Read all 17 "Economy pass (item 4b, 30 Nov)" lines in BLUEPRINT-02 and BLUEPRINT-06, the 2.9.1 change and 3.4.1. Checked fares.json's night rides: 12 of 80 start between 22:00 and 06:00, as the pass says.
- Checked 13 figures at source under the web rule (table below). One more could not be re-checked.
- Style checks on ECONOMY-PASS, figures-table.md and research R-A to R-E:
  - no em-dashes or en-dashes;
  - no italics;
  - no alcohol, gambling or children in the pass itself;
  - no real brands inside the game (other games are named only as references).

## The finish line

| Part | Met? |
|---|---|
| One reproducible model | Yes. It reproduces exactly, on the standard library only. |
| T1s and T2s pass | Yes for every style deterministically, and for every building style in all 300 noisy runs. The lazy player fails in some noisy runs (should-fix 7). |
| The greed check at EC-06's standard | Only on a worth that counts Ellis's £800 bribe as an asset. On plain money it fails at week 7 (must-fix 1). |
| A focused builder's deal inside Act II | Yes: week 6, keys week 8, in 299 of 300 noisy runs. This is a deal, not keys, as the brief foresaw. |
| His tariff the starting board | Yes. London's 1990 rate was checked at source (about £1.03 a mile); no source argues against 60p plus 80p a mile. |
| Rules in the blueprint | Yes: 17 lines in BLUEPRINT-02, one in BLUEPRINT-06, 2.9.1 and 3.4.1. Some lines carry the wrong claims below, and 3.4.1 keeps some lines that are now out of date (should-fix 13). |

## Must-fix

1. **The greed check passes only because a bribe is counted as worth.** Places: ECONOMY-PASS "The result in short" and section 4; BLUEPRINT-02 lines 783 and 1467; economy_pass.py `pworth`.
   - EC-06's standard is "squeezing the street never ends the story richer than the fair round", and the story ends at week 7.
   - On plain worth, the greedy player beats the fair round at week 6 (£1,519 against £1,398) and week 7 (£1,932 against £1,727) deterministically. Over 300 noisy runs he is ahead at week 7 in 243.
   - The pass reaches "holds, 296 of 300" by adding the racketeer's £800 paid to Ellis to his worth. The disclosure is a parenthesis in section 4. The headline, "The result in short" and both blueprint lines state the result without it.
   - The result is also sensitive to the owners. In the code every owner who does not fold tells at once (the text says "may tell"). With 85% of owners folding, the greedy player is ahead at week 7 in 42 of 300 runs even on the pass's own worth. A squeeze with no consequence makes him richer at every week, so the check itself can fail and is not empty.
   - Fix: either restate EC-06's standard with its reason, as the brief allows: "worth counts a bought officer at its price, because both styles buy her and the squeeze only delays the greedy". Write that into EC-06 and give both numbers (plain and counted) wherever the result is stated. Or model what a squeezer's further case points cost him, so that the plain-money check holds.

2. **The model pays tobacco money in Act I's first week, against the pass's own settlement.** Places: economy_pass.py `week()` (`self.tobacco_cases = 4 if self.posts else 2`, with no week gate for the racketeer and the greedy); ECONOMY-PASS section 3; the 2.9.1 line in BLUEPRINT-02.
   - The racketeer and the greedy get £120 of smuggled tobacco in week 1 and wash £110 of it that week (output: wash 110/110).
   - The pass and 2.9.1 say the first money in the tin that no fare explains comes "in week 2 at the earliest and usually week 3, where S19 stamps the first wash".
   - The same week-1 money makes the racketeer's week-3 worth £968 (the "nobody rich by week 3" figure), and makes up the week-1 part of "the count binds in weeks 1 to 6".
   - Fix: gate tobacco at week 2 or later, at whichever card first allows it. Re-run, and restate the results that move.

3. **"The fair £5 to £15 sits inside every shop's line" is false.** Places: ECONOMY-PASS section 4 ("a quarter leaves the fair £5 to £15 inside every shop's line"); the figures table's EC-05 row; BLUEPRINT-02 line 783.
   - The pass's own lines are £11 for the tea room and £12 for the ironmonger. A fair £15 squeezes both.
   - Fix: say the fair rate is set at or under each shop's own line (the tea room at most £11, the ironmonger at most £12). Otherwise EC-06's £5 to £15 needs changing.

4. **"Takes in £900 to £1,300 a week, four to five times a manual man's £227" compares gross takings with a wage.** Places: ECONOMY-PASS "The result in short" and section 10 (D1); BLUEPRINT-02 line 839.
   - `income` is the firm's half of the drivers' takings plus Frank's fares, front margins and night money, before car costs (£230 a week for five cars), rent, the bank's Fridays, posts and Ellis.
   - The clean week at week 26 is £319 to £587 for the building styles, about 1.4 to 2.6 times £227.
   - £1,300 against £227 is 5.7 times, not five.
   - The honest firm, which buys, takes in £790, so it falls outside the stated band.
   - This is the evidence the pass gives him for D1's "reasonably rich".
   - Fix: give the clean week next to the gross figure, correct the multiple, and name the styles the band covers.

## Should-fix

5. **The count's limit binds less than the pass says.** Places: ECONOMY-PASS sections 5 and 6 ("binds ... in weeks 1 to 6"); the BLUEPRINT-02 wash line.
   - The racketeer's wash meets the limit in weeks 1, 2, 3 and 6 only. In weeks 4 and 5 the wash is nothing, because the tin is held back for Ellis, not because of the limit.
   - After week 6 the limit binds for no style.
   - Once must-fix 2 is made, week 1 goes too.
   - Say plainly that D3's growth loop works only in Act II and only for night-heavy firms, and that afterwards the deposit is the gate (M-25 only partly settled).

6. **T1s is weak.** Place: economy_pass.py `tests()` and `wants_visible()`.
   - At car takings times 10, T1s and T2s catch the broken economy, which is good.
   - At times 3, first deals fall in weeks 2 to 5 and worth at week 26 reaches £45,000 to £53,000. T1s never fails, and T2s fails only in 1 to 5 weeks.
   - T1s is carried by wants that are always listed and never bought: "a better car from the lot" at £1,200 (`good_car` is never set) and "the next shop on the parade" at £14,000.
   - Either sharpen the test or state this limit beside the result.

7. **The lazy player fails T1s in 10 runs and T2s in 21 runs of 300.** Place: ECONOMY-PASS section 6.
   - G2's clause covers the hoarder, not the lazy player, and CHECK3's T1s is for every style.
   - Report these as failures with a reason, or give the rule that excuses him.

8. **The drivers' £60 line holds only at the mean.** Place: ECONOMY-PASS section 6 ("no week in which a driver's half falls under £60").
   - A dead rank gives £64 a car, which is inside the 15% noise.
   - Every one of the 300 noisy lazy runs has weeks under £60.
   - EC-02's "leaves after two weeks running" is counted but never applied.
   - Say that the claim is for the deterministic run only, or model the driver leaving.

9. **The debt book is misread.** Places: the figures table's debt-book row; economy_pass.py `DEBT_BOOK`.
   - The row says Julie £9, Dennis £80 and Wayne £30 are "in goods". S05 says Dennis "has it"; only Wayne's £30 is in goods.
   - The model credits all £156 to the book as cash.
   - Correct the row, and take the £30 of goods out of book cash.

10. **Code fault: the mix's let is counted three times.** Place: economy_pass.py `buy()`, `buy_premises('freehold', ...)` and the lease branch.
    - After buying the freehold, the mix's lets are [30, 28, 30]: the old lease's let-on stays, the freehold's £28 is added, and the lease is taken and let again at week 22.
    - The effect is small (about £60 a week from week 22), but it is wrong.

11. **The off-map check compares unlike things.** Places: economy_pass.py `deterministic()`; ECONOMY-PASS section 5; the BLUEPRINT-02 matters line.
    - On-map income per holding-week (weighted by weeks held) is divided by an unweighted mean price, across three different trades.
    - Like for like, an on-map caff makes about £105 less matters and £3.60 of expected hits; an off-map caff makes £94.50 less matters.
    - The check holds by construction, because the skim is larger than the hit cost. The "thin margin" is an artefact of the averaging.
    - Compare the same trade, and say why the check holds.

12. **Rows marked SOURCED carry balance parts.** Places: the figures table rows "A car in the pound" (£5 a day is a balance figure), "Magistrates' fines" (the halves, three quarters and £25 costs are balance figures) and "Shop or caff pay" (the £120 upper end rests on the women's manual wage, not shop pay).
    - Split each row so that its status column does not claim more than the source gives.

13. **3.4.1 keeps lines that are now out of date.** Place: BLUEPRINT-03 3.4.1. The lines are:
    - "ECONOMY-DESIGN and fares.json still carry the old tariff";
    - "to be re-run by the economy lane";
    - C-327's "Still open ... not recomputed (gap)".
    The pass settled all three; strike them or mark them settled.

14. **M-21 is cited but not modelled.** Place: the BLUEPRINT-02 price-basis line cites M-21. In the model, EV1.2's "the next owner's asking a tenth" is still applied only to the notional "next shop". The builder buys his caff, launderette and chip shop at list. Apply the rise in `buy_business` or drop the citation.

15. **M-34 (after the story, the reader rests on the after-the-close merge, not NF09) is not settled by name.** Places: BLUEPRINT-06 line 121 and ECONOMY-PASS section 8. Write its line.

16. **P3.1's started business loses money in its first three weeks.** Place: economy_pass.py `week()`. At half its level the formula gives about minus £82 for the caff. P3.1 says it "opens at half its usual week". Model half the week, or say why there is a loss.

17. **Nit: American spellings in quoted text.** Place: research/R-E. It has "honor" and "disorganized" in quoted or cited text. Fine inside quotation marks; check that none is in the file's own words.

## Figures checked at source (read 30 November 2026)

| Figure as the pass gives it | Result | URL read |
|---|---|---|
| London, 8 Jun 1990: £1.00 minimum including a 40p hire charge, then 20p per 340.5 yards (about £1.03 a mile) | Holds | https://api.parliament.uk/historic-hansard/written-answers/1990/may/18/london-taxi-fares |
| Sergeant £17,346 to £20,896 and constable £10,866 to £18,132 from Sep 1990 | Holds | https://api.parliament.uk/historic-hansard/written-answers/1991/apr/29/police-incomes |
| Base rate 14% | Holds ("Bank base rates are 14 per cent.") | https://api.parliament.uk/historic-hansard/written-answers/1990/oct/15/interest-rates |
| Manual men £227.10 and women £143.40 a week, Apr 1990 | Holds (full-time, non-manufacturing) | https://api.parliament.uk/historic-hansard/written-answers/1990/nov/01/earnings |
| Premium petrol 40.89p a litre, about £1.86 a gallon, Oct 1989 | Holds (185.88p a gallon) | https://api.parliament.uk/historic-hansard/written-answers/1990/feb/13/petrol-prices |
| 20 cigarettes 161p, Feb 1990 | Holds (the table's date of 12 Feb 1990 is for its exchange rates) | https://api.parliament.uk/historic-hansard/written_answers/1990/feb/14/cigarettes |
| Police removal £80 from 1 Jun 1990 | Holds (up from £75); no daily storage sum on the page, rightly marked balance | https://www.legislation.gov.uk/uksi/1990/955/made/data.html |
| Standard scale as at 1 Feb 1991: £50, £100, £400, £1,000, £2,000 (SI 1984/447) | Holds | https://www.legislation.gov.uk/ukpga/1982/48/part/III/crossheading/introduction-of-standard-scale-of-fines/1991-02-01/data.pdf |
| Catering wages council minimum £2.33 an hour | Holds: the hotel and restaurant basic hourly minimum, said by Mr McAllion MP | https://api.parliament.uk/historic-hansard/commons/1990/oct/22/wages-councils |
| Under £20,000: North 29%, Yorkshire and Humberside 22% of 1990 transactions | Holds (freehold residential transfers) | https://api.parliament.uk/historic-hansard/written-answers/1991/may/13/housing-statistics |
| Cheque guarantee cards mostly £50, with £100 and £250 cards later; 36 million cards | Holds | https://popcenter.asu.edu/sites/default/files/problems/credit_card_fraud/PDFs/Levi_etal_1991.pdf |
| Loan Guarantee Scheme 70% guaranteed, 2.5% premium on the guaranteed part | Holds (85% and 2% in task force areas) | https://api.parliament.uk/historic-hansard/written-answers/1992/feb/10/loan-guarantee-scheme |
| Pawn small-pledge line £25 from SI 1983/1571 | Not re-checked: search returned SI 1983/1878, which does not cover s.120, and a Lords debate that does not name the limit | (none) |

No figure read was wrong. Balance figures are labelled as balance in money-figures.json (48 rows), apart from the three mixed rows in should-fix 12. Nothing called sourced was found to be a guess.

## Rules against his decisions and CHECK3-MONEY

- D1: met in shape (every front, racket, post and car adds weekly money). The shortfall (no 1990 source for a firm's take) is stated plainly. The "reasonably rich" figure is overstated (must-fix 4).
- D2: met. Real prices are not lowered, purchase is outright, and the deal comes in week 6.
- D3: met as a rule. The growth loop binds only in Act II (should-fix 5).
- D4: met (matters, hits, tellers, case points and arrests).
- D5: met (the count scene, three lines, buying by talk, the newcomer measure).
- D11: applied (2.9.1 is struck in the lane's favour). The model's week-1 tobacco breaks it (must-fix 2).
- D17: kept.
- CHECK3-MONEY findings the brief names:
  - Settled: M-02, M-08, M-11, M-14, M-15 (but see should-fix 13), M-16, M-23, M-24 (in the rules, not the model: must-fix 2), M-27, M-30, M-31, M-32, M-33 and M-35.
  - M-04 settled only on the worth definition (must-fix 1).
  - M-25 partly settled (should-fix 5).
  - M-34 not settled by name (should-fix 15).

## Verdict

Re-check of the settlement (16be2f9b, same day, from a fresh pull):

- Both commands were re-run. The outputs match the committed files byte for byte; the 300-seed sha1 is now 6b03f2f2, as the pass states.
- Must-fix 1 is settled. EC-06's standard is restated with its reason, and both readings are given in "The result in short", in section 4 and in BLUEPRINT-02 lines 783 and 1467. On plain money the squeezer is richer at week 7 in 253 of 300 runs; counting the officer he is worse placed in 297 of 300. The sensitivity to how many owners fold is stated.
- Must-fix 2 is settled. Tobacco starts in week 2 and the outputs were re-run.
- Must-fix 3 is settled. The fair rate is now "at or under each shop's own line", at most £11 for the tea room and £12 for the ironmonger.
- Must-fix 4 is settled. The clean week (£382 to £544, 1.7 to 2.4 times £227) now stands beside gross takings in the pass, the GD-07 line and section 10.
- The should-fixes I checked are settled or stated as limits: 5 to 16, with 6 stated as a limit. On 17, "honor" and "disorganized" in R-E sit in quoted names and links, not the file's own words.
- No new must-fix came from the changes. Two small should-fixes remain:
  - ECONOMY-PASS section 1 item 2 still says, without qualification, that a dead rank "stays over EC-02's £60 line". Section 6 now qualifies this; item 2 should say "in the deterministic run".
  - EC-06's own Standard line in ECONOMY-DESIGN still has the old wording. Only the file's header note supersedes it; the restated wording should be written into EC-06 itself.

Verdict: pass.

Original verdict, before the settlement: pass once the must-fixes are settled. The model reproduces exactly, the figures that were checked hold, the focused builder's week-6 deal and the tariff stand, and the rules are in the blueprint. Four claims need correcting before the finish line counts as honestly met: the greed check's worth definition, the week-1 tobacco, the fair rate inside every shop's line, and the "four to five times a wage" comparison.

## Settlement record (the pass's session, 30 November 2026)

What changed and why, per finding:
- Must-fix 1: EC-06's standard restated with its reason (counting what money has bought at the story's end; plain money after the close); both readings given wherever the result is stated (ECONOMY-PASS "The result in short" and section 4, BLUEPRINT-02 2.7.5 and 2.17, ECONOMY-DESIGN EC-06's Standard line); put to the advisor as a recommendation (ECONOMY-PASS section 11, item 4).
- Must-fix 2: tobacco starts in week 2 for every style; outputs re-run (300-seed sha1 6b03f2f2).
- Must-fix 3: the fair rate is at or under each shop's own line, in the pass, the figures table and BLUEPRINT-02.
- Must-fix 4: the clean week (£382 to £544, 1.7 to 2.4 times £227) beside gross takings, the styles named, in the pass, GD-07 and section 10.
- Should-fixes 5, 7, 8: stated plainly in sections 5 and 6 (the count binds in weeks 2 and 3 only; the lazy bot's failures reported as failures; the £60 line for the deterministic run only), and section 1 item 2 qualified (re-check note).
- Should-fix 6: stated as a limit of T1s in section 6.
- Should-fixes 9, 10, 14, 16: code faults fixed (debt book £126 as money, a let counted once, the parade step applied to wholes, a started business at half its week's margin).
- Should-fix 11: the off-map check made like for like, with its reason.
- Should-fix 12: the mixed figure rows split (caff pay floor and top, the scale and the steps, the pound's removal and its daily sum).
- Should-fixes 13, 15: 3.4.1's stale lines settled; M-34's reading named in section 8.
- Should-fix 17: checked; the American spellings are in quoted names and links only.
