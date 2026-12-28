"""scatter.py speed : how much one stride differs from the next (spread at each moment of the stride, averaged), code against the 94 of the laboratory; and the recordings the same way."""
import sys, os, json, subprocess; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from compare import *
from ruler import _sig as _sigs
def own(st):
    r = {}
    for S in 'LR':
        q = [s for s in st if s['S'] == S]
        if len(q) >= 3:
            for k in KEYS: r.setdefault(k, []).append(np.std([s[k] for s in q], 0, ddof=1).mean())
    return {k: np.mean(v) for k, v in r.items()}
if __name__ == '__main__':
    v = float(sys.argv[1]) if len(sys.argv) > 1 else 1.25; from fit import Code; W = Code()({}, [dict(v=v, sec=16, seed=11 * i + 1) for i in range(6)], {}); Q = [own(strides(signals(P, R))) for P, R in W]; me = {k: np.median([q[k] for q in Q]) for k in KEYS}
    A = json.load(open(H + '/../ref/people/AGES.json')); L = np.load(H + '/../ref/people/people.npz'); n = list(L['angles']); sc = L['scatter']; sp = np.array([p['speed'] for p in A['people']]); i = np.where(sp > 0)[0]
    C = [own(strides(_sigs(c))) for c in WALKS] if '-r' in sys.argv else []
    print('joint     code   lab 10%  50%  90%   recordings 10% 50% 90%')
    for k in KEYS:
        a = '';
        if k in LAB: x = sc[i, n.index(LAB[k][0]), LAB[k][1]]; a = ' '.join(f'{q:6.2f}' for q in np.nanpercentile(x, [10, 50, 90]))
        c = [q[k] for q in C if k in q]; print(f'{k:8s}{me[k]:6.2f}   {a:22s}', ' '.join(f'{q:6.2f}' for q in np.percentile(c, [10, 50, 90])) if len(c) > 3 else '')
    T = [np.array([s['T'] for s in strides(signals(P, R))]) for P, R in W]; print('stride time spread %', round(np.median([t.std() / t.mean() * 100 for t in T]), 2), ' lab', np.round(np.nanpercentile([p['stride_s_sd'] / p['stride_s'] * 100 for p in A['people'] if p['stride_s_sd']], [10, 50, 90]), 2), 'width sd lab cm', np.round(np.nanpercentile([p['width_sd'] * 100 for p in A['people'] if p['width_sd']], [10, 50, 90]), 2), 'step sd cm', np.round(np.nanpercentile([p['step_sd'] * 100 for p in A['people'] if p['step_sd']], [10, 50, 90]), 2))
