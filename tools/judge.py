"""judge.py fol seeds [walk|turn|run|stop] : a judge made of numbers. For every curve of a stride (joint angles, places of hips and head, feet) it learns, from all clips but those of one person, to tell recording from code,
   and is then asked about that person. 0.50 = he guesses, 1.00 = he always knows. What he knows is a constant sign: something every coded walk has and no recorded one, or the other way round."""
import sys, os, json, numpy as np, warnings; warnings.filterwarnings('ignore'); H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from tell import hands
G = dict(walk="02_01 05_01 06_01 07_01 07_04 07_05 07_12 08_01 08_04 08_11 10_04 12_01 16_15 16_32 16_47 26_01 27_01 29_01 32_01 35_01 35_28 37_01 38_01 39_01 43_01 45_01 46_01 49_01 55_04 69_01 82_11 82_12 91_17 91_10 38_04 69_06 15_01 91_04".split(),
         run="09_01 09_05 16_35 35_17 16_08 16_57 16_41".split(), turn="16_17 16_19 69_20 69_24 69_28 69_31 83_36 36_02 39_11 47_01 38_04 69_06".split())
def curves(P, R):
    """every curve over a stride, left and right strides together; sideways things + = towards the side whose stride it is"""
    o = signals(P, R); o.update(hands(P, R, o['h'])); s, c = np.sin(o['h']), np.cos(o['h']); lat = lambda a: a[:, 0] * c - a[:, 2] * s; fw = lambda a: a[:, 0] * s + a[:, 2] * c
    k = 86 / (np.linalg.norm(P[0, J['shinL']] - P[0, J['thighL']]) + np.linalg.norm(P[0, J['footL']] - P[0, J['shinL']])); st0 = strikes(o, 'L'); T = int(np.median(np.diff(st0))) if len(st0) > 1 else 66; Z = {}
    def own(X): n = len(X); T_ = min(T, n - 1); ker = np.ones(T_) / T_; pad = np.concatenate([2 * X[0] - X[1:T_ + 1][::-1], X, 2 * X[-1] - X[-T_ - 1:-1][::-1]]); return X - np.stack([np.convolve(pad[:, i], ker, 'same')[T_:-T_] for i in range(3)], 1)
    e0, eh = own(P[:, 0]), own(P[:, J['head']]); roll = lambda j: np.degrees(np.arcsin(np.clip(R[:, J[j], 1, 0], -1, 1)))
    for S, O, z in (('L', 'R', 1), ('R', 'L', -1)):
        f, g = P[:, J['foot' + S]], P[:, J['foot' + O]]; t = P[:, J['toe' + S]]; a, e, h_ = P[:, J['arm' + S]], P[:, J['fore' + S]], P[:, J['hand' + S]]; h0 = P[:, J['thigh' + S]]; kn = P[:, J['shin' + S]]
        X = {'hip angle': o['hip' + S], 'knee angle': o['kne' + S], 'ankle angle': o['ank' + S], 'sole angle': o['fpi' + S], 'foot turned out': o['fya' + S], 'thigh sideways': o['hab' + S], 'arm swing': o['arm' + S], 'elbow': o['elb' + S], 'arm sideways': o['aab' + S],
             'hips turn': z * o['pel_yaw'], 'hips nod': o['pel_pit'], 'hips tilt': z * o['pel_rol'], 'chest turns': z * o['che_yaw'], 'chest nods': o['che_pit'], 'chest tilts': z * o['che_rol'], 'head turns': z * o['hea_yaw'], 'head nods': o['hea_pit'], 'head tilts': z * o['hea_rol'],
             'small of the back tilts': z * roll('loin'), 'hips up and down': e0[:, 1] * k, 'hips to and fro': fw(e0) * k, 'hips sideways': z * lat(e0) * k, 'head up and down': eh[:, 1] * k, 'head to and fro': fw(eh) * k, 'head sideways': z * lat(eh) * k,
             'ankle before hip': fw(f - h0) * k, 'ankle height': f[:, 1] * k, 'ball height': t[:, 1] * k, 'feet apart': z * lat(f - g) * k, 'knee sideways': z * lat(kn - h0) * k, 'ankle sideways': z * lat(f - P[:, 0]) * k, 'hand before hip': fw(h_ - P[:, 0]) * k, 'hand sideways': z * lat(h_ - P[:, 0]) * k, 'hand height': (h_[:, 1] - P[:, 0, 1]) * k,
             'ankle speed': np.hypot(np.gradient(f[:, 0]), np.gradient(f[:, 2])) * 100, 'neck before hips': fw(P[:, J['neck']] - P[:, 0]) * k, 'head before neck': fw(P[:, J['head']] - P[:, J['neck']]) * k}
        st = strikes(o, S)
        for i, j in zip(st, st[1:]):
            if 34 < j - i < 130 and o['v'][i:j].mean() > .5:
                for n, x in X.items(): Z.setdefault(n, []).append(np.interp(np.linspace(0, 1, 41), np.linspace(0, 1, j - i + 1), x[i:j + 1])[:40])
    return {n: np.mean(v, 0) for n, v in Z.items()} if Z else None
def auc(a, b): return float(np.mean([(x > b).mean() + .5 * (x == b).mean() for x in a])) if len(a) and len(b) else np.nan
def judge(A, B, pa, pb, comps=5, level=True):
    """A real, B code: n x phases; pa, pb: whose clip it is"""
    X = np.concatenate([A, B]); X = X - (0 if level else X.mean(1, keepdims=True)); y = np.r_[np.ones(len(A)), -np.ones(len(B))]; p = np.r_[pa, pb]; sc = np.zeros(len(X))
    for q in np.unique(p):
        t = p != q; Xt = X[t]; yt = y[t]; m = (Xt[yt > 0].mean(0) + Xt[yt < 0].mean(0)) / 2; U, s, V = np.linalg.svd(Xt - m, full_matrices=False); V = V[:comps]; F = (Xt - m) @ V.T; Sw = np.cov(F[yt > 0].T) * .5 + np.cov(F[yt < 0].T) * .5; Sw = np.atleast_2d(Sw); w = np.linalg.solve(Sw + .1 * np.trace(Sw) / len(Sw) * np.eye(len(Sw)), F[yt > 0].mean(0) - F[yt < 0].mean(0)); sc[~t] = (X[~t] - m) @ V.T @ w
    return auc(sc[y > 0], sc[y < 0]), sc
if __name__ == '__main__':
    fol, K, g = sys.argv[1], int(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else 'walk'; L = {x['clip']: x['person'] for x in json.load(open(H + '/../ref/LIST.json'))}; A, B, pa, pb = [], [], [], []
    for c in G[g]:
        d = canon(c); q = curves(d['P'], d['R'])
        if q is None: continue
        A.append(q); pa.append(L[c])
        for k in range(1, K + 1):
            q = curves(*load(f'{fol}/{c}.{k}.bin'))
            if q is not None: B.append(q); pb.append(L[c])
    pa, pb = np.array(pa), np.array(pb); out = []
    for n in A[0]:
        a, b = np.array([q[n] for q in A]), np.array([q[n] for q in B]); s = a.std(0).mean() + 1e-6; r, _ = judge(a, b, pa, pb); r0, _ = judge(a, b, pa, pb, level=False); d = np.median(b, 0) - np.median(a, 0); i = np.abs(d / (a.std(0) + .3 * s)).argmax(); out.append((r, r0, n, d.mean() / s, i * 2.5, np.median(a, 0)[i], np.median(b, 0)[i], a[:, i].std()))
    print(f'{len(A)} recordings, {len(B)} of the code. How often he knows (0.50 = guessing) / the same without the level / what / where the middle differs most: phase, people, code, spread')
    for r, r0, n, l, ph, x, y, s in sorted(out, reverse=True): print(f'{r:5.2f} {r0:5.2f}  {n:26s} level {l:+.2f}   at {ph:4.0f} %  {x:7.1f} {y:7.1f}  +-{s:.1f}')
    Z = lambda M: np.concatenate([np.array([q[n] for q in M]) / (np.array([q[n] for q in A]).std(0).mean() + 1e-6) for n in A[0]], 1); r, sc = judge(Z(A), Z(B), pa, pb, comps=14); print(f'all curves together: {r:.2f}   mean of single curves {np.mean([o[0] for o in out]):.2f}')
