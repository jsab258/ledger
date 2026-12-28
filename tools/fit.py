"""fit.py : turns the screws of HOW until the average stride lies in the middle of the people, at several speeds at once.
   The people are only the ruler: what comes out is a few dozen constants (angles, times, lengths), printed as a line for HOW."""
import sys, os, json, struct, subprocess, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
from compare import lab
class Code:
    def __init__(s): s.p = subprocess.Popen(['node', H + '/serve-walk.mjs'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    def __call__(s, how, runs, sheet):
        s.p.stdin.write((json.dumps(dict(how=how, sheet=sheet, runs=runs)) + '\n').encode()); s.p.stdin.flush(); n = struct.unpack('<I', s.p.stdout.read(4))[0]; a = np.frombuffer(s.p.stdout.read(4 * n), 'f4').reshape(-1, 175).astype(float); o = []; i = 0
        for r in runs: k = int(r['sec'] * 60); q = a[i:i + k]; i += k; o.append((q[:, :75].reshape(-1, 25, 3), mat(q[:, 75:].reshape(-1, 25, 4))))
        return o
STILL = dict(calm=1, uneven=0, own=0, shiver=0, even=1)
def targets(speeds):
    T = []
    for v in speeds:
        if v > 2.4:
            C = people('run'); T.append({k: (np.mean([q[k] for q in C.values()], 0), np.maximum(np.std([q[k] for q in C.values()], 0), 3 if k in ('hip', 'kne', 'ank', 'fpi', 'arm', 'elb') else .1 if k == 'fwdv' else .4 if k in ('up', 'side') else 1.5)) for k in SIDED + MID}); continue
        lo, hi = (0.75, 1.08) if v < 1.05 else (1.12, 1.42) if v < 1.45 else (1.40, 1.85); L, n = lab(lo, hi); C = people((max(.6, v - .22), v + .25)); t = {}
        for k in L: t[k] = (np.mean(L[k], 0), np.maximum(np.std(L[k], 0), 0.6 if k not in ('up', 'side') else .25))
        for k in ('fpi', 'fya', 'for', 'arm', 'elb', 'aab', 'fwdv', 'trk_rol', 'anh', 'toh'):
            M = np.array([np.roll(q[k][:100], -6) for q in C.values()]); M = np.concatenate([M, M[:, :1]], 1); m, s = M.mean(0), np.maximum(M.std(0), .03 if k == 'fwdv' else 1. if k in ('anh', 'toh') else 1.5)
            t[k] = (m, s) if k not in t else ((t[k][0] + m) / 2, np.maximum(t[k][1], s))
        # the laboratory walks a little timidly, the recording suit bends every knee: in between, nearer to the suit where the leg swings
        x = np.arange(101); sw = 1 / (1 + np.exp(-(x - 56) / 3.)) * 1.0; up = {'hip': .30 + .15 * sw, 'kne': .18 + .27 * sw, 'ank': .15 + .30 * sw}
        for k, q in up.items(): M = np.array([np.roll(c[k][:100], -6) for c in C.values()]); M = np.concatenate([M, M[:, :1]], 1); q = q.copy(); q[:6] = q[:6] + (q[-1] - q[0]) * np.linspace(1, 0, 6); t[k] = (t[k][0] * (1 - q) + M.mean(0) * q, t[k][1])
        T.append(t)
    return T
class Fit:
    def __init__(s, speeds, weights, how=None, sheet=None, sec=5): s.sp = speeds; s.w = weights; s.T = targets(speeds); s.code = Code(); s.sheet = {**STILL, **(sheet or {})}; s.base = how or {}; s.sec = sec
    def curves(s, how):
        out = []
        for (P, R), v in zip(s.code({**s.base, **how}, [dict(v=v, sec=s.sec) for v in s.sp], s.sheet), s.sp):
            st = strides(signals(P, R), vmin=0.3, hs=None if v > 2.4 else {S: contacts(P, R, S) for S in 'LR'}); a = average(st) if st else None
            if a is not None: q = P[-150:]; c = np.linalg.norm(q[2:] - 2 * q[1:-1] + q[:-2], axis=2) * 3600; a['rough'] = np.array([np.sqrt(np.mean(np.maximum(c[:, J[j + S]] / l - 1, 0) ** 2)) for j, l in (('shin', 14), ('foot', 26), ('toe', 34)) for S in 'LR'])
            out.append(a)
        return out
    def resid(s, how):
        r = []
        for a, t in zip(s.curves(how), s.T):
            r.append(1.5 * a['rough'] if a is not None else np.full(6, 5.))
            for k, w in s.w.items(): m, sd = t[k]; x = a[k] if a is not None else m + 9 * sd; r.append(w * (x - m)[:100:2] / sd[:100:2] / 7)
        return np.concatenate(r)
    def run(s, p, rounds=6, prior=0.06, loud=True):
        """p: name -> (start, step). Gauss-Newton with a rein."""
        n = list(p); x0 = np.array([p[k][0] for k in n], float); st = np.array([p[k][1] for k in n], float); x = np.zeros(len(n)); how = lambda x: {k: float(a) for k, a in zip(n, x0 + x * st)}
        r = s.resid(how(x)); c = (r @ r) + prior ** 2 * (x @ x); lam = 1e-2
        if loud: print('start', round(c, 3))
        for it in range(rounds):
            Jm = np.stack([(s.resid(how(x + e)) - s.resid(how(x - e))) / 0.6 for e in np.eye(len(n)) * 0.3], 1); ok = False
            for _ in range(5):
                A = Jm.T @ Jm + prior ** 2 * np.eye(len(n)); dx = -np.linalg.solve(A + lam * np.diag(np.diag(A)), Jm.T @ r + prior ** 2 * x); dx = np.clip(dx, -3, 3); r2 = s.resid(how(x + dx)); c2 = (r2 @ r2) + prior ** 2 * ((x + dx) @ (x + dx))
                if c2 < c: gain = c - c2; x = x + dx; r, c = r2, c2; lam = max(lam / 4, 1e-5); ok = True; break
                lam *= 6
            if loud: print('round', it + 1, round(c, 3), flush=True)
            if not ok or gain < 0.002 * c: break
        return how(x), c
