"""The ear the free head only hints at: its ridges, hollows and the small flap over the hole, laid on the sheet in mm of height.
Places are (forward from 8 mm before the middle of his head, up) in mm on his left ear; the right one is a little unlike."""
import numpy as np
def _way(p, n=40):
    p = np.asarray(p, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); o = []
    for i in range(1, len(p) - 2): t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]; o.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.vstack(o + [p[-2:-1]])
# along a line: points, height, half width, how the ends fade
LINES = [
    ('antihelix',  [(6.5, 264.6), (1.6, 266.6), (-2.0, 271.5), (-2.9, 278.0), (-1.2, 284.0), (1.6, 289.0)], 1.75, 2.3, (.25, .15)),
    ('upper leg',  [(.2, 286.5), (1.8, 291.5), (4.4, 296.0), (7.4, 298.6)], 1.35, 2.1, (.2, .45)),
    ('lower leg',  [(-.4, 284.6), (3.8, 287.4), (8.4, 289.0), (12.0, 289.8)], 1.30, 1.6, (.2, .35)),
    ('gutter',     [(10.5, 296.5), (7.0, 301.0), (1.0, 301.2), (-4.4, 298.0), (-8.0, 291.5), (-8.7, 283.0), (-7.6, 274.5), (-4.6, 268.0)], -1.60, 1.7, (.25, .35)),
    ('rim',        [(14.5, 289.0), (12.8, 297.5), (7.2, 304.2), (0.5, 305.6), (-6.6, 302.0), (-11.2, 294.5), (-12.6, 285.5), (-11.6, 276.0), (-8.8, 267.5)], .75, 1.9, (.25, .4)),
    ('root of rim',[(15.6, 284.6), (12.0, 281.4), (8.0, 279.6), (4.4, 279.2)], 1.50, 1.5, (.15, .5)),
    ('lobe crease',[(9.6, 261.6), (6.4, 256.8), (2.0, 251.6), (-.6, 246.6)], -.30, .34, (.2, .35)),
    ('lobe fold',  [(-7.0, 265.5), (-3.8, 260.8), (-1.0, 257.4)], -.55, 1.2, (.3, .4)),
]
# spots: place, reach (forward, up), height, turn
SPOTS = [((8.6, 272.6), (5.2, 4.8), -2.6, 0), ((9.2, 284.6), (4.6, 2.1), -2.0, .25), ((7.0, 293.0), (2.6, 2.6), -1.0, .3), ((17.9, 273.2), (2.1, 3.7), 3.5, -.12), ((14.2, 265.6), (1.9, 2.3), -2.0, .4), ((7.8, 265.0), (2.7, 1.8), 1.9, .2), ((3.4, 254.5), (6.5, 6.0), .8, 0)]
HOLE = ((13.6, 273.2), (1.9, 3.0))
def shape(s):
    """height in mm on the whole sheet, and where it is a hole"""
    y, z = s.Pf[..., 1], s.Pf[..., 2]; nx = np.cross(s.du, s.dv)[..., 0]; ln = np.linalg.norm(np.cross(s.du, s.dv), axis=-1); nx = nx / np.maximum(ln, 1e-9); H = np.zeros((s.R, s.R), np.float32); K = np.zeros_like(H); G = np.zeros_like(H)
    for name, sd in (('left_ear', 1), ('right_ear', -1)):
        g = s.grp(name, 1.2); i, j = np.where(g > .02); q = np.stack([z[i, j] - 8, y[i, j]], 1).astype(np.float64); k = np.ones(len(LINES)); turn = 0
        if sd < 0: q = q + [.8, -.6]; k = np.array([.8, 1.25, .8, .85, 1.1, .85, .6, 1.2])
        out = np.clip((nx[i, j] * sd * np.sign(np.median(nx[i, j] * sd)) - .02) / .40, 0, 1); h = np.zeros(len(q)); cr = np.zeros(len(q))
        for (nm, p, a, w, (e0, e1)), f in zip(LINES, k):
            c = _way(p); d = np.full(len(q), 1e9); at = np.zeros(len(q), int)
            for b in range(0, len(c), 64): dd = np.linalg.norm(q[:, None] - c[None, b:b + 64], axis=2); jj = dd.argmin(1); dm = dd[np.arange(len(q)), jj]; m = dm < d; d[m] = dm[m]; at[m] = jj[m] + b
            t = at / (len(c) - 1); env = np.minimum(1, np.minimum((t + .02) / max(e0, 1e-3), (1.02 - t) / max(e1, 1e-3))) ** .8; v = a * f * env * np.exp(-(d / w) ** 2); h += v; cr += (nm == 'lobe crease') * env * np.exp(-(d / (w * 1.1)) ** 2)
        for (c, r, a, t) in SPOTS: x = q - c; u = (x[:, 0] * np.cos(t) + x[:, 1] * np.sin(t)) / r[0]; w = (-x[:, 0] * np.sin(t) + x[:, 1] * np.cos(t)) / r[1]; h += a * np.exp(-(u * u + w * w))
        x = (q - HOLE[0]) / HOLE[1]; ho = np.exp(-((x ** 2).sum(1)) ** 2); h -= 7 * ho; w_ = np.clip(g[i, j] * 1.6, 0, 1) * out; H[i, j] += (1.22 * h * w_).astype(np.float32); K[i, j] += (ho * w_).astype(np.float32); G[i, j] += (cr * w_).astype(np.float32)
    return H, K, G
