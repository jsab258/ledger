"""The jumper: takes the draped shell, gives it the run of the stitches, a ribbed round collar, a knit seen from close by, and loose wool on top.
usage: jumper.py  (after torso.py and shell.py) ; writes jumper.bin, knit.webp"""
import numpy as np, os, sys, time, scipy.sparse as sp, scipy.sparse.linalg as sl, cv2
from scipy.spatial import cKDTree
from PIL import Image
import man, mesh, bake, pack, skin
OUT = os.environ.get('HUMAN_OUT', os.path.join(man.ROOT, 'dist')); T0 = time.time(); log = lambda *a: print(f'{time.time() - T0:7.1f}', *a, flush=True); unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
ST = (5.0e-3, 3.6e-3)                                   # one stitch: width, height in metres

def flat(P, q, want):
    """lay a patch flat so that its upward direction follows 'want' (one per quad) and lengths stay true: returns metres across, metres up"""
    a, b, c, d = (P[q[:, i]] for i in range(4)); n = unit(np.cross(c - a, d - b)); up = unit(want - n * (want * n).sum(1, keepdims=True)); ac = np.cross(up, n); r, cidx, val, tu, tv, m = [], [], [], [], [], 0
    for i, j in ((0, 1), (1, 2), (2, 3), (3, 0), (0, 2), (1, 3)): e = P[q[:, j]] - P[q[:, i]]; k = np.arange(len(q)) + m; r += [k, k]; cidx += [q[:, j], q[:, i]]; val += [np.ones(len(q)), -np.ones(len(q))]; tu.append((e * ac).sum(1)); tv.append((e * up).sum(1)); m += len(q)
    A = sp.csr_matrix((np.concatenate(val), (np.concatenate(r), np.concatenate(cidx))), (m, len(P))); M = (A.T @ A + sp.identity(len(P)) * 1e-7).tocsc(); lu = sl.splu(M); return np.stack([lu.solve(A.T @ np.concatenate(t)) for t in (tu, tv)], 1)

def tube(rest, u, q, s):
    """a sleeve cannot be laid flat, it is a tube: round the arm by the angle, along the arm by the length, cut open on its under side"""
    r = rest[u]; t = (s * r[:, 0] - r[:, 1]) / 2 ** .5; a = (s * r[:, 0] + r[:, 1]) / 2 ** .5; b = r[:, 2]; at, ca, cb = [], [], []
    for lo in np.arange(.20, .42, .02):
        k = (t >= lo) & (t < lo + .02)
        if k.sum() > 8: at.append(lo + .01); ca.append((a[k].min() + a[k].max()) / 2); cb.append((b[k].min() + b[k].max()) / 2)
    ca, cb = (np.polyval(np.polyfit(at, c, 1), np.maximum(t, .12)) for c in (ca, cb)); th = np.arctan2(b - cb, a - ca); w = np.clip((.24 - t) / .16, 0, 1); R = .0455 + .020 * w * w * (3 - 2 * w); per = 2 * np.pi * R; x = -s * th * R
    bad = np.ptp(x[q], axis=1) > .5 * per[q].mean(1); lo = np.unique(q[bad][x[q[bad]] < 0]); new = np.full(len(u), -1); new[lo] = len(u) + np.arange(len(lo)); q = q.copy(); qb = q[bad]; m = x[qb] < 0; qb[m] = new[qb[m]]; q[bad] = qb
    return np.r_[u, u[lo]], q, np.stack([np.r_[x, x[lo] + per[lo]], np.r_[-t, -t[lo]]], 1)

def knit(R=1024, nx=8, ny=11, seed=4):
    """a patch of plain knitting: every loop is a yarn of three twisted plies; height and shade. Wraps round at its edges."""
    y, x = np.mgrid[0:R, 0:R].astype(np.float32); u = (x + .5) / R * nx; v = (1 - (y + .5) / R) * ny; rng = np.random.default_rng(seed); H = np.full((R, R), -9., np.float32); ply = np.zeros((R, R), np.float32); ang = np.zeros((R, R), np.float32); W, Ht = ST[0] * 1e3, ST[1] * 1e3; jx = rng.normal(0, .035, (ny, nx, 4)); rad = .235 * W * (1 + rng.normal(0, .05, (ny, nx)))
    for j in range(ny):
        for i in range(nx):
            for s in (-1, 1):                               # the two legs of the V: from the foot at the middle, up and out, and over the next row
                t = np.linspace(-.55, 1.50, 30); k = jx[j, i]; px = i + .5 + s * (.115 + .175 * np.sin(np.clip(t, -.3, 1.2) * np.pi * .52) ** 1.0 + .03 * np.sin(t * 5)) + k[0] * .4; py = j + t * 1.0 + k[1] * .5; pz = .50 * np.sin(np.clip((t + .18) / 1.28, 0, 1) * np.pi) * .9 - .30 * np.clip(-t, 0, 1) - .8 * np.clip(t - .95, 0, 1)
                for a in range(len(t) - 1):
                    cx, cy = (px[a] + px[a + 1]) / 2, (py[a] + py[a + 1]) / 2; dx, dy = (px[a + 1] - px[a]) * W, (py[a + 1] - py[a]) * Ht; l = np.hypot(dx, dy); ex, ey = dx / l, dy / l; r0 = rad[j, i]
                    X0, X1 = int((cx - .42) / nx * R), int((cx + .42) / nx * R) + 1; Y0, Y1 = int((1 - (cy + .62) / ny) * R), int((1 - (cy - .62) / ny) * R) + 1; ix = np.arange(X0, X1); iy = np.arange(Y0, Y1); gx = ((ix + .5) / R * nx - cx) * W; gy = ((1 - (iy + .5) / R) * ny - cy) * Ht; GX, GY = np.meshgrid(gx, gy); al = GX * ex + GY * ey; ac = -GX * ey + GY * ex; on = (np.abs(al) < l * .75) & (np.abs(ac) < r0); base = np.sqrt(np.maximum(r0 ** 2 - ac ** 2, 0)); tw = (a * l + al) * 2.3 * s + np.arcsin(np.clip(ac / r0, -1, 1)) * 1.5 + j * 2.1 + i * 1.3; pl = np.abs(np.sin(tw)) ** .6; h = (pz[a] + (pz[a + 1] - pz[a]) * np.clip(al / l + .5, 0, 1)) * r0 * 1.5 + base * (.82 + .18 * pl)
                    I, Jy = np.meshgrid(ix % R, iy % R); h = np.where(on, h, -9); m = h > H[Jy, I]; H[Jy[m], I[m]] = h[m]; ply[Jy[m], I[m]] = pl[m]; ang[Jy[m], I[m]] = np.arctan2(ey, ex) + s * .55
    lo = H[H > -5].min(); H = np.where(H < -5, lo - .15, H); wrap = lambda a, s: cv2.GaussianBlur(np.tile(a, (3, 3)), (0, 0), s)[R:2 * R, R:2 * R]
    # fibres: short scratches along the yarn, a little fuzz
    f = np.zeros((R, R), np.float32); n = 60000; px = rng.random(n) * R; py = rng.random(n) * R; am = rng.normal(0, 1, n); L = rng.uniform(4, 22, n)
    for a, b, k, l in zip(px, py, am, L): th = ang[int(b) % R, int(a) % R] + rng.normal(0, .35); s = np.arange(0, l, .7); X = (a + s * np.cos(th) + .02 * s * s * k).astype(int) % R; Y = (b - s * np.sin(th)).astype(int) % R; f[Y, X] += k * np.sin(np.pi * s / l)
    f = wrap(f, .7); f /= f.std(); H2 = wrap(H, 1.1) + .020 * f; mm = W * nx / R; mmy = Ht * ny / R; gx = (np.roll(H2, -1, 1) - np.roll(H2, 1, 1)) / 2 / mm; gy = -(np.roll(H2, -1, 0) - np.roll(H2, 1, 0)) / 2 / mmy
    deep = wrap(H, 6) - wrap(H, 1.5); ao = np.clip(1 - 1.15 * np.clip(deep, 0, 1) - .45 * np.clip(H.max() * .55 - H, 0, 1.2), .12, 1); sh = np.clip(.5 + .11 * f + .16 * (ply - .6), 0, 1); return gx, gy, ao, sh, H2

# where the wool is pulled: from the arm-pits up to the collar, across the shoulders, a sag below the collar. Points in metres as seen from the front, height in mm, half width in mm
PULL = [([(.172, .012), (.140, .058), (.098, .100)], 4.2, 11), ([(.184, .044), (.158, .086), (.120, .124)], 3.4, 9), ([(.150, -.040), (.104, .010), (.060, .066)], 3.6, 13), ([(.205, .078), (.182, .108), (.150, .134)], 2.8, 9),
        ([(-.168, .020), (-.128, .056), (-.090, .108)], 3.8, 12), ([(-.186, .052), (-.150, .080), (-.112, .118)], 3.9, 10), ([(-.140, -.030), (-.100, .022), (-.046, .060)], 3.0, 13), ([(-.200, .092), (-.170, .118), (-.138, .138)], 2.4, 9),
        ([(-.066, .098), (-.022, .078), (.030, .076), (.074, .100)], 2.6, 11), ([(-.050, .054), (.004, .038), (.062, .046)], 2.2, 13)]
def folds(X, q):
    import form; N = mesh.normals(X, q); H = np.zeros(len(X)); on = np.where(N[:, 2] > .05)[0]
    for pts, h, w in PULL:
        c = form.way([X[on[((X[on, 0] - a) ** 2 + (X[on, 1] - b) ** 2).argmin()]] for a, b in pts]); d, j = cKDTree(c).query(X); t = j / (len(c) - 1); d = d * 1e3; e = np.clip(np.minimum((t + .04) / .30, (1.04 - t) / .40), 0, 1); e = e * e * (3 - 2 * e)
        H += 1.9 * h * e * (np.exp(-(d / w) ** 2) - .50 * np.exp(-((d - 2.1 * w) / (1.1 * w)) ** 2))
    return X + N * H[:, None] * 1e-3

def main():
    d = np.load(os.path.join(man.WORK, 'drape.npz')); X, q = d['X'], d['q']; t = np.load(os.path.join(man.WORK, 'torso.npz')); g = man.load(); full = g.bind(man.identity(g)); v = full[man.Skin(g).ids]; body = d['body']; bq = d['bq']; rest = d['rest']; N = mesh.normals(X, q); log('shell', len(X), len(q), 'quads')
    # push it off his neck and body
    tr = cKDTree(body); bn = mesh.normals(body, bq); e, i = tr.query(X); h = ((X - body[i]) * bn[i]).sum(1); X = X + bn[i] * np.maximum(.0045 - h, 0)[:, None] * (e < .03)[:, None]; f = X[q].mean(1); fr = rest[q].mean(1)
    # parts: front, back, two sleeves; each with its own run of stitches. A square that a seam crosses belongs to both sides, and the page cuts it along the line, pixel by pixel
    PHI = lambda r: np.minimum(np.abs(r[:, 0]) - (.178 + .10 * (r[:, 1] - .10)), (np.abs(r[:, 0]) + r[:, 1]) / 2 ** .5 - .102);          # beyond the shoulder seam and outside the flank: that is sleeve
    SH = lambda r: r[:, 2] - (-.030 + .10 * np.clip(r[:, 1] - .06, -1, .06))
    e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); ek = np.sort(e, 1); ek = ek[:, 0].astype(np.int64) * len(X) + ek[:, 1]; uq, cn_ = np.unique(ek, return_counts=True); bd = uq[cn_ == 1]; edge = np.zeros(len(X), bool); edge[np.r_[bd // len(X), bd % len(X)]] = True; e = np.concatenate([e, e[:, ::-1]]); Ad = sp.csr_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (len(X),) * 2); Ad = sp.diags(1 / np.maximum(np.asarray(Ad.sum(1)).ravel(), 1)) @ Ad
    near = np.minimum(np.abs(PHI(rest)), np.where(PHI(rest) < .002, np.abs(SH(rest)), 9)); kk = (.65 * np.clip(1.3 - near / .030, 0, 1) * ~edge)[:, None]
    for _ in range(10): X = X + kk * (Ad @ X - X)
    X = folds(X, q)
    f = X[q].mean(1); fr = rest[q].mean(1)
    T = np.load(os.path.join(man.WORK, 'arms.npy')) if os.path.exists(os.path.join(man.WORK, 'arms.npy')) else None; ax = np.abs(fr[:, 0]); sl_ = PHI(fr) > 0; zmid = -.030 + .10 * np.clip(fr[:, 1] - .06, -1, .06); part = np.where(sl_, np.where(fr[:, 0] > 0, 2, 3), np.where(fr[:, 2] > zmid, 0, 1)); n = unit(np.cross(X[q[:, 2]] - X[q[:, 0]], X[q[:, 3]] - X[q[:, 1]])); lean = np.clip((n[:, 1] - .15) / .6, 0, 1); side = np.where(part == 0, -1., 1.); up = np.stack([0 * lean, np.ones_like(lean), side * lean * 1.1], 1)
    rq = rest[q]; armdir = np.stack([np.where(part == 2, 1., -1.), -np.ones(len(q)) * 1.0, 0 * lean], 1)       # along the sleeve in the shell's first shape
    E1 = X[q[:, 1]] - X[q[:, 0]]; E2 = X[q[:, 3]] - X[q[:, 0]]; R1 = rq[:, 1] - rq[:, 0]; R2 = rq[:, 3] - rq[:, 0]; G = np.stack([(R1 * R1).sum(1), (R1 * R2).sum(1), (R2 * R2).sum(1)], 1); w = np.stack([(armdir * R1).sum(1), (armdir * R2).sum(1)], 1); det = G[:, 0] * G[:, 2] - G[:, 1] ** 2; ca = (w[:, 0] * G[:, 2] - w[:, 1] * G[:, 1]) / det; cb = (w[:, 1] * G[:, 0] - w[:, 0] * G[:, 1]) / det; along = -(E1 * ca[:, None] + E2 * cb[:, None]);
    want = np.where((part >= 2)[:, None], along, up)
    def metres(f):                                            # a field over the points, turned into distance on the finished shape
        t = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); a, b, c = X[t[:, 0]], X[t[:, 1]], X[t[:, 2]]; nn = np.cross(b - a, c - a); A2 = np.linalg.norm(nn, axis=1).clip(1e-12); nn /= A2[:, None]; gr = (np.cross(nn, c - b) * f[t[:, 0], None] + np.cross(nn, a - c) * f[t[:, 1], None] + np.cross(nn, b - a) * f[t[:, 2], None]) / A2[:, None]; gm = np.linalg.norm(gr, axis=1); w = np.zeros(len(X)); g_ = np.zeros(len(X)); [(np.add.at(w, t[:, i], A2), np.add.at(g_, t[:, i], A2 * gm)) for i in range(3)]; return f / np.maximum(g_ / w, .2)
    ph, shd = metres(PHI(rest)), metres(SH(rest)); left = rest[:, 0] > 0; big = np.full(len(X), .05); CUT = [np.stack(c, 1) for c in ((-ph, shd), (-ph, -shd), (np.where(left, ph, -.05), big), (np.where(left, -.05, ph), big))]; zone = [(np.minimum(c[:, 0], c[:, 1])[q].max(1) > 0) if k > 1 else (c[:, 0][q].max(1) > 0) & (c[:, 1][q].max(1) > 0) for k, c in enumerate(CUT)]
    P, Q, UV, PT, CT = [], [], [], [], []; off = 0; src = []
    for k in range(4):
        m = zone[k]; qq = q[m]; u, inv = np.unique(qq, return_inverse=True); qq = inv.reshape(qq.shape)
        if k > 1: u, qq, uv = tube(rest, u, qq, 1. if k == 2 else -1.)
        else: uv = flat(X[u], qq, np.stack([0 * lean, np.ones_like(lean), (-1. if k == 0 else 1.) * lean * 1.1], 1)[m])
        uv -= uv.mean(0); src.append(u); CT.append(CUT[k][u]); P.append(X[u]); Q.append(qq + off); UV.append(uv); PT.append(np.full(len(u), k)); off += len(u)
    src = np.concatenate(src); CT = np.concatenate(CT); P = np.concatenate(P); Q = np.concatenate(Q); UV = np.concatenate(UV); PT = np.concatenate(PT); NN = mesh.normals(X, q)[src]; log('parts', np.bincount(PT))
    # collar: a ribbed band standing up round the neck, turned over at the top
    rim = d['rim']; rp = X[rim]; an = np.arctan2(rp[:, 0], rp[:, 2] + .015); o = np.argsort(an); rp, an = rp[o], an[o]; M = 168; th = np.linspace(-np.pi, np.pi, M, endpoint=False); c = np.stack([np.interp(th, np.r_[an - 2 * np.pi, an, an + 2 * np.pi], np.tile(rp[:, i], 3)) for i in range(3)], 1); fk = np.exp(-.5 * (np.minimum(np.arange(M), M - np.arange(M)) / 3.0) ** 2); fk /= fk.sum(); c = np.stack([np.real(np.fft.ifft(np.fft.fft(c[:, i]) * np.fft.fft(fk))) for i in range(3)], 1)
    sk = cKDTree(v); sn = mesh.normals(v, man.Skin(g).q0); cen = c.mean(0); tan = unit(np.roll(c, -1, 0) - np.roll(c, 1, 0)); axis = unit(np.array([[0, 1., .40]])); outw = unit(np.cross(tan, axis)); outw *= np.sign((outw * (c - cen)).sum(1))[:, None]
    prof = [(0.4, -4.0), (3.0, -1.6), (4.3, 2.0), (4.4, 6.5), (3.6, 11.0), (2.6, 15.5), (1.7, 19.0), (.4, 21.6), (-1.6, 22.4), (-3.2, 21.0), (-3.5, 17.5), (-3.4, 12.0)]; rows = []
    for a, b in prof:
        p = c + axis * b * 1e-3
        for _ in range(14):                                   # lean in toward the neck, level, until it lies against it
            dd, j = sk.query(p, k=6); w = 1 / (dd + 1e-4); w /= w.sum(1, keepdims=True); s0 = (v[j] * w[..., None]).sum(1); nn = unit((sn[j] * w[..., None]).sum(1)); h = ((p - s0) * nn).sum(1); wantd = .0072 + .0008 * np.sin(np.arange(M) * 2 * np.pi / M * 3 + 1) - b * 1e-3 * .06; k = np.clip((b + 4) / 12, 0, 1); p = p - outw * np.clip((h - wantd) / np.maximum((outw * nn).sum(1), .35), -.004, .004)[:, None] * k
        for i in range(3): p[:, i] = np.real(np.fft.ifft(np.fft.fft(p[:, i]) * np.fft.fft(fk)))
        dd, j = sk.query(p, k=4); w = 1 / (dd + 1e-4); w /= w.sum(1, keepdims=True); s0 = (v[j] * w[..., None]).sum(1); nn = unit((sn[j] * w[..., None]).sum(1)); h = ((p - s0) * nn).sum(1); wantd = .0072 + .0008 * np.sin(np.arange(M) * 2 * np.pi / M * 3 + 1) - b * 1e-3 * .06; k = np.clip((b + 4) / 12, 0, 1); rows.append([p, a])
    mid = np.stack([r[0] for r in rows[:8]] + [rows[7][0]] * 0); up = unit(np.gradient(mid, axis=0)); up = np.concatenate([up, np.repeat(up[-1:], len(prof) - 8, 0)]); face = unit(np.cross(np.stack([np.roll(r[0], -1, 0) - np.roll(r[0], 1, 0) for r in rows]), up)); face *= np.sign((face * outw).sum(2, keepdims=True)); C = np.stack([r[0] + f * r[1] * 1e-3 for r, f in zip(rows, face)]); L = len(prof); cr = cKDTree(c); dc, _ = cr.query(P); P = P - NN * (.0034 * np.clip(1 - dc / .011, 0, 1) ** 1.5)[:, None]; idx = np.arange(L * (M + 1)).reshape(L, M + 1); Cp = np.concatenate([C, C[:, :1]], 1).reshape(-1, 3); cq = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4); per = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.concatenate([C[4], C[4][:1]]), axis=0), axis=1))]; vv = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.array(prof) * 1e-3, axis=0), axis=1))]; ribs = round(per[-1] / (ST[0] * 1.55)); cuv = np.stack([np.tile(per / per[-1] * ribs * ST[0], L), np.repeat(vv, M + 1)], 1); wr = np.arange(L * M).reshape(L, M); wq = np.stack([wr[:-1], np.roll(wr, -1, 1)[:-1], np.roll(wr, -1, 1)[1:], wr[1:]], -1).reshape(-1, 4); cn = mesh.normals(C.reshape(-1, 3), wq).reshape(L, M, 3); cn = np.concatenate([cn, cn[:, :1]], 1).reshape(-1, 3); sg = np.sign((cn[(M + 1) * 3:(M + 1) * 4] * np.concatenate([outw, outw[:1]])).sum()); cn *= sg; cq = cq if sg > 0 else cq[:, ::-1]; log('collar', len(Cp), 'round', round(per[-1] * 1000), 'mm,', ribs, 'ribs; faces turned', sg)
    keep = np.ones(len(Q), bool); keep &= P[Q][:, :, 1].min(1) > -.47; Q = Q[keep]; nP = len(P); P = np.concatenate([P, Cp]); NN = np.concatenate([NN, cn]); UV = np.concatenate([UV, cuv]); PT = np.concatenate([PT, np.full(len(Cp), 4)]); CT = np.concatenate([CT, np.full((len(Cp), 2), .05)]); Q = np.concatenate([Q, cq + nP]); u, inv = np.unique(Q, return_inverse=True); Q = inv.reshape(Q.shape); P, NN, UV, PT, CT = P[u], NN[u], UV[u], PT[u], CT[u]
    # which way 'across' runs at each point
    a, b, c_, d_ = (P[Q[:, i]] for i in range(4)); r = (b + c_ - a - d_) / 2; s = (c_ + d_ - a - b) / 2; ru = (UV[Q[:, 1]] + UV[Q[:, 2]] - UV[Q[:, 0]] - UV[Q[:, 3]]) / 2; su = (UV[Q[:, 2]] + UV[Q[:, 3]] - UV[Q[:, 0]] - UV[Q[:, 1]]) / 2; det = ru[:, 0] * su[:, 1] - ru[:, 1] * su[:, 0]; det = np.where(np.abs(det) < 1e-12, 1e-12, det); tu = (r * su[:, 1:2] - s * ru[:, 1:2]) / det[:, None]; Tn = np.zeros_like(P); [np.add.at(Tn, Q[:, i], tu) for i in range(4)]; Tn = unit(Tn - NN * (Tn * NN).sum(1, keepdims=True)); bs = np.zeros(len(P)); tv_ = (s * ru[:, 0:1] - r * su[:, 0:1]) / det[:, None]; bt = np.zeros_like(P); [np.add.at(bt, Q[:, i], tv_) for i in range(4)]; hand = np.sign((np.cross(NN, Tn) * bt).sum(1)); log('stitches run true for', (hand > 0).mean().round(3))
    tri = np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]]); k = man.Skin(g); sv = k.L1 @ v; stri = np.concatenate([k.q1[:, [0, 1, 2]], k.q1[:, [0, 2, 3]]]); btri = np.concatenate([bq[:, [0, 1, 2]], bq[:, [0, 2, 3]]]); tr = bake.Tracer([(P, tri), (sv, stri)]); dr, bo = bake.transfer(P, NN, tr, n=256, own=np.arange(len(P)), bounce=1); log('light', dr[:, 0].mean() / .886)
    np.savez(os.path.join(man.WORK, 'jumper.npz'), P=P, tri=tri); gx, gy, ao, sh, H = knit(); SLK = 3.0; enc = lambda s: np.sign(s) * np.sqrt(np.clip(np.abs(s) / SLK, 0, 1)) * .5 + .5; im = np.dstack([enc(gx), enc(gy), ao, sh]); Image.fromarray((np.clip(im, 0, 1) * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, 'knit.webp'), quality=88, alpha_quality=90, method=5, exact=True)
    # wool standing off the surface: thin curly hairs, mostly at the edges of what one sees
    rng = np.random.default_rng(12); A = np.linalg.norm(np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]]), axis=1) / 2; pc = P[tri].mean(1); w = A * np.where(pc[:, 1] > -.12, 1, .25) * np.where(PT[tri[:, 0]] == 4, 2.2, 1); n = 15000; f = rng.choice(len(tri), n, p=w / w.sum()); b = rng.random((n, 2)); fl = b.sum(1) > 1; b[fl] = 1 - b[fl]; c0 = 1 - b.sum(1); mixp = lambda a: a[tri[f, 0]] * c0[:, None] + a[tri[f, 1]] * b[:, :1] + a[tri[f, 2]] * b[:, 1:]; p0 = mixp(P); n0 = unit(mixp(NN)); K = 6; S = np.zeros((n, K, 3)); dirn = unit(n0 * rng.uniform(.1, 1.0, (n, 1)) + rng.normal(0, .75, (n, 3)) + np.array([0, .12, 0])); S[:, 0] = p0 + n0 * .0009; ln = rng.lognormal(np.log(4.2), .5, n).clip(1.2, 14) * 1e-3; curl = rng.normal(0, 1, (n, 3)); ax_ = unit(rng.normal(size=(n, 3)))
    for i in range(1, K):
        S[:, i] = S[:, i - 1] + dirn * (ln / (K - 1))[:, None]; h = ((S[:, i] - p0) * n0).sum(1); S[:, i] += n0 * np.maximum(.0006 - h, 0)[:, None]; dirn = unit(dirn + .55 * np.cross(ax_, dirn) + .22 * curl - n0 * (h > .0035)[:, None] * .5)
    col = np.array([.030, .036, .052]) * rng.lognormal(0, .5, (n, 1)); lt = rng.random(n) < .10; col[lt] = np.array([.16, .17, .19]) * rng.lognormal(0, .3, (lt.sum(), 1)); an = tri[f, 0]
    b = pack.Box(); b.add('pos', P, 'f32'); b.add('nrm', NN, 's16'); b.add('tan', Tn, 's8'); b.add('hand', (hand > 0).astype(np.uint8), 'u8'); b.add('uv', UV / np.array(ST), 'f32'); b.add('part', PT, 'u8'); b.add('cut', np.clip(CT, -.05, .05), 's16'); b.add('idx', tri, 'u32'); b.add('prt', np.concatenate([dr, bo], 1), 's16'); lo, hi = S.reshape(-1, 3).min(0), S.reshape(-1, 3).max(0); b.add('fz', np.round((S.reshape(-1, 3) - lo) / (hi - lo) * 65535), 'u16'); b.add('fc', np.round(np.sqrt(np.clip(col, 0, 1)) * 255), 'u8'); b.add('fa', an, 'u32'); b.add('fr', np.round(rng.normal(12.5, 2.5, n).clip(6, 20) * 2), 'u8'); b.meta = dict(lo=lo.tolist(), hi=hi.tolist(), n=n, K=K, slope=SLK, tile=[8, 11], triangles=len(tri)); log('jumper', b.save(os.path.join(OUT, 'jumper.bin')) / 1e6, 'MB', len(P), 'points', len(tri), 'triangles')
main()
