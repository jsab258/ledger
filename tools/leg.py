"""leg.py rec|lab [rounds] [start.json] [names] : fits the leg, the heel and the height together. rec = the middle recorded walker (as a sheet for the chance persons), lab = the laboratory people at three speeds (the numbers in HOW).
   Everything is lined up on the moment the ankle is farthest in front of the hip, the one event both rulers and the code have in common."""
import sys, os, json, subprocess, tempfile, time, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from compare import lab
from concurrent.futures import ThreadPoolExecutor
SC = dict(ax=1.6, hip=3., kne=4., fpi=4., up=.35, toh=.9, heh=.9, hes=22.)
W = "02_01 05_01 06_01 07_01 08_01 12_01 16_15 35_01 38_01 39_01 43_01 45_01 49_01 55_04 82_12".split()
def curves(P, R, ank=.084, hb=.0612):
    o = signals(P, R); Z = {k: [] for k in SC}
    for S in 'LR':
        f = J['foot' + S]; q = P[:, f] + R[:, f] @ np.array([0, -ank, -hb]); o['heh' + S] = q[:, 1] * 100; o['hes' + S] = np.minimum(np.linalg.norm(np.gradient(q, axis=0)[:, [0, 2]], axis=1) * 6000, 160); o['ax' + S] = o['ax' + S] * 100; st = strikes(o, S)
        for a, b in zip(st, st[1:]):
            if not 42 < b - a < 110 or np.ptp(o['h'][a:b]) > .3: continue
            for k in SC: x = o[k + S] if k + S in o else o[k]; y = np.interp(np.linspace(0, 1, 101), np.linspace(0, 1, b - a + 1), x[a:b + 1]); Z[k].append(y - y.mean() if k == 'up' else y)
    return {k: np.mean(v, 0) for k, v in Z.items()} if Z['ax'] else None
def recorded():
    f = '/tmp/legrec.npz'
    if not os.path.exists(f):
        by = {}; L = {x['clip']: x['person'] for x in json.load(open(H + '/../ref/LIST.json'))}
        for c in W: d = canon(c); by.setdefault(L[c], []).append(curves(d['P'], d['R'], d['ankle'], d['heelBack']))
        np.savez(f, **{k: np.array([np.mean([q[k] for q in v], 0) for v in by.values()]) for k in SC})
    z = np.load(f); return {k: z[k] for k in SC}
def laboratory(lo, hi):
    A, n = lab(lo, hi); r = np.pi / 180; m = {k: np.median(A[k], 0) for k in ('hip', 'kne', 'fpi', 'up')}; m['up'] = m['up'] - m['up'].mean(); m['ax'] = .438 * (np.sin(m['hip'] * r) + np.sin((m['hip'] - m['kne']) * r)) * 100
    i = np.argmax(m['ax'][80:]) + 80; return {k: np.roll(v[:100], 100 - i)[list(range(100)) + [0]] for k, v in m.items()}
def runs(jobs, n=4):
    def one(js):
        d = tempfile.mkdtemp(); json.dump(js, open(d + '/j', 'w')); subprocess.run(['node', H + '/batch.mjs', d + '/j', d + '/o'], check=True); x = np.fromfile(d + '/o', np.float32); subprocess.run(['rm', '-r', d]); m = len(x) // len(js); out = []
        for k in range(len(js)): open(f := tempfile.mktemp(), 'wb').write(x[k * m:(k + 1) * m].tobytes()); out.append(load(f)); os.remove(f)
        return out
    ch = [jobs[i::n] for i in range(n)]; ch = [c for c in ch if c]
    with ThreadPoolExecutor(n) as ex: r = list(ex.map(one, ch))
    return [r[i % len(ch)][i // len(ch)] for i in range(len(jobs))]
def res(c, T):
    o = []
    for k, t in T.items():
        if c is None: o.append(np.full(75, 5.)); continue
        d = (c[k] - t) / SC[k]; w = 2. if k == 'up' else 1.; o.append(w * d[::2][:50] / np.sqrt(50)); v = np.diff(c[k][::4]) - np.diff(t[::4]); o.append(w * 1.3 * v / SC[k] / np.sqrt(25))
    return np.concatenate(o)
STEP = dict(kLand=2, kLoad=2, flat=2, kneeDip=2, kLowP=.01, kHold=.012, kSwing=3, kEnd=2, landD=3, bob=.12, bob4=.08, bobP=.012, stride=.02, tilt=2,
    betaA=.01, betaB=.03, copBack=.008, copFront=.01, kneeHoldD=1.2, kneeHoldV=3, kneeOffD=3, kneeOffP=.015, kneeOffPow=.2, kneeSwingD=2, kneeSwingV=3, foldAt=.02, openAt=.02, kneeEndD=1.5, kneeEndV=.3, thighA=.04, thighAV=.08, thighBD=1, thighBP=.03, footIn=.08, kneeLoadD=1.5, kneeLoadV=3, kneeLoadT=.012, dorsiD=1.5, dorsiLandD=1.5, dorsiEnd=.05, dorsiV=.15, kneeApexD=1.2, kneeLandD=1.5, apex=.008, apexV=.02, up4=.04, hipAhead=.006, riseMax=.05, clear=.003, kneeLowP=.012, kneeSoftD=.4, pitchIn=.5, bobA=.12, bobA4=.06, bobAP=.012, softA=.1)
def fit(x, T, V, mk, rounds=8, prior=.05, quiet=False):
    names = list(x); x0 = np.array([x[k] for k in names], float); s = np.array([STEP[k] for k in names]); z = np.zeros(len(names)); lam = .3
    def ev(Z): js = [mk({k: float(x0[i] + s[i] * q[i]) for i, k in enumerate(names)}, v) for q in Z for v in V]; r = runs(js); n = len(V); return [np.concatenate([res(curves(*r[i * n + j]), T[j]) for j in range(n)] + [prior * q]) for i, q in enumerate(Z)]
    r = ev([z])[0]; c = (r ** 2).sum(); bad = 0
    for it in range(rounds):
        R = ev([z + .6 * np.eye(len(z))[i] for i in range(len(z))]); Jm = np.array([(q - r) / .6 for q in R]).T; A = Jm.T @ Jm; g = Jm.T @ r; L = [lam * .2, lam, lam * 5, lam * 25]; C = [z - np.clip(np.linalg.solve(A + l * np.diag(np.diag(A) + 1e-3), g), -2.5, 2.5) for l in L]; Q = ev(C); cs = [(q ** 2).sum() for q in Q]; b = int(np.argmin(cs))
        if cs[b] < c: gain = c - cs[b]; z, r, c, lam = C[b], Q[b], cs[b], max(L[b], 1e-3)
        else: gain = 0; lam *= 8; bad += 1
        if not quiet: print(f'round {it + 1}: {c:.3f}', flush=True)
        if bad > 2 or 0 < gain < .001 * c: break
    return {k: float(x0[i] + s[i] * z[i]) for i, k in enumerate(names)}, c
def show(T, c, step=5):
    for k in T: print(f'{k:4s}want', ' '.join(f'{x:6.1f}' for x in T[k][::step])); print('    code', ' '.join(f'{x:6.1f}' for x in c[k][::step]), f'  off {np.abs(c[k] - T[k]).mean():.2f}')
