"""The skin, grown: big folds, wrinkles along the folding directions, pores, fine relief; then blood, pigment, stubble and oil.
Everything is laid out on one square sheet; heights are in millimetres."""
import numpy as np, cv2, os, sys, time
from numba import njit, prange
import man, mesh, fold

# ---------- noise that lives in space, so that the seam of the sheet never shows ----------
@njit(cache=True)
def _h(x, y, z, s):
    h = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) & 0xffffffff
    h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff
    h = ((h ^ (h >> 16)) * 2246822519) & 0xffffffff
    return ((h ^ (h >> 13)) & 0xffffff) / 16777215.0
@njit(cache=True)
def _vn(x, y, z, s):
    i, j, k = int(np.floor(x)), int(np.floor(y)), int(np.floor(z)); a, b, c = x - i, y - j, z - k
    a = a * a * a * (a * (a * 6 - 15) + 10); b = b * b * b * (b * (b * 6 - 15) + 10); c = c * c * c * (c * (c * 6 - 15) + 10); r = 0.0
    for d in range(2):
        for e in range(2):
            for f in range(2):
                r += _h(i + d, j + e, k + f, s) * (a if d else 1 - a) * (b if e else 1 - b) * (c if f else 1 - c)
    return r
@njit(parallel=True, cache=True)
def _noise(P, m, f, octv, gain, s, out):
    for y in prange(P.shape[0]):
        for x in range(P.shape[1]):
            if not m[y, x]: continue
            a = 1.0; t = 0.0; n = 0.0; q = f
            for o in range(octv):
                t += a * (_vn(P[y, x, 0] * q + 7.1 * o, P[y, x, 1] * q + 3.7 * o, P[y, x, 2] * q + 1.3 * o, s + o) - .5) * 2; n += a * a; a *= gain; q *= 2.03
            out[y, x] = t / np.sqrt(n) * 1.55
def noise(P, m, mm, seed, octv=3, gain=.5):
    """about -1..1 (spread .5), bumps of roughly mm millimetres."""
    o = np.zeros(P.shape[:2], np.float32); _noise(P, m, 1.0 / mm, octv, gain, seed, o); return o

# ---------- creases ----------
@njit(cache=True)
def _crease(h, col, px, py, A, W, bl, br, sm, R):
    """one crease along a line of points: a sharp valley with a soft lip on the left (bl) and right (br) side."""
    n = len(px); x0 = 1e9; x1 = -1e9; y0 = 1e9; y1 = -1e9; mw = 0.0
    for i in range(n):
        x0 = min(x0, px[i]); x1 = max(x1, px[i]); y0 = min(y0, py[i]); y1 = max(y1, py[i]); mw = max(mw, W[i])
    r = mw * 7 / sm
    X0 = max(int(x0 - r), 0); X1 = min(int(x1 + r) + 1, R - 1); Y0 = max(int(y0 - r), 0); Y1 = min(int(y1 + r) + 1, R - 1)
    if X1 <= X0 or Y1 <= Y0: return
    H, L = Y1 - Y0 + 1, X1 - X0 + 1
    best = np.full((H, L), 1e18); val = np.zeros((H, L)); cc = np.zeros((H, L))
    for i in range(n - 1):
        ax, ay, bx, by = px[i], py[i], px[i + 1], py[i + 1]; dx, dy = bx - ax, by - ay; l2 = dx * dx + dy * dy
        if l2 < 1e-9: continue
        w = max(W[i], W[i + 1]); rr = w * 7 / sm
        for y in range(max(int(min(ay, by) - rr), Y0), min(int(max(ay, by) + rr) + 1, Y1) + 1):
            for x in range(max(int(min(ax, bx) - rr), X0), min(int(max(ax, bx) + rr) + 1, X1) + 1):
                t = ((x - ax) * dx + (y - ay) * dy) / l2; t = min(max(t, 0.0), 1.0)
                ex, ey = x - ax - t * dx, y - ay - t * dy; d2 = ex * ex + ey * ey
                if d2 < best[y - Y0, x - X0]:
                    best[y - Y0, x - X0] = d2; ww = W[i] + t * (W[i + 1] - W[i]); a = A[i] + t * (A[i + 1] - A[i])
                    d = np.sqrt(d2) * sm / ww
                    side = bl if (dx * ey - dy * ex) < 0 else br
                    v = -np.exp(-np.sqrt(d * d + .09) * 1.25 + .375) + side * np.exp(-(d - 2.1) ** 2 / 2.6) * min(1.0, d * .8)
                    val[y - Y0, x - X0] = a * v; cc[y - Y0, x - X0] = a * np.exp(-d * d / .8)
    for y in range(H):
        for x in range(L):
            if best[y, x] < 1e17: h[y + Y0, x + X0] += val[y, x]; col[y + Y0, x + X0] = max(col[y + Y0, x + X0], cc[y, x])

@njit(cache=True)
def _walk(u, v, dirx, diry, sgn, n, step, R, wob, seed):
    """follow the folding direction from a seed."""
    px = np.empty(n); py = np.empty(n); x, y = u, v; lx = ly = 0.0; k = 0; ph = seed * 12.9898; a1 = 0.0
    for i in range(n):
        if x < 1 or y < 1 or x > R - 2 or y > R - 2: break
        px[i] = x; py[i] = y; k = i + 1
        dx, dy = dirx[int(y), int(x)], diry[int(y), int(x)]
        l = np.sqrt(dx * dx + dy * dy)
        if l < 1e-6: break
        dx /= l; dy /= l
        if i == 0:
            if sgn < 0: dx = -dx; dy = -dy
        elif dx * lx + dy * ly < 0: dx = -dx; dy = -dy
        if i > 0: dx = .5 * dx + .5 * lx; dy = .5 * dy + .5 * ly; l = np.sqrt(dx * dx + dy * dy) + 1e-9; dx /= l; dy /= l
        a1 = .93 * a1 + wob * (np.sin(ph + i * 78.233) * 43758.5453 % 1 - .5 if False else (_h(i, int(seed), 7, 3) - .5))
        c, s = np.cos(a1), np.sin(a1); lx, ly = dx * c - dy * s, dx * s + dy * c
        x += lx * step; y += ly * step
    return px[:k], py[:k]

@njit(cache=True)
def _strokes(h, col, seeds, L, A, W, dirx, diry, scale, R, wob, lip, base):
    for i in range(len(seeds)):
        sm = scale[int(seeds[i, 1]), int(seeds[i, 0])]
        if sm <= 0: continue
        st = max(1.5, W[i] / sm * .8); n = max(int(L[i] / sm / st / 2), 2)
        ax, ay = _walk(seeds[i, 0], seeds[i, 1], dirx, diry, 1, n, st, R, wob, base + i * 2); bx, by = _walk(seeds[i, 0], seeds[i, 1], dirx, diry, -1, n, st, R, wob, base + i * 2 + 1)
        px = np.concatenate((ax[::-1], bx[1:])); py = np.concatenate((ay[::-1], by[1:])); m = len(px)
        if m < 3: continue
        t = np.linspace(0, 1, m); e = np.minimum(1.0, np.minimum(t, 1 - t) * 4) ** .7
        for j in range(m): e[j] *= .65 + .7 * _vn(j * st * sm / 4.0, i * 3.3, .5, 11)
        _crease(h, col, px, py, A[i] * e, W[i] * (.6 + .4 * e), lip, lip, sm, R)

@njit(cache=True)
def _scatter(dens, cell, seed, R):
    """evenly random points; dens = how likely a cell keeps its point."""
    n = int(R / cell); out = np.empty((n * n, 2)); k = 0
    for j in range(n):
        for i in range(n):
            x = (i + _h(i, j, 1, seed)) * cell; y = (j + _h(i, j, 2, seed)) * cell
            if x < R - 1 and y < R - 1 and _h(i, j, 3, seed) < dens[int(y), int(x)]: out[k, 0] = x; out[k, 1] = y; k += 1
    return out[:k]

@njit(cache=True)
def _pores(h, col, pts, r, a, el, dirx, diry, scale, R):
    for i in range(len(pts)):
        x, y = pts[i]; s = scale[int(y), int(x)]
        if s <= 0: continue
        dx, dy = dirx[int(y), int(x)], diry[int(y), int(x)]; l = np.sqrt(dx * dx + dy * dy) + 1e-9; dx /= l; dy /= l
        R0 = int(r[i] * 3.2 / s) + 2
        for q in range(max(int(y) - R0, 0), min(int(y) + R0 + 1, R)):
            for p in range(max(int(x) - R0, 0), min(int(x) + R0 + 1, R)):
                ex, ey = (p - x) * s, (q - y) * s; u = (ex * dx + ey * dy) / el; w = -ex * dy + ey * dx; d = np.sqrt(u * u + w * w) / r[i]
                if d < 3.2:
                    g = np.exp(-d * d * 1.1); h[q, p] += a[i] * (-g + .22 * np.exp(-(d - 1.7) ** 2 * 2.2)); col[q, p] = max(col[q, p], g * min(1.0, a[i] / .06))

def blur(a, mm, sc): return cv2.GaussianBlur(a, (0, 0), max(mm / sc, .3), borderType=cv2.BORDER_REPLICATE)
def sstep(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def coarse(s, a):
    """the part of the relief that the points themselves carry. the sides of the neck have few points: only broad forms there, or its outline turns ragged"""
    P = s.Pf; w = np.degrees(np.arctan2(np.abs(P[..., 0]), P[..., 2] - 5)); k = blur((sstep(48, 66, w) * sstep(250, 236, P[..., 1])).astype(np.float32), 3, s.md); return blur(a, .9, s.md) * (1 - k) + blur(a, 8., s.md) * k

class Sheet:
    def __init__(s, g, sk, v, R):
        s.R = R; s.g, s.sk = g, sk; s.sh = mesh.Sheet(sk.q2, sk.uv2, R); s.m = s.sh.mask
        p2 = sk.L2 @ v; s.P = s.sh(p2) * 1000; n2 = mesh.normals(p2, sk.q2); s.N = s.sh(n2); s.N /= np.maximum(np.linalg.norm(s.N, axis=2, keepdims=True), 1e-9)
        s.Pf = mesh.fill(s.P, s.m); du = (np.roll(s.Pf, -1, 1) - np.roll(s.Pf, 1, 1)) / 2; dv = (np.roll(s.Pf, -1, 0) - np.roll(s.Pf, 1, 0)) / 2
        s.du, s.dv = du, dv; a = np.linalg.norm(np.cross(du, dv), axis=2)
        s.scale = np.sqrt(np.maximum(a, 1e-9)).astype(np.float32); inn = cv2.erode(s.m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        md = float(np.median(s.scale[inn])); s.scale = np.where(inn, np.clip(s.scale, md * .3, md * 4), md).astype(np.float32); s.md = md
        # skin is grown with the eyes shut: the part of the lid that is folded away while they are open would else come out stretched
        s.Q, s.qs = s.P, s.scale; f_ = os.path.join(man.WORK, 'moves.npz')
        if os.path.exists(f_):
            z_ = np.load(f_); nm = [str(n) for n in z_['names']]; q2 = sk.L2 @ (v + (z_['D'][nm.index('blinkL')] + z_['D'][nm.index('blinkR')])[sk.ids]); s.Q = s.sh(q2) * 1000; Qf = mesh.fill(s.Q, s.m); a = np.linalg.norm(np.cross((np.roll(Qf, -1, 1) - np.roll(Qf, 1, 1)) / 2, (np.roll(Qf, -1, 0) - np.roll(Qf, 1, 0)) / 2), axis=2); s.qs = np.where(inn, np.clip(np.sqrt(np.maximum(a, 1e-9)), md * .3, md * 4), md).astype(np.float32); s.bare = blur(s.sh(np.clip(sk.S2 @ sk.S1 @ z_['bare'][sk.ids], 0, 1)).astype(np.float32), .6, md)
        else: s.bare = np.zeros((R, R), np.float32)
        y, x = np.mgrid[0:R, 0:R].astype(np.float32); s.u = (x + .5) / R; s.v = 1 - (y + .5) / R
        t = fold.tensor(g, sk, v); w = s.sh(sk.S2 @ sk.S1 @ t).astype(np.float32); w = np.stack([blur(w[..., i], 1.5, md) for i in range(3)], 2)
        # the across-squeeze direction (u right, v up on the sheet; y runs down in the picture)
        th = .5 * np.arctan2(2 * w[..., 1], w[..., 0] - w[..., 2]); s.dx = -np.sin(th); s.dy = -np.cos(th)
        tr = w[..., 0] + w[..., 2]; df = np.sqrt((w[..., 0] - w[..., 2]) ** 2 + 4 * w[..., 1] ** 2); s.mag = np.sqrt(np.maximum((tr + df) / 2, 0)); s.coh = df / np.maximum(tr, 1e-9)
        # on the neck and scalp the face model does not fold: rings round the neck, nothing on the skull
    def grp(s, n, mm=2.0):
        a = s.sh(np.clip(s.sk.S2 @ s.sk.S1 @ s.sk.groups[n], 0, 1)); return blur(a.astype(np.float32), mm, s.md)
    def bump(s, u, v, ru, rv, rot=0.0):
        """soft round patch on the sheet, sizes in sheet units."""
        c, k = np.cos(rot), np.sin(rot); a = (s.u - u) * c + (s.v - v) * k; b = -(s.u - u) * k + (s.v - v) * c
        return np.exp(-(a / ru) ** 2 - (b / rv) ** 2)
    def both(s, f, *a, rot=0.0, l=1.0, r=1.0): return l * f(a[0], *a[1:], rot=rot) + r * f(1 - a[0], *a[1:], rot=-rot)

def lid_line(s, g, sk, which=('left_upper_eyelid', 'left_lower_eyelid', 'right_upper_eyelid', 'right_lower_eyelid')):
    """how far each spot of the sheet is from the edge of the nearest lid, mm"""
    m = np.ones((s.R, s.R), np.uint8); uv = np.zeros((sk.n0, 2)); uv[sk.q0.reshape(-1)] = sk.uv0.reshape(-1, 2); v = g.bind(man.identity(g))[sk.ids]
    for n in which: i = np.where(g.groups[n][sk.ids] > .5)[0]; i = i[np.argsort(v[i, 0])]; c = spline(uv[i], 24); cv2.polylines(m, [np.round(np.stack([c[:, 0] * s.R, (1 - c[:, 1]) * s.R], 1) * 16).astype(np.int32)], False, 0, 1, cv2.LINE_8, 4)
    return cv2.distanceTransform(m, cv2.DIST_L2, 5) * s.scale.astype(np.float32)

def spline(pts, n=48):
    p = np.asarray(pts, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]
        out.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.vstack(out + [p[-2:-1]])

# (points on his left side of the sheet, depth mm, half width mm, lip toward the outside, lip toward the middle, both sides?)
FOLDS = [
    ('underlid',   [(.5500,.6120),(.5620,.6050),(.5780,.6045),(.5930,.6105),(.6020,.6190)], .28, .60, .30, .55, 1),
    ('lidcrease',  [(.5490,.6330),(.5560,.6455),(.5680,.6515),(.5820,.6520),(.5960,.6455),(.6080,.6350)], .55, .50, .60, .20, 1),
    ('ear front',  [(.7370,.6050),(.7330,.5700),(.7300,.5350),(.7255,.5000)], .26, .80, .35, .35, 1),
    ('ear front 2',[(.7270,.5850),(.7225,.5550),(.7190,.5200)], .12, .7, .35, .35, 1),
    ('cheek',      [(.6240,.5350),(.6310,.5060),(.6290,.4760),(.6200,.4480)], .30, 1.5, .35, .25, 1),
    ('foot 1',     [(.6055,.6390),(.6170,.6480),(.6310,.6580),(.6430,.6700)], .42, .60, .45, .45, 1),
    ('foot 2',     [(.6070,.6330),(.6210,.6370),(.6370,.6400),(.6530,.6450)], .55, .65, .45, .45, 1),
    ('foot 3',     [(.6060,.6270),(.6200,.6260),(.6350,.6230),(.6490,.6180)], .50, .62, .45, .45, 1),
    ('foot 4',     [(.6030,.6200),(.6150,.6140),(.6280,.6050),(.6400,.5950)], .40, .60, .45, .45, 1),
    ('foot 5',     [(.6090,.6305),(.6240,.6315),(.6400,.6310)], .25, .45, .45, .45, 1),
    ('brow 1',     [(.4050,.7035),(.4300,.7065),(.4600,.7040),(.4850,.6985),(.5100,.6985),(.5350,.7050),(.5650,.7075),(.5980,.7010)], .36, 1.15, .45, .45, 0),
    ('brow 2',     [(.3950,.7220),(.4250,.7235),(.4580,.7205),(.4900,.7145),(.5150,.7150),(.5450,.7215),(.5800,.7240),(.6060,.7195)], .46, 1.25, .45, .45, 0),
    ('brow 3',     [(.4150,.7415),(.4480,.7400),(.4800,.7345),(.5100,.7340),(.5400,.7395),(.5750,.7425),(.6000,.7400)], .38, 1.2, .45, .45, 0),
    ('brow 4',     [(.4350,.7600),(.4650,.7575),(.4950,.7535),(.5250,.7560),(.5550,.7605)], .20, 1.1, .45, .45, 0),
    ('frown L',    [(.5135,.6400),(.5165,.6530),(.5185,.6680),(.5170,.6830)], .27, 1.6, .55, .45, 0),
    ('frown R',    [(.4880,.6420),(.4850,.6560),(.4845,.6720)], .20, 1.5, .55, .45, 0),
    ('nose root',  [(.4870,.6335),(.4960,.6310),(.5050,.6312),(.5140,.6340)], .24, .95, .45, .45, 0),
    ('nose root 2',[(.4895,.6235),(.5000,.6220),(.5110,.6238)], .22, .60, .45, .45, 0),
    ('neck 1',     [(.3400,.3180),(.3900,.3020),(.4400,.2930),(.5000,.2905),(.5600,.2925),(.6200,.3040),(.6700,.3200)], .70, 1.30, .40, .40, 0),
    ('neck 2',     [(.3200,.2650),(.3800,.2480),(.4400,.2400),(.5000,.2380),(.5700,.2410),(.6300,.2490),(.6900,.2680)], .85, 1.35, .40, .40, 0),
    ('neck 3',     [(.3600,.2080),(.4300,.1960),(.5000,.1930),(.5600,.1960),(.6300,.2060)], .55, 1.2, .40, .40, 0),
]

def relief(s, seed=5, log=print):
    """returns height split in three: shape (soft, goes into the mesh), folds+wrinkles, pores+fine lines; and where the creases and pores are."""
    R, m, md = s.R, s.m, s.md; z = lambda: np.zeros((R, R), np.float32); rng = np.random.default_rng(seed); t0 = time.time()
    B = lambda *a, **k: s.both(s.bump, *a, **k)
    # --- the soft shape of his age, both sides a little unlike
    import form; big, kr = form.shape(s, log=log); big = blur(big, .35, md)
    low_ = sstep(252, 226, s.Pf[..., 1]) * sstep(20, 50, s.Pf[..., 2]); big += (.42 + .25 * low_) * noise(s.P, m, 26, 31, 2) + (.24 + .22 * low_) * noise(s.P, m, 11, 32, 2) + .13 * low_ * noise(s.P, m, 4.5, 33, 2)             # nobody is smooth
    face = np.clip(s.grp('hockey_mask', 4) + s.grp('forehead_region', 4), 0, 1)
    lips = s.grp('full_lips', .8); ears = np.clip(s.grp('left_ear', 1.5) + s.grp('right_ear', 1.5), 0, 1); lids = s.grp('full_eyelids', 1.5); sock = s.grp('mouth_sock', .5)
    # --- the nostrils go deep, the edge of each lid is a small ledge
    hole = np.exp(-(((np.abs(s.u - .5) - .0192) / .0070) ** 2 + ((s.v - .5318 - .10 * (.0192 - np.abs(s.u - .5))) / .0032) ** 2) ** 2) * m; big -= 7.5 * hole
    edge = lid_line(s, s.g, s.sk); ledge = np.exp(-((edge - 1.55) / .75) ** 2) * m; big += .30 * ledge
    # --- folds
    wr = z().astype(np.float64); col = z().astype(np.float64); sc = s.qs.astype(np.float64)
    def one(pts, A, W, bl, br, jit):
        p = spline(pts); k = np.linspace(0, 1, len(p)); nn = np.array([_vn(i * .022, jit * 1.7, .3, 21) - .5 for i in range(len(p))]); n2 = np.array([_vn(i * .022, jit * 1.7, 9.3, 22) - .5 for i in range(len(p))]) + .28 * np.array([_vn(i * .10, jit * 1.7, 5.3, 24) - .5 for i in range(len(p))]); brk = 1.0 if not isinstance(nm, str) or not nm.startswith('brow') else np.array([np.clip(1.9 * _vn(i * .035, jit * 2.3, 7.7, 25) - .32, .12, 1.25) for i in range(len(p))])
        p = p + np.stack([nn, n2], 1) * .0035
        amp = np.array([.55 + .9 * _vn(i * .09, jit * 3.1, 4.3, 23) for i in range(len(p))]) * np.minimum(1, np.minimum(k, 1 - k) * 4.5) ** .75 * brk
        _crease(wr, col, p[:, 0] * R, (1 - p[:, 1]) * R, A * amp, W * (.7 + .3 * amp), bl, br, md, R)
    for i, (nm, pts, A, W, bo, bi, two) in enumerate(FOLDS):
        pts = np.array(pts)
        if two:
            one(pts, A * 1.05, W, bo, bi, i); q = pts.copy(); q[:, 0] = 1 - q[:, 0]; q[:, 1] += .0012 * np.sin(i * 2.1); one(q, A * (.80 + .25 * _h(i, 3, 5, 9)), W, bi, bo, i + 50)
        else: one(pts, A, W, bo, bi, i)
    log('folds', round(time.time() - t0, 1))
    # --- wrinkles: seeds fall where the face folds, longer and deeper ones are rarer
    mag = np.where(m, s.mag, 0); bald = sstep(.72, .80, s.v); neck = sstep(.36, .30, s.v)
    dx = s.dx * (1 - neck) + neck * 1.0; dy = s.dy * (1 - neck) + neck * (.35 * np.sign(.5 - s.u) * np.minimum(np.abs(s.u - .5) * 6, 1)); dx = dx.astype(np.float64); dy = dy.astype(np.float64)
    ok = m * (1 - np.clip(lips * 1.5, 0, 1)) * (1 - ears) * (1 - sock)
    side = sstep(.80, .74, np.abs(s.u - .5) + .5)                                      # fade out behind the ears
    force = np.clip(np.clip(mag / .42, 0, 1.3) * (1 - .55 * bald) + .30 * neck, 0, 1.2) * ok * side
    nose = s.grp('nose_region', 3); force *= (1 - .75 * nose) * (1 - .62 * s.bump(.5, .660, .022, .024)) * (1 - .86 * s.bump(.5, .437, .046, .024)) * (1 - .62 * B(.560, .440, .022, .032))
    force *= 1 - .92 * np.exp(-((s.Pf[..., 1] - 220.5) / 5.0) ** 2) * sstep(27, 19, np.abs(s.Pf[..., 0])) * (s.Pf[..., 2] > 90)      # no second mouth under the first
    def spread(cell_mm, k, Lm, Am, Wm, lip, wob, sd, pw=1.0):
        pts = _scatter(np.clip(force ** pw * k, 0, 1).astype(np.float64), cell_mm / md, sd, R); n = len(pts); r = np.random.default_rng(sd)
        f = force[pts[:, 1].astype(int), pts[:, 0].astype(int)]
        L = Lm * r.lognormal(0, .45, n) * (.5 + .6 * f); A = Am * r.lognormal(0, .5, n) * (.35 + .75 * f); W = Wm * r.lognormal(0, .25, n)
        _strokes(wr, col, pts, L, A, W, dx, dy, sc, R, wob, lip, sd * 1000); return n
    n1 = spread(4.2, .55, 15, .16, .55, .40, .10, 101, 1.3)
    n2 = spread(1.9, .60, 7.5, .070, .32, .40, .14, 102)
    n3 = spread(1.0, .65, 3.6, .036, .21, .35, .22, 103, .8)
    log('wrinkles', n1, n2, n3, round(time.time() - t0, 1))
    # --- fine relief: two families of tiny furrows crossing at an angle, as on the back of a hand
    fine = z().astype(np.float64); fc = z().astype(np.float64)
    act = ((ok + .75 * ears * m) * np.clip(ears + face + .8 * neck + .55 * bald + .5 * side, 0, 1) * side).astype(np.float64)
    for k, (an, sd) in enumerate([(.55, 201), (-.62, 202), (1.45, 203)]):
        c, q = np.cos(an), np.sin(an); jx = noise(s.Q, m, 6, 60 + k, 2) * .35
        ex = dx * c - dy * q; ey = dx * q + dy * c; ex, ey = ex - ey * jx, ey + ex * jx
        pts = _scatter(act * (.85 if k < 2 else .5), .42 / md, sd, R); n = len(pts); r = np.random.default_rng(sd)
        _strokes(fine, fc, pts, 1.5 * r.lognormal(0, .4, n), .0135 * r.lognormal(0, .5, n) * (.6 + .6 * force[pts[:, 1].astype(int), pts[:, 0].astype(int)] + .4 * neck[pts[:, 1].astype(int), pts[:, 0].astype(int)]), .115 * r.lognormal(0, .2, n), ex.astype(np.float64), ey.astype(np.float64), sc, R, .25, .3, sd * 1000)
    log('relief', round(time.time() - t0, 1))
    # --- pores: wide on nose and inner cheek, tight elsewhere, pulled long by gravity on the cheek
    pore = z().astype(np.float64); pc = z().astype(np.float64)
    wide = np.clip(nose * 1.0 + 1.0 * B(.566, .545, .034, .040) + .55 * B(.545, .405, .05, .03) + .45 * s.bump(.5, .70, .10, .04), 0, 1)
    dens = (act * (.30 + .62 * wide) * (1 - .7 * lids)).astype(np.float64); pts = _scatter(dens, .80 / md, 301, R); n = len(pts); r = np.random.default_rng(301)
    w = wide[pts[:, 1].astype(int), pts[:, 0].astype(int)]; rr = (.105 + .125 * w) * r.lognormal(0, .28, n); aa = (.020 + .075 * w) * r.lognormal(0, .45, n)
    _pores(pore, pc, pts, rr, aa, 1.35, dx, dy, sc, R); log('pores', n, round(time.time() - t0, 1))
    # --- lumps between the pores
    grain = (.030 * noise(s.Q, m, 1.6, 41, 2) + .045 * noise(s.Q, m, 3.6, 42, 2)) * (.6 + .6 * wide) * (1 - .7 * lips) * (1 - sock)
    # --- lips: upright furrows
    lx = np.zeros_like(dx) + .12 * np.sign(s.u - .5) * np.minimum(np.abs(s.u - .5) * 25, 1); ly = np.ones_like(dy)
    lf = z().astype(np.float64); lc = z().astype(np.float64); pts = _scatter(np.clip(lips * 1.1, 0, 1).astype(np.float64) * .8, .66 / md, 401, R); n = len(pts); r = np.random.default_rng(401)
    _strokes(lf, lc, pts, 3.9 * r.lognormal(0, .50, n), 0.088 * r.lognormal(0, .55, n), .27 * r.lognormal(0, .40, n), lx, ly, sc, R, .10, .55, 401000)
    import ear; eh, ek, eg = ear.shape(s); hole = np.maximum(hole, ek); col = col + .55 * eg + .60 * kr; log('ears', round(time.time() - t0, 1))
    keep = m.astype(np.float32); wr = np.clip(wr, -2.6, 1.6)
    # deep creases stay deep, fine ones soften at the eyelid's edge
    red = border(s); big = big + .20 * np.clip(blur(red, 1.0, md) - red, 0, 1) * (s.Pf[..., 1] < 233)                    # the pale roll along the edge of the lower lip
    # thin skin over the eye: calmer than the cheek
    ba = s.bare; big = big * (1 - .80 * ba); wr = wr * (1 - .15 * ba); pore = pore * (1 - .5 * ba)
    # and creped by sixty thousand blinks a week: fine folds along the edge, finer ones across
    f1 = (1 - np.abs(np.sin(np.pi * (edge / 1.55 + .85 * noise(s.Q, m, 5.5, 151, 2) + .22 * noise(s.Q, m, 1.5, 152, 2))))) ** 2.2; f2 = (1 - np.abs(np.sin(np.pi * (s.Q[..., 0] / 2.1 + .8 * noise(s.Q, m, 3.0, 153, 2) + .4 * edge)))) ** 2.5
    wr = wr - ba * sstep(1.2, 2.6, edge) * (.20 * f1 * np.clip(.75 + .8 * noise(s.Q, m, 4.0, 154, 2), .2, 1.4) + .08 * f2)
    out = dict(bare=ba, red=red, big=(big * (1 - sock) * (1 - .85 * lips) * (1 - .8 * ears) + eh).astype(np.float32) * keep, wr=wr.astype(np.float32) * keep, fine=((fine + pore) * (1 - .8 * sock) + grain + lf).astype(np.float32) * keep,
               col=np.clip(col, 0, 2).astype(np.float32), pore=np.clip(pc, 0, 1).astype(np.float32), lipc=np.clip(lc, 0, 1).astype(np.float32))
    out.update(ear_h=eh, hole=hole.astype(np.float32), edge=edge, face=face, lips=lips, ears=ears, lids=lids, sock=sock, nose=nose, neck=neck, wide=wide.astype(np.float32), force=force.astype(np.float32), bald=bald); return out

# ---------- colour: what blood, tan, stubble and dirt take away from the light ----------
MEL = np.array([.50, .86, 1.45], np.float32); HEM = np.array([.13, 1.02, .82], np.float32)     # what pigment and blood swallow in red, green, blue
def hair_zones(s):
    """where hair grows: 0..1 maps on the sheet (scalp wreath, beard, moustache), from the place on the head in mm."""
    x, y, z = s.Pf[..., 0], s.Pf[..., 1], s.Pf[..., 2]; ax = np.abs(x); wob = noise(s.P, s.m, 9, 71, 3); w2 = noise(s.P, s.m, 22, 72, 2)
    # wreath: from the temples round the back, bare on top
    top = 354 + 11 * sstep(20, -70, z) + 4.5 * w2 + 3.5 * wob + 8 * sstep(70, 30, ax) * sstep(-40, -90, z); front = 57 + .38 * (np.minimum(y, 332) - 300) - 36 * sstep(326, 360, y) + 4.4 * wob + 4.0 * w2
    side = sstep(top + 15, top - 26, y) * sstep(front + 11, front - 23, z)
    nape = 222 + 10 * sstep(0, 60, ax) + 2.5 * wob; ear = np.clip(s.grp('left_ear', .45) + s.grp('right_ear', .45), 0, 1)
    low = np.clip(sstep(314, 325, y) + sstep(-2, -12, z) * sstep(nape - 14, nape + 24, y) + sstep(262, 280, y + 2 * wob) * sstep(12, 18, z + 1.2 * wob), 0, 1)
    wreath = side * low * (1 - np.clip((ear - .12) * 3, 0, 1))
    # beard: below a line from the sideburn to the corner of the mouth, down to the throat
    line = 263 - 25 * sstep(68, 31, ax) + 3 * wob; b = sstep(line + 7, line - 9, y) * sstep(158, 184, y + 4 * w2 + .20 * np.minimum(z - 60, 0)) * sstep(12, 26, z) * (1 - np.clip(s.grp('full_lips', 1.2) * 2.2, 0, 1))
    side_b = sstep(286, 272, y) * sstep(line - 6, line + 6, y) * sstep(28, 36, z) * sstep(60, 48, z) * .9
    beard = np.clip(b + side_b, 0, 1)
    # moustache: from under the nose out past the corners of the mouth
    m = np.exp(-((ax - 16) / 17.5) ** 4) * sstep(234, 238, y) * sstep(259, 253, y + .28 * np.maximum(ax - 9, 0) + 1.2 * wob) * sstep(80, 100, z)
    m = np.maximum(m, np.exp(-((ax - 30) / 6.8) ** 2 - ((y - 232.0) / 8.5) ** 2) * (z > 80) * sstep(26.5, 29.5, ax + 1.2 * np.maximum(y - 233, 0))) * (1 - np.clip(s.grp('full_lips', .8) * 2, 0, 1)) * (1 - np.clip(s.grp('nose_region', .8) * 1.3 * (y > 255), 0, 1)); m *= 1 - .25 * np.exp(-(x / 2.2) ** 2)
    dry = 1 - np.clip(blur((s.grp('mouth_sock', .3) + s.grp('inner_upper_lip', .3) + s.grp('inner_lower_lip', .3)).astype(np.float32), .8, s.md) * 4, 0, 1); beard = beard * dry; m = m * dry          # nothing grows inside the mouth
    return dict(wreath=wreath.astype(np.float32) * s.m, beard=beard.astype(np.float32) * s.m, tash=np.clip(m, 0, 1).astype(np.float32) * s.m)

def border(s):
    """the red of the lips, with a real edge that wavers a little"""
    a = s.grp('full_lips', .45) + .13 * noise(s.P, s.m, 2.6, 121, 2) + .07 * noise(s.P, s.m, .9, 122, 2); return (sstep(.34, .62, a) * (s.grp('full_lips', 1.5) > .02) * (1 - within(s))).astype(np.float32)
def within(s):
    """the patch of the sheet that paints the inside of the lower lip: no edge of the red runs through it, or its ragged rim shows as dark drips when he opens his mouth"""
    return ((s.u > .855) & (s.v > .885)).astype(np.float32)
def colour(s, o, Z, seed=9, log=print):
    R, m, md = s.R, s.m, s.md; N = lambda mm, sd, oc=3: noise(s.Q, m, mm, sd, oc); B = lambda *a, **k: s.both(s.bump, *a, **k); rng = np.random.default_rng(seed); t0 = time.time()
    y = s.Pf[..., 1]; lips, ears, nose, lids = o['lips'], o['ears'], o['nose'], o['lids']
    # blood
    h = np.full((R, R), .36, np.float32); h += .24 * B(.590, .5450, .050, .040, rot=.2, l=1.1, r=.95) + .30 * s.bump(.5, .552, .030, .030) + .24 * B(.530, .540, .014, .016) + ears * (.17 + .16 * np.clip(-o['ear_h'] / 1.6, 0, 1) - .13 * np.clip(o['ear_h'] / 1.3, 0, 1) + .10 * N(7, 89)) + .13 * B(.5, .400, .035, .030, l=.5, r=.5)
    h -= .12 * s.bump(.5, .74, .12, .05); h += .17 * o['bare'] * (1 + .7 * N(2.6, 133, 2)) + .10 * lids + .18 * B(.553, .604, .020, .010) + .10 * o['neck'] + .16 * s.bump(.5, .22, .12, .06)
    h += .050 * N(18, 81) + .045 * N(5, 82) + .085 * N(1.9, 83, 2) + .075 * N(.75, 84, 2)
    # broken little veins on cheek and nose
    v1 = np.abs(N(3.2, 85, 3)); v2 = np.abs(N(2.1, 86, 3)); vein = np.exp(-(v1 / .035) ** 2) * sstep(-.1, .7, N(9, 87)) + .7 * np.exp(-(v2 / .035) ** 2) * sstep(.1, .8, N(7, 88)); h += .30 * vein * np.clip(B(.585, .540, .040, .030) + B(.532, .545, .018, .020), 0, 1)
    # tan and spots
    me = np.full((R, R), .41, np.float32); me += .15 * s.bump(.5, .70, .14, .06) + .10 * s.bump(.5, .56, .03, .05) + .10 * B(.60, .56, .06, .05) + .10 * o['neck'] + .02 * o['ears'] + .09 * lids + .05 * o['bare']
    me += .055 * N(22, 91) + .045 * N(6, 92) + .070 * N(2.4, 93, 2) + .055 * N(.8, 94, 2)
    f = N(3.4, 95, 2); me += .36 * sstep(.62, 1.05, f) * np.clip(s.bump(.5, .75, .20, .09) + .55 * B(.62, .60, .06, .06), 0, 1)                     # freckled forehead
    for (u, v, r, a) in [(.443, .752, .0052, .75), (.571, .733, .0036, .60), (.612, .701, .0060, .55), (.392, .706, .0044, .65), (.528, .781, .0068, .45), (.468, .801, .0050, .55), (.355, .645, .0058, .5), (.648, .588, .0048, .6), (.352, .560, .0040, .45), (.560, .828, .0075, .5), (.425, .835, .0062, .5)]:
        d = np.sqrt((s.u - u) ** 2 + ((s.v - v) * 1.1) ** 2) / r + .28 * N(1.6, int(u * 1e4), 3); me += a * sstep(1.12, .72, d) * (.75 + .25 * N(.9, 96, 2))
    mole = np.exp(-(((s.u - .6315) / .0021) ** 2 + ((s.v - .5205) / .0021) ** 2) ** 2); me += 1.5 * mole; o['mole'] = mole
    # creases hold blood and shade, pores hold dirt
    cr = np.clip(o['col'], 0, 1.2); h += .13 * cr; me += .07 * cr; me += .26 * o['pore'] * (.4 + .6 * o['wide']); h += .10 * o['pore']
    # lips: thin skin, much blood, a little brown
    part = np.exp(-((y - (233.6 - .0008 * s.Pf[..., 0] ** 2)) / 1.5) ** 2) * lips; lips = o['red']; roll = np.clip(blur(lips, 1.1, md) - lips, 0, 1) * (y < 233); h -= .16 * roll; me -= .14 * roll; h = h * (1 - lips) + lips * (.62 + .30 * part + .13 * N(2.4, 97, 2) + .08 * N(.9, 101, 2) + .09 * o['lipc']); me = me * (1 - .5 * lips) + lips * (.33 + .20 * part + .06 * N(3.1, 102, 2) + .05 * o['lipc'])
    rim = np.exp(-(o['edge'] / 1.15) ** 4) * m; h = h * (1 - .8 * rim) + .8 * rim * .74; me = me * (1 - .85 * rim) + .85 * rim * .13; ho = np.clip(1.5 * blur(o['hole'], 1.5, md), 0, 1); h += .5 * ho; me += 1.5 * ho + .5 * o['hole']
    h = h + .55 * o['sock']; h = np.clip(h, .05, 2.4); me = np.clip(me, .04, 3.2)
    base = np.array([.815, .690, .600], np.float32); c = base * np.exp(-(me[..., None] * MEL + h[..., None] * HEM)); c *= 1 - (.46 * ears * np.clip(-o['ear_h'] / 2.6, 0, 1))[..., None] * np.array([.8, 1, 1.05], np.float32)      # hollows of the ear
    c *= 1 + lips[..., None] * np.array([-.10, -.085, .12], np.float32)                # rose, not orange
    # the shadow of shaved hair under the skin, and shaved ends as dots: grey ones pale, dark ones dark
    nk = sstep(.47, .38, s.v); be = np.clip(Z['beard'] * (1 - nk) + blur(Z['beard'], 8.0, md) * nk + .8 * Z['tash'], 0, 1); wr = Z['wreath']; c *= 1 - be[..., None] * np.array([.150, .118, .090], np.float32) * (.90 + .08 * N(7, 98)[..., None]); c *= 1 - wr[..., None] * np.array([.34, .32, .29], np.float32)
    k_ = .20 * o['bare'][..., None]; c = c * (1 - k_) + blur(c, 2.6, md) * k_ * np.array([1.02, .975, .985], np.float32) * (1 + .05 * N(1.1, 131, 2)[..., None])
    q_ = blur(c, 6.0, md); f_ = blur(c, .9, md); c = c + (q_ - f_) * (.55 * blur(np.clip(Z['beard'], 0, 1), 2.5, md) * (1 - np.clip(lips * 1.5, 0, 1)))[..., None]          # under the stubble the skin is even: grain, not clouds
    dots = _scatter(np.clip(be * .85 + wr * .8, 0, 1).astype(np.float64), .62 / md, 501, R); n = len(dots); r = np.random.default_rng(501); dk = np.zeros((R, R)); lt = np.zeros((R, R)); d0 = np.zeros((R, R)); one = np.ones((R, R)); k = r.random(n) < .42
    _pores(d0, dk, dots[k], r.lognormal(np.log(.15), .22, k.sum()), np.full(k.sum(), .06), 1.2, s.dy.astype(np.float64), -s.dx.astype(np.float64), s.scale.astype(np.float64), R); _pores(d0, lt, dots[~k], r.lognormal(np.log(.13), .22, (~k).sum()), np.full((~k).sum(), .06), 1.2, s.dy.astype(np.float64), -s.dx.astype(np.float64), s.scale.astype(np.float64), R)
    c *= 1 - .62 * dk[..., None].astype(np.float32); c += .085 * lt[..., None].astype(np.float32); c = np.clip(c, .004, .9)
    # oil and roughness
    oil = np.clip(.9 * s.bump(.5, .70, .10, .06) + 1.0 * s.bump(.5, .57, .025, .07) + .55 * B(.565, .555, .03, .03) + .85 * s.bump(.5, .80, .20, .09) + .35 * s.bump(.5, .40, .04, .03), 0, 1)
    ro = .545 - .150 * oil - .05 * ears - .13 * lips - .03 * lids + .03 * o['neck'] + .030 * N(6, 99) + .035 * N(1.4, 100, 2); ro += .06 * np.clip(o['pore'], 0, 1); ro = ro * (1 - rim) + .24 * rim - .05 * lips; ro = np.clip(ro, .22, .80)
    hh = o['wr'] + o['fine']; low = blur(hh, .9, md); cav = np.clip(1 + (hh - low) * 3.2, 0, 1); cav *= 1 - .30 * np.clip(o['col'], 0, 1); cav = np.clip(cav * (1 - .35 * o['pore']), .15, 1); sp = np.clip(.52 + .07 * N(3, 111) + .16 * oil, 0, 1); wet = np.clip(.50 * lips + .55 * oil + rim, 0, 1); cav = cav * (1 - .8 * o['hole'])
    log('colour', round(time.time() - t0, 1)); return c.astype(np.float32), np.stack([ro, cav, wet, sp], 2).astype(np.float32)

def srgb(c): return np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-8) ** (1 / 2.4) - .055)
def slopes(s, h):
    """how steep the skin is, along the sheet's right and up, in mm per mm."""
    H = mesh.fill(h, s.m); gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) / 2; gy = -(np.roll(H, -1, 0) - np.roll(H, 1, 0)) / 2
    lu = np.maximum(np.linalg.norm(s.du, axis=2), s.md * .4); lv = np.maximum(np.linalg.norm(s.dv, axis=2), s.md * .4); return np.stack([-gx / lu, -gy / lv], 2)
