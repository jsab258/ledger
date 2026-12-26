"""His bones. The chance head is broad and long-chinned beyond any real man; here the model's own identity numbers are moved
as little as possible until the measures of a real broad man of 58 are met. Then the eye openings get their full length."""
import numpy as np, hashlib, os
# below the eye (mm): whole width of the head there
WIDTH = {20: 158, 0: 157, -20: 151, -40: 146, -55: 142, -75: 131, -88: 124}
# down the front: old height from the eye, new height, change of depth
FRONT = [(-60, -58, -2), (-70, -67.5, -2), (-76, -73, -2.2), (-84, -79.5, -2.5), (-92, -86, -3), (-102, -93.5, -2.5), (-112, -101, -2.5), (-122, -110, -3), (-130, -117, -4)]
def bones(g, c0, lam=3.0):
    """new identity numbers"""
    ids = np.where(g.groups['skin'] > 0)[0]; on = g.groups['skin'] > 0; re = np.full(g.V, -1); re[ids] = np.arange(len(ids)); q = re[g.quads[on[g.quads].all(1)]]; e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); G = {k: v[ids] for k, v in g.groups.items()}
    V = g.bind(c0)[ids] * 1000; B = g.vertex_identity_basis.astype(np.float64)[:, ids] * 1000; K = len(B); ear = np.maximum(G['left_ear'], G['right_ear']); eye = V[G['left_upper_eyelid'] > .5][:, 1].mean(); R, Y = [], []
    def want(i, ax, mm, w): R.append(w * B[:, i, ax]); Y.append(w * mm)
    a, b = V[e[:, 0]], V[e[:, 1]]; m = (a[:, 0] * b[:, 0] < 0) & (ear[e[:, 0]] < .05) & (ear[e[:, 1]] < .05); t = (-a[m, 0] / (b[m, 0] - a[m, 0]))[:, None]; cut = a[m] + (b[m] - a[m]) * t; f = cut[cut[:, 2] > 40]
    near = lambda y, z: (np.hypot(V[:, 1] - y, V[:, 2] - z) + 1e3 * (np.abs(V[:, 0]) > 1.2)).argmin(); at = lambda c, dy: c[np.abs(c[:, 1] - (eye + dy)) < 4][:, 2]
    for dy, W in WIDTH.items():
        for s in (1, -1):
            i = np.where((ear < .05) & (np.abs(V[:, 1] - (eye + dy)) < 3.5) & (V[:, 2] > (0 if dy > -50 else 15)))[0]; i = i[np.argsort(-s * V[i, 0])[:5]]
            for j in i: want(j, 0, s * W / 2 - V[j, 0], 1.2); want(j, 1, 0, .35); want(j, 2, -.02 * V[j, 2], .15)
    for o, n, dz in FRONT: j = near(eye + o, at(f, o).max()); want(j, 1, n - o, 1.6); want(j, 2, dz, 1.2)
    for dy in (100, 80, 60, 40): z = at(cut, dy); j = near(eye + dy, z.max()); want(j, 2, -1.5, .8); want(j, 1, 0, .5); want(near(eye + dy, z.min()), 2, 8.5, 1.0)
    for dy in (10, -10, -30): want(near(eye + dy, at(cut, dy).min()), 2, 9, 1.0)
    want(V[:, 1].argmax(), 1, -1, 1)
    for n in ('left_upper_eyelid', 'left_lower_eyelid', 'right_upper_eyelid', 'right_lower_eyelid'):
        for j in np.where(G[n] > .5)[0][::3]: [want(j, ax, 0, .9) for ax in range(3)]
    for j in np.where(G['nose_region'] > .5)[0][::9]: want(j, 0, -.04 * V[j, 0], .5); want(j, 1, 0, .4); want(j, 2, -2, .4)
    R, Y = np.array(R), np.array(Y); c = np.array(c0, float).copy(); c[:K] += np.linalg.solve(R.T @ R + lam * np.eye(K), R.T @ Y); return c
def him(g, c0):
    """his points and joints in metres, and the chance head he comes from"""
    key = os.path.join(os.path.dirname(__file__), 'shape.py'); tag = hashlib.md5(open(key, 'rb').read() + np.asarray(c0).tobytes()).hexdigest()[:10]; f = os.path.join(os.environ.get('HUMAN_WORK', os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '.work')), f'him-{tag}.npz')
    if os.path.exists(f): d = np.load(f); return d['v'], d['j'], d['old']
    c = bones(g, c0); v = g.bind(c); old = g.bind(c0); v = eyes(g, orbit(g, v)); np.savez(f, v=v, j=g.joints(c), old=old); return v, g.joints(c), old
def orbit(g, v):
    """seen from the side the eye stands well in front of the outer rim of its socket: 16 mm and more; the model's sockets are too flat there"""
    v = v.copy(); skin = (g.groups['skin'] > 0) & (g.groups['eyeball_exterior'] < .5)
    for s in (1, -1):
        d = (v - np.array([.0575 * s, .3045, .107])) / [.0115, .0125, .016]; w = np.exp(-(d ** 2).sum(1)) * skin; v += np.array([-.0008 * s, 0, -.0058]) * w[:, None]
    return v
def eyes(g, v, up_=2.0, down=.6):
    """the inner corner reaches in towards the nose, the outer one a little out: 30 mm from corner to corner; the lids stand open as in a man who looks at you, and lie on the ball"""
    v = v.copy(); skin = (g.groups['skin'] > 0) & (g.groups['eyeball_exterior'] < .5)
    for s, side in ((1, 'left'), (-1, 'right')):
        up, lo = side + '_upper_eyelid', side + '_lower_eyelid'; i = np.where((g.groups[up] > .5) | (g.groups[lo] > .5))[0]; x = v[i, 0] * s; a, b = v[i[x.argmin()]], v[i[x.argmax()]]
        for c, mv, r in ((a, np.array([-3.4 * s, -.6, -.9]) * 1e-3, 6.5e-3), (b, np.array([1.3 * s, -.5, -.8]) * 1e-3, 7e-3)):
            d = np.linalg.norm((v - c) * [1, 1.15, .7], axis=1); w = np.exp(-(d / r) ** 2) * skin; v = v + mv * w[:, None]
        e = v[(g.groups[side + '_eye'] > 0) & (g.groups['eyeball_exterior'] > 0)]; e = e[e[:, 2] < np.median(e[:, 2]) + .008]; k = np.linalg.lstsq(np.c_[2 * e, np.ones(len(e))], (e ** 2).sum(1), rcond=None)[0]; c = k[:3]; R = np.sqrt(k[3] + (c ** 2).sum())
        edge = {}
        for n in (up, lo): j = np.where(g.groups[n] > .5)[0]; j = j[np.argsort(v[j, 0])]; edge[n] = v[j]
        x0, x1 = edge[up][[0, -1], 0]; mid = lambda q: .5 * (np.interp(q, edge[up][:, 0], edge[up][:, 1]) + np.interp(q, edge[lo][:, 0], edge[lo][:, 1])); t = np.clip((v[:, 0] - x0) / (x1 - x0), 0, 1); near = skin & (np.linalg.norm(v - c, axis=1) < .034); above = v[:, 1] > mid(v[:, 0]); new = v.copy()
        for n, sel, mm, reach, lay in ((up, above, up_ * (1.08 if s > 0 else .98), 8.0e-3, .55), (lo, ~above, -down, 5.5e-3, .25)):
            j = np.where(near & sel)[0]; L = edge[n]; L = np.stack([np.interp(np.linspace(0, 1, 160), np.linspace(0, 1, len(L)), L[:, a]) for a in range(3)], 1); d = np.sqrt(((v[j, None] - L[None]) ** 2).sum(2)).min(1); w = np.exp(-(d / reach) ** 2) * np.sin(np.pi * np.clip(t[j], 0, 1)) ** .75
            p = v[j] - c; an = -mm * 1e-3 * w / R; q = p.copy(); q[:, 1] = p[:, 1] * np.cos(an) - p[:, 2] * np.sin(an); q[:, 2] = p[:, 1] * np.sin(an) + p[:, 2] * np.cos(an); l = np.linalg.norm(q, axis=1); far = np.maximum(l - R - .0009, 0); q *= (1 - lay * np.exp(-(d / 4e-3) ** 2) * np.sin(np.pi * t[j]) * far / l)[:, None]; new[j] = c + q
        v = new
    return v
