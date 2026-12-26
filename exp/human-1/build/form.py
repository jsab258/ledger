"""What 58 years did to the shape of his face: hollows, bags, folds, jowls, cords. Heights in mm, laid on the sheet.
Every place is given on his left side in mm (x sideways, y up) as seen from the front, or (z forward, y up) as seen from the side."""
import numpy as np
from scipy.spatial import cKDTree
sst = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def way(p, n=24):
    p = np.asarray(p, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); o = []
    for i in range(1, len(p) - 2): t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]; o.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.vstack(o + [p[-2:-1]])
# soft patches: view, place, reach (along, across), turn in degrees, height
PATCH = [
    ('temple hollow',  's', (72, 327), (17, 21), 10, -4.2), ('temple, lower',  's', (62, 309), (13, 9), 0, -1.6),
    ('brow bone',      'f', (36, 322), (19, 5.5), -6, 1.9), ('brow bone, tail', 'f', (53, 318), (8, 6), -35, .9), ('between brows', 'f', (0, 317), (9, 7), 0, .9),
    ('hooded lid',     'f', (43, 312.5), (8, 3.6), -22, 1.2), ('orbit, inner', 'f', (20, 311), (5.5, 6), 0, -1.6),
    ('bag',            'f', (33, 292.5), (11, 4.0), -4, 1.5), ('bag, outer', 'f', (45, 293), (6, 4.5), 20, 1.0),
    ('cheek bone',     'f', (54, 279), (13, 7.5), 18, 2.4), ('malar pad', 'f', (43, 276), (11, 7), 24, 1.5),
    ('under the bone', 's', (72, 256), (15, 13), 20, -2.2),
    ('cheek beside the nose', 'f', (36, 262), (8.5, 10), 28, 2.6), ('cheek over the mouth corner', 'f', (43, 243), (8, 10), 14, 2.3),
    ('jowl',           'f', (42, 209), (10.5, 11), 10, 4.0), ('cheek, low', 's', (62, 232), (15, 13), 0, 2.0), ('before the jowl', 'f', (26, 199), (5, 8), 0, -1.4),
    ('chin',           'f', (0, 200), (14, 9), 0, -.9), ('chin, side', 'f', (14, 201), (6, 7), 0, .5),
    ('corner of the jaw', 's', (33, 224), (11, 11), 0, 3.0), ('behind the jaw', 's', (12, 222), (6, 14), 10, -2.6),
    ('lower lip',      'f', (0, 228.5), (18, 4.2), 0, 2.0), ('under the lip, flesh', 'f', (0, 219), (20, 5), 0, 1.0), ('corner of the mouth', 'f', (27.0, 231.5), (3.6, 3.4), 0, -2.2), ('moustache bed', 'f', (0, 246), (24, 7), 0, .6),
    ('tip of the nose', 'f', (0, 268), (8, 7), 0, .9), ('tip, side', 'f', (6.5, 268), (4.5, 5), 0, .7), ('hump', 'f', (0, 293), (5, 9), 0, 1.1), ('wing', 'f', (18.5, 265), (4.2, 5.5), 0, 1.1),
    ('double chin',    'n', (0, 183), (27, 10), 0, 5.0), ("Adam's apple", 'n', (0, 166), (7, 9), 0, 2.6), ('pit beside it', 'n', (15, 168), (5, 14), 0, -1.6)]
# folds: view, points, height at the line, half width, then the swelling on its outer side: height, distance, width
FOLD = [
    ('nose to mouth',  'f', [(19.5, 270), (25.5, 262), (31.5, 251), (36.0, 239), (37.5, 229), (35.5, 219)], -2.3, 2.1, 1.7, 6.0, 4.2),
    ('mouth to chin',  'f', [(28.8, 229), (32.4, 220), (33.5, 210), (30.5, 200)], -1.7, 1.7, 1.5, 5.5, 4.0),
    ('tear trough',    'f', [(17.5, 300), (22.5, 291.5), (31.0, 286.0), (41.0, 285.5), (48.5, 289.5)], -1.5, 2.6, .5, 5.0, 4.0),
    ('round the wing', 'f', [(13.5, 279), (18.8, 275.0), (22.3, 267.5), (21.0, 260.0)], -1.7, 1.4, 0, 1, 1),
    ('under the lip',  'f', [(-19, 213.5), (-10, 211.6), (0, 211.0), (10, 211.8), (19, 213.8)], -1.3, 4.0, 0, 1, 1),
    ('under the jaw',  's', [(28, 214), (46, 203.5), (58, 200.5), (74, 191), (94, 187)], -2.1, 7.5, 0, 1, 1),
    ('neck cord',      's', [(-2, 228), (10, 205), (26, 184), (42, 164), (52, 150)], 2.4, 8.0, 0, 1, 1),
    ('skin cord',      'n', [(6.5, 192), (9.0, 180), (11.5, 166), (15.0, 152), (19, 138)], 1.5, 3.2, 0, 1, 1),
    ('temple rim',     's', [(86, 316), (85, 332), (78, 349), (64, 364)], .7, 7.0, 0, 1, 1),
    ('temple vein',    's', [(70, 312), (65, 321), (69, 330), (63, 340), (66, 349), (58, 357)], .13, 1.8, 0, 1, 1),
    ('temple vein 2',  's', [(69, 330), (75, 337), (74, 346)], .08, 1.6, 0, 1, 1)]
def shape(s, only=None, log=lambda *a: None):
    """the whole of it on the sheet, and where its creases run"""
    m = s.m & (np.abs(s.N).sum(2) > .5); jy, jx = np.where(m); P = s.Pf[jy, jx].astype(np.float32); N = s.N[jy, jx].astype(np.float32); inside = s.grp('mouth_sock', .3)[jy, jx] > .3; H = np.zeros(len(P), np.float32); Kr = np.zeros(len(P), np.float32); st = max(1, s.R // 512); pick = np.where((jy % st == 0) & (jx % st == 0) & ~inside)[0]; Pp, Np = P[pick], N[pick]; tree = cKDTree(P[pick])
    ear = np.maximum(s.grp('left_ear', .8), s.grp('right_ear', .8))[jy, jx]; rng = np.random.default_rng(7); al = cKDTree(P)
    def spot(view, a, b, sd):
        """the skin point meant by two numbers in a view"""
        if view == 'n': d = (Pp[:, 0] - a * sd) ** 2 + (Pp[:, 1] - b) ** 2 + 1e4 * (Np[:, 2] < .1) + 1e4 * (Pp[:, 1] > 205); i = d.argmin(); return Pp[i], Np[i]
        if view == 'f': d = (Pp[:, 0] - a * sd) ** 2 + (Pp[:, 1] - b) ** 2 + 1e4 * (Np[:, 2] < .05) - .02 * Pp[:, 2]; i = d.argmin(); return Pp[i], Np[i]
        d = (Pp[:, 2] - a) ** 2 + (Pp[:, 1] - b) ** 2 + 1e4 * (Np[:, 0] * sd < .15) + 1e4 * (ear[pick] > .3) - .02 * Pp[:, 0] * sd; i = d.argmin(); return Pp[i], Np[i]
    up = np.array([0, 1, 0])
    for name, view, (a, b), (ra, rb), rot, h in PATCH:
        if only and name not in only: continue
        for sd in ((1, -1) if a else (1,)):
            k = 1 + (.0 if not a else .13 * rng.normal()); c, n = spot(view, a + .6 * rng.normal() * (a != 0), b + .6 * rng.normal(), sd); o = np.cross(up, n); o /= np.linalg.norm(o); w = np.cross(n, o); r = np.radians(rot) * (sd if view != 's' else -sd); T, U = o * np.cos(r) + w * np.sin(r), w * np.cos(r) - o * np.sin(r)
            i = np.asarray(al.query_ball_point(c, 2.6 * max(ra, rb))); d = P[i] - c; f = np.exp(-(d @ T / ra) ** 2 - (d @ U / rb) ** 2 - (d @ n / (1.3 * max(ra, rb))) ** 2) * sst(-.1, .35, N[i] @ n) * (1 - np.clip(ear[i] * 1.5, 0, 1)); H[i] += h * k * f * ~inside[i]
    for name, view, pts, h, wd, bh, bd, bw in FOLD:
        if only and name not in only: continue
        for sd in ((1, -1) if pts[0][0] > 0 or view == 's' else (1,)):
            k = 1 + .12 * rng.normal(); C = []; Cn = []; j2 = rng.normal(0, .5, (len(pts), 2))
            for (a, b), (e, f) in zip(pts, j2): c, n = spot(view, a + e, b + f, sd); C.append(c); Cn.append(n)
            c = way(C); n = way(Cn); _, q = tree.query(c); c = .5 * c + .5 * Pp[q]; kk = np.ones(9) / 9; c = np.stack([np.convolve(np.pad(c[:, a], 4, mode='edge'), kk, 'valid') for a in range(3)], 1); n /= np.linalg.norm(n, axis=1, keepdims=True); T = np.gradient(c, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); S = np.cross(n, T)
            out = np.sign((S * (np.array([sd, 0, 0]) if view != 's' else up)).sum(1).mean()) or 1; S = S * out; reach = 3 * max(wd, bd + bw if bh else 0); i = np.unique(np.concatenate([np.asarray(x, int) for x in al.query_ball_point(c[::4], reach)])); d, j = cKDTree(c).query(P[i]); t = j / (len(c) - 1); env = np.minimum(1, np.minimum(t, 1 - t) * 4 + .0) ** .8 * np.exp(-np.maximum(np.where((j == 0) | (j == len(c) - 1), d, 0) / wd - .3, 0) ** 2); sg = np.sign(((P[i] - c[j]) * S[j]).sum(1)); dd = d * sg
            f = h * np.exp(-np.sqrt((dd / wd) ** 2 + .12) * 1.5 + .52) if h < 0 and wd < 3 else h * np.exp(-(dd / wd) ** 2)
            if bh: f = f + bh * np.exp(-((dd - bd) / bw) ** 2) * (dd > 0) * sst(0, bd * .8, dd)
            if h < 0 and wd < 3.5: Kr[i] = np.maximum(Kr[i], np.exp(-(dd / (.62 * wd)) ** 2) * env * min(1, -h / 2.0))
            H[i] += (f * env * k * sst(-.1, .3, (N[i] * n[j]).sum(1)) * (1 - np.clip(ear[i] * 1.5, 0, 1)) * ~inside[i]).astype(np.float32)
    out = np.zeros((s.R, s.R), np.float32); out[jy, jx] = H; kr = np.zeros_like(out); kr[jy, jx] = Kr; return out, kr
