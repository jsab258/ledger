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
