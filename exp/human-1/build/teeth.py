"""An old docker's teeth: each one a little turned, tilted and worn, with its own tone; the lower row even and well behind the lip."""
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
import mesh
def _single(g, P, on):
    """which tooth each crown point belongs to, numbered from his right to his left; -1 in the grooves"""
    q = g.quads; e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); e = np.concatenate([e, e[:, ::-1]]); n = len(P); N = mesh.normals(P, q); e = e[on[e[:, 0]] & on[e[:, 1]]]
    A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)).tocsr(); lap = A @ P / np.maximum(np.asarray(A.sum(1)).ravel(), 1)[:, None] - P; k = on & ((lap * N).sum(1) < .05); f = e[k[e[:, 0]] & k[e[:, 1]]]; m, l = connected_components(coo_matrix((np.ones(len(f)), (f[:, 0], f[:, 1])), (n, n)), False)
    s = np.bincount(l[k], minlength=m); big = np.where(s > 30)[0]; mid = [P[k & (l == b)].mean(0) for b in big]; a = [np.arctan2(c[0] - np.mean([x[0] for x in mid]), c[2] - min(x[2] for x in mid)) for c in mid]; o = np.full(n, -1)
    for i, j in enumerate(np.argsort(a)): o[k & (l == big[j])] = i
    return o
def make(g, full, seed=58, log=print):
    """new places (metres, as given) for the points of the teeth, and a tone 0..1 for every point; worked out in mm"""
    P = full[:g.V] * 1000; r = np.random.default_rng(seed); tone = np.ones(len(full), np.float64); crown = g.groups['teeth'] > .5
    for nm, up in (('upper_teeth', 1), ('lower_teeth', -1)):
        row = g.groups[nm] > .5; on = row & crown; t = _single(g, P, on); n = t.max() + 1; Q = P.copy(); tip = np.array([(-up) * (-up * P[t == i][:, 1]).max() for i in range(n)]); cx = np.array([P[t == i].mean(0) for i in range(n)])
        mid = np.median(cx[np.abs(cx[:, 0]) < 9][:, 0]) if (np.abs(cx[:, 0]) < 9).any() else 0; x = np.abs(cx[:, 0] - mid); want = np.interp(x, [0, 6, 13, 19, 30], [0, .05, .35, .20, .25]) * 1.0 if up > 0 else np.interp(x, [0, 10, 18, 30], [0, 0, -.25, -.6]); base = np.median(tip[x < 8])
        for i in range(n):
            k = t == i; c = cx[i]; q = P[k] - c; ry, rz = np.radians(r.normal(0, 4.0 if up > 0 else 7.0)), np.radians(r.normal(0, 1.8 if up > 0 else 1.7)); q = np.stack([q[:, 0] * np.cos(ry) + q[:, 2] * np.sin(ry), q[:, 1], -q[:, 0] * np.sin(ry) + q[:, 2] * np.cos(ry)], 1); q = np.stack([q[:, 0] * np.cos(rz) - q[:, 1] * np.sin(rz), q[:, 0] * np.sin(rz) + q[:, 1] * np.cos(rz), q[:, 2]], 1); q = q + c
            goal = base + want[i] + r.normal(0, .16 if up > 0 else .20); h = np.clip((q[:, 1] - c[1]) * -up / max(abs(tip[i] - c[1]), 1e-6), 0, 1); q[:, 1] += (goal - tip[i]) * h; lim = goal + up * np.abs(r.normal(0, .10)) + r.normal(0, .03) * (q[:, 0] - c[0]) + (.42 * (np.abs(q[:, 0] - c[0]) / np.abs(q[:, 0] - c[0]).max()) ** 4 if up > 0 else 0); q[:, 1] = np.where(-up * (q[:, 1] - lim) > 0, lim + (q[:, 1] - lim) * .25, q[:, 1]); q[:, 2] += r.normal(0, .22 if up > 0 else .35); Q[k] = q
            tone[np.where(k)[0]] = (.62 if up > 0 else .84) * np.clip(r.normal(.90, .07), .72, 1.0) - .42 * np.clip((P[k][:, 1] - tip[i]) * up / 7.5, 0, 1) ** 1.3
        # where one tooth stands beside the next it is dark, deepest in the groove
        i = np.where(on)[0]; gr = i[t[i] < 0]; d = np.full(len(i), 9.0); tt = t[i]
        for a in range(n): m = tt == a; o = i[(tt != a)]; d[m] = cKDTree(Q[o]).query(Q[i[m]])[0]
        tone[i] *= 1 - .42 * np.exp(-(d / .75) ** 2); tone[gr] = .22
        P = Q
        if up > 0: P[row] += np.array([0, 3.2, 0])                       # at 58 the lip has sunk: little of the upper row is seen, more of the lower
        if up < 0: b = np.clip((g_front(P, row) - P[:, 2] - 5) / 13, 0, 1); b = b * b * (3 - 2 * b); P[row] += np.stack([0 * b, .35 - 3.2 * b, -.5 + 0 * b], 1)[row]          # the back ones are worn lower, but the row goes on to the corner of the mouth
        log(nm, n, 'teeth, tips from', np.round(base, 1))
    out = full.copy(); t_ = g.groups['teeth'] + g.groups['upper_teeth'] + g.groups['lower_teeth'] > .5; out[:g.V][t_] = P[t_] / 1000; return out, tone
def g_front(P, row): return P[row, 2].max()
