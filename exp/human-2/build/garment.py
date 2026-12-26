"""The donkey jacket: cut, sewn, laid round the body, and the jobs for the cloth machine."""
import numpy as np, os, subprocess, struct, time
import pattern as pt, body
from body import WORK
from scipy.spatial import cKDTree

unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))

class Jacket:
    L, CHEST, HEM, VA, SHOULDER = .665, .325, .335, .385, .150          # back length, quarter chest, quarter hem, armhole level, shoulder run
    LAP = .032; YOKE_B, YOKE_F = .470, .492; COLLAR = .098; STAND = .036
    BUTTONS = [.530, .418, .306, .194, .082]; BW, CW, SL = .243, .163, .615   # half widths of sleeve and cuff, sleeve length
    POCKET = (.078, .252, .036, .222)
    def __init__(s, h=.008):
        s.h = h; N = lambda c: max(int(round(pt.length(c) / h)), 2); ev = lambda c: pt.even(c, N(c)); seg = lambda *p: np.array(p, float); L, Q, H, VA = s.L, s.CHEST, s.HEM, s.VA; mir = lambda c: (np.asarray(c) * [-1, 1])[::-1]
        ns = seg((.088, L + .021)); sB = np.array([.088 + s.SHOULDER, L - .030]); sF = np.array([.088 + s.SHOULDER * .985, L - .034]); nF = np.array([.088, L + .018])
        armB = pt.bez([(Q, VA), (Q - .062, VA), (.216, VA + .095), sB]); armF = pt.bez([(Q, VA), (Q - .080, VA), (.200, VA + .105), sF]); neckF = pt.bez([nF, (.086, L - .055), (.050, L - .083), (0, L - .085)]); neckB = pt.bez([(.088, L + .021), (.070, L + .003), (.035, L), (0, L)]); neckB = np.concatenate([neckB, mir(neckB)[1:]])
        side = seg((H, 0), (Q, VA)); nA, nF_, nSh, nSd, nNF, nNB = N(armB), N(armF), N(seg(sB, ns[0])), N(side), N(neckF), N(neckB); g = pt.Sewn(); s.g = g; yk = lambda v, a, b: pt.even(seg((a, v), (b, v)), max(int((b - a) / h), 2))
        hemF = seg((-s.LAP, -.015), (.12, -.012), (H, 0)); edge = seg((-s.LAP, L - .087), (-s.LAP, -.015)); lap = seg((0, L - .085), (-s.LAP, L - .087)); nH, nE = N(hemF), N(edge)
        fl = [('hem', pt.even(hemF, nH)), ('side', pt.even(side, nSd)), ('arm', pt.even(armF, nF_)), ('sh', pt.even(seg(sF, nF), nSh)), ('neck', pt.even(neckF, nNF)), ('lap', pt.even(lap, 4)), ('edge', pt.even(edge, nE))]
        g.add('frontL', fl, h, 1); g.add('frontR', [(n, mir(p)) for n, p in fl[::-1]], h, 2)
        bk = [('hem', pt.even(seg((-H, 0), (H, 0)), 2 * nH)), ('sideR', pt.even(side, nSd)), ('armR', pt.even(armB, nA)), ('shR', pt.even(seg(sB, ns[0]), nSh)), ('neck', pt.even(neckB, nNB)), ('shL', mir(pt.even(seg(sB, ns[0]), nSh))), ('armL', mir(pt.even(armB, nA))), ('sideL', mir(pt.even(side, nSd)))]; g.add('back', bk, h, 3)
        # sleeve head: raised until it is as long as the armhole and a little more
        want = pt.length(armB) + pt.length(armF) + .018; bw = s.BW
        def head(hc): return np.concatenate([pt.bez([(bw, 0), (bw - .105, .004), (.105, hc), (0, hc)]), pt.bez([(0, hc), (-.090, hc), (-bw + .100, -.008), (-bw, 0)])[1:]])
        a, b = .05, .30
        for _ in range(40): m = (a + b) / 2; a, b = (m, b) if pt.length(head(m)) < want else (a, m)
        s.hc = a; c = head(a); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; cut = d[-1] * pt.length(armB) / (pt.length(armB) + pt.length(armF)); k = np.searchsorted(d, cut); capB, capF = c[:k + 1], c[k:]; Lu = s.SL - s.hc; s.Lu = Lu; und = seg((s.CW, -Lu), (bw * .93, -Lu * .35), (bw, 0)); nU = N(und); cuff = seg((-s.CW, -Lu), (s.CW, -Lu)); sl = [('cuff', ev(cuff)), ('underB', pt.even(und, nU)), ('capB', pt.even(capB, nA)), ('capF', pt.even(capF, nF_)), ('underF', mir(pt.even(und, nU)))]
        g.add('sleeveL', sl, h, 4); r = [(n, mir(p)) for n, p in sl[::-1]]; g.add('sleeveR', r[-1:] + r[:-1], h, 5)
        # collar: a slice of a ring, so that its outer edge can lie over the shoulders
        lens = [pt.length(neckF), pt.length(neckB), pt.length(neckF)]; Ln = sum(lens); A = .46; R = Ln / A; s.R, s.A, s.Ln = R, A, Ln; ring = lambda u, v: np.stack([(R + v) * np.sin((u / Ln - .5) * A), (R + v) * np.cos((u / Ln - .5) * A) - R], -1); s.ring = ring; e = np.cumsum([0] + lens); hh = s.COLLAR; tip = .010
        low = [ring(np.linspace(e[i], e[i + 1], 60), 0) for i in range(3)]; rt = np.stack([ring(Ln, 0), ring(Ln + tip, hh)]); top = ring(np.linspace(Ln + tip, -tip, 160), hh); lt = np.stack([ring(-tip, hh), ring(0, 0)]); g.add('collar', [('neckL', pt.even(low[0], nNF)), ('neckB', pt.even(low[1], nNB)), ('neckR', pt.even(low[2], nNF)), ('endR', ev(rt)), ('top', ev(top)), ('endL', ev(lt))], h, 6)
        for a, b in (((('frontL', 'side')), ('back', 'sideL')), (('frontR', 'side'), ('back', 'sideR')), (('frontL', 'sh'), ('back', 'shL')), (('frontR', 'sh'), ('back', 'shR')), (('frontL', 'arm'), ('sleeveL', 'capF')), (('back', 'armL'), ('sleeveL', 'capB')), (('frontR', 'arm'), ('sleeveR', 'capF')), (('back', 'armR'), ('sleeveR', 'capB')), (('sleeveL', 'underB'), ('sleeveL', 'underF')), (('sleeveR', 'underB'), ('sleeveR', 'underF')), (('frontL', 'neck'), ('collar', 'neckL')), (('back', 'neck'), ('collar', 'neckB')), (('frontR', 'neck'), ('collar', 'neckR'))): g.sew(a, b, True)
        m = g.close(); s.flat, s.tri, s.piece, s.w, s.n, s.vp = (m[k] for k in ('flat', 'tri', 'piece', 'w', 'n', 'vp')); s.names = g.names; s.T = s.w[s.tri]; ok = (s.T[:, 0] != s.T[:, 1]) & (s.T[:, 1] != s.T[:, 2]) & (s.T[:, 0] != s.T[:, 2]); s.tri, s.piece, s.T = s.tri[ok], s.piece[ok], s.T[ok]
    # --- what each place is made of
    def zones(s):
        """per split point: yoke, doubled edges"""
        u, v = s.flat.T; nm = np.array(s.names)[s.vp]; yoke = ((nm == 'back') & (v > s.YOKE_B)) | (np.char.startswith(nm, 'front') & (v > s.YOKE_F)); body = (nm == 'back') | np.char.startswith(nm, 'front'); hem = body & (v < .024); cuff = np.char.startswith(nm, 'sleeve') & (v < -s.Lu + .024); x = np.where(nm == 'frontL', u, -u); fr = np.char.startswith(nm, 'front'); facing = fr & (x < .045); p = s.POCKET; pocket = fr & (x > p[0]) & (x < p[1]) & (v > p[2]) & (v < p[3]); return dict(yoke=yoke, hem=hem, cuff=cuff, facing=facing, collar=nm == 'collar', pocket=pocket, name=nm)
    def lay(s, F):
        """first shape: loosely round the body as it stands with the arms away"""
        u, v = s.flat.T; nm = np.array(s.names)[s.vp]; P = np.zeros((len(u), 3)); T = F.T0; J = F.B.J; Y0 = 1.480 - (s.L + .02)
        def tube(sx, v):
            k = sm((v - .47) / .22); a = .238 + .05 * k; b = .195 - .125 * k; t = np.linspace(0, np.pi / 2, 100); out = np.zeros((len(sx), 2)); sg = np.sign(sx); q = np.abs(sx)
            for i in range(0, len(sx)): X, Z = a[i] * np.sin(t), b[i] * np.cos(t); d = np.r_[0, np.cumsum(np.hypot(np.diff(X), np.diff(Z)))]; w = min(q[i] * d[-1] / max(.33, d[-1]) if k[i] < .5 else q[i], d[-1]); out[i] = np.interp(w, d, X) * sg[i], np.interp(w, d, Z)
            return out
        for n, front, sx in (('frontL', 1, 1), ('frontR', 1, 1), ('back', -1, -1)): m = nm == n; q = tube(u[m] * sx, v[m]); P[m] = np.stack([q[:, 0], Y0 + v[m], .025 * (1 - sm((v[m] - .36) / .28)) - .02 * sm((v[m] - .5) / .15) + front * q[:, 1] + (.012 if n == 'frontL' else 0) * (np.abs(u[m]) < .06)], 1)
        for n, d in (('sleeveL', 'l'), ('sleeveR', 'r')):
            m = nm == n; sg = 1 if d == 'l' else -1; S, E, W = (T[J[f'{d}_{a}']] for a in ('uparm', 'lowarm', 'wrist')); ax = np.array([S, E, W + unit(W - E) * .15]); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ax, axis=0), axis=1))]; t = (s.hc - v[m]) - .055; C = np.stack([np.interp(t, l, ax[:, k]) for k in range(3)], 1); C += unit(E - S) * np.minimum(t, 0)[:, None]; e = 1e-3; dr = unit(np.stack([np.interp(np.clip(t, 0, 9) + .04, l, ax[:, k]) - np.interp(np.clip(t, 0, 9) - .04, l, ax[:, k]) for k in range(3)], 1)); up = np.array([0, 1., 0]); eu = unit(up - dr * (dr @ up)[:, None]); eb = np.cross(dr, eu) * sg; eb *= np.sign((eb * [0, 0, -1]).sum(1).mean()); wd = s.BW + (s.CW - s.BW) * np.clip(-v[m] / s.Lu, 0, 1); a = u[m] / wd * np.pi; back = a * sg; r = np.maximum(wd / np.pi, .052); P[m] = C + r[:, None] * (np.cos(a)[:, None] * eu + np.sin(back)[:, None] * eb)
        # one place per sewn point, then the collar from the neckline
        c = nm == 'collar'; X = np.zeros((s.n, 3)); k = np.bincount(s.w[~c], minlength=s.n)
        for a in range(3): X[:, a] = np.bincount(s.w[~c], P[~c, a], s.n) / np.maximum(k, 1)
        b = np.concatenate([s.g.bound['collar', q] for q in ('neckL', 'neckB', 'neckR')]); _, i = np.unique(b, return_index=True); b = b[np.sort(i)]; base = X[s.w[b]]; r = np.hypot(s.flat[:, 0], s.flat[:, 1] + s.R); uu = (np.arctan2(s.flat[:, 0], s.flat[:, 1] + s.R) / s.A + .5) * s.Ln; vv = r - s.R; bu = uu[b]; o = np.argsort(bu); q = np.stack([np.interp(uu[c], bu[o], base[o, k]) for k in range(3)], 1); cen = np.array([0, 0, -.01]); out = unit((q - cen) * [1, 0, 1]); f, g_ = s.fold(vv[c]); q = q + np.array([0, 1., 0]) * f[:, None] + out * g_[:, None]; new = k[s.w[c]] == 0; X[s.w[np.where(c)[0][new]]] = q[new]; s.cu, s.cv = uu, vv; return X
    def fold(s, v):
        """height and outward run of the collar's own bend"""
        r = .007; a = np.clip((v - s.STAND) / r, 0, np.pi); up = np.minimum(v, s.STAND) + r * np.sin(a) - np.maximum(v - s.STAND - np.pi * r, 0) * .93; out = r * (1 - np.cos(a)) + np.maximum(v - s.STAND - np.pi * r, 0) * .37; return up, out + v * 0

def hinges(T, split=None):
    """inner edges: a, b, tip, tip"""
    n = T.max() + 1; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); tip = np.concatenate([T[:, 2], T[:, 0], T[:, 1]]); f = np.tile(np.arange(len(T)), 3); key = np.sort(e, 1); key = key[:, 0].astype(np.int64) * n + key[:, 1]; o = np.argsort(key, kind='stable'); k = key[o]; d = np.where(k[1:] == k[:-1])[0]; i, j = o[d], o[d + 1]; ok = tip[i] != tip[j]; i, j = i[ok], j[ok]
    return np.stack([e[i, 0], e[i, 1], tip[i], tip[j]], 1), f[i], f[j]

def angle(X, E):
    a, b, c, d = (X[E[:, k]] for k in range(4)); ed = b - a; n1 = unit(np.cross(c - a, c - b)); n2 = unit(np.cross(d - b, d - a)); return np.arctan2((np.cross(n1, n2) * unit(ed)).sum(1), (n1 * n2).sum(1))

def write(path, *arrs):
    with open(path, 'wb') as f:
        for a in arrs: a = np.asarray(a); a = a.astype(np.float32) if a.dtype.kind == 'f' else a.astype(np.int32); f.write(struct.pack('i', a.size)); f.write(np.ascontiguousarray(a).tobytes())

BIN = os.path.join(WORK, 'cloth')
def run(job, out, n, log=True):
    t = time.time(); r = subprocess.run([BIN, job, out], stderr=subprocess.PIPE, text=True); L = r.stderr.strip().split('\n')
    if log: print('\n'.join(L[:1] + L[-3:]), f'\n{time.time() - t:.0f}s, code {r.returncode}', flush=True)
    a = np.fromfile(out, np.float32); i = np.frombuffer(a.tobytes(), np.int32); k = np.where(i == -7)[0]; nf = None
    for c in k:
        if c % (3 * n) == 0: nf = c // (3 * n)
    if nf is None: return a[:len(a) // (3 * n) * 3 * n].reshape(-1, n, 3), None
    return a[:nf * 3 * n].reshape(-1, n, 3), a[nf * 3 * n + 1:]

# --- the body as the cloth meets it
class Wearer:
    """the docker in motion: his skin as a moving surface, with what he wears beneath as thickness"""
    def __init__(s, F, coarse=True):
        s.F = F; B = F.B; nm = B.names; W = B.W; js = lambda *p: [i for i, n in enumerate(nm) if n[2:].startswith(p) or n.startswith(p)]
        arm = np.asarray(W[:, js('uparm', 'lowarm', 'wrist', 'pinky', 'ring', 'middle', 'index', 'thumb')].sum(1)).ravel(); hand = np.asarray(W[:, js('wrist', 'pinky', 'ring', 'middle', 'index', 'thumb')].sum(1)).ravel(); head = np.asarray(W[:, js('c_head', 'c_jaw', 'c_teeth', 'c_tongue', 'r_eye', 'l_eye')].sum(1)).ravel(); foot = np.asarray(W[:, js('foot', 'talo', 'subt', 'trans', 'ball')].sum(1)).ravel(); neck = np.asarray(W[:, js('c_neck')].sum(1)).ravel(); leg = np.asarray(W[:, js('upleg', 'lowleg')].sum(1)).ravel()
        s.arm, s.hand, s.head, s.foot, s.neck, s.leg = arm, hand, head, foot, neck, leg; v = F.v0; T = F.T0; d = np.minimum(*(np.linalg.norm(v - T[B.J[f'{q}_uparm']], axis=1) for q in 'lr')); s.capz = d < .15
        t = B.tri; keep = (head[t].max(1) < .9); s.tri = t[keep]; bit = np.zeros(len(s.tri), int); a = arm[s.tri].mean(1); c = s.capz[s.tri].all(1); bit[a > .5] |= 2; bit[a <= .5] |= 1; bit[c] |= 4; s.bit = bit
        s.under = np.where(hand > .5, .0, np.where(arm > .5, .006, .009)) * (1 - .5 * np.clip(neck, 0, 1)); s.under = s.under + .004 * np.clip(leg, 0, 1)
    def frames(s, th, go):
        out = np.zeros((len(th), s.F.B.n, 3), np.float32)
        for i, (a, g) in enumerate(zip(th, go)): v, *_ = s.F.B.pose(s.F.rest, a); out[i] = world(v, g)
        return out
    def prelude(s, th, go, hold=.7, move=1.3, still=.5):
        """arms-away shape, then into the first shape of the movement, all on the spot"""
        a = [s.F.th0] * int(hold * 60) + [s.F.th0 * (1 - q) + th[0] * q for q in sm(np.arange(1, int(move * 60) + 1) / int(move * 60))] + [th[0]] * int(still * 60); return np.array(a), np.repeat(go[:1], len(a), 0)

def world(v, g): c, s = np.cos(g[0]), np.sin(g[0]); return np.stack([v[..., 0] * c + v[..., 2] * s + g[1], v[..., 1], -v[..., 0] * s + v[..., 2] * c + g[2]], -1)

MELTON = dict(mass=.80, stretch=2500., shear=140., bend=1.6e-4)
def job(path, g, X, wear, bx, first, sub=20, warm=0, buttons=(1, 2, 3, 4), th0=None, creep=0., cloth=MELTON, gravity=9.81, mu=.45, idamp=.03, bendk=1., extra=None, write_every=1, calm=6., compress=6.):
    """everything the machine needs to know about jacket, body and movement"""
    z = g.zones(); T = g.T; f = g.flat[g.tri]; e1, e2 = f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]; det = e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]; A = np.abs(det) / 2; Dm = np.stack([e2[:, 1] / det, -e2[:, 0] / det, -e1[:, 1] / det, e1[:, 0] / det], 1)        # inverse of [e1 e2], so that F = [x1 x2] Dm : rows go with x1, x2
    Dm = np.stack([e2[:, 1], -e2[:, 0], -e1[:, 1], e1[:, 0]], 1) / det[:, None]; tz = {k: a[g.tri].mean(1) > .5 for k, a in z.items() if k != 'name'}; dbl = tz['hem'] | tz['cuff'] | tz['facing'] | tz['collar']; rho = cloth['mass'] * (1 + .9 * dbl + .55 * tz['yoke'] + .9 * tz['pocket']); m = np.bincount(T.ravel(), np.repeat(rho * A / 3, 3), g.n)
    kst = cloth['stretch'] * (1 + 1. * dbl + 1. * tz['yoke']); ksh = cloth['shear'] * (1 + 1. * dbl + 2.5 * tz['yoke']); ts = np.stack([1 / (kst * A), 1 / (kst * .8 * A), 1 / (ksh * A)], 1)
    E, fa, fb = hinges(T); L = np.linalg.norm(X[E[:, 0]] - X[E[:, 1]], axis=1); fl = g.flat[g.tri]; L = np.zeros(len(E))
    for q in range(3): p, r = T[fa][:, q], T[fa][:, (q + 1) % 3]; on = (p == E[:, 0]) & (r == E[:, 1]); L[on] = np.linalg.norm(fl[fa[on], q] - fl[fa[on], (q + 1) % 3], axis=1)
    B_ = cloth['bend'] * bendk * (1 + 2.2 * dbl + 1.8 * tz['yoke'] + 1.2 * tz['pocket'] + 1.5 * tz['collar']); seam = g.piece[fa] != g.piece[fb]; Bh = (B_[fa] + B_[fb]) / 2 * np.where(seam, 2.2, 1); kb = 3 * Bh * L * L / (A[fa] + A[fb])
    if th0 is None:
        th0 = np.zeros(len(E)); c = z['collar']; up, out = g.fold(g.cv[c]); Q = np.zeros((g.n, 3)); Q[g.w[c]] = np.stack([-g.cu[c], up, out], 1); on = tz['collar'][fa] & tz['collar'][fb]; th0[on] = .85 * angle(Q, E[on])
    pins, pw = [], []
    fL, fR = (np.where(z['name'] == n)[0] for n in ('frontL', 'frontR'))
    for b in buttons: q = np.array([0, g.BUTTONS[b]]); i = fL[np.argmin(np.linalg.norm(g.flat[fL] - q, axis=1))]; j = fR[np.argmin(np.linalg.norm(g.flat[fR] - q, axis=1))]; pins.append([g.w[i], g.w[j]]); pw.append([.006, 1e-6])
    first_flat = np.zeros((g.n, 3)); first_flat[g.w, :2] = g.flat; first_flat[g.w, 2] = g.vp; mask = np.zeros(g.n, int); sl = np.char.startswith(z['name'], 'sleeve'); np.bitwise_or.at(mask, g.w, np.where(sl, 2 | 4, 1 | 4))
    P = [1 / 60, sub, gravity, .002, min(.0068, g.h * .92), mu, .15, 0, idamp, .10, creep, 1.1, .25, 6, warm, 3, compress, calm]
    write(path, np.array(P, np.float32), X.ravel().astype(np.float32), m, T.ravel(), Dm.ravel(), ts.ravel(), E.ravel(), np.stack([th0, kb], 1).ravel(), np.array(pins).ravel().astype(int), np.array(pw, float).ravel(), first_flat.ravel(), wear.tri.ravel(), np.asarray(bx, np.float32).ravel(), wear.under if extra is None else extra, np.where(wear.hand > .5, .5, 1.), np.zeros(0, int), np.zeros(0), np.concatenate([mask, wear.bit]), np.array([write_every, first])); return E
