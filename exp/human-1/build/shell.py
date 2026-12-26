"""The jumper's shape: a thick smooth layer over the free body, with a few broad folds laid where heavy wool pulls (armpits, shoulders, elbows, belly).
writes work/drape.npz. usage: shell.py"""
import numpy as np, os, scipy.sparse as sp
from scipy.spatial import cKDTree
import man, torso, mesh, skin
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
def NECK(p):
    """how far above the ring of the collar: low at the pit of the throat, up on the slope of the shoulders, high at the nape"""
    x, z = p[..., 0], p[..., 2] + .020; th = np.degrees(np.abs(np.arctan2(x, z))); h = np.interp(th, [0, 14, 30, 52, 90, 130, 165, 180], [.1085, .1100, .1180, .1370, .1545, .1600, .1580, .1575]); return np.where((np.hypot(x, z) < .15) & (p[..., 1] > .03), p[..., 1] - h, -1)
# his left side, mm: points along the fold, height, half width, how much of a valley beside it (sign: which side)
FOLDS = [
    ([(158, -14, 56), (130, 6, 84), (104, 38, 88), (86, 68, 76)], 2.8, 9, .8), ([(160, -34, 50), (128, -30, 88), (84, -14, 108), (34, -4, 112)], 2.4, 12, .7), ([(160, -56, 52), (142, -104, 78), (130, -168, 92), (126, -246, 96)], 4.6, 12, .9),
    ([(152, -8, 60), (152, 22, 58), (144, 52, 46)], 3.0, 9, .7), ([(158, -40, 60), (186, -58, 58), (216, -70, 44)], 5.5, 12, .9), ([(160, -62, 52), (192, -88, 52), (226, -96, 36)], 5.0, 13, .8), ([(170, 40, 46), (196, 22, 48), (222, 4, 36), (236, -20, 14)], 3.2, 15, .6),
    ([(190, -168, 70), (214, -160, 70), (240, -170, 50)], 7.0, 11, .9), ([(188, -194, 72), (216, -186, 74), (246, -198, 52)], 7.5, 12, .9), ([(188, -222, 78), (214, -214, 82), (244, -226, 62)], 6.0, 12, .8), ([(148, -40, -70), (110, -30, -108), (70, -26, -122)], 5.5, 16, .8), ([(146, -70, -66), (112, -92, -104), (74, -112, -116)], 5.5, 16, .8), ([(150, -10, -66), (140, 40, -76), (112, 84, -70)], 3.8, 14, .6),
    ([(20, 40, 100), (60, 52, 88), (100, 66, 62)], 1.8, 12, .5), ([(120, -132, 100), (70, -168, 134), (6, -186, 142)], 3.6, 18, .7), ([(138, -196, 92), (84, -232, 134), (10, -252, 146)], 5.0, 19, .8), ([(112, -118, 100), (92, -190, 124), (86, -270, 130)], 3.0, 20, .6),
    ([(92, 96, 40), (104, 66, 64), (122, 28, 78), (140, -16, 72)], 3.2, 10, .9), ([(72, 84, 68), (88, 44, 88), (106, 0, 98), (130, -34, 82)], 2.8, 11, .8), ([(36, 70, 92), (30, 20, 112), (10, -30, 122)], 2.0, 13, .6), ([(148, -86, 74), (104, -112, 112), (50, -122, 130), (4, -124, 134)], 3.4, 13, .8),
    ([(66, 104, 46), (88, 90, 52), (116, 68, 42), (146, 44, 22)], 3.0, 8.5, 1.0), ([(74, 68, 84), (94, 44, 90), (112, 22, 84), (132, 4, 68)], 3.2, 9, 1.0), ([(10, 52, 108), (36, 40, 112), (66, 34, 104)], 1.1, 12, .7), ([(84, 104, 10), (108, 92, 6), (134, 74, -4)], 2.4, 9, .8)]
def main():
    g, v, A, B, W, G = torso.body(); body = G['body']; arm = np.zeros(len(A)); V = A
    for S in '.L', '.R':
        for b in W:
            if b.endswith(S) and any(b.startswith(k) for k in ('upperarm', 'lowerarm', 'wrist', 'metacarpal', 'finger')):
                for i, k in W[b]: arm[i] += k
    # nothing of the chest shows through heavy wool: those two spots are ironed flat first
    be = np.concatenate([body[:, [0, 1]], body[:, [1, 2]], body[:, [2, 3]], body[:, [3, 0]]]); bm = sp.coo_matrix((np.ones(len(be)), (be[:, 0], be[:, 1])), (len(B),) * 2).tocsr(); bm = ((bm + bm.T) > 0).astype(float); bl = sp.diags(1 / np.maximum(np.asarray(bm.sum(1)).ravel(), 1)) @ bm; ax_ = np.abs(B[:, 0]); iron = (np.exp(-(((ax_ - .122) / .030) ** 2 + ((B[:, 1] + .072) / .034) ** 2) ** 2) * (B[:, 2] > .04))[:, None]
    for _ in range(400): Y = bl @ B; B = B + (Y - B) * iron
    S1, q, _ = mesh.subdivide(body, len(V), np.zeros((len(body), 4, 2))); a, b, w = S1 @ A, S1 @ B, S1 @ arm; fa, fb, fw = a[q].mean(1), b[q].mean(1), w[q].mean(1); keep = (fb[:, 1] > np.where(fw > .5, -.36, -.50)) & (NECK(fb) < .002) & (np.abs(fa[:, 0]) < np.where(fa[:, 1] > -.6, .60, 0)); q = q[keep]
    e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); import scipy.sparse.csgraph as cg; nc, lab = cg.connected_components(sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(b), len(b))), directed=False); k = np.bincount(lab[q[:, 0]]).argmax(); q = q[lab[q[:, 0]] == k]; u, inv = np.unique(q, return_inverse=True); q = inv.reshape(q.shape); a, X, w = a[u], b[u], w[u]; print('shell', len(u), 'points', len(q), 'quads')
    n = len(u); e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); M = sp.coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); M = ((M + M.T) > 0).astype(float); L = sp.diags(1 / np.asarray(M.sum(1)).ravel()) @ M; ed = np.sort(e, 1); uk, cnt = np.unique(ed, axis=0, return_counts=True); rim = np.unique(uk[cnt == 1]); hold = np.zeros(n, bool); hold[rim] = True; rn = rim[(X[rim, 1] > .0) & (np.abs(X[rim, 0]) < .15)]
    # the neckline exactly on its ring
    N = mesh.normals(X, q)
    for _ in range(12):
        f = NECK(X[rn]); gr = np.stack([(NECK(X[rn] + d) - f) / 1e-4 for d in np.eye(3) * 1e-4], 1); gr -= N[rn] * (gr * N[rn]).sum(1, keepdims=True); X[rn] -= gr * (f / np.maximum((gr * gr).sum(1), .05))[:, None]
    print('ring off by mm', np.abs(NECK(X[rn])).max() * 1000, X[rn].min(0).round(3), X[rn].max(0).round(3))
    B0 = X.copy(); N0 = N.copy(); ring = cKDTree(X[rn]).query(X)[0]; loose = .011 + .006 * np.clip(ring / .08, 0, 1) + .004 * np.clip((-.02 - X[:, 1]) / .15, 0, 1)
    B1 = B0.copy()
    for _ in range(70):
        for f in (.55, -.56): Y = L @ B1; Y[hold] = B1[hold]; B1 = B1 + f * (Y - B1)
    for _ in range(12): Y = L @ B1; Y[hold] = B1[hold]; B1 = B1 + .5 * (Y - B1)
    B0 = B1
    # smooth the anatomy away, then add the thickness of the wool; stay outside the body
    def smooth(X, k, keep=True):
        for i in range(k):
            for f in (.55, -.565): Y = L @ X; Y[hold] = X[hold]; X = X + f * (Y - X)
        return X
    tau = np.clip((ring - .015) / .05, 0, 1)[:, None] * np.where(w > .5, .5, 1)[:, None]
    for r in range(7):
        for _ in range(45): Y = L @ X; Y[hold] = X[hold]; X = X + .55 * (Y - X) * tau
        for _ in range(6): N = mesh.normals(X, q); h = ((X - B0) * N).sum(1); need = np.clip(loose * np.clip(ring / .02, .12, 1) - h, 0, .03); [need := np.maximum(need, L @ need) for _ in range(10)]; need = L @ (L @ need); X = X + N * need[:, None]
    X = smooth(X, 25)
    for it in range(8): N = mesh.normals(X, q); h = ((X - B0) * N).sum(1); need = np.clip(.005 * np.clip(ring / .02, .2, 1) - h, 0, .02); [need := np.maximum(need, L @ need) for _ in range(4)]; X = X + N * need[:, None]
    X = smooth(X, 12)
    # a docker of 58: no waist to speak of, a bit of belly
    N = mesh.normals(X, q); tk = np.clip(1 - 2 * w, 0, 1); [tk := L @ tk for _ in range(6)]; X = X + (N * tk[:, None] * [1, .25, 1]) * (.030 * np.exp(-(X[:, 0] / .15) ** 2 - ((X[:, 1] + .33) / .16) ** 2) * (X[:, 2] > 0) + .026 * np.exp(-((X[:, 1] + .36) / .13) ** 2) * np.abs(N[:, 0]))[:, None]; X = smooth(X, 12)
    N = mesh.normals(X, q); tr = cKDTree(X); d = np.zeros(n); rng = np.random.default_rng(3)
    for i, (pts, H, wd, val) in enumerate(FOLDS):
        for side in (1, -1):
            r = rng.normal(0, 1, 6); H_ = H * (2.5 if (i + (side > 0)) % 2 else 1.5) * (1 if i not in (7, 8, 9) else .6); wd = wd * .84; p = np.array(pts, float) * [side, 1, 1] + np.array([r[0] * 4, r[1] * 9, 0]); c = skin.spline(p, 24) / 1000; _, j = tr.query(c); c = X[j]; k = np.ones(15) / 15; c = np.stack([np.convolve(np.pad(c[:, m], 7, mode='edge'), k, 'valid') for m in range(3)], 1); dist, j = cKDTree(c).query(X); on = dist < .075; T = unit(np.gradient(c, axis=0)); lat = np.cross(N, T[j]); off = ((X - c[j]) * lat).sum(1) * 1000; u_ = j / len(c); env = np.sin(np.pi * np.clip(u_ * .92 + .06, 0, 1)) ** .8 * np.exp(-np.maximum(np.where((j == 0) | (j == len(c) - 1), dist * 1000, 0), 0) ** 2 / (wd * .9) ** 2); w_ = wd * (1 + .18 * r[2]) * (.8 + .5 * u_); d += on * env * H_ * (1 + .22 * r[3]) * (np.exp(-(off / w_) ** 2) - val * .5 * np.exp(-((off - 1.75 * w_) / w_) ** 2) - val * .35 * np.exp(-((off + 1.75 * w_) / w_) ** 2))
    Y = X[None] * 1000; one = np.ones((1, n), bool); d += 1.7 * skin.noise(Y, one, 55, 7, 2)[0] + .9 * skin.noise(Y, one, 24, 8, 2)[0]; X = X + N * (d * np.clip(ring / .03, 0, 1) / 1000)[:, None]; X[:, 2] += .0042 * np.exp(-(X[:, 0] / .040) ** 2) * np.clip((X[:, 1] + .14) / .06, 0, 1) * np.clip(ring / .03, 0, 1) * (X[:, 2] > 0)   # wool spans the hollow of the chest
    X = smooth(X, 2)
    np.savez(os.path.join(man.WORK, 'drape.npz'), X=X, q=q, rest=a, arm=w, rim=rn, body=B, bq=body); print('largest fold mm', np.abs(d).max().round(1), X.min(0).round(3), X.max(0).round(3))
if __name__ == '__main__': main()
