"""life.py [speed] [frames.bin]: what the curves of an average stride do not show. For every joint: how much one stride differs from the next,
   how much left differs from right, how it drifts, how quick it is (3-8 and 8-20 beats a second). The code against each recorded person; sorted by how far it stands out."""
import sys, os, json, subprocess, signal, numpy as np
signal.signal(signal.SIGPIPE, signal.SIG_DFL)
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
def band(x, lo, hi, fps=60):
    x = x - np.polyval(np.polyfit(np.arange(len(x)), x, 1), np.arange(len(x))); w = np.hanning(len(x)); X = np.abs(np.fft.rfft(x * w)) ** 2 / (w ** 2).sum() / len(x) * 2; f = np.fft.rfftfreq(len(x), 1 / fps); return np.sqrt(X[(f >= lo) & (f < hi)].sum())
def life(P, R, vmin=0.3):
    o = signals(P, R); st = strides(o, vmin=vmin); r = {}
    if len(st) < 2: return None
    keys = [k + S for k in SIDED for S in 'LR'] + MID
    # high bands on a straight, steady piece
    for k in keys:
        x = o[k]; n = k[:-1] if k[:-1] in SIDED else k
        if n == 'side': x = x - smooth(x, 30)
        r.setdefault('mid ' + n, []).append(band(x, 3, 8)); r.setdefault('high ' + n, []).append(band(x, 8, 20))
    r = {k: np.mean(v) for k, v in r.items()}; A = {s: [q for q in st if q['S'] == s] for s in 'LR'}
    if min(len(A['L']), len(A['R'])) >= 1:
        a, b = average(A['L']), average(A['R'])
        for k in SIDED: r['left-right shape ' + k] = np.sqrt(np.mean((a[k] - b[k]) ** 2)); r['left-right range ' + k] = abs(np.ptp(a[k]) - np.ptp(b[k]))
    d = []
    for s in 'LR':
        for q, w in zip(A[s][:-1], A[s][1:]): d.append({k: np.sqrt(np.mean((q[k] - w[k]) ** 2)) for k in SIDED + MID})
    if d:
        for k in SIDED + MID: r['next stride ' + k] = np.mean([q[k] for q in d])
    a = average(st)
    for k in SIDED + MID: r['range ' + k] = np.ptp(a[k]); r['level ' + k] = a[k].mean()
    for k in ('side', 'up', 'fwdv', 'hup'): r.pop('level ' + k, None)
    return r, a['v'], len(st)
def crowd(lo, hi, clips=None):
    out = {}
    for c in clips or (RUNS if lo == 'run' else WALKS):
        d = canon(c)
        try: q = life(d['P'], d['R'], vmin=2.2 if lo == 'run' else lo)
        except Exception as e: continue
        if q and (lo == 'run' or lo <= q[1] < hi): out[c] = q[0]
    return out
def report(mine, C, top=45):
    rows = []
    for k in mine:
        x = np.array([c[k] for c in C.values() if k in c]);
        if len(x) < 5: continue
        lo, md, hi = np.percentile(x, [5, 50, 95]); s = max((hi - lo) / 3.3, 1e-3); rows.append(((mine[k] - md) / s, k, mine[k], lo, md, hi, (x < mine[k]).mean()))
    rows = [r for r in rows if r[1] not in ('level hip', 'level kne', 'level ank', 'level fpi', 'range kne')]                  # the recording suit bends these by itself
    rows.sort(key=lambda r: -abs(r[0])); print(f'{len(C)} recordings; how far out / what / code / low, middle, high of the people / share of people below')
    for r in rows[:top]: print(f'{r[0]:6.1f}  {r[1]:28s}{r[2]:8.2f}   {r[3]:7.2f}{r[4]:8.2f}{r[5]:8.2f}   {r[6]:.2f}')
    z = np.array([abs(r[0]) for r in rows]); print('mean distance', z.mean().round(2), 'share within the people', np.mean([r[3] <= r[2] <= r[5] for r in rows]).round(3)); return rows
def many(v, seeds=8, sec=5, how=None, sheet=None):
    from fit import Code
    out = [life(P, R, vmin=2.2 if v > 2.3 else 0.3) for P, R in Code()(how or {}, [dict(v=v, sec=sec, seed=11 * i + 1) for i in range(seeds)], sheet or {})]; out = [q[0] for q in out if q]; return out
if __name__ == '__main__':
    v = float(sys.argv[1]) if len(sys.argv) > 1 else 1.25; M = many(v); C = crowd('run', 0) if v > 2.3 else crowd(max(0.6, v - 0.3), v + 0.35); report({k: float(np.median([q[k] for q in M if k in q])) for k in M[0]}, C)
    # each of these walkers for himself, and each real person against the others: the same yardstick
    def score(m, C): z = []; [z.append((abs((m[k] - np.median(x)) / max((np.percentile(x, 95) - np.percentile(x, 5)) / 3.3, 1e-3)), np.percentile(x, 5) <= m[k] <= np.percentile(x, 95))) for k in m for x in [np.array([c[k] for c in C.values() if k in c])] if len(x) >= 5 and k not in ('level hip', 'level kne', 'level ank', 'level fpi', 'range kne')]; z = np.array(z); return z.mean(0)
    print('walkers of the code:', np.round([score(m, C) for m in M], 2).tolist()); print('real people among themselves:', np.round(np.median([score(C[c], {q: w for q, w in C.items() if q[:2] != c[:2]}) for c in C], 0), 2).tolist())
