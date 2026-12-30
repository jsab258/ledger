"""From 478 points a picture to the 383 numbers that move his own head: the head's turning is taken out, the talker's face is brought to his size,
his resting face is found, and what is left is solved in the space of expressions of Google's head model (GNM 3, the one the docker is made of).
usage: fit.py points.npz read_dir out_dir      needs HUMAN_WORK. Only numbers go in and come out."""
import sys, os, glob, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../human-1/build')); sys.path.insert(0, HERE)
from points import RINGS, STILL
UP, LO, CL, CR, OU, OL = 13, 14, 78, 308, 0, 17
IU, IL = [81, 82, 13, 312, 311], [178, 87, 14, 317, 402]
CHIN = [152, 148, 377, 176, 400, 199, 175, 200, 208, 428, 201, 421, 18, 83, 313]
FACE = [36, 266, 50, 280, 205, 425, 206, 426, 207, 427, 187, 411, 216, 436, 212, 432, 214, 434, 202, 422, 210, 430, 135, 364, 169, 394, 170, 395, 140, 369, 171, 396, 92, 322, 165, 391, 167, 393, 164, 2, 97, 326, 98, 327, 57, 287, 43, 273, 106, 335, 182, 406, 204, 424, 194, 418, 211, 431, 32, 262]
NOSE = [1, 2, 4, 5, 19, 94, 97, 326, 98, 327, 141, 370]
def similar(A, B, w):
    """turning, size and place that bring A onto B"""
    w = w / w.sum(); a, b = (w[:, None] * A).sum(0), (w[:, None] * B).sum(0); X, Y = A - a, B - b; U, S, Vt = np.linalg.svd((w[:, None] * X).T @ Y); D = np.diag([1, 1, np.sign(np.linalg.det(Vt.T @ U.T))]); R = Vt.T @ D @ U.T; s = (S * np.diag(D)).sum() / (w[:, None] * X * X).sum(); return R, s, b - s * R @ a
def smooth(x, t, w):
    """weighted middle over time, no lateness"""
    o = np.empty_like(x); n = int(np.ceil(3 * w * 60))
    for i in range(len(x)):
        a, b = max(0, i - n), min(len(x), i + n + 1); g = np.exp(-.5 * ((t[a:b] - t[i]) / w) ** 2); o[i] = np.tensordot(g / g.sum(), x[a:b], 1)
    return o
def upright(P, ts, at):
    """points of every picture (px) -> the same points on a head that never turns, in the docker's millimetres"""
    ok = np.isfinite(P[:, 0, 0]); X = P[ok][:, :468].astype(float) * [1, -1, -1]; t = ts[ok]; still = np.array(STILL); w = np.ones(len(still)); T = at[still].copy(); 
    for it in range(4):
        Q = np.empty((len(X), len(still), 3)); RR = []
        for i, x in enumerate(X): R, s, d = similar(x[still], T, w); Q[i] = s * x[still] @ R.T + d; RR.append((R, s))
        N = np.median(Q, 0); R, s, d = similar(N, at[still], w); T = s * N @ R.T + d                                        # his own forehead, nose and temples
    rot = np.array([r[0] for r in RR]); size = np.array([r[1] for r in RR]); size = smooth(size, t, .25); rs = smooth(rot, t, .035); U, _, Vt = np.linalg.svd(rs); rot = U @ Vt; out = np.einsum('t,tij,tpj->tpi', size, rot, X)
    c = np.median(out[:, still] - T, 1); out -= smooth(c, t, .025)[:, None]; err = np.linalg.norm(out[:, still] - T, axis=2).mean(1); return out, t, rot, err, ok
def measures(X):
    g = lambda i: X[:, i]; d = dict(gap=(X[:, IU, 1] - X[:, IL, 1]).mean(1), width=np.linalg.norm(g(CL)[:, :2] - g(CR)[:, :2], axis=1), upper=X[:, IU, 1].mean(1), lower=X[:, IL, 1].mean(1), chin=-X[:, [152, 175, 199], 1].mean(1), outer=(X[:, [37, 0, 267], 1].mean(1) - X[:, [84, 17, 314], 1].mean(1)), forward=X[:, [0, 17, 37, 267, 84, 314], 2].mean(1)); return d
class Fit:
    def __init__(s, points):
        import man, moves; z = np.load(points); s.at = z['at']; C = z['canon']; s.mir = np.argmin(((C[:, None] * [-1, 1, 1] - C[None]) ** 2).sum(2), 1); g = man.load(); solve, B = moves.solver(g); idx, w = z['idx'], z['w']; s.use = np.array(sorted(set(sum(RINGS.values(), [])) | set(CHIN) | set(FACE))); BB = np.einsum('kpva,pv->kpa', B[:, idx[s.use]], w[s.use]); s.BB = BB                                              # what each of the 383 numbers does to each point, mm
        lips = set(sum(RINGS.values(), [])); inner = set(RINGS['iu'] + RINGS['il']); k = np.array([2.6 if p in inner else 2.0 if p in lips else 1.2 if p in CHIN else .45 for p in s.use]); W = np.stack([k, k, k * .30], 1); W /= np.sqrt(len(k)) / 4
        X = np.concatenate([g.edec(np.random.default_rng(900 + c).normal(size=(250, g.edec.latent)), np.eye(g.edec.cond)[np.full(250, c)]) for c in range(20)]); M = X.T @ X / len(X); M += np.eye(383) * np.trace(M) / 383 * .004; Lc = np.linalg.cholesky(M); A = np.einsum('kpa,pa->kpa', np.einsum('jk,jpa->kpa', Lc, BB), W).reshape(383, -1).T; s.K = Lc @ np.linalg.solve(A.T @ A + .35 * np.eye(383), A.T) * W.reshape(-1)[None]
    def numbers(s, D): return D[:, s.use].reshape(len(D), -1) @ s.K.T                                                        # shifts of the 468 points (mm) -> 383 numbers
    def back(s, E): return np.einsum('tk,kpa->tpa', E, s.BB)
def one(F, f):
    z = np.load(f); X, t, rot, err, ok = upright(z['P'], z['ts'].astype(float), F.at)
    # the base of the nose hardly moves when one talks: what it still does is the head, not the face; and both halves of the face are taken as one, so a half-turned head teaches nothing false
    n = X[:, NOSE].mean(1); X = X - smooth(n - np.median(n, 0), t, .030)[:, None]; mid = X[:, NOSE, 0].mean(); Y = X - [mid, 0, 0]; X = .5 * (Y + Y[:, F.mir] * [-1, 1, 1]); m = measures(X); g = m['gap']; lo = np.percentile(g, 8); shut = g <= max(lo, np.percentile(g, 3) + .4); wid = m['width']; near = np.abs(wid - np.median(wid[shut])) < 2.5; rest = shut & near; N = np.median(X[rest], 0)
    k = np.linalg.norm(F.at[CL] - F.at[CR]) / np.linalg.norm(N[CL] - N[CR]); k = np.clip(k, .8, 1.25); D = (X - N[None]) * k; E = F.numbers(D); R = F.back(E); u = F.use; lips = np.isin(u, sum(RINGS.values(), [])); e = np.linalg.norm((R - D[:, u])[:, lips][:, :, :2], axis=2).mean(1); return dict(t=t, E=E.astype(np.float32), rot=rot.astype(np.float32), err=err, fit=e, k=k, rest=float(rest.mean()), **{'m_' + a: v.astype(np.float32) * k for a, v in m.items()}), z
if __name__ == '__main__':
    F = Fit(sys.argv[1]); os.makedirs(sys.argv[3], exist_ok=True)
    for f in sorted(glob.glob(os.path.join(sys.argv[2], '*.npz'))):
        o = os.path.join(sys.argv[3], os.path.basename(f))
        if os.path.exists(o): continue
        r, z = one(F, f); np.savez_compressed(o, **r); print(os.path.basename(f)[:8], '%.0f s' % (len(r['t']) / float(z['fps'])), 'gap mm %.1f..%.1f' % tuple(np.percentile(r['m_gap'], [5, 95])), 'width %.1f..%.1f' % tuple(np.percentile(r['m_width'], [5, 95])), 'pose off %.2f' % r['err'].mean(), 'fit off %.2f mm' % r['fit'].mean(), 'k %.2f' % r['k'], flush=True)
