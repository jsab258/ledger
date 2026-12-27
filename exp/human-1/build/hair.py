"""Hair, one strand at a time: where each grows, which way it lies, how long it is, what shade it has.
Each strand hangs on two points of the skin (its root and the place its tip lies over), so it goes along when he speaks.
usage: hair.py   (after assemble.py)"""
import numpy as np, os, sys, time, json
from scipy.spatial import cKDTree
import man, mesh, skin, pack, bake, body, gnm
from skin import noise, sstep, blur
T0 = time.time(); log = lambda *a: print(f'{time.time() - T0:7.1f}', *a, flush=True)
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)

class Head:
    """what the hair needs to know of the skin: a surface to stand on, in mm."""
    def __init__(h, R=2048):
        h.g = g = man.load(); h.I = man.identity(g); h.sk = sk = man.Skin(g); h.full = g.bind(h.I); v = h.full[sk.ids]; h.s = s = skin.Sheet(g, sk, v, R); h.R = R
        z = np.load(os.path.join(man.WORK, 'zones.npz')); h.Z = {k: z[k] for k in z.files}; import cv2
        H = z['H']; H = cv2.resize(H, (R, R)) if H.shape[0] != R else H; h.Z = {k: (cv2.resize(a, (R, R)) if a.ndim == 2 and a.shape[0] != R else a) for k, a in h.Z.items()}
        low = skin.coarse(s, H); h.low = low
        p2 = sk.L2 @ v; n2 = mesh.normals(p2, sk.q2); vid, uvv, _ = body.split(sk.q2, sk.uv2, sk.n2); d = np.zeros(sk.n2); d[vid] = h.at(low, uvv); h.V = p2 * 1000 + n2 * d[:, None]; h.N = n2; h.tree = cKDTree(h.V)
        P1 = sk.L1 @ v; vid, uvv, qs = body.split(sk.q1, sk.uv1, sk.n1); h.anchor = P1[vid] * 1000; h.atree = cKDTree(h.anchor); h.nv = len(vid); h.aN = mesh.normals(P1, sk.q1)[vid]
        h.quads1, h.P1 = sk.q1, P1; h.rng = np.random.default_rng(58)
    def at(h, im, uv):
        R = im.shape[0]; x = np.clip((uv[:, 0] * R).astype(int), 0, R - 1); y = np.clip(((1 - uv[:, 1]) * R).astype(int), 0, R - 1); return im[y, x]
    def roots(h, dens, seed):
        """dens: hairs a square centimetre, over the sheet. returns place, normal, sheet place, picture index"""
        r = np.random.default_rng(seed); s = h.s; p = dens / 100 * s.scale ** 2 * s.m; y, x = np.where(r.random(p.shape) < p); a, b = r.random(len(x)) - .5, r.random(len(x)) - .5
        P = s.Pf[y, x] + s.du[y, x] * a[:, None] + s.dv[y, x] * b[:, None] + s.N[y, x] * h.low[y, x][:, None]; return P, unit(s.N[y, x]), np.stack([s.u[y, x] + a / h.R, s.v[y, x] - b / h.R], 1), (y, x)
    def height(h, p):
        d, i = h.tree.query(p, k=3); w = 1 / (d + .15); w /= w.sum(1, keepdims=True); q = (h.V[i] * w[..., None]).sum(1); n = unit((h.N[i] * w[..., None]).sum(1)); return ((p - q) * n).sum(1), n

def turn(d, n, a):
    """turn d round n by a"""
    c, s = np.cos(a)[:, None], np.sin(a)[:, None]; return d * c + np.cross(n, d) * s + n * (d * n).sum(1, keepdims=True) * (1 - c)

def grow(h, p0, n0, flow, L, K, up, ht, seed, stiff=.72, grav=.0, curl=.10, low=.35, tip=None, follow=1.0, drop=.55):
    """p0 roots, flow(p, n) wanted direction along the skin, L length, up: how steeply it leaves the skin (radians), ht: the height above the skin it settles at."""
    r = np.random.default_rng(seed); n = len(p0); P = np.zeros((n, K, 3)); P[:, 0] = p0; f = flow(p0, n0); d = unit(f * np.cos(up)[:, None] + n0 * np.sin(up)[:, None]); st = (L / (K - 1))[:, None]; ax = unit(r.normal(size=(n, 3))); c1 = r.normal(0, 1, (n, 3)); c2 = r.normal(0, 1, (n, 3)); p = p0.copy(); w1 = r.uniform(.5, 1.6, n)[:, None]; ph = r.uniform(0, 6.28, n)[:, None]
    for k in range(1, K):
        t = k / (K - 1); p = p + d * st; hh, nn = h.height(p); lo = np.minimum(low, .12 + low * k * st[:, 0] / 2.5); p = p + nn * np.maximum(lo - hh, 0)[:, None]; hh = np.maximum(hh, lo); P[:, k] = p
        f = flow(p, nn); lift = np.clip((ht - hh) / np.maximum(st[:, 0] * 2.2, .5), -drop, .75)[:, None]
        w = f * follow + nn * lift + np.array([0, -1, 0]) * grav + curl * (c1 * np.sin(ph + 5 * t * w1) + c2 * np.cos(ph * 1.7 + 4 * t * w1))
        d = unit(d * stiff + unit(w) * (1 - stiff))
    return P

def clump(P, size, power, seed, tight=.35, start=.15, tell=False):
    """neighbours lean together toward their tips, as greasy or combed hair does; size: hairs a lock."""
    r = np.random.default_rng(seed); n, K = P.shape[:2]; m = max(int(n / size), 1); lead = r.choice(n, m, replace=False); _, j = cKDTree(P[lead, 0] + r.normal(0, .3, (m, 3))).query(P[:, 0]); G = P[lead][j]; s = (power * r.uniform(.35, 1.25, m))[j]; s *= r.uniform(.3, 1.15, n)
    t = np.linspace(0, 1, K)[None, :, None]; w = np.clip(s[:, None, None] * np.clip((t - start) / (1 - start), 0, 1) ** 1.15, 0, .93); off = (P[:, :1] - G[:, :1]) * tight + r.normal(0, .10, (n, 1, 3)) * (1 + 1.2 * t)
    P = P * (1 - w) + (G + off) * w; return (P, j) if tell else P

def shade(mel, warm, r, white=(.93, .92, .895), s=(1.15, 1.62, 2.35)):
    """mel 0 white .. 1 black-brown; warm: the yellow that tobacco leaves"""
    s = np.array(s); c = np.array(white) * np.exp(-(mel[:, None] ** 1.25) * s * 1.55); c = c * np.exp(-warm[:, None] * np.array([.03, .22, .62])); return np.clip(c * np.exp(r.normal(0, .05, (len(mel), 1))), .01, .97)

def mix(r, n, parts):
    """parts: (share, low, high)"""
    p = np.array([a for a, _, _ in parts]); k = r.choice(len(parts), n, p=p / p.sum()); lo = np.array([b for _, b, _ in parts])[k]; hi = np.array([c for _, _, c in parts])[k]; return r.uniform(lo, hi)

def lid_edges(h):
    """the line where lid meets eye, found by looking at him from the front with rays. returns for each eye (upper, lower) lists of points in mm"""
    import assemble; balls = assemble.ball_fit(); q = h.quads1; tri = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); out = []
    for c, rad in balls:
        th = np.linspace(0, np.pi, 90); ph = np.linspace(0, 2 * np.pi, 180, endpoint=False); T, F = np.meshgrid(th, ph, indexing='ij'); bv = c + rad * np.stack([np.sin(T) * np.cos(F), np.cos(T), np.sin(T) * np.sin(F)], -1).reshape(-1, 3); i = np.arange(90 * 180).reshape(90, 180); a, b = i[:-1], i[1:]; bt = np.concatenate([np.stack([a, np.roll(a, -1, 1), b], -1).reshape(-1, 3), np.stack([np.roll(a, -1, 1), np.roll(b, -1, 1), b], -1).reshape(-1, 3)])
        tr = bake.Tracer([(h.P1, tri), (bv, bt)]); up, lo = [], []
        for x in np.linspace(c[0] - .019, c[0] + .019, 191):
            y = np.linspace(c[1] - .012, c[1] + .012, 481); o = np.stack([np.full_like(y, x), y, np.full_like(y, .3)], 1); r = tr.hit(o, np.tile([0, 0, -1.], (len(y), 1))); pid = r['primID']; eye = pid >= len(tri)
            if eye.sum() < 4: continue
            j = np.where(eye)[0]; z = lambda k: .3 - r['tfar'][k]
            for lst, k in ((up, min(j[-1] + 1, 480)), (lo, max(j[0] - 1, 0))):
                if not eye[k] and pid[k] >= 0: lst.append((x, y[k], z(k)))
        out.append((np.array(up) * 1000, np.array(lo) * 1000))
    return out

def make(h):
    s = h.s; Z = h.Z; r = h.rng; x, y, z = s.Pf[..., 0], s.Pf[..., 1], s.Pf[..., 2]; ax = np.abs(x); G = []; one = lambda n, v: np.full(n, float(v)); down = np.array([0, -1., 0]); N = lambda mm, sd, o=2: noise(s.P, s.m, mm, sd, o)
    tang = lambda d, n: unit(d - n * (d * n).sum(1, keepdims=True))
    def put(name, P, rad, col, **k):
        # nothing grows on the inside of lips and cheeks
        p = P[:, 0]; c = np.where((np.abs(p[:, 0]) < 32) & (p[:, 1] > 200) & (p[:, 1] < 262) & (p[:, 2] > 50))[0]; A = h.anchor[h.anchor[:, 2] > 50]; keep = np.ones(len(P), bool)
        if len(c): keep[c] = p[c, 2] > A[cKDTree(A[:, :2]).query(p[c, :2], k=14)[1], 2].max(1) - 7
        P, rad, col = P[keep], rad[keep], col[keep]; log(name, 'inside the mouth and left out', int((~keep).sum())); G.append(dict(name=name, P=P, rad=rad, col=col, **k)); log(name, len(P), 'strands of', P.shape[1], 'points; mean length', round(float(np.linalg.norm(np.diff(P, axis=1), axis=2).sum(1).mean()), 1))
    # ---- the wreath: combed back over the ears, down at the back
    wr = Z['wreath'].astype(np.float32); swirl = N(18, 511) * .34 + N(7, 512) * .25; thin = np.clip(wr, 0, 1); patch = 1 - .35 * sstep(.1, .9, N(7, 513))
    P0, N0, uv, ij = h.roots(150 * thin ** 1.35 * patch, 1); cl = sstep(300, 236, P0[:, 1]) * sstep(20, -10, P0[:, 2]); k = r.random(len(P0)) > .55 * sstep(268, 232, P0[:, 1]) * cl; P0, N0, uv, ij, cl = P0[k], N0[k], uv[k], tuple(q[k] for q in ij) if isinstance(ij, tuple) else ij[k], cl[k]; n = len(P0); w = wr[ij]; a = swirl[ij]          # towards the nape the clippers: shorter and thinner, the skin shows through
    def flow(p, nn):
        X, Y, Zz = p.T; sx = np.sign(X); back = sstep(-8, -62, Zz)[:, None]; burn = (sstep(322, 306, Y) * sstep(4, 14, Zz))[:, None]; nape = sstep(262, 236, Y)[:, None]
        d = np.stack([0 * X, one(len(X), -.62), one(len(X), -.78)], 1) * (1 - back) + np.stack([-.10 * sx, one(len(X), -1), one(len(X), -.05)], 1) * back; d = d * (1 - burn) + np.stack([0 * X, one(len(X), -1), one(len(X), -.12)], 1) * burn; d = d * (1 - nape) + np.stack([-.22 * sx, one(len(X), -1), one(len(X), 0)], 1) * nape
        return turn(tang(d, nn), nn, a)
    L = 21 * sstep(.02, .8, w) ** .75 * (1 - .90 * cl) * (1 - .45 * sstep(318, 296, P0[:, 1]) * sstep(4, 12, P0[:, 2])); ear = np.minimum(np.linalg.norm((P0 - np.array([74, 300, -4])) * [.2, 1, 1], axis=1), 99); L *= .50 + .50 * sstep(18, 42, np.where(P0[:, 2] > -30, ear, 99)); L = np.maximum(L, 1.8) * r.lognormal(0, .20, n) * (1 + .15 * np.clip(N(12, 514)[ij], -1, 1))
    ht = (.6 + 3.7 * r.random(n) ** 1.3) * np.clip(L / 14, .16, 1.25) * (.30 + .70 * w); P = grow(h, P0, N0, flow, L, 9, r.normal(.80, .22, n).clip(.2, 1.35), ht, 2, stiff=.66, curl=.15, low=.5, drop=2.2)
    P, j1 = clump(P, 44, .78, 3, tell=True); P, j2 = clump(P, 8, .62, 4, tell=True); lock = .44 * (r.random(n)[j1] - .5) + .30 * (r.random(n)[j2] - .5)          # every lock has its own grey
    grey = N(20, 515)[ij] * .5 + .5; m = mix(r, n, [(.40, .03, .18), (.35, .24, .50), (.25, .50, .86)]) ; m = .36 + .62 * (m - .36) + .16 * N(5, 516)[ij] + lock; m = np.clip(m * (1.15 - .30 * sstep(-30, 30, P0[:, 2]) - .25 * grey), 0, 1); put('wreath', P, r.normal(.038, .008, n).clip(.018, .06) * (.55 + .45 * w), shade(m, one(n, .0), r, s=(1.42, 1.66, 1.98)), shadow=1)
    # ---- where the barber's clippers ran out: short thin hair past the edge, so that it ends nowhere in particular
    edge = np.clip(blur(thin, 8, s.md) * 1.9, 0, 1) * (1 - thin) ** .7 * s.m * (1 - np.clip(Z['ears'] * 3, 0, 1)); P0, N0, uv, ij = h.roots(62 * edge ** 1.3, 17); n = len(P0); a = swirl[ij] + r.normal(0, .22, n); L = (1.3 + 4.6 * edge[ij] ** 1.5) * r.lognormal(0, .28, n)
    P = grow(h, P0, N0, flow, L, 5, r.normal(.55, .2, n).clip(.1, 1.2), r.uniform(.4, 1.5, n), 19, stiff=.72, curl=.12, low=.15); put('fade', P, r.normal(.027, .005, n).clip(.015, .04), shade(mix(r, n, [(.40, .05, .20), (.40, .28, .5), (.20, .5, .8)]), one(n, .0), r, s=(1.42, 1.66, 1.98)), shadow=1)
    # ---- the pate: what is left up there
    scalp = sstep(.765, .80, s.v + .012 * N(14, 521)) * (1 - thin) * s.m * (1 - np.clip(Z['ears'], 0, 1)); near = np.clip(blur(thin, 9, s.md) * 1.6, 0, 1); P0, N0, uv, ij = h.roots(scalp * (5 + 45 * near ** 1.6), 11); n = len(P0)
    cb = lambda p, nn: turn(tang(np.stack([.25 * np.sign(p[:, 0]) * sstep(20, 60, np.abs(p[:, 0])), one(len(p), -.05), one(len(p), -1)], 1), nn), nn, a2); a2 = (N(18, 522) * .8)[ij] + r.normal(0, .3, n)
    L = np.where(r.random(n) < .16, r.uniform(14, 34, n), r.uniform(3, 10, n)); P = grow(h, P0, N0, cb, L, 9, r.normal(.5, .25, n).clip(.08, 1.2), r.uniform(.5, 3.0, n), 12, stiff=.74, curl=.24, low=.25); P = clump(P, 6, .5, 13, tight=.2); put('pate', P, r.uniform(.010, .021, n), shade(mix(r, n, [(.8, .02, .15), (.2, .2, .5)]), one(n, .03), r), shadow=1)
    # ---- the moustache
    lip = lambda a: h.at(s.Pf, np.array([a]))[0]; cor = lip((.55, .471)); mid = .5 * (lip((.5, .487))[1] + lip((.5, .458))[1]); log('corner of the mouth', cor.round(1), 'middle line', round(mid, 1)); ym = lambda X: mid + (cor[1] - mid) * np.clip(np.abs(X) / abs(cor[0]), 0, 1.2) ** 2
    # both halves are brothers, not twins: the same locks to left and right, each with a little of its own
    sym = lambda mm, sd, k=.3: (1 - k) * (lambda A: np.where(x > 0, A[:, ::-1], A))(N(mm, sd)) + k * N(mm, sd + 900)
    tash = np.clip(Z['tash'], 0, 1); P0, N0, uv, ij = h.roots(205 * tash ** .7 * (1 - .3 * sstep(.2, .9, N(4, 531))), 21); n = len(P0); a3 = (sym(8, 532, .2) * .42 * np.where(x > 0, -1, 1) * np.clip(ax / 7, 0, 1) + N(3.2, 533) * .16)[ij] + r.normal(0, .15, n) + np.where(r.random(n) < .12, r.normal(0, .42, n), 0)
    def tf(p, nn):
        X = p[:, 0]; q = np.abs(X); sx = np.sign(X + r0); o = np.interp(q, [0, 3, 10, 20, 28, 34, 44], [.10, .30, .62, .80, .62, .34, .10]); return turn(unit(np.stack([sx * o, one(len(X), -1), .10 + 0 * X], 1) - .55 * nn * (np.stack([sx * o, one(len(X), -1), 0 * X], 1) * nn).sum(1, keepdims=True)), nn, a3)
    r0 = r.normal(0, 1.1, n); q = np.abs(P0[:, 0]); cut = ym(P0[:, 0]) + np.interp(q, [0, 12, 21, 26, 31, 37, 44], [1.5, 1.3, .1, -3.0, -7.8, -12.6, -13.5]) + 1.0 * sym(4.5, 536)[ij] * np.interp(q, [0, 14, 26, 34], [.4, .45, .8, .4]) + r.normal(0, 1, n) * np.interp(q, [0, 18, 32], [.5, .8, 2.3]); L = np.clip((P0[:, 1] - cut) * np.interp(q, [0, 10, 20, 30, 40], [1.12, 1.24, 1.34, 1.24, 1.12]), 5.5, 31) * r.normal(1, .07, n)
    ht = 1.4 + 5.6 * sstep(234, 253, P0[:, 1]) + 3.0 * sstep(15, 29, q) * sstep(224, 236, P0[:, 1]) + r.uniform(-.9, 1.8, n); up_, ht = r.normal(.62, .18, n).clip(.15, 1.2), np.maximum(ht, .7); go = lambda: grow(h, P0, N0, tf, L, 13, up_, ht, 22, stiff=.80, grav=.22, curl=.15, low=.55, follow=1.0); P = go()
    for _ in range(2): e = P[:, -1] - P[:, 5]; a3 = np.where((e[:, 0] * np.sign(P0[:, 0]) < .16 * np.abs(e[:, 1])) & (q > 11), a3 * .15, a3); P = go()          # no lock grows across the others into the mouth
    Pf = P; P, k1 = clump(P, 34, .84, 23, tight=.24, tell=True); P, k2 = clump(P, 7, .50, 24, tight=.35, tell=True); kc = np.interp(q, [0, 15, 27], [.42, .5, 1])[:, None, None]; P = Pf + (P - Pf) * kc;         # cut with scissors over the mouth: there the edge is a brush, not a row of points
    t1, t2 = r.random(n)[k1], r.random(n)[k2]; stray = r.random(n) < .09; P = np.where(stray[:, None, None], P + (r.normal(0, 1, (n, 1, 3)).clip(-1.4, 1.4) * np.linspace(0, 1, 13)[None, :, None] ** 1.5 * np.interp(q, [0, 20, 30], [.5, .7, 1.7])[:, None, None]), P)
    u_ = .30 * t1 + .40 * t2 + .30 * r.random(n); u_ = np.argsort(np.argsort(u_)) / n; pw = .27 + .19 * sstep(5, 30, q); pd = .36 - .13 * sstep(5, 28, q) + .10 * sstep(240, 254, P0[:, 1]); m = np.interp(u_, [0, pw.mean() * .5, pw.mean(), 1 - pd.mean(), 1 - .45 * pd.mean(), 1], [.05, .14, .29, .54, .73, .96]) + (.36 - pw) * .55 + (pd - .30) * .6 + r.normal(0, .06, n) + .12 * N(3.4, 534)[ij]; hm = h.height(P[:, 6])[0]; rk = np.argsort(np.argsort(hm)) / n; m = np.clip(m + .17 * np.clip(.5 - rk, -.10, .5) + .03, 0, 1) * (1 - .30 * sstep(247, 239, P0[:, 1]) * sstep(27, 17, q)); wm = .06 * np.exp(-(P0[:, 0] / 14) ** 2) * sstep(252, 236, P0[:, 1]) * r.uniform(.2, 1.4, n) * .7 + .0; put('tash', P, r.normal(.050, .015, n).clip(.024, .092), shade(m, wm, r, s=(1.26, 1.62, 2.12)), shadow=1, ymouth=float(mid), wide=float(abs(cor[0])), ycor=float(cor[1]))
    # ---- the brows: they thicken and run wild with age
    for side in (1, -1):
        sp = np.array([(.5315, .6625), (.547, .6715), (.566, .6780), (.585, .6785), (.603, .6735), (.6185, .6630)]); sp[:, 1] += .0 if side > 0 else -.0022; wd = np.array([3.6, 5.0, 4.6, 3.9, 3.0, 1.5]) * (1 if side > 0 else 1.06); C = skin.spline(sp, 24); W = np.interp(np.linspace(0, 5, len(C)), np.arange(6), wd); U = np.where(side > 0, s.u, 1 - s.u); on = (U > .515) & (U < .635) & (s.v > .645) & (s.v < .695); yy, xx = np.where(on); q = np.stack([U[on], s.v[on]], 1); d, j = cKDTree(C).query(q); k = 1000 * d * (s.scale[on].mean() * h.R / 1000); dens = np.zeros((h.R, h.R), np.float32); e = k / W[j]; dens[yy, xx] = np.clip(1 - e ** 2.2, 0, 1) * (175 - 40 * (j / len(C))) * (1 + .5 * N(2.5, 540 + side, 2)[on]).clip(.25, 1.6)
        T = np.gradient(C, axis=0); P0, N0, uv, ij = h.roots(dens, 31 + side); n = len(P0); qu = np.stack([np.where(side > 0, uv[:, 0], 1 - uv[:, 0]), uv[:, 1]], 1); _, j = cKDTree(C).query(qu); al = j / len(C); si = np.sign((qu[:, 1] - C[j, 1])) * np.linalg.norm(qu - C[j], axis=1) * s.md * h.R / W[j]
        # which way: up at the inner end, then outward, a little down at the tail; the upper row lies down over the lower one
        an = np.interp(al, [0, .15, .4, .75, 1], [1.25, .78, .36, .10, -.12]) - .42 * si + r.normal(0, .16, n) + N(5, 542 + side)[ij] * .25
        def bf(p, nn, an=an, side=side): out = tang(np.tile([side * 1., 0, 0], (len(p), 1)), nn); upw = tang(np.tile([0, 1., 0], (len(p), 1)), nn); return unit(out * np.cos(an)[:, None] + upw * np.sin(an)[:, None])
        tail = sstep(.42, .82, al); wild = r.random(n) < .10 * (1 - .8 * tail); L = np.interp(al, [0, .2, .6, 1], [8.0, 10.5, 9.4, 5.6]) * r.lognormal(0, .18, n) * np.where(wild, 1.65, 1); P = grow(h, P0, N0, bf, L, 8, r.normal(.50, .16, n).clip(.1, 1) * (1 - .62 * tail) + .35 * wild, r.uniform(.5, 2.0, n) * (1 - .6 * tail) + 3.5 * wild * r.random(n), 33 + side, stiff=.80, curl=.10, grav=.02, low=.30); P = clump(P, 7, .5, 35 + side, tight=.35)
        put(f'brow{side}', P, r.normal(.040, .007, n).clip(.024, .058) * np.where(wild, 1.2, 1), shade(np.where(wild, r.uniform(.02, .2, n), mix(r, n, [(.20, .03, .20), (.28, .38, .62), (.52, .68, 1.0)])), one(n, .06), r), shadow=1)
    # ---- lashes: short and few
    for e, (up, lo) in enumerate(lid_edges(h)):
        for nm, E, cnt, ln, tilt in (('up', up, 215, 8.4, 1), ('lo', lo, 95, 4.6, -1)):
            E = E[np.argsort(E[:, 0])]; k = np.ones(9) / 9; E = np.stack([np.convolve(np.pad(E[:, i], 4, mode='edge'), k, 'valid') for i in range(3)], 1); cl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(E, axis=0), axis=1))]; t = .05 + .92 * (np.arange(cnt) + r.uniform(0, 1, cnt)) / cnt; t = t + .012 * np.sin(t * 90); p0 = np.stack([np.interp(t.clip(0, 1) * cl[-1], cl, E[:, i]) for i in range(3)], 1); c = h.full[h.g.groups[('left_eye', 'right_eye')[e]] > 0].mean(0) * 1000; p0 += np.stack([0 * t, r.uniform(.05, .45, cnt) if tilt > 0 else -r.uniform(1.0, 1.6, cnt), r.uniform(.15, .75, cnt)], 1); hh, nn = h.height(p0); p0 -= nn * np.maximum(hh, 0)[:, None] * .9
            f = (p0[:, 0] - E[:, 0].mean()) / np.ptp(E[:, 0]) * 2; dirv = unit(np.stack([.55 * f + r.normal(0, .13, cnt), tilt * r.normal(-.02 if tilt > 0 else .38, .10, cnt), one(cnt, 1)], 1)); L = ln * (1 - .35 * np.abs(f + (-.25 if e == 0 else .25)) ** 2).clip(.4, 1) * r.lognormal(0, .16, cnt); K = 7; P = np.zeros((cnt, K, 3)); P[:, 0] = p0; d = dirv; b = np.array([0, tilt * .115, -.01]) * r.uniform(.5, 1.35, (cnt, 1))
            for i in range(1, K): P[:, i] = P[:, i - 1] + d * (L / (K - 1))[:, None]; d = unit(d + b)
            P = clump(P, 2.6, .55, 41 + e * 2 + (tilt > 0), tight=.45, start=.3); put(f'lash {e} {nm}', P, r.normal(.060 if tilt > 0 else .043, .007, cnt).clip(.026, .076), shade(mix(r, cnt, [(.90, .85, 1.15), (.10, .2, .5)]), one(cnt, 0), r), shadow=1)
    # ---- ears and nostrils
    dens = np.zeros((h.R, h.R), np.float32); [np.maximum(dens, a * s.bump(u, v, ru, rv), out=dens) for u, v, ru, rv, a in ((.779, .585, .006, .011, 34), (.221, .585, .006, .011, 28))]; P0, N0, uv, ij = h.roots(dens, 51); n = len(P0); a5 = r.normal(0, .8, n)
    ef = lambda p, nn: turn(tang(np.stack([np.sign(p[:, 0]) * .6, one(len(p), -.3), one(len(p), .8)], 1), nn), nn, a5); P = grow(h, P0, N0, ef, r.uniform(2, 6, n), 7, r.normal(.9, .25, n), r.uniform(1, 3, n), 52, stiff=.8, curl=.2, low=.2); put('ear', P, r.uniform(.014, .026, n), shade(mix(r, n, [(.8, .02, .2), (.2, .3, .6)]), one(n, 0), r), shadow=0)
    # ---- the evening's stubble
    be = np.clip(Z['beard'], 0, 1); P0, N0, uv, ij = h.roots(112 * be ** .7 * (1 - .75 * tash) * (1 - .25 * sstep(0, 1, N(8, 561))) + 26 * np.clip(blur(tash, 2.5, s.md) - tash, 0, 1), 61); n = len(P0); a6 = (N(14, 562) * .7)[ij] + r.normal(0, .28, n)
    sf = lambda p, nn: turn(tang(np.stack([.30 * np.sign(p[:, 0]) * sstep(4, 30, np.abs(p[:, 0])), one(len(p), -1) * np.where(p[:, 1] < 200, -.2, 1), one(len(p), .0)], 1), nn), nn, a6); L = r.lognormal(np.log(1.02), .36, n) * (.7 + .3 * be[ij]); P = grow(h, P0, N0, sf, L, 3, r.normal(.62, .2, n).clip(.15, 1.3), one(n, 1), 62, stiff=.8, curl=.05, low=.02)
    chin = sstep(40, 10, np.abs(P0[:, 0])) * sstep(228, 205, P0[:, 1]); m = mix(r, n, [(.13, .20, .34), (.45, .34, .58), (.42, .50, .70)]) * (1 - .10 * chin); put('stubble', P, r.normal(.041, .009, n).clip(.022, .060), shade(m, one(n, .02), r), shadow=1)
    # ---- the down on the skin that only shows against the light
    ok = s.m * (1 - np.clip(Z['lips'] * 2, 0, 1)) * (1 - np.clip(Z['lids'] * 1.6, 0, 1)) * (1 - np.clip(tash * 2, 0, 1)) * (1 - np.clip(thin * 1.5, 0, 1)) * sstep(.16, .20, s.v); ok = ok * (1 - .92 * sstep(48, 66, np.degrees(np.arctan2(ax, z - 5))) * sstep(250, 236, y)); P0, N0, uv, ij = h.roots(ok * (13 + 14 * scalp), 71); n = len(P0); a7 = (N(20, 571) * .9)[ij] + r.normal(0, .35, n)
    ff = lambda p, nn: turn(tang(np.stack([.35 * np.sign(p[:, 0]), one(len(p), -1) * sstep(345, 325, p[:, 1]) + .1, -.8 * sstep(330, 350, p[:, 1])], 1), nn), nn, a7); P = grow(h, P0, N0, ff, r.lognormal(np.log(1.7), .35, n), 4, r.normal(.6, .22, n).clip(.1, 1.3), one(n, 1.2), 72, stiff=.75, curl=.2, low=.05); put('down', P, r.uniform(.006, .012, n), shade(r.uniform(.02, .2, n), one(n, .05), r), shadow=0)
    return G

def sky(h, G):
    """how much of the sky reaches each strand through its neighbours and past the head: at root, middle and tip; four numbers each."""
    lo = np.array([-105, 170, -130.]); cell = 1.6; dim = np.array([132, 160, 160]); D = np.zeros(dim, np.float32)
    for g in G:
        if not g['shadow']: continue
        P = g['P']; a = .5 * (P[:, 1:] + P[:, :-1]); l = np.linalg.norm(P[:, 1:] - P[:, :-1], axis=2); w = l * (2 * g['rad'][:, None]) * .785 / cell ** 3
        for t in (-.25, .25): i = np.floor((a + t * (P[:, 1:] - P[:, :-1]) - lo) / cell).astype(int); ok = ((i >= 0) & (i < dim)).all(2); np.add.at(D, tuple(i[ok].T), (w[ok] * .5).astype(np.float32))
    k = np.arange(40) + .5; f = np.arccos(1 - 2 * k / 40); t = np.pi * (1 + 5 ** .5) * k; dirs = np.stack([np.sin(f) * np.cos(t), np.cos(f), np.sin(f) * np.sin(t)], 1); Y = bake.sh9(dirs)[:, :4]
    q = h.quads1; tr = bake.Tracer([(h.P1, np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]))])
    sp = h.anchor + h.aN * .6; full = np.zeros(len(sp)); left = np.zeros(len(sp))
    for d in dirs:
        c = np.maximum((h.aN * d).sum(1), 0); o = np.zeros(len(sp))
        for st in np.r_[np.arange(.5, 9, 1.0), np.arange(9.5, 30, 2.4)]:
            i = np.floor((sp + d * st - lo) / cell).astype(int); ok = ((i >= 0) & (i < dim)).all(1); o[ok] += D[tuple(i[ok].T)] * (1.0 if st < 9 else 2.4)
        full += c; left += c * np.exp(-.62 * o)
    h.under = left / np.maximum(full, 1e-6); log('skin under hair sees', h.under.min().round(3))
    for g in G:
        P = g['P']; K = P.shape[1]; pts = P[:, [min(1, K - 1), K // 2, K - 1]].reshape(-1, 3); hh, nn = h.height(pts); pts = pts + nn * np.maximum(.25 - hh, 0)[:, None]; T = np.zeros((len(pts), 4), np.float32); vis = np.zeros(len(pts), np.float32)
        for d, yv in zip(dirs, Y):
            o = np.zeros(len(pts), np.float32)
            for st in np.r_[np.arange(1.0, 9, 1.0), np.arange(9.5, 30, 2.4)]:
                i = np.floor((pts + d * st - lo) / cell).astype(int); ok = ((i >= 0) & (i < dim)).all(1); o[ok] += D[tuple(i[ok].T)] * (1.0 if st < 9 else 2.4)
            r = tr.hit(pts / 1000 + nn * 3e-4, np.tile(d, (len(pts), 1)).astype(np.float32)); free = r['primID'] < 0; a = np.exp(-.50 * o) * free + (~free) * .16 * np.exp(-.50 * o); T += (a[:, None] * yv * 4 * np.pi / 40).astype(np.float32); vis += a / 40
        g['sky'] = T.reshape(-1, 3, 4); log(g['name'], 'sky seen', vis.reshape(-1, 3).mean(0).round(2))

if __name__ == '__main__':
    h = Head(); log('surface'); G = make(h); sky(h, G); b = pack.Box(); groups = []; ns = 0; np0 = 0; A0, A1, RD, CO, SK, KS, PT = [], [], [], [], [], [], []
    # a hair belongs to the lip it grows on: none may be tied to both, or it is stretched across the open mouth
    t = [g for g in G if 'ymouth' in g][0]; A = h.anchor; line = lambda X: t['ymouth'] + (t['ycor'] - t['ymouth']) * np.clip(np.abs(X) / t['wide'], 0, 1.2) ** 2; fr = A[:, 2] > 60; dy = A[:, 1] - line(A[:, 0]); top, bot = np.where(~fr | (dy > .6))[0], np.where(~fr | (dy < -.6))[0]; tT, tB = cKDTree(A[top]), cKDTree(A[bot]); tie = lambda p, over: np.where(over, top[tT.query(p)[1]], bot[tB.query(p)[1]])
    for g in G:
        P = g['P']; n, K = P.shape[:2]; over = P[:, 0, 1] > line(P[:, 0, 0]); a0 = tie(P[:, 0], over)
        if g['name'] == 'tash':                                                   # the tips hang on the upper lip and never on the lower one
            up = np.where((h.anchor[:, 1] > g['ymouth'] + 2.4) & (h.anchor[:, 2] > 60))[0]; a1 = up[cKDTree(h.anchor[up]).query(P[:, K // 2])[1]]; a1 = np.where(over, a1, a0); wi = np.where((np.abs(h.anchor[:, 0]) > g['wide'] + 2.5) & (h.anchor[:, 2] > 50))[0]; w1 = np.abs(P[:, -1, 0]) > g['wide'] + 1.0; a1 = np.where(w1, wi[cKDTree(h.anchor[wi]).query(P[:, -1])[1]], a1)
        elif K > 4 and not g['name'].startswith('lash'): a1 = tie(P[:, -1], over)
        else: a1 = a0
        groups.append(dict(name=g['name'], first=ns, n=n, K=K, point=np0, shadow=g['shadow'])); ns += n; np0 += n * K; A0.append(a0); A1.append(a1); RD.append(g['rad']); CO.append(g['col']); SK.append(g['sky']); PT.append(P.reshape(-1, 3))
    PT = np.concatenate(PT) / 1000; lo, hi = PT.min(0), PT.max(0); q = np.round((PT - lo) / (hi - lo) * 65535); b.add('pt', q, 'u16'); b.add('a0', np.concatenate(A0), 'u16'); b.add('a1', np.concatenate(A1), 'u16'); b.add('rad', np.round(np.concatenate(RD) * 1000 * 2), 'u8'); b.add('col', np.round(np.sqrt(np.concatenate(CO)) * 255), 'u8'); b.add('sky', np.concatenate(SK).reshape(ns, 12), 's8'); b.add('skin', h.under, 'q8')
    b.meta = dict(groups=groups, lo=lo.tolist(), hi=hi.tolist(), strands=ns, points=np0); OUT = os.environ.get('HUMAN_OUT', os.path.join(man.ROOT, 'dist')); log('hair', b.save(os.path.join(OUT, 'hair.bin')) / 1e6, 'MB', ns, 'strands', np0, 'points'); np.savez(os.path.join(man.WORK, 'hair.npz'), **{f'{i}_{k}': v for i, g in enumerate(G) for k, v in g.items() if k in ('P', 'rad', 'col')}, names=[g['name'] for g in G])
