# rent45_checks.py
"""The rent re-run's checks, 7 Dec 2026 (his pick of 2 Dec, story round P1 A).

Runs the two copied models (economy_pass_rent45.py, the run of record of 30 Nov, and
money_rerun_rent45.py, the re-run of 29 Nov) under the old rule (£18 every Friday) and
the new one (£45 every Friday; week one the book pays only the £18 that is short, the
tin having found £27), and prints, before and after:
  1. ER-MONEY-03, scripted for both opening weeks: a week of Frank's own fares against
     the rent due, and a week of doing nothing (Frank drives and collects nothing; the
     firm's two drivers still drive, the firm's floor of 2.15 and RT2-06);
  2. MP-04 and "nobody broke": the lazy player's book and every style's lowest book;
  3. the firm's weekly balance by style: the book's week before the count (fares, the
     drivers' half, fronts and lets in, less cars, terms, rent, office, loans, trouble),
     the clean week after the count, and worth.
Run:  python3 rent45_checks.py            (deterministic)
      python3 rent45_checks.py --seeds 300 (adds the noisy lazy and greedy book checks)
Standard library only.
"""
import argparse
import math
import random
import statistics
import economy_pass_rent45 as ep
import money_rerun_rent45 as mr

RULES = [('old: £18 every Friday', 18, 0), ('new: £45, tin found £27', 45, 27)]
SHOW = [1, 2, 3, 6, 7, 13, 26]


def set_rule(mod, rent, found):
    mod.RENT_OFFICE, mod.TIN_FOUND_WEEK1 = rent, found


def run_ep(style, rng=None, noise=0.0):
    f, rows = ep.run_style(style, rng=rng, noise=noise)
    return f, rows, ep.tests(f, rows)


def run_mr(style):
    f, rows = mr.run_style(style, mr.TUNE)
    return f, rows, mr.tests(f, rows)


def er_money_03():
    print("== 1. ER-MONEY-03, both opening weeks, scripted (economy pass figures)")
    fare = ep.MEAN_FARE
    rides = ep.FRANK_RIDES_ACT1
    gross = rides * fare
    net = gross * (1 - ep.FUEL_SHARE_OF_FARE)
    # doing nothing: two cars on a dead rank, the drivers keep half, the book pays cars and office
    floor_ep = ep.CAR_DEAD * 2 / 2 - ep.CAR_COSTS * 2 - ep.OFFICE_RUNNING
    floor_mr = mr.CAR_DEAD * 2 / 2 - mr.CAR_COSTS * 2 - mr.OFFICE_RUNNING
    pocket = 23.50
    print(f"Frank's own fares in each Act I week: {rides} rides at the mean £{fare:.2f} = £{gross:.2f} "
          f"(£{net:.2f} after his fuel); week one's ruled least, 7 fares at £2.50 to £3.50 = £17.50 to £24.50")
    print(f"Doing nothing: the drivers' half less cars and office leaves the book £{floor_ep:.2f} a week before rent "
          f"(money_rerun £{floor_mr:.2f}); Frank's pocket at the start £{pocket:.2f}")
    for name, rent, found in RULES:
        due = [max(0, rent - found), rent]
        print(f"-- {name}: due week 1 £{due[0]:g}, week 2 £{due[1]:g}")
        for wk, d in zip((1, 2), due):
            need = {p: math.ceil(d / p) for p in (2.50, fare, 3.50)}
            need_net = {p: math.ceil(d / (p * (1 - ep.FUEL_SHARE_OF_FARE))) for p in (2.50, fare, 3.50)}
            print(f"   week {wk}: fares alone {'PAY' if net >= d else 'DO NOT PAY'} it (£{net:.2f} after fuel, "
                  f"£{net - d:+.2f}); fares needed at £2.50 / £{fare:.2f} / £3.50: "
                  f"{need[2.50]} / {need[fare]} / {need[3.50]} (after fuel {need_net[2.50]} / {need_net[fare]} / {need_net[3.50]})")
        # doing nothing, the book alone, and with his pocket put through the count in week one
        b, bp, miss, miss_p = 0.0, pocket, [], []
        for wk, d in zip((1, 2, 3), due + [rent]):
            b += floor_ep - d
            bp += floor_ep - d
            miss.append('missed' if b < 0 else 'paid')
            miss_p.append('missed' if bp < 0 else 'paid')
        print(f"   doing nothing, weeks 1/2/3 (the book alone): {' / '.join(miss)}; "
              f"with his £{pocket:.2f} put through the count: {' / '.join(miss_p)}; "
              f"the book's week after rent: £{floor_ep - due[0]:+.2f} then £{floor_ep - rent:+.2f}")
    print()


def balances():
    print("== 2 and 3. Weekly balance by style, deterministic (book week before the count / clean week after it / worth)")
    out = {}
    for model, mod, runner, styles in (('economy_pass (run of record)', ep, run_ep, ep.STYLES),
                                       ('money_rerun (29 Nov)', mr, run_mr, mr.STYLES)):
        print(f"-- {model}")
        out[model] = {}
        for name, rent, found in RULES:
            set_rule(mod, rent, found)
            print(f"   {name}")
            print("   style     | " + " | ".join(f"w{w:<2} book/clean/worth" for w in SHOW) + " | lowest book (week) | first week below nothing")
            for st in styles:
                f, rows, t = runner(st)
                cells = []
                for w in SHOW:
                    r = rows[w - 1]
                    cells.append(f"{r['clean'] - r['wash']:+5.0f}/{r['clean']:+5.0f}/{r['worth']:6,.0f}")
                low = min(rows, key=lambda r: r['book'])
                below = next((r['week'] for r in rows if r['book'] < 0), None)
                out[model].setdefault(st, {})[rent] = dict(rows=rows, low=low['book'], low_w=low['week'], below=below)
                print(f"   {st:<9} | " + " | ".join(cells) + f" | £{low['book']:,.0f} (w{low['week']}) | {below or 'never'}")
        set_rule(mod, 45, 27)
    print()
    return out


def noisy(seeds):
    print(f"== Noisy (economy_pass, {seeds} seeds, 15% either way): the lazy and greedy books")
    q = lambda xs, p: sorted(xs)[int(p * (len(xs) - 1))]
    for name, rent, found in RULES:
        set_rule(ep, rent, found)
        for st in ('lazy', 'greedy', 'honest'):
            below, lows, firsts = 0, [], []
            for s in range(seeds):
                f, rows, t = run_ep(st, rng=random.Random(1000 + s), noise=0.15)
                lo = min(r['book'] for r in rows)
                lows.append(lo)
                fw = next((r['week'] for r in rows if r['book'] < 0), None)
                if fw:
                    below += 1
                    firsts.append(fw)
            fs = (f"first week below nothing median {statistics.median(firsts):g} (10th-90th {q(firsts,.1)}-{q(firsts,.9)})"
                  if firsts else "never below nothing")
            print(f"   {name}, {st}: runs with the book below nothing {below}/{seeds}; lowest book 10th-90th "
                  f"£{q(lows,.1):,.0f} to £{q(lows,.9):,.0f}; {fs}")
    set_rule(ep, 45, 27)
    print()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seeds', type=int, default=0)
    a = ap.parse_args()
    er_money_03()
    balances()
    if a.seeds:
        noisy(a.seeds)


if __name__ == '__main__':
    main()
