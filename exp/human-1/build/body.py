"""The mesh the page draws: skin in one piece, each point knowing its neighbours, so that the page can bend it and find its own normals."""
import numpy as np, mesh, bake

def split(q, uv, n):
    """one entry per (point, place on the sheet)"""
    k = np.round(uv.reshape(-1, 2) * 1e5).astype(np.int64); key = q.ravel().astype(np.int64) * 10 ** 11 + k[:, 0] * 10 ** 5 // 1 * 1 + k[:, 1]
    key = np.stack([q.ravel(), k[:, 0], k[:, 1]], 1); u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    return u[:, 0].astype(np.int64), uv.reshape(-1, 2)[first], inv.reshape(q.shape)

def neighbours(q, vid, n, P, N, uvv, qs):
    """four neighbours a point and the numbers that turn their places into the tangent frame."""
    ring = [set() for _ in range(n)]
    for a, b in ((0, 1), (1, 2), (2, 3), (3, 0)):
        for x, y in zip(q[:, a].tolist(), q[:, b].tolist()): ring[x].add(y); ring[y].add(x)
    rep = np.full(n, -1, np.int64); rep[vid[::-1]] = np.arange(len(vid))[::-1]     # one split entry that stands for each point
    m = len(vid); nb = np.zeros((m, 4), np.int64); A = np.zeros((m, 4)); B = np.zeros((m, 4))
    # tangent: the sheet's +u direction, per split entry
    T = np.zeros((m, 3)); p = P[vid]
    for i, j, s in ((0, 1, 1), (3, 2, 1), (0, 3, 0), (1, 2, 0)):
        d = p[qs[:, j]] - p[qs[:, i]]; du = uvv[qs[:, j]] - uvv[qs[:, i]]
        for e in (i, j): np.add.at(T, qs[:, e], d * du[:, :1])
    T -= N[vid] * (T * N[vid]).sum(1, keepdims=True); T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-12); Bt = np.cross(N[vid], T)
    for i in range(m):
        v = vid[i]; r = list(ring[v])
        if len(r) > 4:                                  # keep the four that spread best round the point
            x = np.array([[(P[k] - P[v]) @ T[i], (P[k] - P[v]) @ Bt[i]] for k in r]); an = np.arctan2(x[:, 1], x[:, 0]); o = np.argsort(an); r = [r[o[int(j * len(o) / 4)]] for j in range(4)]
        x = np.array([[(P[k] - P[v]) @ T[i], (P[k] - P[v]) @ Bt[i]] for k in r]); G = np.linalg.pinv(x)        # 2 x k
        for j, k in enumerate(r): nb[i, j] = rep[k]; A[i, j] = G[0, j]; B[i, j] = G[1, j]
    return nb, A, B, T
