# economy_pass_rent45.py
"""Copy of economy_pass.py (30 Nov 2026) for the rent re-run of 7 Dec 2026.

The only change from the original: the rent is no longer one constant. RENT_OFFICE is
the whole weekly rent for office and flat and TIN_FOUND_WEEK1 is what the tin has already
found of the first week's rent on Frank's arrival, so week one charges the book only what
is short (his pick of 2 Dec, story round P1 A: £45 a week, the tin has found £27, so
"Eighteen pound by Friday" is what is short; from week two the full £45 each Friday).
  python3 economy_pass_rent45.py                          the new rule (45, tin 27)
  python3 economy_pass_rent45.py --rent 18 --tin-found 0  the old rule; its output after
                                                          the first line matches the
                                                          committed economy_pass output
Everything below this note is the original's text.

LEDGER economy pass (queue item 4b), 30 Nov 2026: the money model, weeks 1 to 26.

Successor to economy_run.py (24 Nov) and the re-run's money_rerun.py (29 Nov), built
from the checker's corrected model (CHECK3-MONEY C1 to C8, all on here) plus this pass's
settlements:
  P1  one price basis (M-08): a share costs its fraction of the whole's price; the whole
      costs a year of the owner's take (margin plus draw); a share bought is credited at
      what was paid, which is now the same as its slice.
  P2  Act I's runs pay Frank nothing (the lane wins, his decision 11: S03's envelope
      holds a carbon and comes back empty, S04 "Mickey's account. No charge."); the
      inherited debt book is the firm's own receivable and goes to the book (2.7.7).
  P3  a car's week from the ride mix (M-15): rides a week times the mean fare at his
      tariff of 24 Nov (60p plus 80p a mile, a quarter more 22:00 to 06:00 and Sundays).
  P4  EC-05 and the fold rule modelled shop by shop (M-04): a shop bears a quarter of its
      margin; past that it is squeezed: half the excess on its board (capped at a
      quarter over), trade lost by 2.7.5's demand rule, the rest off its purse; after
      three squeezed weeks an owner with a grudge refuses and tells (a case point); six
      squeezed weeks in all and it shuts (2.7.5 (4)).
  P5  the bank (M-11, M-27): a going business on a guaranteed loan, 15% down, seven
      years, 17% plus the guarantee's premium on its 70%; premises two thirds over 15
      years at 17%; a house three quarters over 25 years at 15%.
  P6  tests T1s and T2s replace T1 and T2 (M-02); the two unpriced wants leave the list
      (M-23); T3 is not computed by this model (M-03) and is reported from the design's
      effort table as before, so marked.
  P7  holdings off the walked map (advisor 413, 30 Nov 16:25): same price basis, a
      cheque by letter, its man's skim and its matters by letter; checked to pay no more
      per pound of price than an on-map holding (2.7.12).

Run:  python3 economy_pass.py              deterministic tables and every check
      python3 economy_pass.py --seeds 300  adds the noisy runs (seeds 1000 to 1299)
Standard library only; the output of both is committed beside this file.
"""
import argparse
import random
import statistics

WEEKS = 26
STORY_WEEKS = 7           # about seven game weeks from 15 Oct 1990
ACT2_WEEKS = range(2, 7)  # Act II: weeks 2 to 6 (CHECK3-MONEY part (d))

# ---------------------------------------------------------------- figures
# S = sourced (link and date in ECONOMY-PASS-2026-12.md, figures table); R = his ruling;
# D = design figure kept from the blueprint; B = balance figure (set here against the run).
TARIFF_FLAG, TARIFF_MILE, TARIFF_NIGHT = 0.60, 0.80, 0.25   # R: his ruling of 24 Nov (advisor 372)
RIDE_MILES = 3.0                                            # D: 3.4.1, rides of 2 to 4 miles
PREMIUM_SHARE = 0.27      # B (derived): fares.json, 12 of 80 rides start 22:00 to 06:00 (0.15) plus Sundays (about 0.12)
MEAN_FARE = (TARIFF_FLAG + TARIFF_MILE * RIDE_MILES) * (1 + TARIFF_NIGHT * PREMIUM_SHARE)   # about £3.20
RIDES_DEAD, RIDES_GOOD, RIDES_CONTRACT = 40, 65, 12          # B: rides a car a week
CAR_DEAD = RIDES_DEAD * MEAN_FARE          # about £128
CAR_GOOD = RIDES_GOOD * MEAN_FARE          # about £208
CONTRACT = RIDES_CONTRACT * MEAN_FARE      # about £38
FRANK_RIDES_ACT1, FRANK_RIDES_LATER, FRANK_RIDES_LAZY = 18, 9, 4.5   # B; at least 7 in week one (R, 24 Nov)
FUEL_SHARE_OF_FARE = 0.15  # D: his own fares less fuel
RENT_OFFICE = 45           # R: his pick of 2 Dec (story round P1 A), every Friday (was 18)
TIN_FOUND_WEEK1 = 27       # R: the tin has found £27 of week one's rent on Frank's arrival


def rent_due(w):
    """What the book pays the agent on week w's Friday."""
    return max(0, RENT_OFFICE - TIN_FOUND_WEEK1) if w == 1 else RENT_OFFICE


OFFICE_RUNNING = 12        # D: prices file s.2
CAR_COSTS = 46             # D: fuel £26, cover £12, repairs £8 (EC-02)
TERMS_DOWN, TERMS_WEEK, TERMS_WEEKS = 90, 22, 52   # D: EC-03
DRIVER_LEAVES_UNDER = 60   # D: EC-02, a driver whose half is under £60 two weeks running leaves
ROUND_FAIR = 10            # D: EC-06, the fair rate a shop a week
ROUND_MAN_CUT = 0.25       # D: EC-06
BEAR_SHARE = 0.25          # B: EC-05's bearing line, a quarter of a shop's margin (was 60%: M-04)
BOARD_CAP = 0.25           # D: EC-05, a board rises at most a quarter
TOBACCO_CASE_PROFIT = 60   # D: EC-07 (£100 a case off the boat, £160 sold on)
LOAN_BOOK_CAP, LOAN_RATE = 200, 0.20   # D: EC-08
ELLIS_PRICE, ELLIS_WEEK = 800, 100     # R: his ruling of 24 Nov
POST_WAGE = 40             # D: 5.8
BRIEF_WEEK = 50            # D: prices file s.6
DEBT_BOOK = 126            # D/lane: S04 £156, five debts; Wayne Harrison's £30 is in goods (S05), so £126 can come as money
WIDOW_TAX = 5              # D/lane: S16, five pound a car a week from five cars until answered
COUNT_DAY = 10             # B: the wash, £10 a day
WASH_DRIVERS, WASH_FRANK = 0.10, 0.25  # B: lowered from NUMBERS-RUN M4's 40% and 80% so the limit binds for night work (D3, M-25)
HEAT_WASH = 0.75           # B: while Ellis investigates
CASE_PER_STAGE = 3         # D: justice pass stand-in, three case points to a stage

# Shops (prices file s.5; INFERRED there, balance figures here): takings, draw, margin.
SHOPS = {
    'fishmonger':  dict(takings=1100, draw=120, margin=70),
    'grocer':      dict(takings=1500, draw=120, margin=85),
    'newsagent':   dict(takings=1900, draw=110, margin=97),
    'launderette': dict(takings=420, draw=110, margin=94),
    'caff':        dict(takings=750, draw=120, margin=105),
    'chip shop':   dict(takings=900, draw=130, margin=135),
    'ironmonger':  dict(takings=650, draw=110, margin=47),
    'tea room':    dict(takings=380, draw=90, margin=44),
    'pawn':        dict(takings=700, draw=140, margin=175),
}
ROUND_ORDER = ['fishmonger', 'grocer', 'newsagent', 'ironmonger', 'tea room', 'chip shop',
               'launderette', 'caff']   # the parade's shops a round can take (the pawn is Wayne's, not on a round)
# B: the wash column, a share of a front's real takings (M-14: balance figures, order by input share)
WASH_SHARE = {'launderette': 0.40, 'caff': 0.25, 'chip shop': 0.20, 'newsagent': 0.08,
              'grocer': 0.08, 'tea room': 0.25, 'fishmonger': 0.10, 'ironmonger': 0.10, 'pawn': 0.10}

BANK = dict(
    base=0.14,                       # S: base rate 14% from 8 Oct 1990
    margin=0.03,                     # S (rounded): small firms 2.91% over base, June 1991
    lgs_guaranteed=0.70, lgs_premium=0.025,   # S: HC Deb 10 Feb 1992
    biz_deposit=0.15,                # B: M-27 (what a 1990 lender asked: UNVERIFIED)
    biz_years=7,                     # S: two to seven years in 1990 (M-11)
    prem_share=2 / 3, prem_years=15, # B (sourced bounds): lenders two thirds to three quarters on shops
    mortgage_rate=0.15, mortgage_share=0.75, mortgage_years=25, income_multiple=3,   # S rate; B share and multiple
    service_share=1 / 3,             # B: a repayment at most a third of the eight-week clean average
    read_weeks=8,                    # B: the manager reads the last eight weeks
    mickey_clean=8.0,                # B: Mickey's weeks before Frank, about £8 clean a week (C8)
)
BANK['rate'] = BANK['base'] + BANK['margin']                                   # 17%
BANK['biz_rate'] = BANK['rate'] + BANK['lgs_guaranteed'] * BANK['lgs_premium']  # 18.75%
KEYS_WEEKS = 2               # B: from an agreed price to the keys (EV1.1)
OWNER_TAKE_YEARS = 1.0       # B: a business at a year of its owner's take (margin plus draw)
MATTER_COST = 25             # B: a matter let go costs half a middling holding's week
HIT_CHANCE, HIT_REPAIR = 0.03, 60    # B: crew R9.1 stand-in
OFFMAP_SKIM = 0.10           # B: an unwatched man's skim off an off-map holding's week
PRICES = dict(jacket=45, overcoat=90, good_car=1200, tired_car=600, lease_deposit=100, lease_rent=25,
              unit_freehold=13000, block=36000, house=20000, other_firm=15000, let_on=30)
POCKET_BULK = 300            # B: RT-17's bulk line


def business_price(trade):
    s = SHOPS[trade]
    return int(round((s['margin'] + s['draw']) * 52 * OWNER_TAKE_YEARS, -2))


def share_price(trade, share):
    return round(business_price(trade) * share)     # P1: one basis


def annuity_week(principal, rate, years):
    if principal <= 0:
        return 0.0
    return principal * rate / (1 - (1 + rate) ** -years) / 52


STYLES = ['honest', 'racketeer', 'mix', 'lazy', 'builder', 'greedy', 'hoarder', 'focused']
STYLE_NOTES = {
    'honest': "fares, gentle debts, cars on terms, fronts bought clean; no night money; stops at rung 2",
    'racketeer': "every lever at the fair rate, Ellis bought, handshake shares",
    'mix': "the firm, a four-shop round, a case of tobacco, a little lending",
    'lazy': "four or five fares a week, nothing else (GD-07, MP-04)",
    'builder': "mix's income, every pound into fronts, a business started on a lease, the count taken in full",
    'greedy': "the racketeer exactly, but the round asked £40 a shop (EC-06's test isolates the squeeze)",
    'hoarder': "mix's income, buys nothing past running costs",
    'focused': "mix's income, no shares, saves for the first whole business the bank will finance",
}


class Shop:
    """One shop on a round: EC-05's board and 2.17's fold rule (P4)."""
    def __init__(self, trade, folds, grudge):
        self.trade, self.folds, self.grudge = trade, folds, grudge
        s = SHOPS[trade]
        self.takings0, self.margin0 = s['takings'], s['margin']
        self.board = 1.0          # 1.0 = its starting board
        self.squeezed = 0         # squeezed weeks in all
        self.state = 'paying'     # paying / refused / shut

    def bearing(self):
        return BEAR_SHARE * self.margin0

    def week(self, rate):
        """Returns what the shop hands over this week and whether it told."""
        if self.state != 'paying':
            return 0.0, False
        if rate <= self.bearing():
            return rate, False
        self.squeezed += 1
        if not self.folds:             # 2.17: an owner who does not fold refuses at once and may tell
            self.state = 'refused'
            return 0.0, True
        excess = rate - self.bearing()
        rise = min(BOARD_CAP, self.board - 1 + (excess / 2) / self.takings0)
        self.board = 1 + rise
        lost = 0.8 * rise              # 2.7.5: a fifth of trade per quarter over, in proportion
        margin_now = self.margin0 - self.takings0 * lost * 0.5   # half of lost takings was margin before costs (B)
        paid = max(0.0, min(rate, margin_now))
        told = False
        if self.squeezed >= 6:
            self.state = 'shut'        # 2.7.5 (4): six squeezed weeks in all
        elif self.squeezed >= 3 and self.grudge:
            self.state = 'refused'     # 2.17: after three squeezed weeks one with grudge refuses and tells
            told = True
        return paid, told


class Firm:
    def __init__(self, style, rng=None, noise=0.0):
        self.style, self.rng, self.noise = style, rng, noise
        self.book, self.tin = 0.0, 23.50
        self.cars_owned, self.terms = 2, []
        self.good_rank = self.contract = False
        self.rung = 1
        self.round = []                 # Shop objects
        self.round_rate = ROUND_FAIR
        self.rounds = 0
        self.tobacco_cases = 0
        self.posts = 0
        self.brief = False
        self.ellis = 'none'
        self.ellis_bought_week = None
        self.case_points = 0
        self.arrests = 0
        self.fronts = []                # trade, share, whole, written, paid, from_week, until_week, offmap
        self.lease = False
        self.started = None             # a business started on a lease (P3.1)
        self.lets, self.house, self.other_firm, self.other_firm_week = [], False, False, None
        self.coats, self.good_car = set(), False
        self.reserve = 0.0
        self.loans, self.assets = [], []
        self.clean_hist, self.income_hist = [], []
        self.log, self.firsts = [], {}
        self.over_weeks = 0
        self.low_half_weeks = 0
        self.cur_week = 0
        self.offmap_income = self.offmap_paid = 0.0
        self.position = 0.0          # position bought (Ellis's price), counted for the greed check
        self.onmap_income = self.onmap_paid = 0.0

    # -------- helpers
    def make_round(self, trades):
        # 2.17's fold rule: nerve under 0.4 + 0.3 x menace - 0.1 x grudge folds; at a middling menace
        # about half fold (B). Deterministic: every second shop folds, every second folder holds a grudge.
        if self.rng is None:
            return [Shop(t, folds=(i % 2 == 1), grudge=(i % 4 == 1)) for i, t in enumerate(trades)]
        return [Shop(t, folds=self.rng.random() < 0.55, grudge=self.rng.random() < 0.5) for t in trades]

    def jitter(self, x):
        if self.rng is None or self.noise == 0:
            return x
        return x * self.rng.uniform(1 - self.noise, 1 + self.noise)

    def live_fronts(self):
        w = self.cur_week
        return [f for f in self.fronts if f['from_week'] <= w < f.get('until_week', 999)]

    def holdings_count(self):
        return (len(self.live_fronts()) + len(self.lets) + int(self.house) + int(self.other_firm)
                + int(self.lease) + int(bool(self.round)) + int(self.started is not None))

    def cars(self):
        return self.cars_owned + len(self.terms)

    def front_column(self, f):
        # 2.7.3: the column times the share held; no floor per share (item 4)
        return SHOPS[f['trade']]['takings'] * WASH_SHARE[f['trade']] * f['share']

    def wash_limit(self, drivers_takings, frank_fares):
        lim = 7 * COUNT_DAY + WASH_DRIVERS * drivers_takings + WASH_FRANK * frank_fares
        lim += sum(self.front_column(f) for f in self.live_fronts())
        if self.started and self.started['open']:
            lim += SHOPS[self.started['trade']]['takings'] * WASH_SHARE[self.started['trade']] * self.started['level']
        if self.other_firm:
            lim += WASH_DRIVERS * 4 * CAR_GOOD
        if self.ellis == 'investigating':
            lim *= HEAT_WASH
        return lim

    def avg_clean(self, n=8):
        h = ([BANK['mickey_clean']] * BANK['read_weeks'] + self.clean_hist)[-n:]
        return sum(h) / len(h)

    def add_loan(self, what, principal, rate, repay, start):
        if principal > 0 and repay > 0:
            self.loans.append(dict(what=what, balance=principal, rate=rate, repay=repay, start=start))

    def service_loans(self):
        paid = 0.0
        for L in self.loans:
            if L['balance'] <= 0 or L['start'] > self.cur_week:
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
        self.firsts.setdefault(key, week)

    # -------- the bank (2.7.11) and buying (2.7.9): paper needs book money
    def loan_terms(self, price, kind):
        if kind == 'business':
            share, rate, years = 1 - BANK['biz_deposit'], BANK['biz_rate'], BANK['biz_years']
        else:
            share, rate, years = BANK['prem_share'], BANK['rate'], BANK['prem_years']
        deposit = price * (1 - share)
        repay = annuity_week(price * share, rate, years)
        ok = (self.book >= deposit + 50 and repay <= BANK['service_share'] * self.avg_clean(BANK['read_weeks']))
        return ok, deposit, repay, rate

    def buy_share(self, trade, share, written, week):
        price = share_price(trade, share)
        if written and self.book >= price + 30:
            self.book -= price; pot = 'book'
        elif not written and self.tin - self.reserve >= price + 20:
            self.tin -= price; pot = 'tin'
        elif not written and self.book >= price + 30:
            self.book -= price; pot = 'book'
        else:
            return False
        self.fronts.append(dict(trade=trade, share=share, whole=False, written=written, paid=price,
                                from_week=week, offmap=False))
        self.assets.append(dict(what=f'{trade} share', value=price))
        self.log.append((week, f"{'written' if written else 'handshake'} share {share:.2f} of the {trade} £{price:,} ({pot})"))
        self.note_first('share', week)
        return True

    def parade_step(self, offmap):
        # EV1.2 (M-21): each whole sale to one buyer in a district raises the next owner's asking a tenth
        n = sum(1 for f in self.fronts if f['whole'] and f['offmap'] == offmap)
        return 1.1 ** n

    def buy_business(self, trade, week, offmap=False):
        full = int(round(business_price(trade) * self.parade_step(offmap), -2))
        paid = sum(f['paid'] for f in self.fronts if f['trade'] == trade and not f['whole'] and not f['offmap'])
        price = full - (0 if offmap else paid)       # credited at what was paid (= its slice, P1)
        ok, deposit, repay, rate = self.loan_terms(price, 'business')
        if not ok:
            return False
        self.book -= deposit
        keys = week + KEYS_WEEKS
        for f in self.fronts:
            if f['trade'] == trade and not f['whole'] and not offmap:
                f['until_week'] = keys
        self.fronts.append(dict(trade=trade, share=1.0, whole=True, written=True, paid=price,
                                from_week=keys, offmap=offmap))
        self.assets = [a for a in self.assets if offmap or a['what'] != f'{trade} share']
        self.assets.append(dict(what=('off-map ' if offmap else '') + trade, value=full))
        self.add_loan(trade, price - deposit, rate, repay, keys)
        self.note_first('agreed', week); self.note_first('keys', keys)
        if offmap:
            self.note_first('offmap', week)
        self.log.append((week, f"agreed {'an off-map ' if offmap else 'the '}{trade} (whole) £{full:,}, paid £{price:,.0f}: "
                               f"£{deposit:,.0f} down, £{repay:.0f} a week to the bank, keys week {keys}"))
        return True

    def buy_premises(self, what, price, week, lets):
        ok, deposit, repay, rate = self.loan_terms(price, 'premises')
        if not ok:
            return False
        self.book -= deposit
        self.add_loan(what, price - deposit, rate, repay, week + KEYS_WEEKS)
        self.assets.append(dict(what=what, value=price))
        self.lets += lets
        setattr(self, f'has_{what}', True)
        self.note_first('agreed', week); self.note_first(what, week)
        self.log.append((week, f"agreed {what} £{price:,}: £{deposit:,.0f} down, £{repay:.0f} a week"))
        return True

    def buy_house(self, week):
        price = PRICES['house']
        loan = price * BANK['mortgage_share']
        deposit = price - loan
        repay = annuity_week(loan, BANK['mortgage_rate'], BANK['mortgage_years'])
        if not (self.book >= deposit + 50 and loan <= BANK['income_multiple'] * self.avg_clean() * 52):
            return False
        self.book -= deposit
        self.house = True
        self.add_loan('house', loan, BANK['mortgage_rate'], repay, week + KEYS_WEEKS)
        self.assets.append(dict(what='house', value=price))
        self.note_first('agreed', week); self.note_first('house', week)
        self.log.append((week, f"agreed a terrace £{price:,}: £{deposit:,.0f} down, £{repay:.0f} a week"))
        return True

    def buy_other_firm(self, week):
        price = PRICES['other_firm']
        ok, deposit, repay, rate = self.loan_terms(price, 'business')
        if not ok:
            return False
        self.book -= deposit
        self.other_firm, self.other_firm_week = True, week + KEYS_WEEKS
        self.add_loan('other firm', price - deposit, rate, repay, week + KEYS_WEEKS)
        self.assets.append(dict(what='other firm', value=price))
        self.note_first('agreed', week); self.note_first('other_firm', week)
        self.log.append((week, f"agreed the other cab firm £{price:,}: £{deposit:,.0f} down, £{repay:.0f} a week"))
        return True

    # -------- the week
    def week(self, w):
        st = self.style
        after = w > STORY_WEEKS
        self.cur_week = w
        book_in = tin_in = book_out = tin_out = 0.0
        income = 0.0

        # rung climbs (2.12.2)
        if w >= 2 and self.rung < 2:
            self.rung = 2
            if st != 'lazy':
                self.terms.append(TERMS_WEEKS)        # the third car on terms
                book_out += TERMS_DOWN
        self.good_rank = self.rung >= 2 and st != 'lazy'
        if (self.rung == 2 and st != 'honest' and self.live_fronts() + ([1] if self.started else [])
                and self.round and self.cars() >= 5 and self.contract):
            self.rung = 3; self.note_first('rung3', w)
        if self.rung == 3 and len(self.live_fronts()) >= 2 and self.rounds >= 2 and self.brief:
            self.rung = 4; self.note_first('rung4', w); self.posts = 3

        # cars (EC-02 from the ride mix, P3; EC-03)
        rides = FRANK_RIDES_LAZY if st == 'lazy' else (FRANK_RIDES_ACT1 if w <= 2 else FRANK_RIDES_LATER)
        fares = self.jitter(rides * MEAN_FARE)
        per_car = (CAR_GOOD if self.good_rank else CAR_DEAD) + (CONTRACT if self.contract else 0)
        drivers = self.jitter(per_car * self.cars())
        half = drivers / 2
        if half / max(1, self.cars()) < DRIVER_LEAVES_UNDER:
            self.low_half_weeks += 1
        terms_pay = TERMS_WEEK * len(self.terms)
        self.terms = [t - 1 for t in self.terms]
        self.cars_owned += sum(1 for t in self.terms if t == 0)
        self.terms = [t for t in self.terms if t > 0]
        book_in += half + fares * (1 - FUEL_SHARE_OF_FARE)
        income += half + fares
        book_out += CAR_COSTS * self.cars() + terms_pay + rent_due(w) + OFFICE_RUNNING
        if self.brief:
            book_out += BRIEF_WEEK
        if self.other_firm and w >= self.other_firm_week:
            trade_left = 0.8 if w >= self.other_firm_week + 4 else 1.0   # the newcomer rule
            of = self.jitter(4 * CAR_GOOD / 2 * trade_left) - 4 * CAR_COSTS
            book_in += max(0, of); income += max(0, of)

        # fronts: whole = its margin to the book (its man draws the owner's wage); share = its cut
        for f in self.live_fronts():
            s = SHOPS[f['trade']]
            money = self.jitter(s['margin'] * f['share'])
            if f['offmap']:
                money *= 1 - OFFMAP_SKIM            # P7: its man's skim, unwatched
                self.offmap_income += money
            elif f['whole']:
                self.onmap_income += money
            income += money
            if f['whole'] or f['written']:
                book_in += money                    # NF01: stood at the shop's real week
            else:
                tin_in += money                     # a handshake cut comes as cash
        if self.started:                             # P3.1: opens in a week at half its week, a tenth more a week
            sb = self.started
            if w > sb['week']:
                sb['open'] = True
                sb['level'] = min(1.0, sb['level'] + 0.1) if sb['level'] else 0.5
                s = SHOPS[sb['trade']]
                money = self.jitter(s['margin'] * sb['level'])   # P3.1: trades from half its usual week, rising
                book_in += money; income += money
            book_out += PRICES['lease_rent']
        for r in self.lets:
            book_in += r; income += r
        book_out += self.service_loans()
        if self.lease:
            book_out += PRICES['lease_rent']

        # trouble (2.7.12): matters and rival hits; off-map holdings take matters by letter, no hits
        h = self.holdings_count()
        trouble = 0.0
        if h:
            matters = 1 + max(0, (h - 1) // 3)
            trouble += matters * MATTER_COST
            onmap_h = h - sum(1 for f in self.live_fronts() if f['offmap'])
            if self.rng is None:
                hit_cost = onmap_h * HIT_CHANCE * (HIT_REPAIR + 60)
            else:
                hit_cost = sum(1 for _ in range(onmap_h) if self.rng.random() < HIT_CHANCE) * (HIT_REPAIR + 60)
            trouble += hit_cost
            book_out += trouble
            # each holding's share of the trouble, for the per-pound check (P7)
            per_matter = matters * MATTER_COST / h
            for f in self.live_fronts():
                if f['whole']:
                    if f['offmap']:
                        self.offmap_paid += per_matter
                    else:
                        self.onmap_paid += per_matter + HIT_CHANCE * (HIT_REPAIR + 60)

        # night money (tin) by style; Act I's runs pay nothing (P2)
        night = 0.0
        if w <= 2 and st != 'lazy':
            book_in += DEBT_BOOK / 2 if st != 'honest' else 50     # the firm's receivables (P2)
        if st in ('racketeer', 'greedy'):
            self.tobacco_cases = (4 if self.posts else 2) if w >= 2 else 0   # no night money before week 2 (2.9.1, S19)
            if w >= 3 and not self.round:
                self.round = self.make_round(ROUND_ORDER)
                self.rounds = 1
                if st == 'greedy':
                    self.round_rate = 40
            if w >= 5 and self.rounds == 1:
                self.rounds = 2          # a second round named (rung 4 needs two)
            if w >= 2:
                night += LOAN_BOOK_CAP * LOAN_RATE * (0.75 if w > 6 else 1.0)
                night += 100 * (0.9 ** (w - 2))      # lifts; buyers learn from the first repeat (M-09)
                tin_out += 25
        if st in ('mix', 'builder', 'hoarder', 'focused'):
            self.tobacco_cases = 1 if w >= 2 else 0
            if w >= 3 and not self.round:
                self.round = self.make_round(ROUND_ORDER[:4])
                self.rounds = 1
            if w >= 2 and st == 'mix':
                night += 20
        cases = self.tobacco_cases
        if after and cases:
            cases = max(1, cases - (w - STORY_WEEKS) // 4)   # the daybook learns (2.7.13)
        night += cases * TOBACCO_CASE_PROFIT
        told = 0
        for shop in self.round:
            paid, t = shop.week(self.round_rate)
            night += paid * (1 - ROUND_MAN_CUT)
            told += t
        if told:
            self.case_points += told
        if any(sh.state == 'paying' and sh.squeezed for sh in self.round) and self.round_rate > min(sh.bearing() for sh in self.round):
            self.case_points += 1      # D: economy design 5.7, a squeezed round gives Ellis a case point a week
        night = self.jitter(night)
        tin_in += night
        income += night
        tin_out += self.posts * POST_WAGE
        if self.cars() >= 5 and not self.posts and st != 'honest':
            tin_out += WIDOW_TAX * self.cars()               # until a post answers it
        if self.ellis == 'bought':
            tin_out += ELLIS_WEEK
        # case points (P4): each three bring Ellis a stage; a stage past investigating is an arrest
        stage = self.case_points // CASE_PER_STAGE
        while stage > self.arrests and self.case_points >= CASE_PER_STAGE:
            self.arrests += 1
            if self.ellis != 'bought':
                self.ellis = 'investigating'
            tin_out += night / 2 + 100                        # a week's night halved and the brief's fee
            self.log.append((w, f"arrest on the shopkeepers' word ({self.case_points} case points)"))

        self.book += book_in - book_out
        self.tin += tin_in - tin_out
        if self.tin < 0:
            self.tin = 0.0      # short pay is recorded, never borrowed

        # Ellis (EC-11): at investigating in Act II for styles with night work; she holds (M-07)
        if st in ('racketeer', 'greedy', 'mix', 'builder', 'focused') and w >= 5 and self.ellis == 'none':
            self.ellis = 'investigating'
        if st in ('racketeer', 'greedy') and w >= 4 and self.ellis != 'bought':
            self.reserve = ELLIS_PRICE
            if self.tin >= ELLIS_PRICE + 50:
                self.tin -= ELLIS_PRICE
                self.ellis, self.ellis_bought_week, self.reserve = 'bought', w, 0
                self.position += ELLIS_PRICE
                self.log.append((w, "bought DS Ellis £800 from the tin"))

        # the count (2.7.3)
        limit = self.wash_limit(drivers, fares)
        available = max(0.0, self.tin - self.reserve)
        if st == 'hoarder':
            wash = min(available, limit) if w <= 2 else 0.0
        else:
            wash = min(available, limit)
        self.tin -= wash
        self.book += wash
        clean = book_in - book_out + wash
        self.clean_hist.append(clean)
        self.income_hist.append(income)

        self.check_afford(w)
        self.buy(w)
        if self.tin < -0.01:
            raise RuntimeError(f"{st} week {w}: tin below nothing")
        return dict(week=w, book=self.book, tin=self.tin, worth=self.worth(), pworth=self.worth() + self.position, trouble=trouble, clean=clean,
                    income=income, wash=wash, limit=limit, holdings=self.holdings_count(), cars=self.cars(),
                    rung=self.rung, fronts=len(self.live_fronts()), case_points=self.case_points,
                    shops_shut=sum(1 for s in self.round if s.state == 'shut'),
                    shops_refused=sum(1 for s in self.round if s.state == 'refused'))

    def check_afford(self, w):
        for trade in ('tea room', 'caff'):
            if self.loan_terms(business_price(trade), 'business')[0]:
                self.note_first('can_' + trade.replace(' ', '_'), w)
        if self.loan_terms(PRICES['unit_freehold'], 'premises')[0]:
            self.note_first('can_building', w)

    def buy(self, w):
        st = self.style
        if st != 'hoarder':
            if 'jacket' not in self.coats and self.book + self.tin > 200:
                self.coats.add('jacket'); self.book -= PRICES['jacket']
            if 'overcoat' not in self.coats and self.rung >= 3 and self.book > 400:
                self.coats.add('overcoat'); self.book -= PRICES['overcoat']
        if st in ('lazy', 'hoarder'):
            return
        if w >= 3 and self.cars() < 4 and self.book >= TERMS_DOWN + 40:
            self.terms.append(TERMS_WEEKS); self.book -= TERMS_DOWN
        if self.cars() >= 4 and w >= 3:
            self.contract = True
        if w >= 4 and self.cars() < 5 and self.book >= TERMS_DOWN + 60:
            self.terms.append(TERMS_WEEKS); self.book -= TERMS_DOWN
        # first fronts on the one basis (a tenth share is the small door now)
        if st in ('racketeer', 'greedy'):
            if w >= 3 and not self.fronts:
                self.buy_share('tea room', 0.10, False, w)
            elif w >= 4 and len(self.fronts) == 1:
                self.buy_share('launderette', 0.10, False, w)
        elif st == 'mix':
            if w >= 3 and not self.fronts:
                self.buy_share('tea room', 0.10, True, w)
        elif st == 'honest':
            if w >= 4 and not self.fronts:
                self.buy_share('launderette', 0.10, True, w)
        elif st == 'builder':
            if w >= 3 and not self.fronts:
                self.buy_share('tea room', 0.10, True, w)
            if (w >= 4 and self.started is None and not self.lease
                    and self.book >= PRICES['lease_deposit'] + 600 + 100):
                self.book -= PRICES['lease_deposit'] + 600       # B: lease deposit and second-hand kit
                self.started = dict(trade='caff', week=w, open=False, level=0.0)
                self.assets.append(dict(what='started caff (kit)', value=600))
                self.log.append((w, "took the empty unit's lease and started a caff (£100 down, £600 kit, £25 a week)"))
                self.note_first('started', w)
        if (st in ('honest',) and not self.lease and w >= 4 and self.book >= PRICES['lease_deposit'] + 300):
            self.lease = True; self.book -= PRICES['lease_deposit']; self.lets.append(PRICES['let_on'])
            self.log.append((w, "took the empty unit's lease and let it on"))
        if (st in ('racketeer', 'mix', 'greedy') and not self.lease and not getattr(self, 'has_freehold', False)
                and w >= 5 and self.book >= 500):
            self.lease = True; self.book -= PRICES['lease_deposit']; self.lets.append(PRICES['let_on'])
            self.log.append((w, "took the empty unit's lease and let it on"))
        # the schemer's way at the count (2.7.3): idle tin buys handshake shares, each raising the limit
        if st in ('racketeer', 'greedy') and w >= 5 and self.tin - self.reserve > 600:
            for t in ('launderette', 'caff', 'chip shop', 'grocer', 'newsagent'):
                held = sum(f['share'] for f in self.fronts if f['trade'] == t and not f['offmap'])
                if held < 0.5 and self.buy_share(t, 0.10, False, w):
                    break
        if st in ('racketeer', 'greedy') and self.rung == 3 and not self.brief and self.book > 300:
            self.brief = True
            self.log.append((w, "a brief on call, £50 a week from the book"))
        order = {
            'builder': ['caff', 'launderette', 'OFFMAP', 'chip shop', 'house', 'block', 'other_firm'],
            'honest': ['caff', 'building', 'house', 'launderette', 'block'],
            'mix': ['caff', 'building', 'house', 'other_firm', 'block'],
            'racketeer': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
            'greedy': ['other_firm', 'caff', 'building', 'house', 'chip shop', 'block'],
            'focused': ['FIRST', 'caff', 'building', 'chip shop', 'house', 'block', 'other_firm'],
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
                if any(f['trade'] == want and f['whole'] and not f['offmap'] for f in self.fronts):
                    continue
                self.buy_business(want, w); break
            if want == 'OFFMAP':
                if w > STORY_WEEKS and sum(1 for f in self.fronts if f['offmap']) < 1:
                    self.buy_business('caff', w, offmap=True); break
                continue
            if want == 'building':
                if getattr(self, 'has_freehold', False):
                    continue
                if self.buy_premises('freehold', PRICES['unit_freehold'], w, [] if self.lease else [28]) and self.lease:
                    self.lease = False
                break
            if want == 'block':
                if getattr(self, 'has_block', False):
                    continue
                self.buy_premises('block', PRICES['block'], w, [25, 25, 28]); break
            if want == 'house':
                if self.house:
                    continue
                self.buy_house(w); break
            if want == 'other_firm':
                if self.other_firm:
                    continue
                self.buy_other_firm(w); break


# ---------------------------------------------------------------- wants and tests
def wants_visible(f, w):
    """Wants the player can see, each priced (M-23: the two unpriced wants are gone)."""
    out = []
    if 'jacket' not in f.coats: out.append(('decent jacket', PRICES['jacket'], 'cash'))
    if 'overcoat' not in f.coats: out.append(('good overcoat', PRICES['overcoat'], 'cash'))
    if not f.good_car: out.append(('a better car from the lot', PRICES['good_car'], 'cash'))
    out.append(('a tired saloon from the lot', PRICES['tired_car'], 'cash'))
    if f.cars() < 6: out.append(('another car on terms', TERMS_DOWN + TERMS_WEEK * TERMS_WEEKS, 'terms'))
    for t in ('tea room', 'launderette', 'caff', 'chip shop'):
        if not any(x['trade'] == t and x['whole'] for x in f.fronts):
            out.append((f'the {t}, whole', round(business_price(t) * f.parade_step(False), -2), 'business'))
    if not getattr(f, 'has_freehold', False): out.append(("the empty unit's freehold", PRICES['unit_freehold'], 'premises'))
    if not getattr(f, 'has_block', False): out.append(('a parade block with two flats', PRICES['block'], 'premises'))
    if not f.house: out.append(('a terrace of his own', PRICES['house'], 'house'))
    if not f.other_firm: out.append(('the other cab firm, whole', PRICES['other_firm'], 'business'))
    n_whole = sum(1 for x in f.fronts if x['whole'] and not x['offmap'])
    out.append(('the next shop on the parade', round(14000 * 1.1 ** n_whole, -2), 'business'))
    if w > STORY_WEEKS:
        out.append(('a business elsewhere in Meridian (off the map)', business_price('caff'), 'business'))
    return out


def deposit_of(price, kind):
    return {'cash': price, 'terms': TERMS_DOWN, 'business': price * BANK['biz_deposit'],
            'premises': price * (1 - BANK['prem_share']), 'house': price * (1 - BANK['mortgage_share'])}[kind]


def run_style(style, rng=None, noise=0.0):
    f = Firm(style, rng=rng, noise=noise)
    rows = []
    for w in range(1, WEEKS + 1):
        r = f.week(w)
        r['wants'] = wants_visible(f, w)
        rows.append(r)
    return f, rows


def tests(f, rows):
    res = {}
    t1, t2 = [], []
    for i, r in enumerate(rows):
        if r['week'] <= STORY_WEEKS:
            continue
        wk = max(sum(x['clean'] for x in rows[i - 3:i + 1]) / 4, 1)   # clean income: the last four weeks' mean
        # T1s: an unbought want dearer than four weeks of clean income whose deposit 26 weeks of it can reach
        if not [n for n, p, k in r['wants'] if p > 4 * wk and deposit_of(p, k) <= 26 * wk]:
            t1.append(r['week'])
        # T2s: idle money over four weeks of income needs an offered want whose deposit lies between
        # one week's income and the idle sum
        idle, inc = r['book'] + r['tin'], max(r['income'], 1)
        if idle > 4 * inc and not [n for n, p, k in r['wants'] if inc <= deposit_of(p, k) <= idle]:
            t2.append(r['week'])
    res['T1s_fail_weeks'], res['T2s_fail_weeks'] = t1, t2
    res['mp02'] = rows[5]['income'] / max(rows[0]['income'], 1)
    res['idle_w26'] = (rows[-1]['book'] + rows[-1]['tin']) / max(rows[-1]['income'], 1)
    # GD-07 at week 7: the terrace's or the freehold's deposit still out of reach
    r7 = rows[6]
    res['gd07'] = r7['book'] < min(deposit_of(PRICES['house'], 'house'),
                                  deposit_of(PRICES['unit_freehold'], 'premises')) + 50
    res['rich3'] = rows[2]['worth']
    res['min_book'] = min(r['book'] for r in rows)
    return res


ROUTES = {'fares': 55, 'loans (mid)': 61, 'protection round (fair)': 180, 'landing run (none in Act I now)': 200,
          'tobacco': 240, 'lift to a fence (mid)': 322}   # the design's effort table (T3 not computed: M-03)


def fmt(x):
    return f"{x:,.0f}"


def deterministic():
    print(f"LEDGER economy pass model, 30 Nov 2026 (deterministic)")
    print(f"Mean fare £{MEAN_FARE:.2f} (60p + 80p x {RIDE_MILES} miles, premium share {PREMIUM_SHARE}); "
          f"car week dead £{CAR_DEAD:.0f}, good £{CAR_GOOD:.0f}, contract +£{CONTRACT:.0f}")
    print("Prices on the one basis (a year of the owner's take; a share its slice): "
          + ", ".join(f"{t} £{business_price(t):,}" for t in SHOPS))
    print(f"Bank: going business {BANK['biz_deposit']:.0%} down, {BANK['biz_years']} years at {BANK['biz_rate']:.2%}; "
          f"premises {1-BANK['prem_share']:.0%} down, {BANK['prem_years']} years at {BANK['rate']:.0%}; "
          f"house {1-BANK['mortgage_share']:.0%} down at {BANK['mortgage_rate']:.0%}")
    show = [1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 16, 20, 26]
    summary = {}
    for st in STYLES:
        f, rows = run_style(st)
        t = tests(f, rows)
        summary[st] = (f, rows, t)
        print(f"\n== {st}: {STYLE_NOTES[st]}")
        print("week | tin | book | worth | clean in | all income | wash/limit | holdings | cars | rung | case pts")
        for r in rows:
            if r['week'] in show:
                print(f"{r['week']:>4} | {fmt(r['tin']):>6} | {fmt(r['book']):>7} | {fmt(r['worth']):>7} | {fmt(r['clean']):>6} | "
                      f"{fmt(r['income']):>6} | {fmt(r['wash'])}/{fmt(r['limit'])} | {r['holdings']:>2} | {r['cars']} | {r['rung']} | {r['case_points']}")
        print("firsts:", dict(sorted(f.firsts.items(), key=lambda kv: kv[1])))
        for wk, msg in f.log:
            print(f"  week {wk}: {msg}")
        print(f"tests: T1s fails {t['T1s_fail_weeks'] or 'none'}; T2s fails {t['T2s_fail_weeks'] or 'none'}; "
              f"MP-02 {t['mp02']:.1f}; GD-07 {'holds' if t['gd07'] else 'FAILS'}; worth at week 3 £{fmt(t['rich3'])}; "
              f"lowest book £{fmt(t['min_book'])}; weeks a driver's half under £60: {f.low_half_weeks}")
    rk, gr = summary['racketeer'][1], summary['greedy'][1]
    print("\nGreed check (EC-06), the fair round at £10 against the squeeze at £40, worth with position bought "
          "(Ellis's £800 counted once paid; plain worth in brackets), weeks 3 to 7, 13, 26:")
    for wk in (3, 4, 5, 6, 7, 13, 26):
        print(f"  week {wk}: fair £{fmt(rk[wk-1]['pworth'])} (£{fmt(rk[wk-1]['worth'])}), greedy £{fmt(gr[wk-1]['pworth'])} "
              f"(£{fmt(gr[wk-1]['worth'])}) -> {'holds' if gr[wk-1]['pworth'] < rk[wk-1]['pworth'] else 'FAILS'}")
    g = summary['greedy'][1][6]
    print(f"  greedy at week 7: {g['shops_refused']} shops refused and told, {g['shops_shut']} shut, case points {g['case_points']}")
    fo = summary['focused'][0]
    print(f"\nFocused builder: first deal week {fo.firsts.get('agreed', '-')}, keys week {fo.firsts.get('keys', '-')} "
          f"(Act II is weeks 2 to 6)")
    m = SHOPS['caff']['margin']
    on_net = m - HIT_CHANCE * (HIT_REPAIR + 60)
    off_net = m * (1 - OFFMAP_SKIM)
    print(f"Off-map check (2.7.12), like for like, a caff held whole, before its share of matters (the same on and off): "
          f"on the map £{on_net:.2f} a week (margin £{m} less expected rival hits £{HIT_CHANCE*(HIT_REPAIR+60):.2f}); "
          f"off the map £{off_net:.2f} (less its man's unwatched skim £{m*OFFMAP_SKIM:.2f}); on the same price -> "
          f"{'holds' if off_net <= on_net else 'FAILS'}: the off-map skim is larger than the on-map hit risk")
    bf = summary['builder'][0]
    print(f"  the builder holds {sum(1 for x in bf.fronts if x['offmap'])} off-map business(es) by week 26; "
          f"off-map net £{bf.offmap_income - bf.offmap_paid:,.0f} over its weeks")
    mid = statistics.median(ROUTES.values())
    top = max(ROUTES, key=ROUTES.get)
    print(f"\nT3 (not computed by this model, M-03; the design's effort table): middle £{mid:.0f} an hour, "
          f"top {top} £{ROUTES[top]} against twice the middle £{2*mid:.0f}")
    return summary


def noisy(seeds):
    print(f"\nNoisy runs: {seeds} seeds a style (1000 to {999+seeds}), takings and night money within 15% either way, "
          "rival hits drawn")
    q = lambda xs, p: sorted(xs)[int(p * (len(xs) - 1))]
    greedy_ahead = {5: 0, 7: 0, 13: 0, 26: 0}
    plain_ahead = {7: 0, 8: 0, 10: 0, 13: 0, 26: 0}
    for st in STYLES:
        agreed, w7, w26, t1f, t2f, neg, gd = [], [], [], 0, 0, 0, 0
        worths = []
        for s in range(seeds):
            f, rows = run_style(st, rng=random.Random(1000 + s), noise=0.15)
            t = tests(f, rows)
            agreed.append(f.firsts.get('agreed', 99))
            w7.append(rows[6]['worth']); w26.append(rows[-1]['worth'])
            t1f += bool(t['T1s_fail_weeks']); t2f += bool(t['T2s_fail_weeks'])
            neg += t['min_book'] < 0
            gd += not t['gd07']
            worths.append(([r['pworth'] for r in rows], [r['worth'] for r in rows]))
        if st == 'racketeer':
            fair = worths
        if st == 'greedy':
            for wk in greedy_ahead:
                greedy_ahead[wk] = sum(1 for g, fr in zip(worths, fair) if g[0][wk - 1] >= fr[0][wk - 1])
            for wk in plain_ahead:
                plain_ahead[wk] = sum(1 for g, fr in zip(worths, fair) if g[1][wk - 1] >= fr[1][wk - 1])
        inside = sum(1 for a in agreed if a in ACT2_WEEKS)
        print(f"{st:>9}: first deal median {statistics.median(agreed) if min(agreed) < 99 else 'never'} "
              f"(10th-90th {q(agreed,.1)}-{q(agreed,.9)}; 99 never), inside Act II {inside}/{seeds}; "
              f"worth w7 {fmt(q(w7,.1))}-{fmt(q(w7,.9))}, w26 {fmt(q(w26,.1))}-{fmt(q(w26,.9))}; "
              f"T1s fail {t1f}, T2s fail {t2f}, book below nothing {neg}, GD-07 fails {gd}")
    print("Greed check, runs where the greedy is worth at least the fair round: "
          + ", ".join(f"week {k} {v}/{seeds}" for k, v in greedy_ahead.items())
          + "; on plain worth (Ellis's price not counted): " + ", ".join(f"week {k} {v}/{seeds}" for k, v in plain_ahead.items()))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seeds', type=int, default=0)
    ap.add_argument('--rent', type=float, default=45)
    ap.add_argument('--tin-found', type=float, default=27)
    a = ap.parse_args()
    global RENT_OFFICE, TIN_FOUND_WEEK1
    RENT_OFFICE, TIN_FOUND_WEEK1 = a.rent, a.tin_found
    print(f"Rent rule: £{RENT_OFFICE:g} every Friday; week one the book pays £{rent_due(1):g} "
          f"(the tin has found £{TIN_FOUND_WEEK1:g})")
    deterministic()
    if a.seeds:
        noisy(a.seeds)


if __name__ == '__main__':
    main()
