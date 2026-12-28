"""followfit.py realdir out.json rounds "numbers" [start.json] : fits the legs on the very paths of the recorded people, slow, ordinary and brisk together.
   The middle person (first of crowd.json, nothing restless) walks every recorded path; the middle curve of every group is laid on the middle curve of the people. What is found moves everybody (adopt)."""
import sys, os, json, subprocess, tempfile, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; import leg; from leg import curves, SC, STEP; from judge import G; from concurrent.futures import ThreadPoolExecutor
real, out, rounds, names = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4].split()
STEP.update(kneeOffPV=.03, foldV=.05, dorsiDV=3, landDV=3, apexV=.02, kneeEndV=.3, kneeOffV=4, dorsiVV=.4, kneeHoldV=4, stepA=.02, stepB=.04, stepMin=.08, pushD=4, calfD=3, toeMaxD=4, whipD=4, heelInD=3, swayX=.05)
HOW = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import('{H}/../src/walker.js').then(m=>console.log(JSON.stringify(m.HOW)))"])); C = json.load(open(H + '/crowd.json'))[0]
LEG = 'kLand kLoad flat kneeDip kLowP kHold kSwing kEnd landD bob bob4 bobP stride'.split(); LH = 'betaA hipAhead foldAt kneeOffP dorsiD copFront'.split()
clips = []; A = []; V = []; hb = []
for c in G['walk']:
    d = canon(c); q = curves(d['P'], d['R'], d['ankle'], d['heelBack'])
    if q is None: continue
    clips.append(c); A.append(q); V.append(np.linalg.norm(np.diff(d['P'][:, 0][:, [0, 2]], axis=0), axis=1).mean() * 60 * .86 / d['leg']); hb.append((d['ankle'], d['heelBack']))
V = np.array(V); GR = [np.where((V >= a) & (V < b))[0] for a, b in ((0, .95), (.95, 1.3), (1.3, 2))]; WT = [1., 1., .6]; T = [{k: np.median([A[i][k] for i in g], 0) for k in SC} for g in GR]; print('clips', [len(g) for g in GR], 'speeds', [V[g].mean().round(2) for g in GR])
def ev(P):
    """many settings, four at a time -> middle curves of the groups"""
    def one(ps):
        d = tempfile.mkdtemp(); L = []
        for p in ps: L.append(dict(sheet={**C, 'own': 0, 'even': 1, 'calm': 1, 'uneven': 0, 'shiver': 0, 'restless': 0, **{k: p[k] for k in LEG if k in p}, 'how': {**C['how'], **{k: p[k] for k in p if k not in LEG}}}))
        json.dump(dict(clips=clips, cut=330, list=L), open(d + '/j', 'w')); subprocess.run(['node', H + '/followbatch.mjs', d + '/j', real, d + '/o'], check=True); n = json.load(open(d + '/o.json')); x = np.fromfile(d + '/o', 'f4').reshape(-1, 175).astype(float); subprocess.run(['rm', '-r', d]); r = []; a = 0
        for p in ps:
            q = []
            for m, h in zip(n, hb): y = x[a:a + m]; a += m; q.append(curves(y[:, :75].reshape(-1, 25, 3), mat(y[:, 75:].reshape(-1, 25, 4)), *h))
            r.append([{k: np.median([q[i][k] for i in g if q[i] is not None], 0) for k in SC} for g in GR])
        return r
    ch = [P[i::4] for i in range(4)]; ch = [c for c in ch if c]
    with ThreadPoolExecutor(4) as ex: r = list(ex.map(one, ch))
    return [r[i % len(ch)][i // len(ch)] for i in range(len(P))]
def res(M): return np.concatenate([w ** .5 * leg.res(m, t) for m, t, w in zip(M, T, WT)])
def table(M):
    for t, m, g in zip(T, M, ('slow', 'ordinary', 'brisk')):
        print(g); [print(f'  {k} want', ' '.join(f'{v:6.1f}' for v in t[k][::5]), '\n      code', ' '.join(f'{v:6.1f}' for v in m[k][::5]), '  off %.2f' % np.abs(t[k] - m[k]).mean()) for k in ('ax', 'hip', 'kne', 'fpi', 'up', 'heh')]
if __name__ == '__main__':
    x = {k: (C['how'][k] if k in LH else C[k] if k in LEG else HOW[k]) for k in names}
    if len(sys.argv) > 5: x.update({k: v for k, v in json.load(open(sys.argv[5]))['z'].items() if k in x})
    x0 = np.array([x[k] for k in names], float); s = np.array([STEP[k] for k in names]); z = np.zeros(len(names)); lam = .3; prior = .15; full = lambda r, q: np.concatenate([r, prior * q]); E = lambda Z: [full(res(m), q) for m, q in zip(ev([{k: float(x0[i] + s[i] * q[i]) for i, k in enumerate(names)} for q in Z]), Z)]
    M0 = ev([dict(x)])[0]; r = full(res(M0), z); c = (r ** 2).sum(); print('before', round(c, 3), [round(float((leg.res(m, t) ** 2).sum()), 2) for m, t in zip(M0, T)], flush=True)
    bad = 0
    for it in range(rounds):
        R = E([z + .7 * e for e in np.eye(len(z))]); Jm = np.array([(q - r) / .7 for q in R]).T; Q = Jm.T @ Jm; g = Jm.T @ r; L = [lam * .1, lam * .5, lam * 2, lam * 10]; Z = [z - np.clip(np.linalg.solve(Q + l * np.diag(np.diag(Q) + 1e-3), g), -2, 2) for l in L]; Y = E(Z); cs = [(q ** 2).sum() for q in Y]; b = int(np.argmin(cs)); gain = c - cs[b]
        if gain > 0: z, r, c, lam = Z[b], Y[b], cs[b], max(L[b], 1e-3)
        else: lam *= 25; bad += 1
        json.dump(dict(z={k: float(x0[i] + s[i] * z[i]) for i, k in enumerate(names)}), open(out, 'w')); print('round', it + 1, round(c, 3), flush=True)
        if 0 < gain < .004 * c or bad > 2: break
    y = {k: float(x0[i] + s[i] * z[i]) for i, k in enumerate(names)}; M = ev([y])[0]; print('after', [round(float((leg.res(m, t) ** 2).sum()), 2) for m, t in zip(M, T)]); print({k: (round(x[k], 3), round(y[k], 3)) for k in names}); table(M)
