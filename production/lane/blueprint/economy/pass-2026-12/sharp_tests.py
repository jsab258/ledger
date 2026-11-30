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
