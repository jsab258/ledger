# make_figures.py: the economy pass's figures, one home (money-figures.json), and the table
# for ECONOMY-PASS-2026-12.md rendered from it (figures-table.md). Run: python3 make_figures.py
# Status words: SOURCED (dated figure read on the page linked, 30 Nov 2026 unless said);
# RULED (his ruling); DESIGN (a blueprint figure kept, not re-sourced); BALANCE (set here
# against the money run, no source claimed); UNVERIFIED (a source exists but was not confirmed).
import json

H = "https://api.parliament.uk/historic-hansard/"
F = []


def fig(id_, what, value, status, basis, parts):
    F.append(dict(id=id_, what=what, value=value, status=status, basis=basis, parts=parts))


# ---- the firm and fares
fig('tariff', "The firm's starting board (fare)", "60p, then 80p a mile; a quarter more 22:00 to 06:00 and Sundays",
    'RULED', "his ruling of 24 Nov (advisor 372); the quarter more is the economy design's (DESIGN). Checked against: ITS Leeds working paper 382, mean fares Nov 1991 across England and Wales districts, 2 miles £2.12 to £2.49, 4 miles £3.69 to £4.22 (3.4.1's dated basis, about 80p a mile and a 55p to 75p flag); London from 8 Jun 1990 £1.00 minimum (40p hire charge) then 20p per 340.5 yards, about £1.03 a mile (" + H + "written-answers/1990/may/18/london-taxi-fares, SOURCED, London only); a 1991 Sefton card at about 80p a mile (one blog, UNVERIFIED). Sources do not argue against the ruling: keep", '3.4.1, 2.15.3, EC-01')
fig('mean_fare', "Mean fare a ride", "£3.20", 'BALANCE', "derived: 3 miles (3.4.1's 2 to 4) at the tariff, 27% of rides at the quarter more (fares.json: 12 of 80 rides start 22:00 to 06:00, plus Sundays about 12%)", 'EC-02, 3.4.1')
fig('car_week', "A car's week (takings before the half)", "40 rides on a dead rank (about £128), 65 on a good rank from rung 2 (about £208), 12 more with the cold-store contract (about £38)", 'BALANCE', "rides a week are not sourced (no 1990 driver's week found, R-A Q3); set so a driver's half stays over EC-02's £60 line on a dead rank; replaces EC-02's £130 / £210 / £40 by the ride mix (M-15)", 'EC-02, 2.7.1, 3.4.1, GD-07')
fig('frank_rides', "Frank's own fares", "about 18 a week in Act I's first two weeks, 9 later; the lazy player 4 or 5", 'BALANCE', "at least 7 in week one (RULED, 24 Nov)", '3.4.1, MP-04')
fig('car_costs', "Fuel, cover and repairs a car a week", "£46 (£26, £12, £8)", 'DESIGN', "petrol £1.86 a gallon Oct 1989 (" + H + "written-answers/1990/feb/13/petrol-prices, SOURCED); cover and repairs judgement", 'EC-02, 2.7.4')
fig('terms', "A car on terms", "£90 down, £22 a week for a year", 'DESIGN', "EC-03", 'EC-03')
fig('tired_car', "A tired saloon at the lot", "£600 to £1,200", 'DESIGN', "no 1990 used-car price reached (R-C)", '2.7.8')
fig('rent', "Office and flat", "£18 every Friday", 'RULED', "his ruling (2.7.4, 6.2.4); no 1990 northern office rent found (R-A Q4), so the second reading's 'too low' cannot be tested: kept", '2.7.4, RT-16')
fig('office_running', "Office running", "£12 a week", 'DESIGN', "radio licence £120 a year (cab research S11)", '2.7.4')
fig('driver_line', "A driver leaves", "his half under £60 two weeks running", 'DESIGN', "EC-02", 'EC-02, 2.15.1')
# ---- the wash and the count
fig('wash_limit', "The count's limit (the one wash rule)", "£10 a day, plus 10% of the drivers' fares and 25% of Frank's own since the last count, plus each front's column times the share held", 'BALANCE', "lowered from NUMBERS-RUN M4's 40% and 80%, at which the limit never bound after week 3 (CHECK3-MONEY M-25), so that night money needs fronts and his decision 3's growth loop works; S19's 'Thirty-five I can do' fits", '2.7.3, RT-01, 2.17, FIT-F24')
fig('wash_columns', "Each trade's wash column (share of its real takings)", "launderette 40%, caff and tea room 25%, chip shop 20%, fishmonger, ironmonger and pawn 10%, grocer and newsagent 8%", 'BALANCE', "ordered by input share (cheap inputs hide more); not supported by Arif v HMRC (M-14); called balance figures", '2.7.3, EC-04 data')
fig('heat', "Heat on the count", "three quarters of the limit while Ellis is at investigating or later or a Customs letter is out; £10 a day only while the licence is suspended", 'BALANCE', "2.7.3", '2.7.3')
fig('pauline_count', "Pauline's safe amount", "half the limit", 'BALANCE', "WI-P02 first value kept", 'WI-P02, 2.7.3')
fig('payer_ceiling', "Each payer's ceiling (2.7.7)", "fares as driven; a front's cut at its share of the usual week; rent at the premises' market rent (a shop unit £25 to £35, a flat £25); a sale at the price book; a nominee at his means band's weekly money times 52", 'BALANCE', "2.7.7 names each payer; the bands are data (people)", '2.7.7')
fig('vat_row', "Customs' debt row for weeks over", "15% of the sum put through over the limit, plus a penalty of the same again", 'BALANCE', "VAT at 15% in 1990 (prices file s.6, SOURCED earlier); the penalty is a game rule (1990 assessment powers not read)", '2.7.3')
# ---- cash as a thing
fig('cash_line', "The search's cash line (RT-17)", "cash past last week's book takings plus £20 is held against a receipt", 'BALANCE', "a game rule inside PACE s.54's shape (item 4)", 'RT-17, WI-P03')
fig('bulk', "Cash bulk lines", "a pocket thing to £300; a coat thing to £3,000; a two-hand thing to £30,000; each further £30,000 one more", 'BALANCE', "RT-17, things M6", 'RT-17, things')
fig('receipt_days', "A search with no arrest: the receipt's day", "three game days", 'BALANCE', "M1", 'RT-17')
fig('cheque_card', "Cheque guarantee card", "£50 on most cards; £100 and £250 cards new", 'SOURCED', "Levi and others, 1991 report: most cards £50, £100 and £250 'recently introduced'; 36 million cards in 1990 (https://popcenter.asu.edu/sites/default/files/problems/credit_card_fraud/PDFs/Levi_etal_1991.pdf, R-B)", '2.7.5')
fig('cash_pay', "Wages paid in cash", "about two in five wage payments (1986)", 'SOURCED', H + "commons/1986/feb/11/wages-bill (39%; no 1990 figure)", '2.7.5')
# ---- prices from people, boards and demand
fig('demand_other', "Demand rule, the other way", "a fifth of trade per quarter a board stands over its starting price, in proportion", 'BALANCE', "2.7.5; worked check re-run: a ring at double keeps a fifth", '2.7.5')
fig('demand_sellers', "Demand rule, the sellers", "a tenth of trade per tenth over or under the cheapest seller, in proportion", 'BALANCE', "2.7.5; worked check: a quarter over a rival keeps about three fifths", '2.7.5')
fig('bearing', "EC-05's bearing line", "a quarter of a shop's margin (fishmonger £18, grocer £21, newsagent £24, launderette £24, caff £26, chip shop £34, ironmonger £12, tea room £11, pawn £44)", 'BALANCE', "was 60%, under which £40 was no squeeze for seven of nine shops (M-04); the fair rate is set at or under each shop's own line (the tea room at most £11, the ironmonger at most £12; the run asks £10 of every shop on a round)", 'EC-05, 2.17, 2.7.5')
fig('board_cap', "A squeezed board", "half the excess over the line goes on the board, at most a quarter over", 'DESIGN', "EC-05", 'EC-05')
fig('closure', "Squeezed closure", "six squeezed weeks in all", 'BALANCE', "2.7.5 (4)", '2.7.5')
fig('protection_fair', "Protection, the fair rate", "£5 to £15 a shop a week, never over that shop's bearing line (the run uses £10); the man keeps a quarter", 'DESIGN', "EC-06", 'EC-06, 2.17')
fig('fold_share', "Owners who fold to a squeeze", "about half at a middling menace", 'BALANCE', "2.17's fold rule (nerve under 0.4 + 0.3 x menace - 0.1 x grudge) on a spread of nerve", '2.17')
fig('squeeze_case', "A squeezed round's case points", "one a week while any shop on it is squeezed, one for each owner who tells", 'DESIGN', "economy design 5.7; three case points to a stage (justice pass stand-in)", '2.6, 2.17')
fig('haggle', "Haggling", "three offers at most; standing moves the opening, never a hidden discount", 'DESIGN', "2.7.5 (5)", '2.7.5')
# ---- stolen goods and fences
fig('fence_rate', "A fence's rate", "about a third of retail (0.2 jewellery to 0.4 a video recorder), a fifth less for each further piece the same week; the buyers' rate a tenth lower for each week the same kind arrives", 'DESIGN', "CLOUD-FIGURES B3 (later studies); no 1990 British fence fraction found (R-B Q2)", '2.7.6, 2.7.13')
fig('scrap_yard', "Scrap yard, a whole car", "a fifth of its value", 'BALANCE', "2.7.6 (1)", '2.7.6')
fig('buyback', "Buy-back", "7 game days, price plus a quarter", 'RULED', "his ruling of 24 Nov", '2.7.6, EC-10')
fig('pawn_limit', "Pawn: small pledges", "a pledge for £25 or less, unredeemed after six months, passes to the pawnbroker; larger ones are sold after notice, any surplus to the owner", 'SOURCED', "Consumer Credit Act 1974 s.120 (£15 as enacted, £25 from SI 1983/1571, £75 from 1998: legislation.gov.uk, R-B); s.116 six months", '2.7.6, 4.3')
fig('pawn_loan', "Pawn: a loan on a pledge", "about a third of second-hand value at about 6% a month", 'UNVERIFIED', "no 1990 rate found; 2010 rates 5% to 12% a month (Bristol PFRC, R-B) bracket it; the second reading's '£14 pawn' is one loan on one pledge, fine under the £25 line", '2.7.6')
fig('cigarettes', "20 cigarettes", "about £1.70", 'SOURCED', "161p on 12 Feb 1990 (" + H + "written-answers/1990/feb/14, prices file) plus 10p in the March 1990 Budget (R-B)", '2.7.8, EC-07')
fig('tobacco_case', "A case of smuggled tobacco", "£100 off the boat, £160 sold on (a fence's rate for packs 30% to 47% of retail)", 'DESIGN', "EC-07; no 1990 smuggling price found (R-B Q4)", 'EC-07, 4.2.3')
# ---- the firm's books, wages, men
fig('night_cut', "A man's night cut", "£10 to £40 a job", 'DESIGN', "2.7.8", '2.11.4, crew')
fig('post_wage', "A man posted (retainer)", "£40 a week from the tin", 'DESIGN', "5.8; a part-time wage beside the £227 manual week (" + H + "written-answers/1990/nov/01/earnings, SOURCED)", 'crew, RT2-09')
fig('widow_tax', "The Widow's tax", "£5 a car a week from five cars until a post answers it", 'DESIGN', "lane S16, economy design 5.8", '2.10, RT2-09')
fig('debts', "The inherited debt book", "£156, five names (Darren £22, Lee £15, Julie £9, Dennis Iveson £80, Wayne Harrison £30 in goods); the run takes £126 as money", 'DESIGN', "the lane's S03 to S05 (outranks helper files, D11)", '2.8.1')
fig('act1_runs', "The outfit's runs in Act I", "pay Frank nothing (the envelope holds a carbon; 'Mickey's account. No charge.')", 'RULED', "the lane wins (his decision 11): S03, S04; canon on wip", '2.9.1, S19')
fig('shop_staff', "Caff pay, the floor", "about £91 a week (£2.33 an hour for 39 hours)", 'SOURCED', "wages council catering minimum in 1990 (" + H + "commons/1990/oct/22/wages-councils, an MP's figure)", '2.7.5 data')
fig('shop_staff_top', "Shop or caff pay, the top of the band", "about £120 a week", 'BALANCE', "set under the women's manual week of £143.40 (" + H + "written-answers/1990/nov/01/earnings, SOURCED); no 1990 shop rate read", '2.7.5 data')
# ---- bribes and the law's money
fig('ellis', "DS Ellis", "about £800, then £100 a week", 'RULED', "his ruling of 24 Nov; about two to two and a half weeks of a sergeant's 1990 pay (£17,346 to £20,896 a year from Sep 1990: " + H + "written-answers/1991/apr/29/police-incomes, SOURCED)", 'EC-11, 2.6.8')
fig('constable_bribe', "A bought constable", "£50 to look away once, £200 to lose a statement once", 'DESIGN', "a constable's week £209 to £349 in 1990 (same answer)", '2.6.8')
fig('lh05', "The rival head's ask in the squad's week", "£200", 'DESIGN', "LH-05; every non-lazy style holds it by week 5 in the run", 'LH-05')
fig('fines', "The standard scale of fines (caps)", "level 1 £50, level 2 £100, level 3 £400, level 4 £1,000, level 5 £2,000 at most", 'SOURCED', "Criminal Justice Act 1982 s.37 as at 1 Feb 1991 (https://www.legislation.gov.uk/ukpga/1982/48/part/III/crossheading/introduction-of-standard-scale-of-fines/1991-02-01/data.pdf; amounts from SI 1984/447)", 'J-steps, 2.6')
fig('fine_steps', "A fine within its level", "a guilty plea half its level's cap, a contested one three quarters, plus £25 costs", 'BALANCE', "a game rule inside the sourced caps", 'J-steps, 2.6')
fig('licence_fine', "The licence letter's fine (RT2-18)", "£200", 'BALANCE', "within level 3 (£400 at most in 1990); the private hire offence's level under the 1976 Act s.46 was not confirmed at source (UNVERIFIED)", 'RT2-18')
fig('pound', "A car in the pound: removal", "£80", 'SOURCED', "removal £80 from 1 Jun 1990 (https://www.legislation.gov.uk/uksi/1990/955/made/data.html)", 'things, 2.6')
fig('pound_day', "A car in the pound: kept", "£5 a day", 'BALANCE', "the 1990 daily storage sum was not read", 'things, 2.6')
fig('compound', "Customs' compound and restoration", "compound £100 per case of goods; car two restored next day for £150", 'BALANCE', "CEMA s.152 powers (docks pass); no 1990 sum read", '4.2.3, RT2-06')
fig('patch_up', "A patch-up (the retired doctor)", "£20 and the same days", 'DESIGN', "2.7.8; hospital costs days, never money (his rule)", '2.7.8, justice')
fig('brief', "A solicitor's brief on call", "£50 a week; a piece of work (reading an off-map holding's books, a letter) £25", 'DESIGN', "prices file s.6; the piece is BALANCE", '2.12.2, 2.17.6')
fig('fixer', "The Fixer's settling price", "£50, the second time £100, no third", 'BALANCE', "crew pass", 'crew')
fig('hold_renewal', "A rival's paid hold renewed", "a tenth dearer each renewal", 'BALANCE', "2.7.13 (3)", '2.7.13')
fig('radio_set', "A base radio set replaced", "£350, delivered next day", 'BALANCE', "M4 (no 1990 dealer price read)", 'RT2-06')
fig('lockup', "A lock-up let", "£3 a week", 'BALANCE', "M6", 'things')
fig('insurer_threshold', "A loss that brings the insurer", "over £200", 'BALANCE', "docks pass", '4.2.3, 2.17.4')
fig('theft_bands', "Theft by value for seriousness", "under £50 low, £50 to £500 middle, over £500 high", 'BALANCE', "justice pass", '2.5.2, justice')
# ---- buying, the bank, holdings
fig('business_price', "A business, whole", "a year of its owner's take (margin plus draw): tea room £7,000, ironmonger £8,200, fishmonger £9,900, launderette £10,600, grocer £10,700, newsagent £10,800, caff £11,700, chip shop £13,800, pawn £16,400", 'BALANCE', "no 1990 sale price or multiple found (R-C Q4); UCB v Pinder's net profit x 7 for a restaurant was found too high (CHECK3 M-10)", '2.7.9, EC-04 data')
fig('share_price', "A share", "its fraction of the whole's price (one basis, M-08); credited at what was paid", 'BALANCE', "replaces P2's twenty weeks of cut", '2.7.9, 2.17')
fig('parade_step', "Each sale to one buyer in a district", "raises the next owner's asking a tenth", 'BALANCE', "EV1.2", '2.7.9')
fig('keys', "From an agreed price to the keys", "two game weeks", 'BALANCE', "EV1.1", '2.7.9')
fig('law_gate', "Notes offered: the law dial gate", "0.4", 'BALANCE', "2.7.9", '2.7.9')
fig('notes_fact', "Notes over this are a fact the inspector can ask about", "£1,000", 'BALANCE', "property P2.4", '2.7.9')
fig('nominee_weight', "A nominee's signature in the ask rule", "a lawful favour (0.1) for a share, lease or car; 0.2 for a building or a whole business", 'BALANCE', "1.7.2's deed table", '2.7.10')
fig('biz_loan', "A going business on a guaranteed loan", "15% down, the rest over seven years at 18.75% (base 14% plus 3, plus the guarantee's 2.5% on its 70%)", 'BALANCE', "base 14% (" + H + "written-answers/1990/oct/15/interest-rates); small firms 2.91% over base June 1991 (https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/1993/bank-lending-to-small-businesses.pdf); 70% guaranteed, 2.5% premium, two to seven years, max £100,000 from Apr 1989, retail and taxi inside in 1990 (Hansard, R-D, CHECK3 M-11, M-12): SOURCED; the 15% deposit and lending to buy a going concern UNVERIFIED (R-D Q2, Q3 not answered)", '2.7.11')
fig('prem_loan', "Premises on a loan", "a third down, 15 years at 17%", 'BALANCE', "lenders two thirds to three quarters on shops (CHECK3 M-10, UCB v Pinder 75% the most uninsured)", '2.7.11')
fig('mortgage', "A house", "a quarter down, 25 years at 15%, the loan at most three times a year's book income", 'BALANCE', "building society rate 15.24% Apr 1990 (" + H + "written_answers/1994/feb/23/mortgage-interest-rates, SOURCED); 75% advanced North 1988 (SOURCED); the multiple UNVERIFIED (R-D Q6)", '2.7.11')
fig('bank_reads', "The manager reads", "the book's last eight weeks (Mickey's before Frank's); a repayment at most a third of their average clean week", 'BALANCE', "EV3.1", '2.7.11')
fig('bank_arrears', "The bank's take-back", "a letter at one missed Friday, its solicitor's at two, the part taken at three; redeemed within four game weeks for the arrears plus £25 a letter", 'BALANCE', "2.7.11", '2.7.11')
fig('matters', "Matters from holdings", "one a week plus one for each three holdings past the first; letting one go costs half that holding's week, then its man's regard", 'BALANCE', "2.7.12 (the run uses £25 a matter)", '2.7.12')
fig('newcomer', "The newcomer rule's time", "four game weeks; two for premises at or under their usual rent", 'BALANCE', "2.7.12", '2.7.12')
fig('offmap', "A holding off the walked map", "the same price basis and week as its trade on the map; its man skims a tenth while unwatched; matters by letter; no rival hits", 'BALANCE', "advisor 413 (RULED shape); the run checks it pays no more per pound of price than an on-map holding (2.7.12)", '2.7.12, 2.17.6')
fig('started', "A business started on a lease (P3.1)", "£100 deposit, £25 a week, about £600 of second-hand kit; opens in a week at half its usual week, a tenth more each week", 'BALANCE', "property P3.1", '2.17.3')
fig('empty_rate', "Premises held empty", "the business rate and upkeep as one weekly line, about a fifth of the premises' rent", 'BALANCE', "LGFA 1988 s.45 shape (item 4)", '2.7.12')
fig('learner_steps', "Learners' steps (2.7.13)", "buyers a tenth a week; a gap halves what a learner holds each four game weeks; a shop's guard step one per taking held", 'BALANCE', "2.7.13; from the first repeat (M-09)", '2.7.13')
fig('house_price', "A Hook terrace", "about £20,000", 'BALANCE', "lower quarter of 1990 northern sales: under £20,000 were 29% of North and 22% of Yorkshire and Humberside transactions (" + H + "written-answers/1991/may/13/housing-statistics, SOURCED)", '2.7.8, 2.7.9')
fig('freehold', "The empty parade unit's freehold", "£13,000; a parade block with two flats £36,000", 'BALANCE', "about nine years' purchase of a £28 rent; North secondary shop yields 8.9% to 9.6% in 1994 to 1995 (Hillier Parker, CHECK3 M-10)", '2.7.9')
fig('other_firm', "The other cab firm, whole", "£15,000", 'BALANCE', "its week times a year plus cars", '2.15.3, 2.7.12')
fig('dropped_wants', "Unpriced wants (M-23)", "a street collection and a man to stand at each holding leave the money tests; standing bought in the street is priced in talk by the giver", 'BALANCE', "M-23: price or drop", 'GD-07')

json.dump(dict(file='money-figures.json', made='30 Nov 2026, economy pass (item 4b)', figures=F),
          open('money-figures.json', 'w'), indent=1, ensure_ascii=False)
with open('figures-table.md', 'w') as o:
    o.write("| Figure | Value | Status | Basis and source | Parts that read it |\n|---|---|---|---|---|\n")
    for x in F:
        o.write(f"| {x['what']} | {x['value']} | {x['status']} | {x['basis']} | {x['parts']} |\n")
print(len(F), 'figures;', {s: sum(1 for x in F if x['status'] == s) for s in ('SOURCED', 'RULED', 'DESIGN', 'BALANCE', 'UNVERIFIED')})
