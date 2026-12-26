"""Third way tried: the folds as a rule learned from simulated examples: from how he stands now and stood a moment ago to the shape of the cloth.
usage: learn.py walk train [more clips to learn from] ; writes work/jacket-<first>-learned.npz, a guess of a movement it never saw"""
import numpy as np, os, sys
import moves, garment, cook
from body import WORK, qmul, qinv
test, names = sys.argv[1], sys.argv[2:]; F = moves.Fit(); fr = cook.Frame(F); M = np.load(os.path.join(WORK, 'moves.npz')); W_ = garment.Wearer(F); g = None; X, R, D = {}, {}, {}
for k in [test] + names:
    d = np.load(os.path.join(WORK, f'jacket-{k}.npz')); th, go = M[k + '_th'][::2], d['go'][::2]
    if g is None: g = garment.Jacket(float(d['net'])); nm = np.array(g.names)[g.vp]; sl = np.zeros(g.n, bool); sl[g.w[np.char.startswith(nm, 'sleeve')]] = True
    H = cook.home(d['Y'][::2], go); X[k] = (th, go, H)
net = cook.Net(g); W = cook.smooth(net, sum(cook.weights(fr, X[k][0], X[k][2], W_.arm, None, sl) for k in names) / len(names), 10); wi, ww = cook.top(W)
def bind(k):
    th, go, H = X[k]; Q, T = fr.bones(th); A = np.einsum('nk,fnkij->fnij', ww, cook.mats(Q, T)[:, wi]); return Q, T, A, np.linalg.solve(A[..., :3], (H - A[..., 3])[..., None])[..., 0]
PAR = [0, 0, 1, 2, 3, 4, 5, 4, 7, 8, 9, 4, 11, 12, 13, 0, 15, 16, 17, 0, 19, 20, 21]
def feel(Q, T):
    """joint turns now and a moment ago; turns of the trunk against the ground too"""
    L = np.stack([qmul(qinv(Q[:, PAR[i]]), Q[:, i]) if i else Q[:, 0] for i in range(Q.shape[1])], 1); L *= np.where(L[..., 3:] < 0, -1, 1); f = np.concatenate([L[..., :3].reshape(len(L), -1), T[:, :1, 1] * 4], 1); w = np.r_[np.repeat([1., .6, 1, 1, 1, .5, .2, 1, 1, 1, .2, .7, .4, .1, .1, 1, 1, 1, .2, .7, .4, .1, .1], 3), 1]; f = f * w; return np.concatenate([f, np.stack([(f - np.roll(f, k, 0)) for k in (3, 7, 12)], 1).reshape(len(f), -1) * 1.5], 1)
P, C = [], []
for k in names: Q, T, A, q = bind(k); P.append(feel(Q, T)); C.append(q.reshape(len(q), -1).astype(np.float32))
C = np.concatenate(C); P = np.concatenate(P); m, U, c = cook.pca(C, 48, 'learned from'); Q, T, A, q = bind(test); f = feel(Q, T); mu, sd = P.mean(0), .12
K = lambda a, b: np.exp(-((a[:, None] - b[None]) ** 2).sum(-1) / (2 * L * L)); d2 = ((P[:, None] - P[None]) ** 2).sum(-1); L = np.sqrt(np.median(d2)) * .9; G = K(P, P); a = np.linalg.solve(G + 3e-2 * np.eye(len(P)), c - c.mean(0)); guess = K(f, P) @ a + c.mean(0); guess = sum(np.roll(guess, s, 0) for s in (-1, 0, 1)) / 3
x = (m + guess @ U).reshape(len(f), -1, 3); true = q; e = np.linalg.norm(x - true, axis=-1); print('on a movement it never saw: off by', np.round(e.mean() * 1e3, 1), 'mm in the middle,', np.round(np.quantile(e, .95) * 1e3, 1), 'at the worst twentieth ; the plain mean shape would be off by', np.round(np.linalg.norm(m.reshape(-1, 3) - true, axis=-1).mean() * 1e3, 1)); amp = lambda z: np.sqrt(((z - z.mean(0)) ** 2).mean()); print('movement of the cloth against the body, share kept:', np.round(amp(x) / amp(true), 2))
Hx = np.einsum('fnij,fnj->fni', A[..., :3], x) + A[..., 3]; go = X[test][1]; co, si = np.cos(go[:, 0])[:, None], np.sin(go[:, 0])[:, None]; Y = np.stack([Hx[..., 0] * co + Hx[..., 2] * si + go[:, 1:2], Hx[..., 1], -Hx[..., 0] * si + Hx[..., 2] * co + go[:, 2:3]], -1); np.savez(os.path.join(WORK, f'jacket-{test}-learned.npz'), Y=np.repeat(Y, 2, 0).astype(np.float32), go=np.load(os.path.join(WORK, f'jacket-{test}.npz'))['go'], net=float(g.h))
