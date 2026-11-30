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
# Checker's switches (job 17). All False/default reproduces the re-run exactly.
CFG = dict(
    fix_terms=False,        # C1: third car's deposit taken once, not twice
    fix_other_rate=False,   # C2: other firm's repayment sized at the rate it is charged
    learners_early=False,   # C3: E7 learners from the first repeat, not only after week 7
    widow_tax=False,        # C4: economy design 5.8, £5 a car from five cars until a post answers it
    keys_delay=0,           # C5: EV1.1, keys about two weeks after the price is agreed
    credit_paid=False,      # C6: a held share credited at what was paid, not at its slice of the whole
    rung3_paper=False,      # C7: 2.12.2, the solicitor opens at rung 3: written shares and purchases need rung 3
    mickey_weeks=0,         # C8: EV3.1, the manager reads the book's last eight weeks (Mickey's weeks before Frank's)
    mickey_clean=0.0,
    hist_min=4,
    deposit_biz=None,       # part (d): deposit share on a going business (None: the re-run's fifth)
    share_mult=20,          # P2's share price multiple
)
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
STYLES = ['honest', 'racketeer', 'mix', 'lazy', 'builder', 'greedy', 'hoarder', 'focused']
STYLE_NOTES = {
    'honest': "economy design: fares, gentle debts, cars on terms, fronts bought clean; no night money after the debts",
    'racketeer': "economy design: every lever, Ellis bought, handshake shares",
    'mix': "economy design: the firm, two runs, a four-shop round, a case of tobacco, a little lending",
    'lazy': "economy design (GD-07): four or five fares a week, nothing else",
    'builder': "chaos test's patient player: mix's income, every pound into fronts, the count taken in full",
    'greedy': "chaos test's greedy exploiter: the round squeezed at £30 a shop, the count pushed",
    'hoarder': "chaos test's hoarder: mix's income, buys nothing past running costs",
    'focused': "checker's front-builder with focus: builder's income, a handshake share of the tea room as the first front, no lease, the first whole business the bank will finance",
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
        lim += sum(self.front_column(f) for f in self.fronts if f.get('from_week', 0) <= self.cur_week)
        if self.other_firm:   # its cars' fares count as drivers' fares
            lim += WASH_DRIVERS * 4 * CAR_GOOD
        if self.ellis == 'investigating':
            lim *= HEAT_WASH
        return lim

    def avg_clean(self, n=8):
        h = self.clean_hist[-n:]
        return sum(h) / len(h) if h else 0.0

    def add_loan(self, what, principal, rate, repay, start=0):
        if principal > 0 and repay > 0:
            self.loans.append(dict(what=what, balance=principal, rate=rate, repay=repay, start=start))

    def service_loans(self):
        paid = 0.0
        for L in self.loans:
            if L['balance'] <= 0 or L.get('start', 0) > self.cur_week:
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
        hist = [CFG['mickey_clean']] * CFG['mickey_weeks'] + self.clean_hist
        h8 = hist[-8:]
        avg8 = sum(h8) / len(h8) if h8 else 0.0
        ok_service = (len(hist) >= CFG['hist_min'] and
                      repay <= self.tune['service_share'] * avg8)
        if CFG['rung3_paper'] and self.rung < 3:
            ok_service = False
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
        if CFG['rung3_paper'] and self.rung < 3:
            ok = False
        if self.baseline:
            return self.book >= price + 50, price, 0.0
        return ok, deposit, repay

    def buy_front_share(self, trade, share, written, week):
        price = SHOPS[trade]['margin'] * share * CFG['share_mult']
        pot = 'book' if written else 'tin_or_book'
        if written and CFG['rung3_paper'] and self.rung < 3:
            written = False          # no solicitor before rung 3: the same share on a handshake
            pot = 'tin_or_book'
        if written and self.book >= price + 30:
            self.book -= price
        elif not written and self.tin - self.reserve >= price + 20:
            self.tin -= price
        elif not written and self.book >= price + 30:
            self.book -= price
        else:
            return False
        self.fronts.append(dict(trade=trade, share=share, written=written, whole=False,
                                freehold=False, repay=0.0, paid=price, from_week=0))
        self.assets.append(dict(what=f'{trade} share', value=price))
        self.log.append((week, f"{'written' if written else 'handshake'} share {share:.2f} of the {trade} £{price:.0f} ({pot})"))
        self.note_first('share', week)
        return True

    def buy_business(self, trade, week):
        full = business_price(trade, self.tune)
        held = sum(f['share'] for f in self.fronts if f['trade'] == trade and not f['whole'])
        paid = sum(f.get('paid', 0) for f in self.fronts if f['trade'] == trade and not f['whole'])
        if CFG['credit_paid']:
            price = full - paid
        else:
            price = full * (1 - held)          # an existing share is credited (EV1.2 on the usual week)
        bshare = self.tune['biz_loan_share'] if CFG['deposit_biz'] is None else 1 - CFG['deposit_biz']
        ok, deposit, repay = self.can_buy_on_loan(price, self.tune['loan_years_shop'],
                                                  rate=self.tune['biz_loan_rate'],
                                                  share=bshare, week=week)
        if not ok:
            return False
        self.book -= deposit
        keys = week + CFG['keys_delay']
        # an existing share in this trade is bought out with the rest (it pays its cut until the keys)
        for f in self.fronts:
            if f['trade'] == trade and not f['whole']:
                f['until_week'] = keys
        self.fronts.append(dict(trade=trade, share=1.0, written=True, whole=True,
                                freehold=False, repay=0.0, from_week=keys))
        self.assets = [a for a in self.assets if a['what'] != f'{trade} share']
        self.assets.append(dict(what=trade, value=full))
        self.add_loan(trade, price - deposit, self.tune['biz_loan_rate'], repay, start=keys)
        self.note_first('agreed', week)
        self.note_first('keys', keys)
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
        self.note_first('agreed', week)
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
        self.note_first('agreed', week)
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
        self.note_first('agreed', week)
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
        self.note_first('agreed', week)
        return True

    # -------- the week
    def week(self, w):
        st = self.style
        after = w > STORY_WEEKS
        self.cur_week = w
        self.fronts = [f for f in self.fronts if f.get('until_week', 999) > w]
        book_in = tin_in = book_out = tin_out = 0.0
        income_before = 0.0           # MP-02: income before outgoings, one-offs out
        opening = self.book + self.tin

        # rung climbs (2.12.2)
        if w >= 2 and self.rung < 2 and st != 'lazy_never':
            self.rung = 2
            if st != 'lazy':
                self.terms.append(TERMS_WEEKS)     # the third car on terms (OSP s32)
                if not CFG['fix_terms']:
                    self.book -= TERMS_DOWN
                book_out += TERMS_DOWN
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
            if f.get('from_week', 0) > w:
                continue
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
                    self.round_rate = CFG.get('greedy_rate', 30)
            if w >= 5 and self.rounds == 1 and st == 'racketeer':
                self.round_shops += 6; self.rounds = 2
            if w >= 5 and self.rounds == 1 and st == 'greedy':
                self.rounds = 2
            if w >= 2:   # lending
                night += LOAN_BOOK_CAP * LOAN_RATE * (0.75 if w > 6 else 1.0)
            if w >= 2:   # lifts once Rita opens (rung 2), a fifth less each extra piece
                lifts = 100 * (0.97 ** max(0, w - STORY_WEEKS))   # E7 buyers learn after the story
                if CFG['learners_early']:
                    lifts = 100 * (0.9 ** (w - 2))   # E7: the buyers' rate falls a tenth each week the same kind arrives
                night += lifts
                tin_out += 25
        if st in ('mix', 'builder', 'hoarder', 'focused'):
            self.tobacco_cases = 1 if w >= 2 else 0
            if w >= 3 and self.round_shops == 0:
                self.round_shops, self.rounds = 4, 1
            if w >= 2 and st not in ('builder', 'focused'):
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
        if CFG['widow_tax'] and self.cars() >= 5 and not self.posts:
            tin_out += 5 * self.cars()        # economy design 5.8: until a post answers it
        if self.ellis == 'bought':
            tin_out += ELLIS_WEEK
        # arrests for the greedy: a week's night halved and the brief's fee
        if st == 'greedy' and w in CFG.get('greedy_arrests', (6, 9)):
            self.arrests += 1
            tin_out += night / 2 + 100

        # ---- apply flows before the count
        self.book += book_in - book_out
        self.tin += tin_in - tin_out
        if self.tin < 0:          # cash-only pay: short pay is recorded, never borrowed
            self.tin = 0.0

        # ---- Ellis (EC-11, 2.6): investigating in Act II for styles with night work
        if st in ('racketeer', 'greedy', 'mix', 'builder', 'focused') and w >= 5 and self.ellis == 'none':
            self.ellis = 'investigating'
        if st in ('racketeer', 'greedy') and w >= 4 and self.ellis != 'bought':
            self.reserve = ELLIS_PRICE
            if self.tin >= ELLIS_PRICE + 50:
                self.tin -= ELLIS_PRICE
                self.ellis, self.ellis_bought_week, self.reserve = 'bought', w, 0
                self.log.append((w, "bought DS Ellis £800 from the tin"))
        if st == 'greedy' and w >= 6 and self.ellis != 'bought':
            self.ellis = 'investigating'
        if after and st in ('mix', 'builder', 'focused') and w >= 12 and not CFG.get('ellis_holds'):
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
            paid = sum(f.get('paid', 0) for f in self.fronts if f['trade'] == trade and not f['whole'])
            price = full - paid if CFG['credit_paid'] else full * (1 - held)
            bshare = t['biz_loan_share'] if CFG['deposit_biz'] is None else 1 - CFG['deposit_biz']
            ok, _, _ = self.can_buy_on_loan(price, t['loan_years_shop'],
                                            rate=t['biz_loan_rate'], share=bshare)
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
        elif st == 'focused':
            if w >= 3 and not self.fronts:
                self.buy_front_share('tea room', 0.25, False, w)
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
            'focused': ['FIRST', 'building', 'chip shop', 'house', 'block', 'other_firm'],
        }[st]
        if st == 'focused' and not any(f['whole'] for f in self.fronts):
            for t in ('tea room', 'launderette', 'caff'):
                if self.buy_business(t, w):
                    return
            return
        for want in order:
            if want == 'FIRST':
                continue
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

