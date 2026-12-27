"""The stuff the clothes are made of, painted by code: small seamless tiles seen from close by (wool nap, leather-cloth, twill, knitting)
and one large sheet a garment with its seams, stitches, wear, dust and hairs, in the layout of the flat pattern.
usage: paint.py [tiles] [jacket] [trousers] ; writes work/tiles/*.png, work/sheets/*.png"""
import numpy as np, cv2, os, sys
from body import WORK
TD, SD = os.path.join(WORK, 'tiles'), os.path.join(WORK, 'sheets'); os.makedirs(TD, exist_ok=True); os.makedirs(SD, exist_ok=True)
sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); lerp = lambda a, b, t: a + (b - a) * t
def blur(a, s):
    """blur that runs on over the edges of a tile"""
    if s <= 0: return a
    k = int(s * 3.5) + 2; k = min(k, a.shape[0]); p = np.pad(a, [(k, k), (k, k)] + [(0, 0)] * (a.ndim - 2), 'wrap'); return cv2.GaussianBlur(p.astype(np.float32), (0, 0), s)[k:-k, k:-k]
def noise(S, s, rng, wrap=True):
    a = rng.standard_normal((S, S)).astype(np.float32); a = blur(a, s) if wrap else cv2.GaussianBlur(a, (0, 0), s); return a / a.std()
def cloud(S, s0, rng, octaves=5, fall=.55):
    a = 0; w = 1
    for i in range(octaves):
        q = max(int(S / s0 * 2 ** i * 1.0), 2); g = rng.standard_normal((min(q, S), min(q, S))).astype(np.float32); g = np.pad(g, 2, 'wrap'); k = (S / (g.shape[0] - 4)); g = cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC); o = int(round(2 * k)); a = a + w * g[o:o + S, o:o + S]; w *= fall
    return a / a.std()
def fibres(S, n, length, width, rng, curl=.5, angle=None, spread=np.pi, tone=None, over='max'):
    """n curved hairs laid on a tile: (height left on top, which tone lies on top)"""
    P = 6; H = np.zeros((S, S), np.float32); C = np.zeros((S, S), np.float32) + (0 if tone is None else tone.mean()); sh = 4; o = 1 << sh; big = np.zeros((S * 3 // 2, S * 3 // 2), np.float32)
    x, y = rng.random(n) * S, rng.random(n) * S; a = rng.random(n) * 2 * np.pi if angle is None else angle + rng.normal(0, spread, n); L = length * np.exp(rng.normal(0, .35, n)); k = rng.normal(0, curl, (n, 7)); st = np.arange(8)[None] / 7; an = a[:, None] + np.cumsum(np.concatenate([np.zeros((n, 1)), k], 1), 1); px = x[:, None] + np.concatenate([np.zeros((n, 1)), np.cumsum(np.cos(an[:, :-1]), 1)], 1) * (L / 7)[:, None]; py = y[:, None] + np.concatenate([np.zeros((n, 1)), np.cumsum(np.sin(an[:, :-1]), 1)], 1) * (L / 7)[:, None]; pts = np.stack([px, py], -1); z = rng.random(n) if tone is None else None; order = np.arange(n); t = np.linspace(.15, 1, n) if tone is None else tone
    for dx in (-S, 0, S):
        for dy in (-S, 0, S):
            q = pts + [dx, dy]; ok = ((q > -4).all(-1).any(1)) & ((q < S + 4).all(-1).any(1))
            if dx or dy: pass
            for i in np.where(ok)[0]: yield_(H, C, q[i], width, t[i], o, sh, i / n)
    return H, C
def yield_(H, C, q, w, t, o, sh, z): p = np.round(q * o).astype(np.int32).reshape(-1, 1, 2); cv2.polylines(C, [p], False, float(t), max(int(round(w)), 1), cv2.LINE_AA, sh); cv2.polylines(H, [p], False, float(z), max(int(round(w)), 1), cv2.LINE_AA, sh)
def slope(h, k):
    """height (in texels) -> slopes"""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * .5; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * .5; return np.stack([gx, gy], -1) * k
def save(name, *ch, d=TD): a = np.stack([np.clip(np.round(c * 255), 0, 255).astype(np.uint8) for c in ch], -1); a = a[..., 0] if a.shape[-1] == 1 else a; cv2.imwrite(os.path.join(d, name + '.png'), a[..., [2, 1, 0, 3]] if a.ndim > 2 and a.shape[-1] == 4 else (a[..., ::-1] if a.ndim > 2 else a)); print(name, a.shape, os.path.getsize(os.path.join(d, name + '.png')) // 1000, 'kB', flush=True)

def felt(S=1024, seed=3):
    """heavy milled wool, 8 cm a tile: clots of matted fibre, single hairs lying over them, a few pale ones"""
    r = np.random.default_rng(seed); down = np.pi / 2; pale = lambda n, part, lo, hi, sp: np.where(r.random(n) < part, r.uniform(lo, hi, n), np.exp(r.normal(-.10, sp, n)))
    n1 = 24000; H1, C1 = fibres(S, n1, 60, 1, r, .50, down, .95, tone=pale(n1, .030, 1.8, 3.6, .42)); n2 = 5200; H2, C2 = fibres(S, n2, 110, 3, r, .42, down, .75, tone=np.exp(r.normal(-.05, .34, n2))); n3 = 1300; H3, C3 = fibres(S, n3, 170, 6, r, .34, down, .60, tone=np.exp(r.normal(0, .30, n3)))
    y, x = np.mgrid[0:S, 0:S].astype(np.float32); wob = noise(S, 20, r) * 2.2 + noise(S, 6, r) * 1.2; rib = np.cos(2 * np.pi * (x * 23 + y * 23 + wob * 23) / S); bare = sm(.40 + .12 * noise(S, 70, r))                                    # a 2/2 twill, worn bare in places
    clot = np.tanh((noise(S, 11, r) * .4 + noise(S, 22, r) * .25 + noise(S, 5.5, r) * .55) * .8); lock = blur(H3, 2.) - .5 + .8 * (blur(H2, 1.2) - .5); h = clot * .9 + blur(H1, .7) * 2.6 + lock * 1.5 + rib * (1.5 + 1.6 * bare) + noise(S, 1.3, r) * .5 + noise(S, 6, r) * .8
    # the nap: tufts of matted fibre three to eight millimetres long, what one sees of heavy wool from a step away
    n4 = 2600; H4, C4 = fibres(S, n4, 62, 15, r, .8, down, 1.15, tone=np.exp(r.normal(0, .30, n4))); tuft = blur(H4, 4.5); tuft = (tuft - tuft.mean()) / tuft.std(); dog = noise(S, 11, r) - .75 * noise(S, 19, r); dog = dog / dog.std(); nap = .75 * tuft + .55 * dog; h = h + nap * .8
    c = .66 * C1 / C1.mean() + .24 * blur(C2, .8) / C2.mean() + .10 * blur(C3, 1.5) / C3.mean(); c = c * (1 + rib * (.10 + .13 * bare)) * np.exp(.20 * noise(S, 6, r) + .07 * noise(S, 11, r)); hole = sm((blur(h, 3) - h) / 3.0); tip = sm((h - blur(h, 5)) / 4.); c = c * (1 + .30 * tip) * np.exp(.02 * nap + .05 * np.log(np.maximum(blur(C4, 2.5) / C4.mean(), .3))); return h, c * (1 - .16 * hole), sm(.5 + clot * .5)
def leathercloth(S=1024, seed=5):
    """black coated cloth, 7 cm a tile: pressed pebbled grain with fine cracks"""
    r = np.random.default_rng(seed); n = 4200; p = r.random((n, 2)) * S
    from scipy.spatial import cKDTree
    for _ in range(3):   # even the pebbles out a little
        t = cKDTree(p, boxsize=S); d, k = t.query(p, k=5); v = p[:, None] - p[k[:, 1:]]; v -= S * np.round(v / S); p = (p + (v / np.maximum((v ** 2).sum(-1, keepdims=True), 4)).sum(1) * 18) % S
    yx = np.stack(np.meshgrid(np.arange(S), np.arange(S)), -1).reshape(-1, 2) + np.stack([noise(S, 9, r), noise(S, 9, r)], -1).reshape(-1, 2) * 2.2; d, k = cKDTree(p, boxsize=S).query(yx % S, k=3); d = d.astype(np.float32); g = (d[:, 1] - d[:, 0]).reshape(S, S); g2 = (d[:, 2] - d[:, 0]).reshape(S, S); size = r.normal(0, 1, n)[k[:, 0]].reshape(S, S); h = np.minimum(g / 5.5, 1) ** .6 * 1.6 + .25 * sm(g2 / 14) + size * .16 + noise(S, 30, r) * .5 + noise(S, 1.2, r) * .05; return blur(h, .8), 1 - .5 * np.exp(-(g / 1.8) ** 2), np.zeros((S, S)) + .5
def twill(S=1024, seed=7, pitch=25.):
    """heavy cotton drill, brushed: 7 cm a tile, slanting ribs broken by the crossing threads"""
    r = np.random.default_rng(seed); y, x = np.mgrid[0:S, 0:S].astype(np.float32); wob = noise(S, 26, r) * 1.6 + noise(S, 7, r) * .7; nx = round(S / pitch / 1.0); ph = 2 * np.pi * (x * nx / S + y * nx / S * .5 * 2 / 2 + wob * nx / S); rib = np.cos(ph); ny = nx * 2; cr = np.cos(2 * np.pi * (y * ny / S + noise(S, 14, r) * .10)); th = r.normal(0, 1, nx * 4); k = np.floor((x * nx / S + y * nx / S + wob * nx / S)).astype(int) % nx; tone = th[k] * .035 + blur(noise(S, 2, r), .5) * .12 + noise(S, 5, r) * .16 + noise(S, 9, r) * .10; H, C = fibres(S, 5000, 40, 1, r, .7, tone=np.exp(r.normal(0, .35, 5000))); h = rib * 3.0 + cr * .55 * (rib > -.2) + noise(S, 1.5, r) * .4 + noise(S, 6, r) * .35 + blur(H, .6) * .7; c = np.exp(tone) + rib * .15 + .18 * (blur(C, .6) / C.mean() - 1); return h, c, np.zeros((S, S)) + .5
def knit(S=1024, seed=9, wales=26, rows=34):
    """plain knitting, 9 cm a tile: columns of V's, yarn with loose hairs"""
    r = np.random.default_rng(seed); y, x = np.mgrid[0:S, 0:S].astype(np.float32); u = x * wales / S + noise(S, 40, r) * .06; v = y * rows / S + noise(S, 40, r) * .08; fu = u - np.floor(u); side = np.where(fu < .5, 1., -1.); q = np.abs(fu - .5) * 2; vv = v + q * .85; fv = vv - np.floor(vv); a = (fv - .5) * 2; prof = np.sqrt(np.clip(1 - (a / .98) ** 2, 0, 1)) * np.sqrt(np.clip(1 - ((q - .5) / .56) ** 2, 0, 1)); tw = np.cos(2 * np.pi * (fv * 1.0 + side * q * 2.2 + 0)) * .10; kk = (np.floor(vv).astype(int) * 7 + np.floor(u).astype(int) * 13) % 997; tone = np.exp(r.normal(0, .10, 997))[kk]; H, C = fibres(S, 9000, 60, 1, r, .8, tone=np.exp(r.normal(0, .4, 9000))); h = prof * 7 * (1 + tw) + blur(H, .7) * 1.6 + noise(S, 1.5, r) * .4; return h, tone * (.45 + .75 * prof) * (.75 + .25 * C / C.mean()), prof
def tiles():
    for name, f, k in (('wool', felt, .42), ('yoke', leathercloth, .5), ('drill', twill, .55), ('knit', knit, .5)):
        h, c, extra = f(); s = np.clip(slope(h, k), -.98, .98); hh = (h - h.min()) / (h.max() - h.min()); save(name, s[..., 0] * .5 + .5, s[..., 1] * .5 + .5, np.clip(c * .33, 0, 1), hh)

class Sheet:
    """a garment's flat pieces on one sheet; distances to its lines in millimetres"""
    def __init__(s, g, S=2048, names=None):
        import cook; s.g = g; s.S = S; s.off, s.side = cook.atlas(g); s.mm = s.side / S * 1000; s.names = list(g.names); s.id = np.full((S, S), -1, np.int32); s.uv = np.zeros((S, S, 2), np.float32); yy, xx = np.mgrid[0:S, 0:S]; P = np.stack([xx + .5, yy + .5], -1) / S * s.side
        for i, n in enumerate(s.names):
            m = np.zeros((S, S), np.uint8); t = g.flat[g.tri[g.piece == i]] + s.off[i]; q = np.round(t / s.side * S * 16 - 8).astype(np.int32)
            for a in q: cv2.fillConvexPoly(m, a, 1, 8, 4)
            m = cv2.dilate(m, np.ones((13, 13), np.uint8)) > 0; m &= s.id < 0; s.id[m] = i; s.uv[m] = (P - s.off[i])[m]
    def on(s, *n): return np.isin(s.id, [s.names.index(x) for x in n])
    def line(s, piece, pts, reach=45.):
        """(distance, place along the line) in mm, only within reach on that piece"""
        from scipy.spatial import cKDTree
        p = np.asarray(pts, float) * 1000; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.arange(0, d[-1], .35); q = np.stack([np.interp(t, d, p[:, k]) for k in (0, 1)], 1); D = np.full((s.S, s.S), 999., np.float32); A = np.zeros((s.S, s.S), np.float32); m = s.on(piece); x = s.uv[m] * 1000; lo, hi = p.min(0) - reach, p.max(0) + reach; k = ((x > lo) & (x < hi)).all(1); r = np.zeros(len(x), np.float32) + 999; a = np.zeros(len(x), np.float32); e, i = cKDTree(q).query(x[k], distance_upper_bound=reach); i = np.minimum(i, len(t) - 1); r[k] = np.minimum(e, 999); a[k] = t[i]; D[m] = r; A[m] = a; return D, A
    def edge(s, piece, name): return s.line(piece, s.g.flat[s.g.g.bound[piece, name]])
def wave(a, step, rng, n=4096):
    """irregular waves along a line: one bump every step mm or so"""
    k = rng.standard_normal(n); k = np.convolve(np.r_[k[-3:], k, k[:3]], [.25, .5, .25], 'same')[3:-3]; k /= k.std(); x = a / step; i = np.floor(x).astype(int); f = x - i; f = f * f * (3 - 2 * f); return k[i % n] * (1 - f) + k[(i + 1) % n] * f
def fluff(S, mm, rng, where, thick, much=1.):
    """what wool catches in years: mostly specks one hardly sees, now and then a thread or a hair; every size and strength once, heaped where it rubs"""
    out = np.zeros((S, S), np.float32); p = np.clip(where * thick, 0, None).ravel(); p = p / p.sum(); o = 16
    for i in range(int(330 * much)):
        L = float(np.clip(.7 * rng.pareto(1.35) + .5, .5, 19)); q = rng.choice(len(p), p=p) if i % 3 else rng.choice(np.flatnonzero(where.ravel())); y, x = divmod(int(q), S); n = max(int(L / 1.6) + 2, 2); a = rng.uniform(0, 2 * np.pi); bend = rng.normal(0, rng.choice([.3, .6, 1.0]), n).cumsum() * .5; st = L / mm / n; X = x + np.cumsum(np.cos(a + bend)) * st; Y = y + np.cumsum(np.sin(a + bend)) * st
        m = np.zeros((S, S), np.uint8) if L > 12 else None; pts = np.round(np.stack([X, Y], 1) * o).astype(np.int32).reshape(-1, 1, 2); x0, y0 = int(X.min()) - 3, int(Y.min()) - 3; w, h = int(X.max()) - x0 + 4, int(Y.max()) - y0 + 4
        if x0 < 0 or y0 < 0 or x0 + w > S or y0 + h > S: continue
        c = np.zeros((h * 4, w * 4), np.uint8); cv2.polylines(c, [np.round((np.stack([X - x0, Y - y0], 1) * 4) * o).astype(np.int32).reshape(-1, 1, 2)], False, 255, max(1, int(round(rng.uniform(.10, .45) / mm * 4))), cv2.LINE_AA, 4); c = cv2.resize(c, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 * float(np.clip(rng.lognormal(-1.0, .85), .06, 1.5)) * (1. if L < 6 else .62); out[y0:y0 + h, x0:x0 + w] = np.maximum(out[y0:y0 + h, x0:x0 + w], c)
    return out * where
def slopes_of(h, mm):
    gx = cv2.Sobel(h, cv2.CV_32F, 1, 0, ksize=3, scale=1 / 8) / mm; gy = cv2.Sobel(h, cv2.CV_32F, 0, 1, ksize=3, scale=1 / 8) / mm; return gx, gy
def hairs(S, n, mmlen, mm, rng, mask, thick=1, curl=.35, ang=None, spread=0., wob=None):
    a = np.zeros((S, S), np.float32); ok = np.argwhere(mask); p = ok[rng.integers(0, len(ok), n)][:, ::-1].astype(float); an = rng.random(n) * 6.283 if ang is None else ang + rng.normal(0, spread, n) + np.pi * (rng.random(n) < .5); L = mmlen / mm * np.exp(rng.normal(0, .5, n)); dr = rng.normal(0, curl, n)
    for i in range(n): k = 9; t = an[i] + np.cumsum(np.r_[0, dr[i] + rng.normal(0, curl * .4 if wob is None else wob, k)]); q = p[i] + np.concatenate([[[0, 0]], np.cumsum(np.stack([np.cos(t[:-1]), np.sin(t[:-1])], 1) * L[i] / k, 0)]); c = np.zeros_like(a) if False else a; cv2.polylines(c, [np.round(q * 16).astype(np.int32).reshape(-1, 1, 2)], False, float(rng.uniform(.35, 1)), thick, cv2.LINE_AA, 4)
    return a * mask
def creases(S, mm, rng, prob, n, long_, ang, spread, wide=1.3, curl=.05):
    """little creases that years have left in drill: short lines, some deep, most hardly there, each with a soft rise on both sides ; prob: where, ang: which way they run (picture angle)"""
    q = np.where(prob.ravel() > 0)[0]; p_ = prob.ravel()[q]; q = q[np.searchsorted(np.cumsum(p_) / p_.sum(), rng.random(n))]; a = np.zeros((S, S), np.float32); L = long_ / mm * np.exp(rng.normal(0, .45, n)); an = ang.ravel()[q] + rng.normal(0, spread, n); dr = rng.normal(0, curl, n); k = 10
    for i in range(n): t = an[i] + np.cumsum(np.r_[0, dr[i] + rng.normal(0, curl * .6, k)]); st = np.concatenate([[[0, 0]], np.cumsum(np.stack([np.cos(t[:-1]), np.sin(t[:-1])], 1) * L[i] / k, 0)]); P = np.array([q[i] % S, q[i] // S], float) + st - st[k // 2]; one = float(rng.uniform(.25, 1) ** 1.5); \
        [cv2.line(a, tuple(int(z) for z in np.round(P[j] * 16)), tuple(int(z) for z in np.round(P[j + 1] * 16)), one * float(np.sin(np.pi * (j + .7) / (k + .4))), 1, cv2.LINE_AA, 4) for j in range(k)]
    f = lambda w: cv2.GaussianBlur(a, (0, 0), w / mm) * w / mm * 2.5; return f(wide) - .55 * f(wide * 2.6)
def jacket(S=2048, seed=11):
    import garment
    g = garment.Jacket(.0125); s = Sheet(garment_patched(g), S); r = np.random.default_rng(seed); mm = s.mm; h = np.zeros((S, S), np.float32); dark = np.zeros((S, S), np.float32); wear = np.zeros((S, S), np.float32); thr = np.zeros((S, S), np.float32); thr2 = np.zeros((S, S), np.float32); u, v = s.uv[..., 0], s.uv[..., 1]; ex = lambda d, w: np.exp(-(d / w) ** 2); n1 = cv2.GaussianBlur(r.standard_normal((S, S)).astype(np.float32), (0, 0), 6 / mm); n1 /= n1.std(); n2 = cv2.GaussianBlur(r.standard_normal((S, S)).astype(np.float32), (0, 0), 2.2 / mm); n2 /= n2.std()
    fr = ['frontL', 'frontR']; sl = ['sleeveL', 'sleeveR']; yoke = (s.on('back') & (v > g.YOKE_B)) | (s.on(*fr) & (v > g.YOKE_F))
    def seam(p, e, w=9., side=1., puck=.35, step=17., deep=1.3):
        nonlocal h, dark, wear; d, a = s.edge(p, e); deep = deep * np.clip(1 + .35 * wave(a, 26, r), .3, 1.7); h += -deep * ex(d, 1.5) + side * .75 * sm((w - d) / 3.5) + 3.0 * puck * wave(a, step, r) * np.clip(.7 + .5 * wave(a, 5 * step, r), .1, 1.8) * np.exp(-d / 14) * sm(d / 2); dark = np.maximum(dark, .85 * ex(d, 1.3)); dark = np.maximum(dark, .16 * np.exp(-d / 6)); wear = np.maximum(wear, .26 * ex(d - 4.5, 3.) * (side > .5) * np.clip(1 + 1.1 * wave(a, step, r), .1, 2.2) * (1 + .5 * n1))
    def stitched(p, e, at=6., puck=.28, step=11., pillow=.55, deep=.75, worn=.55):
        nonlocal h, dark, wear, thr2; d, a = s.edge(p, e) if isinstance(e, str) else e; w = at * (1 + .08 * r.uniform(-1, 1)) + .95 * wave(a, 44, r) + .40 * wave(a, 10, r); h += -deep * ex(d - w, 1.35) + pillow * np.sin(np.pi * np.clip(d / w, 0, 1)) + 2.6 * puck * wave(a, step, r) * np.clip(.7 + .5 * wave(a, 5 * step, r), .1, 1.8) * np.exp(-np.abs(d - w) / 10); st = np.clip(np.cos(2 * np.pi * a / 3.6) * 1.4 + .3, 0, 1); dark = np.maximum(dark, .55 * ex(d - w, 1.1) * (.95 - .6 * st)); thr2 = np.maximum(thr2, .8 * ex(d - w, .62) * st * np.clip(.75 + .4 * wave(a, 11, r), .1, 1.2)); h += .35 * ex(d - w, .7) * st; wear = np.maximum(wear, worn * np.exp(-d / 3.2) * np.clip(.75 + .75 * n1, 0, 2))
    for p in fr: seam(p, 'side', side=1); seam(p, 'sh', side=1); seam(p, 'arm', 11, .3, .3, 20); stitched(p, 'edge', worn=.7); stitched(p, 'hem', 25, .6, 21, .5, .6, .75)
    for q in 'LR': seam('back', 'side' + q, side=0); seam('back', 'sh' + q, side=0); seam('back', 'arm' + q, 11, .3, .3, 20); seam('sleeve' + q, 'capF', 12, 1.5, .75, 15, 1.5); seam('sleeve' + q, 'capB', 12, 1.5, .75, 15, 1.5); seam('sleeve' + q, 'underB', side=1); seam('sleeve' + q, 'underF', side=0); stitched('sleeve' + q, 'cuff', 27, .55, 19, .4, .6, .95)
    stitched('back', 'hem', 25, .6, 21, .5, .6, .75)
    for e in ('top', 'endL', 'endR'): stitched('collar', e, 6.5, worn=.85)
    for e in ('neckL', 'neckB', 'neckR'): seam('collar', e, 8, .5, .4, 13)
    # heavy wool turned over: every free edge is a roll a few millimetres thick, not the cut edge of a sheet
    roll = lambda d, R, T: -T * (1 - np.sqrt(np.clip(1 - (1 - np.clip(d / R, 0, 1)) ** 2, 0, 1)))
    for p, e in [(p, e) for p in fr for e in ('edge', 'hem')] + [('back', 'hem')] + [('sleeve' + q, 'cuff') for q in 'LR'] + [('collar', e) for e in ('top', 'endL', 'endR')]: d, a = s.edge(p, e); h += roll(np.maximum(d - .4 * np.abs(wave(a, 15, r)), 0), 4.2, 3.0)
    # the yoke's lower edge: a coated cloth laid on top and stitched twice
    for p, y in (('back', g.YOKE_B), ('frontL', g.YOKE_F), ('frontR', g.YOKE_F)):
        m = s.on(p); d = (v - y) * 1000 + 1.5 * wave(u * 1000, 75, r) + .45 * wave(u * 1000, 16, r); a = u * 1000; k = m & (np.abs(d) < 60); t = np.zeros_like(h); up = sm((d + .5) / 1.6); t += 1.15 * up; 
        for at in (3.6, 9.4): t += -.55 * ex(d - at, .95); st = np.clip(np.cos(2 * np.pi * (a + at * 3 + .8 * wave(a, 19, r)) / 4.2) * 2 + .7, 0, 1) * np.clip(.8 + .35 * wave(a, 9, r), .15, 1.2); t += .30 * ex(d - at, .6) * st; thr = np.where(k, np.maximum(thr, ex(d - at, .62) * st), thr)
        pk = wave(a, 13, r) * np.clip(.7 + .5 * wave(a, 70, r), .1, 1.8); t += .62 * pk * np.exp(-np.abs(d - 5) / 11) + .30 * wave(a, 31, r) * np.exp(-np.abs(d - 5) / 26); h += np.where(k, t, m * 1.15 * (d > 0)); dark = np.where(k, np.maximum(dark, .75 * np.exp(-np.abs(d + 1.2) / 1.7) * (d < 1.2) + .35 * ex(d - 3.6, 1.2) + .35 * ex(d - 9.4, 1.2)), dark)
    # pockets: seamed all round, a turned band at the mouth
    a_, b_, c_, d_ = g.POCKET
    for i, sg in ((0, 1), (1, -1)):
        p = f'pocket{i}'; m = s.on(p); x, y = u * sg, v; e = np.minimum(np.minimum(x - a_, b_ - x), y - c_) * 1000; al = (x + y) * 1000; stitched(p, (np.where(m, e, 999), np.where(m, al, 0)), 6., .4, 12, .7, .8, .6); t = (d_ - y) * 1000; stitched(p, (np.where(m, t, 999), np.where(m, x * 1000, 0)), 27., .5, 16, .6, .7, .95); h += np.where(m, roll(np.maximum(t, 0), 3.6, 2.6) + roll(np.maximum(e, 0), 3.0, 2.3), 0); m2 = s.on(('frontL', 'frontR')[i]); eo = np.maximum(np.maximum(a_ - x, x - b_), c_ - y) * 1000; k2 = m2 & (eo > 0) & (eo < 40) & (y < d_ + .004); fade = sm((d_ + .004 - y) / .010); dark = np.where(k2, np.maximum(dark, (.62 * np.exp(-eo / 2.2) + .20 * np.exp(-eo / 8)) * fade), dark); h += np.where(k2, (-1.0 * np.exp(-eo / 3.) + .9 * wave((x + y) * 1000, 19, r) * np.exp(-eo / 11)) * fade, 0)      # it lies on top: a shadow round it, and the cloth under it pulled
       
    # button holes: a cut worked round with thick thread
    for b in g.BUTTONS:
        far = r.uniform(24, 29); tilt = r.uniform(-.07, .07); wide = r.uniform(.55, 1.1); m = s.on('frontL'); x, y = (u - .002) * 1000, (v - b) * 1000 - tilt * (u * 1000); ax = np.clip(x, -5, far); wob = .35 * np.sin(x * .45 + 9 * tilt) + .25 * n2; d = np.hypot(x - ax, y + wob); k = m & (d < 10); st = .5 + .5 * np.sin(ax * 4.2 + .9 * n1 + 2 * np.sign(y)); open_ = wide * np.sqrt(np.clip((far - x) / 14, 0, 1)) + .25
        h += np.where(k, 1.25 * ex(d - 2.5, 1.35) * (.72 + .5 * st) - 1.7 * ex(np.maximum(d - open_, 0), .75), 0); dark = np.where(k, np.maximum(dark, .84 * ex(np.maximum(d - .55 * open_, 0), .5) + .45 * ex(d - 2.5, 1.4) * (1 - st)), dark); thr2 = np.where(k, np.maximum(thr2, ex(d - 2.6, 1.3) * (.5 + .5 * st)), thr2)
        r2 = np.hypot(x, y); h += np.where(m & (r2 < 46), -1.7 * np.exp(-(r2 / 17) ** 2) + .75 * np.cos(3 * np.arctan2(y, x) + 40 * tilt) * np.exp(-((r2 - 23) / 10) ** 2), 0); al_ = np.exp(-(y / (3.2 + .05 * np.abs(x))) ** 2) * np.exp(-((np.abs(x) - 26) / 17) ** 2); h += np.where(m & (np.abs(x) < 75) & (np.abs(y) < 40), 1.1 * al_ - .8 * np.exp(-((y - 7.5 * np.sign(tilt + .001)) / 4.) ** 2) * np.exp(-((np.abs(x) - 24) / 15) ** 2), 0)      # the cloth is drawn in where the button pulls
    # years of wear: rubbed elbows, sun on top, dust below, a few marks
    big = lambda sc: (lambda q: q / q.std())(cv2.resize(cv2.GaussianBlur(r.standard_normal((S // 8, S // 8)).astype(np.float32), (0, 0), sc / mm / 8), (S, S), interpolation=cv2.INTER_CUBIC)); c1, c2, c3 = big(60.), big(22.), big(9.); mott = .016 * c1 + .002 * c2 + .001 * c3
    for p in sl: m = s.on(p); sg = 1 if p == 'sleeveL' else -1; q = np.exp(-((v + .135) / .075) ** 2 - ((np.abs(u) - .085) / .07) ** 2) * m; wear = np.maximum(wear, .13 * q * np.clip(1 + .4 * c3, 0, 2)); h *= 1
    low = np.where(s.on('back', *fr), sm((.17 - v) / .17), np.where(s.on(*sl), sm((-.20 - v) / .2) * .8, np.where(s.on('pocket0', 'pocket1'), .45, 0))); dust = np.clip(low * (.55 + .4 * c2 + .3 * c3), 0, 1); on = s.id >= 0; cloth = on & ~yoke
    spots = np.zeros((S, S), np.float32)
    for _ in range(46): i, j = np.argwhere(cloth & (low > .15))[r.integers(0, (cloth & (low > .15)).sum())]; cv2.ellipse(spots, (int(j), int(i)), (int(r.uniform(1, 4.5) / mm * 1.3) + 1, int(r.uniform(1, 3.5) / mm) + 1), r.uniform(0, 180), 0, 360, float(r.uniform(.2, .6)), -1, cv2.LINE_AA)
    spots = cv2.GaussianBlur(spots, (0, 0), .8 / mm + .4); lint = fluff(S, mm, r, cloth, np.clip(-.35 + .8 * c1 + .7 * c2 + 1.1 * low, 0, 2.2), 3.2); fray = hairs(S, 90, 8, mm, r, cloth & (wear > .34), curl=.55) * (.5 + .5 * r.random((S, S)).astype(np.float32))      # it gathers in places ; hairs off a head, a dog, a jumper
    # colours: what is multiplied on the bare cloth, and what lies on top
    navy = np.array([.0212, .0272, .0388], np.float32); worn = np.array([.074, .075, .083], np.float32); dst = np.array([.105, .092, .072], np.float32); c = navy * np.exp(mott * 1.5)[..., None] * (1 + np.stack([.03 * c2, 0 * c2, -.03 * c2], -1))
    # what he carried: pale dust rubbed in under the yoke and over the shoulder blades, on the sleeves and one hip, never evenly; the sun has bleached the sleeve tops
    grit = np.clip(.85 + .08 * c3 + .05 * n1, 0, 1.5); back = s.on('back'); q_ = lambda x0, y0, a, b, t=0.: np.exp(-(((u - x0) * np.cos(t) + (v - y0) * np.sin(t)) / a) ** 2 - ((-(u - x0) * np.sin(t) + (v - y0) * np.cos(t)) / b) ** 2)
    carry = back * (.85 * q_(-.13, .44, .11, .09, .4) + .65 * q_(.12, .38, .09, .13, -.3) + .55 * q_(.05, .16, .16, .06, .2) + .45 * q_(-.16, .10, .07, .05)) + s.on(*sl) * (.55 * np.exp(-((v + .30) / .10) ** 2) + .35 * np.exp(-((v + .06) / .09) ** 2)) * np.clip(.4 + .8 * c2, 0, 1.4) + s.on(*fr) * (.40 * np.exp(-((v - .12) / .09) ** 2) + .35 * np.exp(-((v - .42) / .10) ** 2)) * np.clip(.3 + .8 * c1, 0, 1.4)
    carry = np.clip(carry * np.clip(.55 + .55 * c2 + .25 * c1, 0, 1.5) * grit, 0, 1); c = lerp(c, dst, (carry * .060)[..., None]); c = c * (1 + (s.on(*sl) * .16 * np.exp(-((v - .02) / .12) ** 2) * np.clip(.7 + .5 * c2, 0, 1.4)))[..., None]; wear = np.clip(wear * np.clip(.50 + .50 * c1 + .35 * c3, .06, 1.1), 0, 1); c = lerp(c, worn, (wear * .56)[..., None]); c = lerp(c, dst, (np.clip(dust * .040 + spots * .11, 0, 1))[..., None]); c = lerp(c, np.array([.21, .20, .19], np.float32), np.clip(lint, 0, 1)[..., None] * .70); c = lerp(c, np.array([.105, .108, .120], np.float32), (fray * .75)[..., None])
    for n_, ln, col_, much in ((26000, 3.2, (.040, .047, .062), .30), (30000, 3.0, (.0052, .0072, .0120), .50), (9000, 3.6, (.020, .036, .078), .34), (260, 2.0, (.060, .042, .032), .22), (160, 2.6, (.090, .092, .095), .20)): c = lerp(c, np.array(col_, np.float32), (hairs(S, n_, ln, mm, r, cloth, curl=.20, ang=np.pi / 2, spread=.8) * much * .62 * np.clip(.85 + .10 * c3 + .10 * c2, .1, 1.7))[..., None])      # reclaimed wool: single fibres, most lying down the cloth, some of other colours
    c = lerp(c, np.array([.046, .050, .062], np.float32), (thr2 * .66)[..., None]); c *= (1 - .55 * dark)[..., None]
    # threads that have come loose at cuff, pocket, buttonhole and hem, and a few splashes nobody bothered to brush off
    loose = np.zeros((S, S), np.float32); ends = cloth & (wear > .30); q = np.argwhere(ends)
    for _ in range(26):
        i, j = q[r.integers(0, len(q))]; L = r.uniform(9, 30) / mm; n = 14; t = r.uniform(0, 2 * np.pi) + np.cumsum(r.normal(0, .34, n)); X = j + np.cumsum(np.cos(t)) * L / n; Y = i + np.cumsum(np.sin(t)) * L / n; cv2.polylines(loose, [np.round(np.stack([X, Y], 1) * 16).astype(np.int32).reshape(-1, 1, 2)], False, float(r.uniform(.45, 1)), 1, cv2.LINE_AA, 4)
    loose *= cloth; h += .7 * cv2.GaussianBlur(loose, (0, 0), .45 / mm + .3); c = lerp(c, np.array([.066, .072, .090], np.float32), (np.clip(loose, 0, 1) * .75)[..., None]); splash = np.zeros((S, S), np.float32)
    for _ in range(5):
        i, j = np.argwhere(cloth & (low > .05))[r.integers(0, (cloth & (low > .05)).sum())]
        for _k in range(int(r.integers(4, 11))): cv2.ellipse(splash, (int(j + r.normal(0, 17) / mm), int(i + r.normal(0, 17) / mm)), (max(1, int(abs(r.normal(.3, .75)) / mm)), max(1, int(abs(r.normal(.3, .55)) / mm))), r.uniform(0, 180), 0, 360, float(r.uniform(.25, .9)), -1, cv2.LINE_AA)
    c = lerp(c, np.array([.20, .19, .17], np.float32), (cv2.GaussianBlur(splash, (0, 0), .35 / mm) * cloth * np.clip(.7 + .3 * n2, 0, 1) * .55)[..., None])
    # the yoke: black, scuffed grey at the shoulders, dust in the grain
    ys = np.maximum(hairs(S, 700, 22, mm, r, yoke, curl=.05) * .5, hairs(S, 160, 60, mm, r, yoke, curl=.04) * .35); rub = np.clip(.35 + .35 * c1 + .35 * c3, 0, 1) * yoke; cy = np.array([.0112, .0112, .0120], np.float32) * np.exp(.6 * mott)[..., None]; cy = lerp(cy, np.array([.060, .058, .055], np.float32), (.07 * rub + .06 * ys)[..., None]); cy *= (1 - .6 * dark)[..., None]; cy = lerp(cy, np.array([.020, .021, .026], np.float32), (thr * .8)[..., None]); c = np.where(yoke[..., None], cy, c)
    c4, c5, c6 = big(28.), big(13.), big(5.5); soft_ = lambda a, k: cv2.GaussianBlur(a, (0, 0), k / mm); ck = soft_(np.maximum(hairs(S, 260, 16, mm, r, yoke, curl=.10), hairs(S, 60, 46, mm, r, yoke, curl=.05) * .8), .45); cw = soft_(hairs(S, 70, 55, mm, r, cloth, curl=.05), 1.3); g_ = lambda a, b: np.exp(-((v - a) / b) ** 2).astype(np.float32); flat0 = np.zeros((S, S), np.float32); el = .52 * creases(S, mm, r, g_(-.135, .075) * s.on(*sl), 230, 34, flat0, .30, 1.1) + .20 * creases(S, mm, r, cloth.astype(np.float32), 420, 26, flat0, 1.5, 1.2, .08); c = np.where(yoke[..., None], lerp(c, np.array([.046, .044, .042], np.float32), (np.clip(ck * np.clip(.4 + .6 * c2, 0, 1.3), 0, 1) * .30)[..., None]), c); h += yoke * (.30 * c4 + .15 * c5 + .07 * c6 - .34 * ck * np.clip(.45 + .6 * c2, 0, 1.3)) + cloth * (.05 * c5 - .5 * cw * np.clip(.2 + c2, 0, 1) - 1.1 * el)      # leather-cloth goes dented and cracked, wool a little uneven
    gx, gy = slopes_of(h, mm); rough = np.where(yoke, np.clip(.44 + .12 * rub + .05 * c3 - .03 * c2 + .03 * c6, .28, .85), np.clip(wear, 0, 1)); save('jacket-c', *np.moveaxis(np.sqrt(np.clip(c / .25, 0, 1)), -1, 0), cv2.GaussianBlur(yoke.astype(np.float32), (0, 0), .8), d=SD); save('jacket-s', np.clip(gx, -1, 1) * .5 + .5, np.clip(gy, -1, 1) * .5 + .5, 1 - np.clip(dark, 0, 1), rough, d=SD); return h
def trousers(S=2048, seed=23):
    """heavy drill, once black-brown, washed and knelt in for years"""
    import trousers as tr, cook
    g = tr.Trousers(.0225); w = cook.Whole(g, g.h); w.g = g.g; s = Sheet(w, S); r = np.random.default_rng(seed); mm = s.mm; h = np.zeros((S, S), np.float32); dark = np.zeros((S, S), np.float32); thr = np.zeros((S, S), np.float32); wear = np.zeros((S, S), np.float32); u, v = s.uv[..., 0], s.uv[..., 1]; ex = lambda d, w: np.exp(-(d / w) ** 2); n1 = cv2.GaussianBlur(r.standard_normal((S, S)).astype(np.float32), (0, 0), 5 / mm); n1 /= n1.std()
    def fell(p, e, side, w1=1.6, w2=8.2, puck=.30):                 # a felled seam: a ridge, stitched twice, puckered between the rows
        nonlocal h, dark, wear, thr; d, a = s.edge(p, e); wv = wave(a, 9., r); h += -.7 * ex(d, .9) + (side * .42 * sm((w2 + 1.5 - d) / 1.8) if side else 0) + 1.9 * puck * wv * np.clip(.7 + .5 * wave(a, 60, r), .1, 1.8) * ex(d - 4.5, 6.) + .40 * wave(a, 26, r) * np.exp(-d / 16); dark = np.maximum(dark, .75 * ex(d, 1.)); wear = np.maximum(wear, (.36 if side else .10) * ex(d - 5., 3.6) * np.clip(.8 + .9 * wv + .5 * n1, 0, 2.2))
        if side:
            for at in (w1, w2): st = np.clip(np.cos(2 * np.pi * (a + .7 * wave(a, 17, r)) / 3.4) * 1.6 + .5, 0, 1); h += -.6 * ex(d - at, .9) + .5 * ex(d - at, .6) * st; dark = np.maximum(dark, .6 * ex(d - at, .9) * (1 - .65 * st)); thr = np.maximum(thr, ex(d - at, .62) * st * np.clip(.7 + .45 * wave(a, 12, r), .05, 1.2))
    for q in 'LR':
        fell('back' + q, 'out', 1); fell('front' + q, 'out', 0); fell('back' + q, 'in', 1); fell('front' + q, 'in', 0); fell('back' + q, 'crotch', 1); fell('front' + q, 'crotch', 0 if q == 'R' else 1)
        for p in ('front' + q, 'back' + q): d, a = s.edge(p, 'hem'); wv = wave(a, 12, r); h += .9 * sm((23 - d) / 2.5) - .8 * ex(d - 21, 1.1) + .45 * wv * ex(d - 13, 8); dark = np.maximum(dark, .45 * ex(d - 21, 1.)); wear = np.maximum(wear, .60 * np.exp(-d / 2.6) * np.clip(.8 + 1.1 * wv, 0, 2)); dark = np.maximum(dark, .5 * np.exp(-d / 26) * np.clip(.7 + .4 * n1, 0, 1.2))
    big = lambda sc: (lambda q: q / q.std())(cv2.resize(cv2.GaussianBlur(r.standard_normal((S // 8, S // 8)).astype(np.float32), (0, 0), sc / mm / 8), (S, S), interpolation=cv2.INTER_CUBIC)); c1, c2, c3 = big(55.), big(20.), big(8.); front = s.on('frontL', 'frontR'); cx = np.where(front, g.cf, g.cb) * np.where(s.on('frontL', 'backR'), 1, -1); x = u - cx
    knee = np.exp(-((v - g.KNEE - .01) / .085) ** 2 - (x / .075) ** 2) * front; thigh = np.exp(-((v - .60) / .16) ** 2 - (x / .085) ** 2) * front; seat = np.exp(-((v - .80) / .12) ** 2 - ((np.abs(u) - .12) / .09) ** 2) * ~front; wear = np.maximum(wear, np.clip((.55 * knee + .30 * thigh + .30 * seat) * (1 + .14 * c2 + .16 * c3), 0, 1)); dirt = np.clip((.55 * knee + .28 * thigh + .5 * sm((.16 - v) / .16)) * (.6 + .22 * c2 + .2 * c3), 0, 1)
    on = s.id >= 0; spots = np.zeros((S, S), np.float32); where = np.argwhere(on & (v < .85))
    # creases of years: across behind the knee and over the boot, fanning from the fork, and a crumple everywhere
    flat0 = np.zeros((S, S), np.float32); g_ = lambda a, b: np.exp(-((v - a) / b) ** 2).astype(np.float32); left = np.where(u > 0, 1., -1.); up_ = np.sign(np.nanmean(np.where(on, np.gradient(v, axis=0), np.nan)))
    cr = .85 * creases(S, mm, r, g_(.41, .07) * ~front * on, 150, 46, flat0, .22) + .50 * creases(S, mm, r, g_(.37, .10) * front * on, 90, 34, flat0, .5) + .75 * creases(S, mm, r, g_(.10, .07) * on, 190, 38, flat0, .25) + .80 * creases(S, mm, r, g_(.76, .10) * front * on, 150, 52, (up_ * .62 * left).astype(np.float32), .28) + .60 * creases(S, mm, r, g_(.72, .09) * ~front * on, 120, 46, (up_ * .45 * left).astype(np.float32), .35) + .34 * creases(S, mm, r, on.astype(np.float32), 1500, 20, flat0, 1.5, 1.0, .09); cr *= .60; h -= 1.6 * cr
    for _ in range(70): i, j = where[r.integers(0, len(where))]; cv2.ellipse(spots, (int(j), int(i)), (int(r.uniform(1, 6) / mm) + 1, int(r.uniform(1, 4) / mm) + 1), r.uniform(0, 180), 0, 360, float(r.uniform(.15, .55)), -1, cv2.LINE_AA)
    spots = cv2.GaussianBlur(spots, (0, 0), 1. / mm + .4); lint = fluff(S, mm, r, on.astype(np.float32), np.clip(-.2 + .8 * c1 + .4 * c2, 0, 2.2), .9)
    c = np.array([.0305, .0285, .0275], np.float32) * np.exp(.075 * c1 + .05 * c2 + .035 * c3)[..., None]; wear = np.clip(wear + .16 * np.clip(-cr, 0, 1), 0, 1); c = lerp(c, np.array([.074, .069, .064], np.float32), (wear * .55)[..., None]); c = lerp(c, np.array([.088, .074, .055], np.float32), (np.clip(dirt * .22, 0, 1))[..., None]); c = lerp(c, np.array([.012, .011, .010], np.float32), (spots * .5)[..., None]); c = lerp(c, np.array([.2, .2, .2], np.float32), (np.maximum(np.clip(lint, 0, 1) * .62, np.maximum(hairs(S, 1, 28, mm, r, on, curl=.06, wob=.16), hairs(S, 3, 8, mm, r, on, curl=.3, wob=.25)) * .18))[..., None])
    for n_, ln, col_, much in ((16000, 2.6, (.052, .049, .046), .26), (16000, 2.6, (.017, .016, .015), .34)): c = lerp(c, np.array(col_, np.float32), (hairs(S, n_, ln, mm, r, on, curl=.10, ang=np.pi / 2, spread=.35) * much)[..., None])
    c *= (1 - .55 * np.clip(dark, 0, 1))[..., None]; c = lerp(c, np.array([.066, .056, .044], np.float32), (np.clip(thr, 0, 1) * .55)[..., None])
    gx, gy = slopes_of(h, mm); save('trousers-c', *np.moveaxis(np.sqrt(np.clip(c / .25, 0, 1)), -1, 0), d=SD); save('trousers-s', np.clip(gx, -1, 1) * .5 + .5, np.clip(gy, -1, 1) * .5 + .5, 1 - np.clip(dark, 0, 1), np.clip(wear, 0, 1), d=SD)
def garment_patched(g):
    import cook; w = cook.Whole(g, g.h, [cook.Patch(g, 'frontL', 1, g.h), cook.Patch(g, 'frontR', -1, g.h)]); w.g = g.g; return w
if __name__ == '__main__':
    for w in sys.argv[1:] or ['tiles']: globals()[w]()
