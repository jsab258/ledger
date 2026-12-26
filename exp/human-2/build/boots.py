"""The docker's boots: black leather work boots built round his own feet, worn for years.
usage: boots.py [nolook]  -> work/boots.npz (both boots), work/boots/{albedo,normal,rough}.png and previews in ../out/boots
The left boot is made, the right one is its mirror image: bitangent = cross(N, TG) * (1 - 2 * side)."""
import numpy as np, os, sys, time
from scipy.interpolate import CubicSpline, PchipInterpolator, RectBivariateSpline
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt, spline_filter
from scipy.spatial import cKDTree, ConvexHull
from embreex import rtcore_scene as rts
from embreex.mesh_construction import TriangleMesh
from PIL import Image
import moves
from body import WORK

unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
ip = lambda x, *p: np.interp(x, [a for a, _ in p], [b for _, b in p])
SOLE = .028; TEX = 1024; NM, NL, ROWS, M = 18, 18, 15, 3                                              # columns inside and outside of the foot; finer grid behind each cell
# the line where leather meets welt, from above (x, z): back, inner side, toe, outer side
LINE = [(.1868, -.1272), (.1690, -.1228), (.1588, -.1070), (.1540, -.0810), (.1548, -.0500), (.1572, -.0250), (.1556, .0000), (.1537, .0250), (.1532, .0500), (.1537, .0750), (.1556, .1020), (.1618, .1280), (.1748, .1445), (.1955, .1500),
       (.2200, .1408), (.2390, .1210), (.2508, .0970), (.2572, .0730), (.2584, .0500), (.2548, .0250), (.2470, .0000), (.2392, -.0250), (.2318, -.0500), (.2256, -.0810), (.2160, -.1070), (.2045, -.1228)]
spring = lambda z: .0118 * np.clip((z - .080) / .072, 0, 1.2) ** 1.8                          # the toe stands off the ground
hf = lambda z: .0245 + .0045 * sm((.010 - z) / .070) + spring(z)                              # height of that line over the ground
RIM = lambda s: .1535 + .0030 * np.abs(s) ** 3 + .0015 * (1 - np.abs(s)) ** 3                  # top edge; s = 0 behind, 1 in front

class Last:
    """the shape: distance to a smooth body round the foot, metres; h is height over the ground"""
    def __init__(s, F, step=.002):
        s.G = F.floor - SOLE; v = F.v0; t = F.B.tri; t = t[(v[t][:, :, 0].min(1) > 0) & (v[t][:, :, 1].max(1) < s.G + .30)]; s.foot = v, t
        p = np.array(LINE); q = np.vstack([p, p[:1]]); k = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1) ** .5)]; c = CubicSpline(k, q, bc_type='periodic')(np.linspace(0, k[-1], 20001)); a = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]
        n = 6000; s.len = a[-1]; w = np.linspace(0, a[-1], n + 1); s.O = np.stack([np.interp(w, a, c[:, i]) for i in (0, 1)], 1); s.atoe = w[np.argmax(s.O[:, 1])] / a[-1]; d = unit(np.roll(s.O[:-1], -1, 0) - np.roll(s.O[:-1], 1, 0)); o = np.stack([-d[:, 1], d[:, 0]], 1); o *= np.sign(((s.O[:-1] - s.O.mean(0)) * o).sum()); s.On = np.vstack([o, o[:1]])
        s.lo = np.array([.125, -.012, -.160]); s.step = step; m = np.ceil((np.array([.290, .200, .182]) - s.lo) / step).astype(int); X = np.stack(np.meshgrid(*[s.lo[i] + step * np.arange(m[i]) for i in range(3)], indexing='ij'), -1); x, h, z = X[..., 0], X[..., 1], X[..., 2]
        # the foot with room round it
        rng = np.random.default_rng(1); Q = v[t]; fn = np.cross(Q[:, 1] - Q[:, 0], Q[:, 2] - Q[:, 0]); A = np.linalg.norm(fn, axis=1); f = rng.choice(len(t), 90000, p=A / A.sum()); r = rng.random((90000, 2)); r = np.where(r.sum(1, keepdims=True) > 1, 1 - r, r); S = Q[f, 0] + (Q[f, 1] - Q[f, 0]) * r[:, :1] + (Q[f, 2] - Q[f, 0]) * r[:, 1:] - [0, s.G, 0]; s.S = S; fn = unit(fn)[f]
        o = np.ones(x.shape, bool); o[tuple(np.clip(np.round((S - s.lo) / step).astype(int), 0, m - 1).T)] = False; far, i = distance_transform_edt(o, return_indices=True); far = far * step; near = far < .014; T = cKDTree(S); q = X[near]; dn, k = T.query(q, workers=2); d = np.zeros(x.shape); _, k2 = T.query(X[tuple(i[:, ~near])], workers=2)
        sg = lambda q, k: np.where(((q - S[k]) * fn[k]).sum(1) > 0, 1., -1.); d[near] = dn * sg(q, k); d[~near] = far[~near] * sg(X[~near], k2); d = d - (.0030 + .0010 * sm((h - .06) / .04) + .0028 * sm((h - .11) / .04) + .0012 * sm((z - .02) / .05))
        # the box over the toes and the upright walls: a cushion blown up inside the outline
        e, i = cKDTree(s.O[:-1]).query(np.stack([x[:, 0], z[:, 0]], -1).reshape(-1, 2)); g = np.stack([x[:, 0], z[:, 0]], -1).reshape(-1, 2) - s.O[i]; e = (-e * np.sign((g * s.On[i]).sum(1))).reshape(x[:, 0].shape)[:, None]      # inside positive
        y = h - hf(z); H = ip(z, (-.13, .030), (-.03, .027), (.030, .036), (.070, .0420), (.095, .0425), (.125, .0405), (.16, .0385)) * (1 - .16 * sm((x - .195) / .055) * sm((.115 - z) / .05)); R = .039 + .007 * sm((z - .085) / .04); P = 2.45 - .25 * sm((z - .085) / .04); e = e + .0014 * sm(y / .010); c = ((np.maximum(1 - e / R, 0) ** P + (np.maximum(y, 0) / H) ** P) ** (1 / P) - 1) * R
        # tongue and laces fill the bend of the ankle: a round ridge under this line (z, h)
        q = np.array([(.098, .0690), (.080, .0732), (.064, .0790), (.048, .0866), (.032, .0948), (.017, .1038), (.005, .1135), (-.0035, .1250), (-.0085, .1390), (-.0112, .1550), (-.0125, .1720)]); r0 = np.interp(np.arange(11), [0, 3, 6, 10], [.034, .030, .024, .024]); g = np.gradient(q, axis=0); g = unit(np.stack([g[:, 1], -g[:, 0]], 1)); q = q - g * r0[:, None]; t0 = np.linspace(0, 10, 201); cu = CubicSpline(np.arange(11), np.c_[q, r0])(t0); cl = np.stack([.1955 - (.150 - cu[:, 0]) * .0145 / .172, cu[:, 1], cu[:, 0]], 1); near = np.abs(x - .187) < .05; dn, k = cKDTree(cl).query(X[near]); rd = np.full(x.shape, .05); rd[near] = dn - cu[k, 2]
        # the shaft bridges the hollows of the ankle
        u = np.full(x.shape, .05)
        for j in range(m[1]):
            y0 = s.lo[1] + j * step
            if y0 < .046: continue
            q = S[np.abs(S[:, 1] - y0) < .003][:, [0, 2]]; q = q[ConvexHull(q).vertices]; b = np.stack([x[:, j], z[:, j]], -1).reshape(-1, 2); dn = np.full(len(b), -9.)
            for a0, a1 in zip(q, np.roll(q, -1, 0)): w = a1 - a0; w = np.array([w[1], -w[0]]) / np.linalg.norm(w); dn = np.maximum(dn, (b - a0) @ w)
            u[:, j] = dn.reshape(x[:, j].shape) - (.0022 + .0022 * sm((y0 - .07) / .04) + .0032 * sm((y0 - .115) / .03)) + 1.2 * max(.056 - y0, 0)
        k = .0018; D = -k * np.log(np.exp(-np.clip(d / k, -40, 40)) + np.exp(-np.clip(c / k, -40, 40)) + np.exp(-np.clip(u / k, -40, 40)) + np.exp(-np.clip(rd / k, -40, 40))); s.D = gaussian_filter(D, .0032 / step); s.xc = lambda z: .1955 - (.150 - z) * .0145 / .172; s.xb = lambda h: .1868 - .0085 * np.clip((h - .03) / .125, 0, 1.2); s.C = spline_filter(s.D, 3)
    def at(s, P, o=1): return map_coordinates(s.D if o == 1 else s.C, ((P - s.lo) / s.step).reshape(-1, 3).T, order=o, mode='nearest', prefilter=False).reshape(P.shape[:-1])
    def grad(s, P, o=1, e=.0012): return np.stack([s.at(P + e * np.eye(3)[i], o) - s.at(P - e * np.eye(3)[i], o) for i in range(3)], -1) / (2 * e)
    def push(s, P, o=1, it=1, flat=False):
        for _ in range(it):
            g = s.grad(P, o)
            if flat: g[..., 1] = 0
            q = s.at(P, o)[..., None] * g / np.maximum((g * g).sum(-1, keepdims=True), .05); l = np.linalg.norm(q, axis=-1, keepdims=True); P = P - q * np.minimum(1, .004 / np.maximum(l, 1e-9))
        return P

def rows(L, w):
    """places along a column of length L (from the welt); w: 1 for the columns over the toe"""
    top = [.026, .018, .010, .0032, 0.]; toe = np.array([0, .008, .017, .027, .037, .048, .059, .070, .080, .090, .101, .117, .139, .165, .195, .228]) / .228; t = np.linspace(0, 1, ROWS + 1); a = np.interp(t, [0, .10, 1], [0, .075, 1]); l = L - top[0]; return np.r_[l * (a * (1 - w) + toe * w), L - np.array(top[1:])]

def grid(s, it=260):
    """even net over the last: columns run from the welt up to the rim, column 0 behind, NM in front"""
    nc = (NM + NL) * M; a = np.arange(nc) / M; t = np.where(a <= NM, a / NM, 1 - (a - NM) / NL); warp = lambda t: t - .22 * np.sin(2 * np.pi * t) / (2 * np.pi); inner = a <= NM; w = np.linspace(0, 1, len(s.O)); u = np.where(inner, warp(t) * s.atoe, 1 - warp(t) * (1 - s.atoe)); o = np.stack([np.interp(u, w, s.O[:, i]) for i in (0, 1)], 1); A = np.stack([o[:, 0], hf(o[:, 1]), o[:, 1]], 1); A = s.push(A, 3, 6, True); s.u = u
    th = np.linspace(0, 2 * np.pi, 721)[:-1]; ce = np.array([.1790, -.0660]); s1 = np.abs(((th / np.pi + 1) % 2) - 1); r = np.full(len(th), .03)       # th = 0 behind
    ring = lambda r: np.stack([ce[0] - np.sin(th) * r, RIM(s1), ce[1] - np.cos(th) * r], 1)
    for _ in range(40): r = r - np.clip(s.at(ring(r)), -.004, .004)
    R = s.push(ring(r), 3, 3, True); ib = np.argmin(np.where(np.cos(th) > 0, np.abs(R[:, 0] - s.xb(.155)), 9)); jf = np.argmin(np.where(np.cos(th) < 0, np.abs(R[:, 0] - s.xc(-.02)), 9)); q = np.roll(R, -ib, 0); q = np.vstack([q, q[:1]]); jf = (jf - ib) % len(R); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; g = t + .10 * np.sin(np.pi * t); g = np.where(inner, g * l[jf], l[-1] - g * (l[-1] - l[jf])); Z = np.stack([np.interp(g, l, q[:, i]) for i in range(3)], 1)
    nr = ROWS + 4; front = sm((t - .52) / .36); f = np.linspace(0, 1, nr * M + 1); P = A[:, None] * (1 - f[None, :, None]) + Z[:, None] * f[None, :, None]; fc = np.arange(nr * M + 1) / M; kb, kf = 0, NM * M
    def respace(P):
        for i in range(nc): l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[i], axis=0), axis=1))]; g = PchipInterpolator(np.arange(nr + 1), rows(l[-1], front[i]))(fc); P[i] = np.stack([np.interp(g, l, P[i, :, k]) for k in range(3)], 1)
        return P
    for n in range(it):
        Q = P.copy(); Q[:, 1:-1] = .3 * (np.roll(P, 1, 0) + np.roll(P, -1, 0))[:, 1:-1] + .2 * (P[:, 2:] + P[:, :-2]); P[:, 1:-1] += .8 * (Q - P)[:, 1:-1]; P[:, 1:-1] = s.push(P[:, 1:-1])
        P[kf, 1:-1, 0] = s.xc(P[kf, 1:-1, 2]); P[kb, 1:-1, 0] = s.xb(P[kb, 1:-1, 1])
        if n % 8 == 7: P = respace(P)
    P[:, 1:-1] = s.push(P[:, 1:-1], 3, 3); return P

def noise(p, size, seed, oct=1, gain=.5):
    """lumps of about this size (metres; one number or three), roughly -1..1; the same everywhere, so no seams"""
    out, a = 0., 1.
    for o in range(oct): g = np.random.default_rng(seed * 97 + o).normal(size=(24, 24, 24)); out = out + a * map_coordinates(g, (p / (np.asarray(size) * .5 ** o) + 5.3 * o).reshape(-1, 3).T, order=3, prefilter=False, mode='grid-wrap').reshape(p.shape[:-1]) * 2.1; a *= gain
    return out
def stitch(d, s, pitch=.0031, w=.00055):
    """a sewn line: d across, s along -> height, thread"""
    t = np.abs((s / pitch) % 1 - .5); g = np.exp(-(d / w) ** 2); body = sm((.44 - t) / .10) * g; return .00016 * body - .00030 * np.exp(-(d / .0010) ** 2) - .00012 * sm((t - .40) / .08) * g, body

class Atlas:
    """one picture for everything; charts are painted as rectangles in pixels, y down"""
    def __init__(s): s.alb = np.full((TEX, TEX, 3), 34.); s.nhi = np.zeros((TEX, TEX, 3)); s.bump = np.zeros((TEX, TEX, 3)); s.bump[..., 2] = 1; s.rgh = np.full((TEX, TEX), .8); s.cav = np.ones((TEX, TEX)); s.mat = np.zeros((TEX, TEX))
    def put(s, x, y, alb=None, nhi=None, rgh=None, cav=None, mat=None, bump=None):
        for k, a in (('alb', alb), ('nhi', nhi), ('rgh', rgh), ('cav', cav), ('mat', mat), ('bump', bump)):
            if a is not None: h, w = a.shape[:2]; getattr(s, k)[y:y + h, x:x + w] = a
class Field:
    """a painted surface: points P (rows, columns, 3) in metres with outward normals; heights are laid on it"""
    def __init__(s, P, N, wrap=False):
        s.P, s.N, s.wrap = P, N, wrap; s.Pu, s.Pv = s.d(P, 1), s.d(P, 0); E, F, G = (s.Pu ** 2).sum(-1), (s.Pu * s.Pv).sum(-1), (s.Pv ** 2).sum(-1); s.m = E, F, G, np.maximum(E * G - F * F, 1e-20)
    def d(s, a, ax):
        if ax == 1 and s.wrap: return (np.roll(a, -1, 1) - np.roll(a, 1, 1)) / 2
        return np.gradient(a, axis=ax)
    def slope(s, f): u, v = s.d(f, 1), s.d(f, 0); E, F, G, D = s.m; return np.sqrt(np.maximum((G * u * u - 2 * F * u * v + E * v * v) / D, 0)), ((G * u - F * v) / D)[..., None] * s.Pu + ((E * v - F * u) / D)[..., None] * s.Pv
    def dist(s, f): return f / np.maximum(s.slope(f)[0], .15)                            # how far from the line f = 0, along the surface
    def lay(s, H): return unit(s.N - s.slope(H)[1])                                     # normals of the surface with the heights on it
mix = lambda a, b, k: a + (np.asarray(b, float) - a) * np.clip(k, 0, 1)[..., None]

UX, UW, UY, UL, UH = 6, 1012, 6, 34, 500; SEAM = 4.                                       # the upper on the picture: x, width, y, rows for the lining, height
class Upper:
    """leather from the welt to the rim, cut open on the inner side"""
    EYES = 7
    def __init__(s, L, P):
        s.L = L; nc, nr = NM + NL, P.shape[1] // M; seg = np.linalg.norm(np.diff(P, axis=1), axis=2).reshape(len(P), nr, M).sum(2); w = seg.mean(0) + .8 * seg.max(0); s.yj = UL + UH * (1 - np.r_[0, np.cumsum(w)] / w.sum()); s.nc, s.nr = nc, nr            # pixel row of every net row
        px = np.arange(UW) + .5; py = np.arange(UL, UL + UH) + .5; a = (SEAM + px / UW * nc) % nc; r = np.interp(-py, -s.yj, np.arange(nr + 1)); k = 8; Q = np.concatenate([P[-k:], P, P[:k]]); i = np.arange(-k, len(P) + k); sp = [RectBivariateSpline(i, np.arange(P.shape[1]), Q[..., c], kx=3, ky=3) for c in range(3)]; s.sp = sp
        ev = lambda a, r: np.stack([c(a * M, r * M, grid=False) for c in sp], -1); A, R = np.meshgrid(a, r); P0 = L.push(ev(A, R), 3); N0 = unit(L.grad(P0, 3)); s.A, s.R, s.P0, s.N0 = A, R, P0, N0; f = s.f = Field(P0, N0, True); s.details(); s.ev = lambda a, r: L.push(ev(a, r), 3)
    def details(s):
        f = s.f; x, h, z = np.moveaxis(s.P0, -1, 0); P0 = s.P0; nc = s.nc; da = (s.A - NM + nc / 2) % nc - nc / 2; db = (s.A + nc / 2) % nc - nc / 2; H = np.zeros(x.shape); lv = np.linalg.norm(f.Pv, axis=-1); up = np.cumsum(lv[::-1], 0)[::-1]; e = np.cumsum(lv, 0); pf = np.argmin(np.abs(da[0])); pb = np.argmin(np.abs(db[0]))
        F = np.abs(da) < 10.5; c = np.where(F, x - x[:, pf][:, None], np.sign(da) * .06); lf = up[:, pf]; l0 = np.interp(-.046, -z[:, pf][::-1], lf[::-1]); l = np.broadcast_to((lf - l0)[:, None], x.shape); b = np.where(np.abs(db) < 6.5, x - x[:, pb][:, None], np.sign(db) * .05); s.c, s.l, s.e, s.up, s.pf, s.pb, s.lmax = c, l, e, up, pf, pb, lf[0] - l0; al = np.cumsum(np.linalg.norm(f.Pu, axis=-1), 1)
        w0 = s.w0 = .0098 + .0022 * np.clip(l / s.lmax, 0, 1); step = lambda d, w=.0018: sm(d / w + .5)
        # worn soft: slow lumps everywhere
        H += .00042 * noise(P0, .036, 1) + .00003 * noise(P0, .011, 2)
        # the quarters lie over the vamp and leave the tongue open
        edge = PchipInterpolator([.0, .024, .040, .058, .072, .084, .093, .2], [-.032, -.010, .0055, .0210, .0325, .0425, .0480, .0480]); g = edge(h) - z; dq = np.clip(g / np.maximum(gaussian_filter(f.slope(g)[0], 6, mode=('nearest', 'wrap')), .15), -.05, .05); dq = np.where((h > .096) | (np.abs(da) > 12), .05, dq); do = np.abs(c) - w0; k = .0022; dQ = -k * np.log(np.exp(-np.clip(dq / k, -30, 30)) + np.exp(-np.clip(do / k, -30, 30))); Q = step(dQ); H += .0019 * Q - .0004 * np.exp(-((dQ + .0008) / .0009) ** 2); tongue = (1 - step(do)) * (l > -.002); H -= .0010 * tongue * sm(l / .01)
        th = np.zeros(x.shape); hh = np.linspace(.02, .1, 200); zz = edge(hh); ss = np.r_[0, np.cumsum(np.hypot(np.diff(hh), np.diff(zz)))]; sq = np.interp(h, hh, ss)
        def sew(d, along, on=1., **k):
            nonlocal H, th
            a, t = stitch(d, along, **k); H = H + a * on; th = np.maximum(th, t * on)
        sew(dQ - .0024, np.where(np.abs(do) < np.abs(dq), l, sq), on=1.); sew(dQ - .0057, np.where(np.abs(do) < np.abs(dq), l, sq) + .0013, on=np.where((dq < do + .001), 1., 0.))
        k = .0045; ds = k * np.log(np.exp(np.clip((np.abs(c) - (w0 + .0205)) / k, -30, 30)) + np.exp(np.clip((-.0035 - l) / k, -30, 30))); on = Q * F * sm((s.e - .004) / .004); sew(ds, np.where(np.abs(c) - w0 - .0205 > -.0035 - l, l, np.abs(c)), on=on); H += .0006 * step(-ds, .002) * step(do) * on                                 # the strip that carries the eyelets
        # padded collar, stay behind, stitched twice down each side
        side = sm((np.abs(c) - w0 - .0215) / .004); roll = np.sin(np.pi * np.clip(e / .0245, 0, 1)) ** .75; H += side * (.0032 * roll * (e < .0245) - .0007 * np.exp(-((e - .0250) / .0011) ** 2)); sew(e - .0268, al, on=side); r2 = np.sin(np.pi * np.clip((e - .0275) / .017, 0, 1)); H += side * .0011 * r2 * sm((6.4 - np.abs(db)) / 2.5)
        wb = ip(h, (.028, .0185), (.055, .0160), (.095, .0128), (.130, .0128), (.16, .0140)); dB = wb - np.abs(b); on = sm((e - .0225) / .003); H += .0015 * step(dB) * on - .0004 * np.exp(-((dB + .0007) / .0008) ** 2) * on; sew(dB - .0022, up, on=on); sew(dB - .0056, up + .0013, on=on); s.stay = step(dB) * on
        # steel under the toe: a faint bulge with an edge
        zc = .0985 - 7. * (x - .197) ** 2; dT = f.dist(z - zc); cap = sm(dT / .014 + .3); H += .0012 * cap + .00035 * np.exp(-((dT - .001) / .0022) ** 2)
        # folds where the toes bend: sharp valleys, round crests, slanting back to the outside like the joints
        wz = z - .068 + .24 * (x - .197) + 1.2 * (x - .197) ** 2 + .0042 * noise(P0, .030, 5) + .0009 * noise(P0, .009, 6); wn = np.array([-.036, -.0225, -.0135, .0005, .0090, .0215, .0310]); amp = np.array([0, .0006, .0014, .0025, .0021, .0019, .0]); ph = np.interp(wz, wn, np.arange(7), left=0, right=6); run = .002 + .012 * np.array([.2, .9, .1, .8, .35, .6, .3])[np.round(ph).astype(int)]; run = gaussian_filter(run, 5, mode=('nearest', 'wrap')); A = np.interp(ph, np.arange(7), amp) * sm((up - run) / .040) * sm((12.5 - np.abs(da)) / 1.5) * (1 - .55 * Q) * (.78 + .50 * noise(P0, .024, 7)).clip(.12, 1.35); fold = np.abs(np.sin(np.pi * ph)); H += 1.12 * A * (fold ** 1.35 - .5); near = np.abs(ph - np.round(ph)) * .0110; valley = np.exp(-(near / .0014) ** 2) * (A / .0024).clip(0, 1); H -= .00012 * valley
        # small wrinkles between them, and soft folds round the ankle where the shaft gives
        q = np.stack([x * .35, h * .35, z + .24 * (x - .197)], -1); zone = np.clip(A / .0022, 0, 1); H += .00022 * zone * noise(q, .0030, 8, 2)
        w = h - .55 * (z + .066) * np.sign(1) * .35 + .0035 * noise(P0, .024, 9); hn = np.array([.078, .092, .1035, .114, .126, .137]); am = np.array([0, .0008, .0013, .0011, .0005, 0]); ph = np.interp(w, hn, np.arange(6)); A2 = np.interp(ph, np.arange(6), am) * (.55 + .6 * noise(P0, .030, 10)).clip(0, 1.3) * (np.abs(da) > 3.2) * (1 - .45 * s.stay); a2 = np.abs(np.sin(np.pi * ph)); H += A2 * (a2 ** 1.2 - .5); near = np.abs(ph - np.round(ph)) * .011; valley = np.maximum(valley, .5 * np.exp(-(near / .0011) ** 2) * (A2 / .0013).clip(0, 1))
        wt = l + .002 * noise(P0, .02, 11); H += tongue * .0005 * (np.abs(np.sin(np.pi * wt / .0085)) ** .7 - .6)
        # eyelets
        s.le = np.linspace(.0085, s.lmax - .0095, s.EYES); eye = np.full(x.shape, 9.); ce = s.ce = .0092; s.low = 0 * x; W0 = lambda q: .0098 + .0022 * np.clip(q / s.lmax, 0, 1); s.eyes = np.array([[s.at(g * (W0(q) + ce), q)[0] for q in s.le] for g in (1, -1)])
        for q in s.eyes.reshape(-1, 3): eye = np.minimum(eye, np.linalg.norm(P0 - q, axis=-1))
        ring = np.exp(-((eye - .0036) / .0011) ** 2); hole = sm((.0024 - eye) / .0008); H += .0009 * ring - .0016 * hole
        # skin of the leather: pebbles and fine cracks
        g1 = noise(P0, .00125, 12); g2 = noise(P0, .0024, 13); g3 = noise(P0, (.0022, .0022, .0055), 14, 2); H += (.000040 * g1 + .000060 * g2) * (1 - .3 * cap) - .00009 * np.exp(-(g3 / .16) ** 2) * (.20 + .80 * np.clip(A / .0018 + A2 / .0012, 0, 1))
        # colours: black gone grey, scuffs, dust, salt
        toe = sm((z - .088) / .040); low = np.exp(-up / .020); n1 = noise(P0, .016, 20, 4, .6); n3 = noise(P0, .045, 22, 2); n4 = noise(P0, .004, 23, 2); out = sm((x - .235) / .02) * sm((z - .0) / .04); inn = sm((.170 - x) / .012) * sm((z - .02) / .04); hb = np.exp(-((h - .050) / .016) ** 2) * sm((-.100 - z) / .02)
        top = np.exp(-((up - .026) / .020) ** 2); want = .60 * toe * (.35 + .85 * top) + .30 * out * low + .24 * inn * low + .34 * hb; n5 = noise(P0, .0021, 27, 2, .7); lift = H - gaussian_filter(H, 5, mode=('nearest', 'wrap')); crest = sm((lift - .00010) / .0005) * (.45 + .55 * sm(n1 * .5 + .5))
        # single scratches: short straight strokes that leave the round leather at their ends
        rng = np.random.default_rng(31); score = np.zeros(x.shape); pr = (want + .06 * (s.up < .06)).clip(0).ravel() ** 1.5 * np.linalg.norm(np.cross(f.Pu, f.Pv), axis=-1).ravel(); pr /= pr.sum(); flat = P0.reshape(-1, 3); fn = s.N0.reshape(-1, 3)
        for i in rng.choice(len(flat), 110, p=pr):
            p, n = flat[i], fn[i]; d = np.array([rng.normal() * .45, rng.normal() * .35, 1.]); d = unit(d - n * (d @ n)); ln, wd, st = rng.uniform(.003, .013), rng.uniform(.00028, .00050), rng.uniform(.2, 1.) ** 2; j = np.where(np.abs(flat - p).max(1) < ln / 2 + .002)[0]; v = flat[j] - p; al_ = v @ d; q = np.linalg.norm(v - al_[:, None] * d, axis=1); score.ravel()[j] = np.maximum(score.ravel()[j], st * np.exp(-(q / wd) ** 2) * sm((ln / 2 - np.abs(al_)) / .003))
        H -= .00010 * score; scuff = sm((want + .14 * n1 + .05 * n5 - .14) / .72); streak = noise(P0, (.0011, .0011, .0075), 29, 2); core = sm((z - .106) / .028) * np.exp(-((h - .0535) / .0150) ** 2) * (.72 + .30 * sm((.222 - x) / .045)); core = np.maximum(core, .74 * out * np.exp(-((up - .015) / .009) ** 2)); core = np.maximum(core, .58 * hb); core = np.maximum(core, .66 * inn * sm((z - .06) / .02) * np.exp(-((up - .017) / .009) ** 2)); deep = sm((1.35 * core + .15 * n1 + .11 * streak + .06 * g1 - .86) / .46); bare = np.array([86., 81, 74]) * (1 + .13 * streak + .06 * n4)[..., None]
        col = np.zeros(x.shape + (3,)) + [32., 31.5, 31.]; col = col * (1 + .07 * n3 + .05 * n4)[..., None]; col = mix(col, (45, 44, 42), .55 * sm(.5 + .5 * n3) * (1 - tongue)); col = mix(col, (62, 60, 57), .50 * crest); col = mix(col, (66, 63.5, 60), .85 * scuff); col = col + (bare - col) * (.78 * deep)[..., None]; col = mix(col, (24, 23.5, 23), .16 * valley); col = mix(col, (96, 92, 86), .50 * score)
        nd = noise(P0, .010, 24, 3); dust = np.clip(1.05 * np.exp(-up / .0055) + .42 * np.exp(-up / .020) * sm(.55 + .5 * nd), 0, 1) * (.75 + .3 * nd).clip(.2, 1); col = mix(col, (92, 85, 75), .62 * dust); film = .10 * sm(s.N0[..., 1]) + .10 * sm(-lift / .0006); col = mix(col, (98, 92, 83), film)
        tide = .0165 + .0050 * noise(P0, .038, 25, 2) + .012 * sm((z - .08) / .05); dl = (up - tide) / .0009; br = sm(.62 + .55 * noise(P0, .020, 26, 2)); salt = np.exp(-dl ** 2) * br * (.75 + .25 * n5).clip(.3, 1) + .30 * sm((tide - up) / .004) * np.exp(-(tide - up).clip(0) / .006) * br; col = mix(col, (128, 123, 114), .38 * salt * (1 - .5 * scuff))
        col = mix(col, (60, 58, 55), .75 * th); col = mix(col, (27, 26, 25), .45 * tongue * (1 - th)); col = mix(col, (70, 67, 62), .75 * ring); col = mix(col, (112, 106, 96), .55 * sm((ring - .75) / .2) * sm(.5 + n4)); col = mix(col, (8, 8, 8), hole)
        r = .68 + .03 * n3 + .03 * n4 - .11 * cap * (1 - scuff) - .04 * crest; r = r + (.80 - r) * np.clip(scuff * .4 + deep + .5 * score, 0, 1); r = r + (.90 - r) * np.clip(.8 * dust + .6 * salt, 0, 1); r = r + (.85 - r) * th * .8; r = np.where(ring > .5, .46, r); s.H, s.col, s.rgh = H, col, r.clip(.3, .95)
        s.cav = (1 - .45 * sm(-lift / .0011) - .05 * valley) * (1 - .8 * hole); s.nhi = f.lay(H); s.low = gaussian_filter(H, 6., mode=('nearest', 'wrap')); s.P1 = P0 + s.N0 * H[..., None]
    def net(s):
        """the game's points: every row and column of the net, the rim rolled in over the leg"""
        nc, nr = s.nc, s.nr; k = np.arange(nc + 1); a = (SEAM + k) % nc; A, R = np.meshgrid(a, np.arange(nr + 1), indexing='ij'); P = s.ev(A, R); N = unit(s.L.grad(P, 3)); ux = np.broadcast_to((UX + UW * k / nc)[:, None], A.shape); uy = UY + s.yj[np.broadcast_to(np.arange(nr + 1), A.shape)]; H = map_coordinates(s.low, [np.clip(uy - UY - UL - .5, 0, UH - 1), (ux - UX - .5) % UW], order=1, mode='nearest'); P = P + N * H[..., None]; P[:, 0, 1] -= .0015
        # the rim: over the padding and down inside until it meets the leg
        v, t = s.L.foot; sc = rts.EmbreeScene(); TriangleMesh(sc, (v - [0, s.L.G, 0]).astype(np.float32), t.astype(np.int32)); top = P[:, -1]; n = unit(N[:, -1] * [1, 0, 1]); o = top - [0, .006, 0]; r = sc.run(o.astype(np.float32), (-n).astype(np.float32), output=True, dists=np.full(len(o), .05, np.float32)); d = np.where(r['primID'] >= 0, r['tfar'], .010)[:, None]; s.room = d[:, 0]
        X = [top - n * d * .45 + [0, .0016, 0], top - n * (d + .0004) - [0, .0050, 0], top - n * (d + .0016) - [0, .0300, 0]]; yy = [UL - 9., UL - 18., 1.]; P = np.concatenate([P, np.stack(X, 1)], 1); ux = np.concatenate([ux, ux[:, :3]], 1); uy = np.concatenate([uy, np.broadcast_to(UY + np.array(yy), (nc + 1, 3))], 1); return P, ux, uy
    def at(s, c, l, lift=0., level=None):
        """a place on the front: c sideways from the middle, l up from the throat"""
        rows_ = s.l[:, 0]; i = np.interp(-l, -rows_, np.arange(len(rows_))); i0 = int(np.clip(np.round(i), 0, UH - 1)); q = np.arange(s.pf - 285, s.pf + 286); x = np.interp(c, s.c[i0, q], q); g = lambda a: np.array([map_coordinates(a[..., k], [[i], [x]], order=1, mode='nearest')[0] for k in range(a.shape[-1])]); n = unit(g(s.N0)); H = 0. if level is not None else map_coordinates(s.low, [[i], [x]], order=1, mode='nearest')[0]; return g(s.P0) + n * (H + lift), n

LUG = .0065; HEEL, FORE = 11, 22                                                         # depth of the notches in the edge; lugs round heel and front
WX, WYA, WYB, WR = 8, 548, 634, (0, 14, 60, 78)                                           # two strips for the edge of the sole: left, tops, rows
BX, BY, BK = 10, 722, 2360.                                                               # the underside: left, top, pixels a metre
class Sole:
    def __init__(s, L):
        s.L = L; n = len(L.O) - 1; w = np.linspace(0, 1, n + 1); t = L.atoe; inn, out = w < t, w > t; at = lambda m, z: np.interp(z, *[q[np.argsort(L.O[m, 1])] for q in (L.O[m, 1], w[m])]); mb, mf, lf, lb = at(inn, -.046), at(inn, .003), at(out, -.004), at(out, -.050); s.w = w; cols = []
        def arc(a, b, k):                                                                 # lugs from a to b: pairs of columns, begin and end of each
            u = (b - a) / (k + (k - 1) * .42); g = a + np.arange(k) * u * 1.42; cols.extend(np.stack([g, g + u], 1).ravel())
        arc(lb - 1, mb, HEEL); cols.append((mb + mf) / 2); arc(mf, lf, FORE); cols.append((lf + lb) / 2); s.t = t = np.array(cols); s.nh, s.nf = 2 * HEEL, 2 * FORE; s.iw = s.nh; s.i0 = s.nh + 1; s.il = len(t) - 1; s.mid = t[s.iw], t[s.il]
        s.heel = np.arange(s.nh); s.fore = np.arange(s.i0, s.i0 + s.nf); s.n = len(t); r2 = np.full(s.n, LUG); r2[[0, s.nh - 1, s.iw, s.i0, s.i0 + s.nf - 1, s.il]] = .0102; s.r2 = r2
    def base(s, t): t = t % 1; f = lambda a: np.interp(t, s.w, a); o = np.stack([f(s.L.O[:, 0]), f(s.L.O[:, 1])], -1); n = unit(np.stack([f(s.L.On[:, 0]), f(s.L.On[:, 1])], -1)); return o, n, ip(o[..., 1], (-.128, .0032), (-.06, .0030), (-.02, .0034), (.03, .0052), (.15, .0060))
    def bottom(s, x, z): return .0045 * sm((x - .196) / .034) * sm((-.082 - z) / .05) + .0012 * sm((-.108 - z) / .02) + spring(z) * (z > 0)       # worn down behind on the outer side; toe up
    def ring(s, t, r, r2=None):
        """r 0 under the leather, 1 edge of the welt, 2 where the lugs begin, 3 foot of the lugs, 4 the same further in"""
        o, n, w = s.base(t); off = (-.0016, w, w + .0008, w + .0002, w - .0088)[r]; q = o + n * np.broadcast_to(off, o.shape[:-1])[..., None]; b = s.bottom(*np.moveaxis(o + n * w[..., None], -1, 0)); h = (hf(o[..., 1]) - .0002, hf(o[..., 1]) - .0005, b + (r2 if r2 is not None else LUG), b, b)[r]; return np.stack([q[..., 0], h, q[..., 1]], -1), np.stack([n[..., 0], 0 * h, n[..., 1]], -1)
    def ux(s, t):
        """along the edge -> strip (0 behind, 1 in front), pixel"""
        a, b = s.mid[1] - 1, s.mid[0]; t = np.asarray(t, float); back = (t >= a - 1e-9) & (t <= b + 1e-9); return back, np.where(back, WX + (t - a) / (b - a) * 1004, WX + (t - b) / (s.mid[1] - b) * 1004)
    def mesh(s):
        V, T, U, Nn = [], [], [], []; cnt = 0
        def add(P, N, uv, tri):
            nonlocal cnt; V.append(P); Nn.append(N); U.append(uv); T.append(np.asarray(tri) + cnt); cnt += len(P)
        for y0, idx, tt in ((WYA, np.r_[s.il, s.heel, s.iw], np.r_[s.t[s.il] - 1, s.t[s.heel], s.t[s.iw]]), (WYB, np.r_[s.iw, s.fore, s.il], np.r_[s.t[s.iw], s.t[s.fore], s.t[s.il]])):
            m = len(idx); r2 = s.r2[idx]; R = [s.ring(tt, k, r2) for k in range(5)]; P = np.stack([R[k][0] for k in range(4)], 1); n = R[0][1]; up = np.array([0, 1., 0]); N = np.stack([up * 1. + 0 * n, unit(up + n), n, n], 1); x = (WX + (tt - tt[0]) / (tt[-1] - tt[0]) * 1004); uv = np.stack([np.repeat(x[:, None], 4, 1), np.repeat((y0 + np.array(WR, float))[None], m, 0)], -1); F = []; q = lambda a, b, c, d: [(a, b, c), (a, c, d)]           # a b c d turning left seen from outside
            for i in range(m - 1):
                a, b = 4 * i, 4 * i + 4
                for k in (0, 1): F += q(a + k + 1, b + k + 1, b + k, a + k)
                if 1 <= i < m - 2 and i % 2 == 1: F += q(a + 3, b + 3, b + 2, a + 2)
            add(P.reshape(-1, 3), N.reshape(-1, 3), uv.reshape(-1, 2), F)
            for i in range(2, m - 2, 2):                                                  # the notches: a slope going in, and its two sides
                a, b = i, i + 1; A, B, Ai, Bi, Ao, Bo = R[2][0][a], R[2][0][b], R[4][0][a], R[4][0][b], R[3][0][a], R[3][0][b]; y2, y3 = y0 + WR[2], y0 + WR[3]; xa, xb = x[a], x[b]; nn = unit(np.cross(Bi - Ai, B - Ai)); nn = nn * np.sign(nn @ (n[a] - [0, .3, 0])); sa = unit(np.cross(Ai - A, Ao - A)); sa *= np.sign(sa @ (B - A)); sb = unit(np.cross(Bi - B, Bo - B)); sb *= np.sign(sb @ (A - B))
                add(np.array([A, B, Bi, Ai]), np.repeat(nn[None], 4, 0), np.array([[xa + 1, y2], [xb - 1, y2], [xb - 1, y3], [xa + 1, y3]]), [(3, 2, 1), (3, 1, 0)])
                add(np.array([A, Ai, Ao]), np.repeat(sa[None], 3, 0), np.array([[xa + .5, y2 + 1], [xa + 2.5, y3], [xa + .5, y3]]), [(2, 1, 0)]); add(np.array([B, Bi, Bo]), np.repeat(sb[None], 3, 0), np.array([[xb - .5, y2 + 1], [xb - 2.5, y3], [xb - .5, y3]]), [(0, 1, 2)])
        dn = np.array([0, -1., 0]); uvb = lambda P: np.stack([BX + (P[:, 2] + .135) * BK, BY + (P[:, 0] - .146) * BK], 1)
        for idx in (s.heel, s.fore):
            I = s.ring(s.t[idx], 4)[0]; O = s.ring(s.t[idx], 3)[0]; m = len(idx); P = np.concatenate([I, O]); F = []
            for i in range(0, m, 2): F += [(i, i + 1, m + i + 1), (i, m + i + 1, m + i)]
            for i in range(m // 2 - 1): j = m - 1 - i; F += [(i, j, j - 1), (i, j - 1, i + 1)]
            N = np.repeat(dn[None], len(P), 0); add(P, N, uvb(P), s.face(P, F, dn))
        # the waist between heel and front, and the two steps down from it
        a = [s.nh - 1, s.iw, s.i0]; b = [0, s.il, s.i0 + s.nf - 1]; P = np.concatenate([s.ring(s.t[k], 2, s.r2[k])[0] for k in (a, b)]); add(P, np.repeat(dn[None], 6, 0), uvb(P), s.face(P, [(0, 1, 4), (0, 4, 3), (1, 2, 5), (1, 5, 4)], dn))
        for k, l, sg in ((s.nh - 1, 0, 1), (s.i0, s.i0 + s.nf - 1, -1)): P = np.concatenate([s.ring(s.t[[k, l]], 2, s.r2[[k, l]])[0], s.ring(s.t[[k, l]], 3)[0], s.ring(s.t[[k, l]], 4)[0]]); nn = np.array([0, 0, 1. * sg]); u = np.stack([821 + sg * (P[:, 0] - .204) * 1400, 985 - P[:, 1] * 1400], 1); add(P, np.repeat(nn[None], 6, 0), u, s.face(P, [(0, 1, 5), (0, 5, 4), (0, 4, 2), (1, 3, 5)], nn))
        return np.concatenate(V), np.concatenate(T), np.concatenate(U), np.concatenate(Nn)
    @staticmethod
    def face(P, F, n): F = np.array(F); s_ = (np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]) @ n) < 0; F[s_] = F[s_][:, ::-1]; return F
    def paint(s, A):
        G = np.array([0, 1., 0])
        for y0, a, b in ((WYA, s.mid[1] - 1, s.mid[0]), (WYB, s.mid[0], s.mid[1])):
            px = np.arange(1004) + .5; py = np.arange(WR[3] + 3) + .5; t = a + px / 1004 * (b - a); r2 = np.interp(t, np.r_[s.t[s.il] - 1, s.t], np.r_[s.r2[s.il], s.r2]); R = [s.ring(t, k, r2) for k in range(4)]; k = np.interp(py, WR, [0, 1, 2, 3]); k0 = np.minimum(k.astype(int), 2); f = (k - k0)[:, None, None]; Q = np.stack([r[0] for r in R]); P = Q[k0] * (1 - f) + Q[k0 + 1] * f; n = np.broadcast_to(R[0][1], P.shape)
            lw = np.linalg.norm(Q[1:] - Q[:-1], axis=-1); L = np.concatenate([[-lw[0]], [0 * lw[0]], [lw[1]], [lw[1] + lw[2]]]); v = L[k0] * (1 - f[..., 0]) + L[k0 + 1] * f[..., 0]                     # metres from the edge of the welt, down positive
            al = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R[1][0], axis=0), axis=1))]; al = np.broadcast_to(al, v.shape); N = unit(G * (1 - sm((v + .0011) / .0024))[..., None] + n * sm((v + .0011) / .0024)[..., None] + .10 * G * (v < 0)[..., None]); F = Field(P, N)
            wth = np.broadcast_to(lw[0], v.shape); sd = v + (wth - .0016) * .46; g1 = noise(P, .0016, 41, 2); g2 = noise(P, .012, 42, 3); g3 = noise(P, .040, 43); st, th = stitch(sd, al, pitch=.0052, w=.00085); H = .8 * st * (v < 0) - .0003 * np.exp(-(sd / .0015) ** 2); H += -.0009 * np.exp(-((v - .0040) / .00055) ** 2) - .0004 * np.exp(-((v - .0088) / .0005) ** 2) + .00010 * np.sin(al / .0016 * 2 * np.pi) * sm((v - .0003) / .0008) * sm((.0036 - v) / .0006); H += .00004 * g1 + .00016 * g2
            nick = .7 * sm((noise(P, (.004, .0016, .004), 44, 2) - 1.45) / .35) * (v > .004); H -= .0006 * nick
            lt = np.r_[s.t[s.heel], s.t[s.fore]].reshape(-1, 2); d = np.min(np.maximum(lt[:, :1] - t, t - lt[:, 1:]), 0) * s.L.len; gap = np.broadcast_to(d, v.shape) * (v > lw[1]); hz = P[..., 1] - s.bottom(P[..., 0], P[..., 2]); gap = np.where(np.abs(np.broadcast_to(t, v.shape) - 0) < 9, gap, 0)
            edge = np.exp(-(np.minimum(np.abs(d), 9) / .0010) ** 2) * (v > lw[1] - .0004); H -= .0005 * edge * (d <= 0) + .0005 * np.exp(-((lw[1] + lw[2] - v) / .0009) ** 2)
            c = np.zeros(P.shape) + [35., 34.8, 34.]; c = c * (1 + .06 * g3 + .06 * g1)[..., None]; c = mix(c, (52, 50, 47), .5 * sm(.45 + .5 * g2) * (v > 0)); c = mix(c, (44, 42, 40), .7 * (v < 0)); lo = np.exp(-hz.clip(0) / .007); c = mix(c, (78, 73, 65), (.50 * lo * sm(.55 + .5 * g2) + .22 * sm(.3 + .6 * g2) * np.exp(-hz.clip(0) / .016)) * (v > 0)); c = mix(c, (92, 85, 75), .62 * sm((-v - wth + .0016 + .0016) / .0022) * (v < 0) * (.7 + .3 * g2).clip(.2, 1)); c = mix(c, (70, 66, 60), .55 * np.exp(-((v - .0040) / .0009) ** 2)); c = mix(c, (72, 69, 64), .5 * np.exp(-(v / .0012) ** 2)); c = mix(c, (84, 81, 76), .80 * th * (v < 0)); c = mix(c, (74, 70, 64), .6 * nick); inside = (d > 0) & (v > lw[1]); c = np.where(inside[..., None], c * .55 + np.array([26., 24, 21]) * .45, c)
            ca = 1 - .55 * np.exp(-((v - .0040) / .0007) ** 2) - .45 * inside; r = .80 + .05 * g2 + .06 * lo - .05 * th; A.put(WX, y0, c, np.where(inside[..., None], 0, F.lay(H)), r.clip(.6, .95), ca.clip(.2, 1), 0 * v)
        # underneath: bars and stars, their tops rubbed smooth, dirt in the grooves
        w, h = int(.296 * BK), int(.120 * BK); x, z = np.meshgrid(np.arange(w) + .5, np.arange(h) + .5); z_, x_ = x / BK - .135, z / BK + .146; P = np.stack([x_, 0 * x_, z_], -1); e, i = cKDTree(s.L.O[:-1]).query(np.stack([x_, z_], -1)); o, n, wd = s.base(s.w[:-1][i]); e = e * np.sign(((np.stack([x_, z_], -1) - o) * n).sum(-1)) - wd; cz, cx = .0178, .0190; zz = z_ - .003 - .10 * (x_ - .2); iz = np.floor(zz / cz); u, v = (zz / cz - iz - .5) * cz, ((x_ - .197) / cx + .5 * (iz % 2)); v = (v - np.floor(v) - .5) * cx
        star = np.minimum(np.maximum(np.abs(u) - .0072, np.abs(v) - .0022), np.maximum(np.abs(v) - .0078, np.abs(u) - .0024)); star = np.minimum(star, np.hypot(u, v) - .0046); inner = e < -.0125; rim = (e > -.0088); lug = np.where(rim, -1., np.where(inner, star, .002)); fore = (z_ > .003) | (z_ < -.049); step = sm(.5 - lug / .0010); g1 = noise(P, .0016, 45, 2); g2 = noise(P, .014, 46, 3); ribs = .0005 * np.sin(z_ / .0030 * 2 * np.pi) * (np.abs(x_ - .195) < .022); H = np.where(fore, .0048 * step, ribs) + .00005 * g1 + .00012 * g2; H = gaussian_filter(H, .7); N = np.zeros(P.shape) + [0, -1., 0]; F = Field(P, N); c = np.zeros(P.shape) + [36., 35.5, 34.5]; c = c * (1 + .07 * g1 + .06 * g2)[..., None]; c = mix(c, (54, 52, 49), .7 * step * fore); c = mix(c, (76, 70, 61), .75 * (1 - step) * fore * sm(.6 + .4 * g2)); c = mix(c, (60, 56, 50), .5 * ~fore * sm(.4 + .5 * g2)); ca = np.where(fore, .38 + .62 * step, .8); A.put(BX, BY, c, F.lay(H), (.84 - .10 * step * fore + .04 * g2).clip(.6, .95), ca, 0 * x_)

LX, LY, LW, LH = 716, 724, 296, 26; TX, TY, TW, TH = 716, 762, 120, 140; PX, PY, PW, PH = 852, 762, 160, 30          # laces, tongue, pull tab on the picture
def orient(P, F, N): F = np.array(F); f = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); b = (f * N[F].sum(1)).sum(1) < 0; F[b] = F[b][:, ::-1]; return F
def tube(path, up, r, ang, long=.060, start=0.):
    """a cord along the path; ang: the angles of its corners from `up`"""
    path, up = np.asarray(path, float), np.asarray(up, float); d = unit(np.gradient(path, axis=0)); up = unit(up - d * (up * d).sum(1, keepdims=True)); sd = np.cross(d, up); a = np.radians(ang); r = np.broadcast_to(r, len(path)); k, m = len(path), len(a); N = up[:, None] * np.cos(a)[None, :, None] + sd[:, None] * np.sin(a)[None, :, None]; P = path[:, None] + N * r[:, None, None]; s = start + np.r_[0, np.cumsum(np.linalg.norm(np.diff(path, axis=0), axis=1))]
    s = s * min(1, (long - start) / max(s[-1], 1e-9)) if s[-1] > long else s; uv = np.stack([np.repeat((LX + 1 + s / long * (LW - 2))[:, None], m, 1), np.repeat((LY + 1 + (a - a[0]) / (a[-1] - a[0]) * (LH - 2))[None], k, 0)], -1); F = []
    for i in range(k - 1):
        for j in range(m - 1): p = i * m + j; F += [(p, p + m, p + m + 1), (p, p + m + 1, p + 1)]
    P, N = P.reshape(-1, 3), N.reshape(-1, 3); return P, orient(P, F, N), uv.reshape(-1, 2), N
def curve(p, n): p = np.asarray(p, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p[:, :3], axis=0), axis=1) ** .5)]; return CubicSpline(t, p)(np.linspace(0, t[-1], n))

def laces(U):
    out = []; W0 = lambda q: .0098 + .0022 * np.clip(q / U.lmax, 0, 1); le = U.le; r = .0022; half = (-88, -30, 30, 88); full = (0, 120, 240, 360); rng = np.random.default_rng(5)
    def over(pts, r, ang): q = [U.at(c, l, f) for c, l, f in pts]; return tube([a for a, _ in q], [b for _, b in q], r, ang)
    c0 = W0(le[0]) + U.ce; out.append(over([(c0, le[0], -.0006), (c0 - .0055, le[0], .0017), (0, le[0] + .0004, .0040), (-c0 + .0055, le[0], .0017), (-c0, le[0], -.0006)], r, half))
    for k in range(len(le) - 1):
        for g in (1, -1):
            a, b = W0(le[k]) + U.ce, W0(le[k + 1]); q = lambda c: le[k] + (le[k + 1] - le[k]) * (a - c) / (a + b + U.ce) + rng.normal() * .0005; hi = .0062 if (g > 0) == (k % 2 == 0) else .0036; out.append(over([(g * a, le[k], -.0006), (g * (a - .0055), q(a - .0055), .0018), (0, q(0), hi), (-g * (b - .0008), q(-b), .0004)], r, half))
    # the bow over the top pair: a knot, two loops hanging, two ends
    kl = le[-1] - .0015; a = W0(le[-1]) + U.ce
    for g in (1, -1): out.append(over([(g * a, le[-1], -.0006), (g * (a - .0055), le[-1] - .0004, .0018), (g * .004, kl, .0050)], r, half))
    def hang(pts, n, sg): q = [U.at(sg * c, kl + l, f) for c, l, f in pts]; P = curve([a for a, _ in q], n); N = unit(curve([b for _, b in q], n)); return tube(P, N, .0025, full, long=.120)
    out.append(hang([(.003, .0005, .0085), (.013, .0040, .0120), (.0245, .0006, .0108), (.0310, -.0095, .0072), (.0275, -.0200, .0060), (.0195, -.0180, .0070), (.010, -.0085, .0088), (.002, -.0010, .0085)], 11, 1)); out.append(hang([(.003, .0002, .0085), (.012, .0032, .0120), (.0225, -.0020, .0106), (.0280, -.0130, .0070), (.0240, -.0228, .0060), (.0165, -.0200, .0070), (.009, -.0095, .0088), (.002, -.0015, .0085)], 11, -1))
    out.append(hang([(.002, -.0010, .0070), (.0085, -.0120, .0082), (.0135, -.0260, .0072), (.0205, -.0400, .0048), (.0265, -.0500, .0036)], 5, 1)); out.append(hang([(.002, -.0010, .0070), (.0060, -.0130, .0086), (.0115, -.0290, .0078), (.0140, -.0430, .0062)], 5, -1))
    p, n = U.at(0, kl, .0062); x = unit(np.cross([0, 1, 0], n)); y = np.cross(n, x); th = np.radians([0, 72, 144, 216, 288, 360]); P, N, uv = [], [], []
    for i, (w, q) in enumerate(((1., -.15), (.86, .55), (0., 1.))):
        for j, t in enumerate(th): N.append(unit(x * np.cos(t) * w + y * np.sin(t) * w + n * (q + .1))); P.append(p + x * np.cos(t) * .0062 * w + y * np.sin(t) * .0046 * w + n * .0040 * q); uv.append((LX + 1 + j * 7, LY + 22 - i * 10))
    P, N = np.array(P), np.array(N); F = [f for i in range(2) for j in range(5) for f in (((6 * i + j, 6 * i + j + 1, 6 * i + j + 7), (6 * i + j, 6 * i + j + 7, 6 * i + j + 6)) if i == 0 else ((6 * i + j, 6 * i + j + 1, 6 * i + j + 7),))]; out.append((P, orient(P, F, N), np.array(uv, float), N)); return out

def tongue(U):
    """stands up out of the shaft in front of the shin"""
    cs = np.array([-.0225, -.0125, 0, .0125, .0225]); P = np.zeros((6, 5, 3)); up = unit(np.array([0, 1., -.10])); hi = np.array([.0040, .0095, .0118, .0108, .0050])
    for j, c in enumerate(cs):
        a, n = U.at(c, U.lmax - .0110, -.0008 if abs(c) < .02 else -.0022); b, m = U.at(c, U.lmax - .0008, -.0004 if abs(c) < .02 else -.0030); m = unit(m * [1, 0, 1]); P[:, j] = a, b, b + up * hi[j] * .75 - m * .0002, b + up * hi[j] - m * .0024, b + up * hi[j] * .60 - m * .0050, b - m * .0062 - [0, .0090, 0]
    uv = np.stack(np.meshgrid(TX + 2 + np.arange(5) / 4 * (TW - 4), TY + TH - 2 - np.array([0, .30, .62, .74, .86, 1.]) * (TH - 4)), -1); F = [f for i in range(5) for j in range(4) for f in ((5 * i + j, 5 * i + j + 1, 5 * i + j + 6), (5 * i + j, 5 * i + j + 6, 5 * i + j + 5))]; return P.reshape(-1, 3), np.array(F), uv.reshape(-1, 2), None
def tab(U, L):
    """the loop behind to pull them on by"""
    i = U.pb; e = U.e[:, i]; g = lambda d: (U.P1[np.searchsorted(e, d), i], unit(U.N0[np.searchsorted(e, d), i] * [1, 0, 1])); p = []
    for d, f in ((.0320, -.0016), (.0215, .0016), (.0090, .0030), (.0008, .0036)): a, n = g(d); p.append(a + n * f)
    a, n = g(.0008); up = np.array([0, 1., 0]); p += [a + up * .0072 + n * .0022, a + up * .0098 - n * .0022, a + up * .0058 - n * .0068, a - up * .0070 - n * .0090]; p = curve(p, 10); sd = unit(np.cross(up, n)); t = unit(np.gradient(p, axis=0)); o = unit(np.cross(sd, t)); o *= np.sign((o[1] * n).sum()); k = len(p); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; s = s / s[-1]; w = .0076; th = .0018; V, F, UV, N = [], [], [], []
    X = PX + 2 + s * (PW - 4)
    for off, sg in ((o * th, 1), (o * 0, -1)):                                            # outside, inside
        b = len(V); V += [q for i_ in range(k) for q in (p[i_] + off[i_] - sd * w, p[i_] + off[i_] + sd * w)]; N += [sg * o[i_] for i_ in range(k) for _ in (0, 1)]; UV += [q for i_ in range(k) for q in (((X[i_], PY + 2), (X[i_], PY + PH - 6)) if sg > 0 else ((X[i_], PY + PH - 6), (X[i_], PY + 2)))]; F += [f for i_ in range(k - 1) for f in ((b + 2 * i_, b + 2 * i_ + 1, b + 2 * i_ + 3), (b + 2 * i_, b + 2 * i_ + 3, b + 2 * i_ + 2))]
    for sg in (1, -1): b = len(V); V += [q for i_ in range(k) for q in (p[i_] + o[i_] * th + sg * sd * w, p[i_] + sg * sd * w)]; N += [sg * sd] * (2 * k); y = (PY + PH - 5, PY + PH - 1); y = y if sg > 0 else y[::-1]; UV += [q for i_ in range(k) for q in ((X[i_], y[0]), (X[i_], y[1]))]; F += [f for i_ in range(k - 1) for f in ((b + 2 * i_, b + 2 * i_ + 1, b + 2 * i_ + 3), (b + 2 * i_, b + 2 * i_ + 3, b + 2 * i_ + 2))]
    V, N = np.array(V), np.array(N); return V, orient(V, F, N), np.array(UV, float), N
def small(A):
    """laces, tongue, tab and the inside of the rim on the picture"""
    y, x = np.mgrid[0:LH, 0:LW] + .5; s, t = x / LW * .060, (y / LH - .5) * .0060; P = np.stack([s, t, 0 * s], -1); a = np.abs(np.sin(np.pi * (s + t * 1.1) / .0015)) * np.abs(np.sin(np.pi * (s - t * 1.1) / .0015)); g = noise(P, .0040, 61, 3); g2 = noise(P, .0008, 62); H = .00028 * a ** .6 + .00005 * g2; A.put(LX, LY, mix(np.zeros(a.shape + (3,)) + [58., 56, 53], (30, 29, 28), .75 * (1 - a ** .5)) * (1 + .13 * g + .07 * g2)[..., None], None, (.90 + 0 * a), .62 + .38 * a ** .5, 1. + 0 * a, bumps(.7 * H, .060 / LW, .0060 / LH))
    y, x = np.mgrid[0:TH, 0:TW] + .5; P = np.stack([x / TW * .045, y / TH * .055, 0 * x], -1); g = noise(P, .0060, 63, 3); d = np.minimum(np.minimum(x, TW - x) / TW * .045, 9); st, th = stitch(d - .0030, P[..., 1]); H = .00012 * g + st - .0004 * np.exp(-(d / .0012) ** 2); A.put(TX, TY, mix(mix(np.zeros(x.shape + (3,)) + [33., 32, 31], (50, 48, 45), .5 * sm(.4 + .6 * g)), (58, 56, 53), .7 * th), None, .66 + .04 * g, 1 + 0 * x, 1 + 0 * x, bumps(H, .045 / TW, .055 / TH))
    y, x = np.mgrid[0:PH, 0:PW] + .5; P = np.stack([x / PW * .085, y / PH * .018, 0 * x], -1); g = noise(P, .0050, 64, 3); rib = np.abs(np.sin(np.pi * P[..., 0] / .0011)); d = np.minimum(y - 2, PH - 6 - y).clip(0) * .0152 / (PH - 8); st, th = stitch(d - .0024, P[..., 0]); H = .00009 * rib + .8 * st; A.put(PX, PY, mix(mix(np.zeros(x.shape + (3,)) + [37., 36, 35], (62, 58, 53), .55 * sm(.3 + .6 * g)) * (.86 + .14 * rib)[..., None], (66, 63, 59), .6 * th), None, .88 + 0 * x, .8 + .2 * rib, 1 + 0 * x, bumps(H, .085 / PW, .018 / PH))
    y, x = np.mgrid[0:UL, 0:UW] + .5; P = np.stack([x / UW * .30, y / UL * .034, 0 * x], -1); g = noise(P, .0060, 65, 3); A.put(UX, UY, np.where((y > 20)[..., None], np.array([40., 39, 37]) + 6 * g[..., None], np.array([30., 28.5, 27]) + 4 * g[..., None]), None, np.where(y > 20, .62, .9), 1 + 0 * x, 1 + 0 * x, bumps(.0002 * g, .30 / UW, .034 / UL))
def bumps(H, dx, dy): gy, gx = np.gradient(H); return unit(np.stack([-gx / dx, gy / dy, 1 + 0 * H], -1))

def tangents(V, T, UV, N, weld=None):
    """along +u (v goes up)"""
    a, b, c = T.T; e1, e2 = V[b] - V[a], V[c] - V[a]; d1, d2 = UV[b] - UV[a], UV[c] - UV[a]; det = d1[:, 0] * d2[:, 1] - d1[:, 1] * d2[:, 0]; ok = np.abs(det) > 1e-12; t = np.zeros(e1.shape); t[ok] = (e1[ok] * d2[ok, 1:] - e2[ok] * d1[ok, 1:]) / det[ok, None]; ar = np.linalg.norm(np.cross(e1, e2), axis=1, keepdims=True); t = unit(t) * ar; w = np.arange(len(V)) if weld is None else weld; S = np.stack([np.bincount(w[T].ravel(), np.repeat(t[:, k], 3), len(V)) for k in range(3)], 1)[w]; S = S - N * (S * N).sum(1, keepdims=True); bad = np.linalg.norm(S, axis=1) < 1e-14; S[bad] = np.cross(N[bad], [.3, .5, .8]); return unit(S), det
def smooth(V, T, w): f = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); return unit(np.stack([np.bincount(w[T].ravel(), np.repeat(f[:, k], 3), len(V)) for k in range(3)], 1)[w])
def weights(P):
    """lower leg, foot, ball; P with heights over the ground"""
    leg = .5 * sm((P[:, 1] - .086) / .066); ball = sm((P[:, 2] - .042) / .064) * sm((.125 - P[:, 1]) / .03); return np.stack([leg, 1 - leg - ball * (1 - leg), ball * (1 - leg)], 1)

def make(log=print):
    t0 = time.time(); F = moves.Fit(); L = Last(F); P = grid(L); U = Upper(L, P); S = Sole(L); A = Atlas(); log(f'last, net and leather {time.time() - t0:.0f}s'); parts = []
    # leather
    Q, ux, uy = U.net(); m, k = Q.shape[:2]; id_ = np.arange(m * k).reshape(m, k); a, b, c, d = id_[:-1, :-1].ravel(), id_[1:, :-1].ravel(), id_[1:, 1:].ravel(), id_[:-1, 1:].ravel(); V = Q.reshape(-1, 3); one = np.linalg.norm(V[a] - V[c], axis=1) <= np.linalg.norm(V[b] - V[d], axis=1); T = np.concatenate([np.where(one[:, None], np.stack([a, b, c], 1), np.stack([a, b, d], 1)), np.where(one[:, None], np.stack([a, c, d], 1), np.stack([b, c, d], 1))]); w = id_.copy(); w[-1] = w[0]; w = w.ravel(); parts.append((V, T, np.stack([ux, uy], -1).reshape(-1, 2), smooth(V, T, w), w))
    parts.append(S.mesh() + (None,)); parts += [q + (None,) for q in laces(U)]; V, T, uv, _ = tongue(U); parts.append((V, T, uv, smooth(V, T, np.arange(len(V))), None)); parts.append(tab(U, L) + (None,)); names = ['leather', 'sole'] + ['laces'] * (len(parts) - 4) + ['tongue', 'tab']; count = {}
    V, T, UV, N, TG, kind = [], [], [], [], [], []; n = 0; mirror = 0
    for i, (v, t, uv, nn, w) in enumerate(parts): uv = np.stack([uv[:, 0] / TEX, 1 - uv[:, 1] / TEX], 1); g, det = tangents(v, t, uv, nn, w); mirror += (det < -1e-9).sum(); V.append(v); T.append(t + n); UV.append(uv); N.append(nn); TG.append(g); kind.append(np.full(len(t), names.index(names[i]))); n += len(v); count[names[i]] = count.get(names[i], 0) + len(t)
    V, T, UV, N, TG, kind = (np.concatenate(x) for x in (V, T, UV, N, TG, kind)); log(f'one boot: {len(T)} triangles, {len(V)} points', count, 'charts the wrong way round:', int(mirror))
    # paint
    A.put(UX, UY + UL, U.col, U.nhi, U.rgh, U.cav, 1 + 0 * U.rgh); small(A); S.paint(A); alb, nrm, orm, cover = bake(A, V, T, UV, N, TG, kind, L); log(f'picture used {cover.mean() * 100:.0f}% ; {time.time() - t0:.0f}s')
    W = weights(V); R = [V + [0, L.G, 0], N, TG]; mir = np.array([-1, 1, 1.]); M = dict(P=np.concatenate([R[0], R[0] * mir]), T=np.concatenate([T, T[:, ::-1] + len(V)]), UV=np.concatenate([UV, UV]), N=np.concatenate([N, N * mir]), TG=np.concatenate([TG, TG * mir]), W=np.concatenate([W, W]), side=np.repeat([0, 1], len(V))); M['kind'] = np.concatenate([kind, kind]); return M, (alb, nrm, orm), F, L

def bake(A, V, T, UV, N, TG, kind, L, rays=96):
    """what the fine surface has more than the net, seen from the net; and the shade it throws on itself"""
    sc = rts.EmbreeScene(); q = np.c_[UV[:, 0] * TEX, (1 - UV[:, 1]) * TEX, 0 * UV[:, 0]]; TriangleMesh(sc, q.astype(np.float32), T.astype(np.int32)); y, x = np.mgrid[0:TEX, 0:TEX]; o = np.stack([x + .5, y + .5, 0 * x + 1.], -1).reshape(-1, 3).astype(np.float32); r = sc.run(o, np.broadcast_to(np.float32([0, 0, -1]), o.shape).copy(), output=True, dists=np.full(len(o), 9, np.float32)); hit = r['primID'] >= 0; f = r['primID'][hit]; u, v = r['u'][hit][:, None], r['v'][hit][:, None]; t = T[f]; g = lambda a: a[t[:, 0]] * (1 - u - v) + a[t[:, 1]] * u + a[t[:, 2]] * v
    n, tg, p = unit(g(N)), unit(g(TG)), g(V); bt = g(np.cross(N, TG)); hi = A.nhi.reshape(-1, 3)[hit]; low = A.bump.reshape(-1, 3)[hit]; on = np.linalg.norm(hi, axis=1) > .5; k = np.einsum('nij,nj->ni', np.linalg.inv(np.stack([tg, bt, n], 2)[on]), hi[on]); ts = low.copy(); k[:, 2] = np.maximum(k[:, 2], .15); ts[on] = k; ts = unit(ts); kd = kind[f]
    sc = rts.EmbreeScene(); lv, lt = L.foot; TriangleMesh(sc, np.concatenate([V, lv - [0, L.G, 0]]).astype(np.float32), np.concatenate([T, lt + len(V)]).astype(np.int32)); half = np.zeros((TEX, TEX), bool); half[::2, ::2] = True; idx = np.where(hit)[0]; pick = half.ravel()[idx] & ~np.isin(kd, [2]); rng = np.random.default_rng(3); P0, N0 = p[pick], n[pick]; dark = np.zeros(len(P0)); O = (P0 + N0 * .0012).astype(np.float32)
    for _ in range(rays): z = rng.normal(size=P0.shape); z = unit(N0 + unit(z) * .999).astype(np.float32); s = sc.run(O, z, output=True, dists=np.full(len(O), .06, np.float32)); dark += np.where(s['primID'] >= 0, 1 - s['tfar'] / .06, 0)
    ao = np.ones(TEX * TEX); have = np.zeros(TEX * TEX, bool); ao[idx[pick]] = 1 - dark / rays; have[idx[pick]] = True; ii = distance_transform_edt(~have.reshape(TEX, TEX), return_distances=False, return_indices=True); ao = gaussian_filter(ao.reshape(TEX, TEX)[tuple(ii)], 1.2); ao[(A.mat > 2)] = 1
    cover = hit.reshape(TEX, TEX); out = np.zeros((TEX * TEX, 3)); out[..., 2] = 1; out[hit] = ts; ii = distance_transform_edt(~cover, return_distances=False, return_indices=True); fill = lambda a: a[tuple(ii)]; lace = np.zeros(TEX * TEX, bool); lace[idx[kd == 2]] = True; ao = np.where(lace.reshape(TEX, TEX), .85, ao); shade = (ao * A.cav).clip(.04, 1)
    b8 = lambda a: np.clip(np.round(a), 0, 255).astype(np.uint8); return b8(fill(A.alb)), b8(fill(out.reshape(TEX, TEX, 3)) * 127.5 + 127.5), b8(np.stack([fill(A.rgh), fill(shade), fill(A.mat.clip(0, 1))], -1) * 255), cover

def save(M, tex):
    np.savez_compressed(os.path.join(WORK, 'boots.npz'), **{k: (a.astype(np.int32) if k in ('T', 'side') else a.astype(np.float32)) for k, a in M.items() if k != 'kind'}); d = os.path.join(WORK, 'boots'); os.makedirs(d, exist_ok=True)
    for n, a in zip(('albedo', 'normal', 'rough'), tex): Image.fromarray(a).save(os.path.join(d, n + '.png'), optimize=True)

# --- looking at them: rays, a sky, one sun or lamp, matt light plus a GGX highlight
LIGHTS = dict(form=dict(sun=((0, 1, 0), (3.6, 3.6, 3.6)), sky=((.30, .31, .33), (.24, .24, .25)), gain=.62), shade=dict(sun=None, sky=((.62, .70, .82), (.80, .82, .84)), gain=1.0), low=dict(sun=((-.80, .30, -.55), (4.7, 3.8, 2.8)), sky=((.30, .42, .62), (.62, .58, .55)), gain=.62), lamp=dict(lamp=((-1.6, 4.2, -2.2), (24., 13.5, 4.6)), sky=((.010, .013, .022), (.030, .026, .024)), gain=2.6))
def look(M, tex, G, foot, eye, at, fov=20, W=900, H=900, light='low', grey=False, trousers=False, only=None, seed=0, nd=24, ns=12, ss=2, ground=True):
    K = dict(LIGHTS[light]); fwd = unit(np.array(at, float) - eye); rt = unit(np.cross(fwd, [0, 1, 1e-3])); lin = lambda a: (np.asarray(a, float) / 255) ** 2.2; P = M['P'].astype(float) - [0, G, 0]; T = M['T']; T = T if only is None else T[M['side'][T[:, 0]] == only]; K['sun'] = K.get('sun') and (unit(-rt * (.8 if light == 'low' else .75)  - fwd * .45 * [1, 0, 1] + [0, .30 if light == 'low' else .70, 0]), K['sun'][1]); v, t = foot; v = v - [0, G, 0]; t = t[v[t][:, :, 1].min(1) < .200]; v = np.where(v[:, 1:2] > .205, v * [1, 0, 1] + [0, .205, 0], v); legs = [(v, t), (v * [-1, 1, 1], t[:, ::-1])]; V, F, mat = [P], [T], [np.zeros(len(T), int)]; n = len(P)
    if trousers:
        th = np.linspace(0, 2 * np.pi, 41)[:-1]; hs = np.array([.088, .094, .12, .16, .22, .30, .5]); lean = lambda h: .1810 - .10 * (h - .10); tube_ = np.stack([np.stack([lean(h) + (.066 + .012 * np.cos(3 * th + 9 * h) * (h < .25)) * np.cos(th), 0 * th + h + .008 * np.sin(th) * (h < .1), -.066 + (.082 + .006 * np.sin(4 * th + 20 * h)) * np.sin(th)], 1) for h in hs]); i, j = np.meshgrid(np.arange(6), np.arange(40), indexing='ij'); a = (i * 40 + j).ravel(); b = (i * 40 + (j + 1) % 40).ravel(); tt = np.concatenate([np.stack([a, a + 40, b], 1), np.stack([b, a + 40, b + 40], 1)]); legs = [(tube_.reshape(-1, 3), tt), (tube_.reshape(-1, 3) * [-1, 1, 1], tt[:, ::-1])]
    if only is not None: legs = legs[only:only + 1]
    for v, t in legs: V.append(v); F.append(t + n); mat.append(np.full(len(t), 1)); n += len(v)
    V.append(np.array([[-9, 0, -9], [9, 0, -9], [9, 0, 9], [-9, 0, 9.]]) - [0, 0 if ground else 3., 0]); F.append(np.array([[0, 2, 1], [0, 3, 2]]) + n); mat.append(np.full(2, 2)); V, F, mat = np.concatenate(V), np.concatenate(F), np.concatenate(mat); sc = rts.EmbreeScene(); TriangleMesh(sc, V.astype(np.float32), F.astype(np.int32)); fn = unit(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])); nv = smooth(V, F, np.arange(len(V)))
    import view; e, d = view.cam(eye, at, fov, W * ss, H * ss); O = np.broadcast_to(e, d.shape).astype(np.float32); r = sc.run(O, d.astype(np.float32), output=True, dists=np.full(len(d), 50, np.float32)); hit = np.where(r['primID'] >= 0)[0]; f = r['primID'][hit]; m = mat[f]; u, w = r['u'][hit][:, None], r['v'][hit][:, None]; tr = F[f]; g = lambda a, k: a[tr[k, 0]] * (1 - u[k] - w[k]) + a[tr[k, 1]] * u[k] + a[tr[k, 2]] * w[k]; every = np.arange(len(hit)); p = g(V, every); N = unit(g(nv, every)); D = d[hit]; col = np.zeros(p.shape); rough = np.full(len(p), .9); ao = np.ones(len(p)); back = (fn[f] * D).sum(1) > 0
    b = np.where(m == 0)[0]; N[b] = unit(g(M['N'], b)); q = g(M['UV'], b)
    if grey: col[b] = .30; rough[b] = .75
    else:
        smp = lambda a: np.stack([map_coordinates(a[..., k].astype(float), [(1 - q[:, 1]) * TEX - .5, q[:, 0] * TEX - .5], order=1, mode='nearest') for k in range(3)], 1); tg = unit(g(M['TG'], b)); bt = np.cross(N[b], tg) * (1 - 2 * M['side'][tr[b, 0]])[:, None]; n3 = smp(tex[1]) / 127.5 - 1; N[b] = unit(tg * n3[:, :1] + bt * n3[:, 1:2] + N[b] * n3[:, 2:]); col[b] = lin(smp(tex[0])); o3 = smp(tex[2]) / 255; rough[b] = o3[:, 0]; ao[b] = o3[:, 1]
    x = np.where(m == 1)[0]; col[x] = lin((44, 45, 50)) if trousers else lin((150, 118, 100)); x = np.where(m == 2)[0]; col[x] = .10 * (1 + .22 * noise(p[x], .006, 90, 3) + .14 * noise(p[x], .06, 91, 2))[:, None] * [1.02, 1, .97]; N[x] = [0, 1, 0]
    N = np.where((N * D).sum(1, keepdims=True) > -.02, unit(N - D * ((N * D).sum(1, keepdims=True) + .02)), N); rng = np.random.default_rng(seed); o = (p + np.where(back[:, None], -fn[f], fn[f]) * 6e-4).astype(np.float32); top, hor = (np.array(a) for a in K['sky']); gnd = .13 * (top * .6 + hor * .4) + (0 if K.get('sun') is None else .045 * np.array(K['sun'][1]) * .3); sky = lambda q: hor + (top - hor) * np.clip(q[:, 1:2], 0, 1) ** .6
    def env(q, k): s = sc.run(o[k], q.astype(np.float32), output=True, dists=np.full(len(q), 6, np.float32)); k = s['primID']; return np.where((k < 0)[:, None], np.where(q[:, 1:2] > 0, sky(q), gnd), np.where((mat[np.maximum(k, 0)] == 2)[:, None], gnd, .012 * top))
    light_ = np.zeros(p.shape); spec = np.zeros(p.shape); al = np.maximum(rough ** 2, .02)[:, None]; F0 = .04; nv_ = np.maximum(-(N * D).sum(1, keepdims=True), .02); G1 = lambda c: 2 * c / (c + np.sqrt(al ** 2 + (1 - al ** 2) * c * c))
    near = np.where(m < 2)[0]; far = np.where(m == 2)[0]
    for k, n_ in ((near, nd), (far, max(nd // 3, 3))):
        for _ in range(n_): light_[k] += env(unit(N[k] + unit(rng.normal(size=(len(k), 3))) * .999), k) / n_
    t1 = unit(np.cross(N, [.31, .52, .79])); t2 = np.cross(N, t1)
    G1k = lambda c, al: 2 * c / (c + np.sqrt(al ** 2 + (1 - al ** 2) * c * c))
    for _ in range(ns):
        k = near; a, c = rng.random((2, len(k), 1)); ak = al[k]; ct = np.sqrt((1 - a) / (1 + (ak ** 2 - 1) * a)); st = np.sqrt(1 - ct ** 2); h = t1[k] * st * np.cos(2 * np.pi * c) + t2[k] * st * np.sin(2 * np.pi * c) + N[k] * ct; vh = np.maximum(-(D[k] * h).sum(1, keepdims=True), 1e-3); l = D[k] + 2 * vh * h; nl = (N[k] * l).sum(1, keepdims=True); Fr = F0 + (1 - F0) * (1 - vh) ** 5; spec[k] += np.where(nl > 0, env(l, k) * Fr * G1k(np.maximum(nl, 1e-3), ak) * G1k(nv_[k], ak) * vh / (nv_[k] * np.maximum(ct, 1e-3)), 0) / ns
    light_ *= ao[:, None]; spec *= ao[:, None] ** .8; rgb = col * light_
    for key in ('sun', 'lamp'):
        if K.get(key) is None: continue
        q, E = np.array(K[key][0], float), np.array(K[key][1], float); l = np.broadcast_to(unit(q), p.shape) if key == 'sun' else unit(q - p); E = np.broadcast_to(E, p.shape) if key == 'sun' else E / ((q - p) ** 2).sum(1, keepdims=True); vis = 0
        for _ in range(6): vis = vis + (sc.run(o, unit(l + .012 * rng.normal(size=p.shape)).astype(np.float32), dists=np.full(len(o), 9, np.float32)) < 0)[:, None] / 6
        nl = np.maximum((N * l).sum(1, keepdims=True), 0); h = unit(l - D); nh = np.maximum((N * h).sum(1, keepdims=True), 0); vh = np.maximum((l * h).sum(1, keepdims=True), 0); DD = al ** 2 / (np.pi * (nh ** 2 * (al ** 2 - 1) + 1) ** 2); Fr = F0 + (1 - F0) * (1 - vh) ** 5; rgb = rgb + E * vis * nl * (col / np.pi * (1 - Fr) + DD * Fr * G1(np.maximum(nl, 1e-3)) * G1(nv_) / (4 * np.maximum(nl, 1e-3) * nv_))
    im = np.zeros((W * H * ss * ss, 3)) + sky(d) * .5; im[hit] = rgb + spec; im = im.reshape(H, ss, W, ss, 3).mean((1, 3)) * K['gain'] * 1.5; im = im * (2.51 * im + .03) / (im * (2.43 * im + .59) + .14); return (np.clip(im, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)

OUT = os.path.join(os.environ.get('HUMAN_OUT', os.path.join(os.path.dirname(os.path.abspath(WORK)), 'out')), 'boots')
VIEWS = dict(behind=((0, .50, -1.12), (0, .085, -.02), 24, None), side=((1.02, .24, .01), (.19, .078, .01), 20, 0), front=((.62, .50, .98), (.02, .062, .02), 27, None), top=((0, 1.28, .03), (0, .05, .012), 23, None))
def previews(M, tex, F, L, W=800, H=700):
    """left the bare shape, right as he wears them; and from behind under three lights"""
    os.makedirs(OUT, exist_ok=True); shot = lambda v, l, **k: look(M, tex, L.G, L.foot, *(np.array(a, float) for a in VIEWS[v][:2]), VIEWS[v][2], W, H, l, only=VIEWS[v][3], nd=14, ns=8, **k)
    def put(ims, name): im = np.concatenate(ims, 1); Image.fromarray(im).save(os.path.join(OUT, name + '.jpg'), quality=84); print(name, os.path.getsize(os.path.join(OUT, name + '.jpg')) // 1024, 'KB', flush=True)
    for v, l in (('behind', 'low'), ('side', 'shade'), ('front', 'low'), ('top', 'shade')): put([shot(v, 'form', grey=True), shot(v, l)], v)
    put([shot('behind', l, trousers=True) for l in ('low', 'shade', 'lamp')], 'worn')

if __name__ == '__main__':
    M, tex, F, L = make(); save(M, tex); print('both boots:', len(M['T']), 'triangles,', len(M['P']), 'points', flush=True)
    if 'nolook' not in sys.argv: previews(M, tex, F, L)
