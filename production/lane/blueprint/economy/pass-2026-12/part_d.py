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
