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
