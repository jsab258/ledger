"""Smooth subdivision (Catmull-Clark) as matrices, and a small rasteriser from the surface to the texture sheet."""
import numpy as np, scipy.sparse as sp
from numba import njit, prange

def subdivide(quads, n, uv=None):
    """quads (F,4) over n vertices -> (S, quads2, uv2): positions2 = S @ positions."""
    F = len(quads); q = quads
    he = np.stack([q, np.roll(q, -1, 1)], -1).reshape(-1, 2)          # F*4 half edges
    key = np.sort(he, 1); k = key[:, 0].astype(np.int64) * n + key[:, 1]
    uk, inv, cnt = np.unique(k, return_inverse=True, return_counts=True); E = len(uk)
    ev = np.stack([uk // n, uk % n], 1)
    fi = np.repeat(np.arange(F), 4)
    Fm = sp.csr_matrix((np.full(F * 4, .25), (fi, q.ravel())), (F, n))
    bd = cnt == 1
    # edge points
    EF = sp.csr_matrix((np.ones(F * 4), (inv, fi)), (E, F))
    mid = sp.csr_matrix((np.full(2 * E, .5), (np.repeat(np.arange(E), 2), ev.ravel())), (E, n))
    inner = sp.diags((~bd).astype(float)); outer = sp.diags(bd.astype(float))
    Em = inner @ (mid * .5 + EF @ Fm * .25) + outer @ mid
    # vertex points
    val = np.bincount(ev.ravel(), minlength=n).astype(float); nf = np.bincount(q.ravel(), minlength=n).astype(float)
    VE = sp.csr_matrix((np.ones(2 * E), (ev.ravel(), np.repeat(np.arange(E), 2))), (n, E))
    VF = sp.csr_matrix((np.ones(F * 4), (q.ravel(), fi)), (n, F))
    vb = np.zeros(n, bool); vb[ev[bd].ravel()] = True
    d = np.maximum(val, 1); dn = np.maximum(nf, 1)
    Vin = sp.diags(np.maximum(d - 3, 0) / d) + sp.diags(2 / d / d) @ VE @ mid + sp.diags(1 / d / dn) @ VF @ Fm
    be = sp.csr_matrix((np.ones(2 * bd.sum()), (ev[bd].ravel(), np.repeat(np.where(bd)[0], 2))), (n, E))
    nb = np.maximum(np.asarray(be.sum(1)).ravel(), 1)
    Vbd = sp.identity(n) * .5 + sp.diags(.5 / nb) @ be @ mid
    corner = vb & (nb > 2)
    Vm = sp.diags((~vb).astype(float)) @ Vin + sp.diags((vb & ~corner).astype(float)) @ Vbd + sp.diags(corner.astype(float))
    S = sp.vstack([Vm, Em, Fm]).tocsr()
    e = inv.reshape(F, 4) + n; f = np.arange(F) + n + E
    q2 = np.stack([np.stack([q[:, i], e[:, i], f, e[:, (i + 3) % 4]], 1) for i in range(4)], 1).reshape(-1, 4)
    uv2 = None
    if uv is not None:
        c = uv.mean(1); m = (uv + np.roll(uv, -1, 1)) / 2
        uv2 = np.stack([np.stack([uv[:, i], m[:, i], c, m[:, (i + 3) % 4]], 1) for i in range(4)], 1).reshape(-1, 4, 2)
    return S, q2, uv2

def limit(quads, n):
    """matrix that pushes vertices to where endless subdivision would put them."""
    F = len(quads); q = quads
    he = np.stack([q, np.roll(q, -1, 1)], -1).reshape(-1, 2); key = np.sort(he, 1)
    k = key[:, 0].astype(np.int64) * n + key[:, 1]; uk, cnt = np.unique(k, return_counts=True)
    ev = np.stack([uk // n, uk % n], 1); bd = cnt == 1
    vb = np.zeros(n, bool); vb[ev[bd].ravel()] = True
    A = sp.csr_matrix((np.ones(2 * len(ev)), (ev.ravel(), ev[:, ::-1].ravel())), (n, n))
    O = sp.csr_matrix((np.ones(2 * F), (q[:, [0, 1]].ravel(), q[:, [2, 3]].ravel())), (n, n)); O = O + O.T
    val = np.maximum(np.asarray((A > 0).sum(1)).ravel(), 1).astype(float); nf = np.maximum(np.asarray(O.sum(1)).ravel(), 1)
    den = val * (val + 5)
    Li = sp.diags(val * val / den) + sp.diags(4 / den) @ A + sp.diags(val / nf / den) @ O
    Bd = sp.csr_matrix((np.ones(2 * bd.sum()), (ev[bd].ravel(), ev[bd][:, ::-1].ravel())), (n, n))
    nb = np.maximum(np.asarray(Bd.sum(1)).ravel(), 1)
    Lb = sp.identity(n) * (2 / 3) + sp.diags(1 / 3 / nb) @ Bd
    cor = vb & (nb > 2)
    return (sp.diags((~vb).astype(float)) @ Li + sp.diags((vb & ~cor).astype(float)) @ Lb + sp.diags(cor.astype(float))).tocsr()

def normals(v, quads):
    a, b, c, d = (v[quads[:, i]] for i in range(4))
    fn = np.cross(c - a, d - b); n = np.zeros_like(v)
    for i in range(4): np.add.at(n, quads[:, i], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-20)

@njit(cache=True)
def _raster(uv, idx, R, face, bary):
    for t in range(len(uv)):
        x = uv[t, :, 0] * R - .5; y = (1 - uv[t, :, 1]) * R - .5
        x0 = max(int(np.floor(x.min() - .01)), 0); x1 = min(int(np.ceil(x.max() + .01)), R - 1)
        y0 = max(int(np.floor(y.min() - .01)), 0); y1 = min(int(np.ceil(y.max() + .01)), R - 1)
        d = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0])
        if abs(d) < 1e-14: continue
        for j in range(y0, y1 + 1):
            for i in range(x0, x1 + 1):
                b = ((i - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (j - y[0])) / d
                c = ((x[1] - x[0]) * (j - y[0]) - (i - x[0]) * (y[1] - y[0])) / d
                a = 1 - b - c
                if a >= -1e-4 and b >= -1e-4 and c >= -1e-4:
                    face[j, i] = t; bary[j, i, 0] = a; bary[j, i, 1] = b; bary[j, i, 2] = c

class Sheet:
    """for each pixel of an R x R sheet: which triangle and where in it."""
    def __init__(s, quads, uv, R):
        tri = np.concatenate([quads[:, [0, 1, 2]], quads[:, [0, 2, 3]]]); tuv = np.concatenate([uv[:, [0, 1, 2]], uv[:, [0, 2, 3]]])
        s.tri, s.R = tri, R
        s.face = np.full((R, R), -1, np.int32); s.bary = np.zeros((R, R, 3), np.float32)
        _raster(tuv.astype(np.float64), tri, R, s.face, s.bary)
        s.mask = s.face >= 0
    def __call__(s, a):
        a = np.asarray(a, np.float32); one = a.ndim == 1
        if one: a = a[:, None]
        t = s.tri[np.maximum(s.face, 0)]
        out = sum(a[t[..., k]] * s.bary[..., k:k + 1] for k in range(3)); out[~s.mask] = 0
        return out[..., 0] if one else out

def fill(img, mask, n=24):
    """spread the last good value outward over the edge of the sheet so that filtering finds no black."""
    import cv2
    img = img.astype(np.float32).copy(); m = mask.astype(np.float32)
    if img.ndim == 2: img = img[..., None]
    lev = [(img * m[..., None], m)]
    while min(lev[-1][1].shape) > 4:
        a, w = lev[-1]; h = (a.shape[1] // 2, a.shape[0] // 2)
        aa = cv2.resize(a, h, interpolation=cv2.INTER_AREA).reshape(h[1], h[0], -1); lev.append((aa, cv2.resize(w, h, interpolation=cv2.INTER_AREA)))
    cur = lev[-1][0] / np.maximum(lev[-1][1], 1e-6)[..., None]
    for a, w in lev[-2::-1]:
        up = cv2.resize(cur, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_LINEAR).reshape(a.shape)
        cur = a + up * (1 - w)[..., None] if True else cur
        cur = np.where(w[..., None] > 1e-3, a / np.maximum(w, 1e-6)[..., None], up)
    return cur[..., 0] if cur.shape[-1] == 1 else cur
