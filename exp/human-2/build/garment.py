"""The donkey jacket: cut, sewn, laid round the body, and the jobs for the cloth machine."""
import numpy as np, os, subprocess, struct, time
import pattern as pt, body
from body import WORK
from scipy.spatial import cKDTree

unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-12)
sm = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))

class Jacket:
    L, CHEST, HEM, VA, SHOULDER = .665, .325, float(os.environ.get('HEMW', .306)), .385, .150          # back length, quarter chest, quarter hem, armhole level, shoulder run
    LAP = .032; YOKE_B, YOKE_F = .470, .492; COLLAR = .110; STAND = (.034, .017)      # collar height ; how high it stands behind and in front
    BUTTONS = [.530, .418, .306, .194, .082]; BW, CW, SL = .213, .146, .578   # half widths of sleeve and cuff, sleeve length
    POCKET = (.078, .252, .036, .222); ROWS = [('back', 'frontL', 'frontR'), ('sleeveL', 'sleeveR'), ('collar',)]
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
        want = pt.length(armB) + pt.length(armF) + .010; bw = s.BW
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
        b = np.concatenate([s.g.bound['collar', q] for q in ('neckL', 'neckB', 'neckR')]); _, i = np.unique(b, return_index=True); b = b[np.sort(i)]; base = X[s.w[b]]; r = np.hypot(s.flat[:, 0], s.flat[:, 1] + s.R); uu = (np.arctan2(s.flat[:, 0], s.flat[:, 1] + s.R) / s.A + .5) * s.Ln; vv = r - s.R; bu = uu[b]; o = np.argsort(bu); bu, base = bu[o], base[o]; bu = np.r_[bu[0] - .05, bu, bu[-1] + .05]; base = np.concatenate([base[:1] - unit(base[3] - base[0]) * .05, base, base[-1:] + unit(base[-1] - base[-4]) * .05]); q = np.stack([np.interp(uu[c], bu, base[:, k]) for k in range(3)], 1); s.cu, s.cv = uu, vv
        cen = np.array([0, 0, -.012]); d = (q - cen) * [1, 0, 1]; out = unit(d); s.stand = s.STAND[1] + (s.STAND[0] - s.STAND[1]) * sm((1 - np.abs(uu / s.Ln * 2 - 1)) / .62); Q = q + s.fold(vv[c], s.stand[c], out); new = k[s.w[c]] == 0; X[s.w[np.where(c)[0][new]]] = Q[new]
        # the shape it was pressed into: the same fold round a neck of the right size
        t = np.linspace(-1, 1, 801) * 2.62; ring = np.stack([-.082 * np.sin(t), np.where(np.cos(t) > 0, 0, -.052 * np.clip(-np.cos(t), 0, 1) ** 1.2), np.where(np.cos(t) > 0, -.066, -.082) * np.cos(t)], 1); a = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]; ring *= s.Ln / a[-1]; a *= s.Ln / a[-1]; a = np.r_[-.05, a, s.Ln + .05]; ring = np.concatenate([ring[:1] - unit(ring[3] - ring[0]) * .05, ring, ring[-1:] + unit(ring[-1] - ring[-4]) * .05]); left = np.interp(s.Ln * .3, bu, base[:, 0]) > 0; q = np.stack([np.interp(uu[c], a, ring[:, k_]) * (1 if k_ or (np.interp(s.Ln * .3, a, ring[:, 0]) > 0) == left else -1) for k_ in range(3)], 1); out = unit(q * [1, 0, 1]); s.mould = np.zeros((len(u), 3)); s.mould[c] = q + s.fold(vv[c], s.stand[c], out); return X
    def fold(s, v, st, out):
        """the collar as it was pressed: up the neck, round, and down over the shoulders"""
        r = .0065; z = out[:, 2]; lie = np.radians(np.where(z < 0, 43 - 19 * np.clip(-z, 0, 1) ** 1.3, 43 - 13 * np.clip(z, 0, 1)));  lean = np.radians(9.)       # angle of the leaf from hanging straight, by side
        turn = np.pi - lie + lean; a = np.clip((v - st) / r, 0, turn); w = np.minimum(v, st); up = w * np.cos(lean); ou = -w * np.sin(lean)
        up = up + r * (np.sin(a - lean) + np.sin(lean)); ou = ou + r * (np.cos(lean) - np.cos(a - lean)); l = np.maximum(v - st - turn * r, 0); up = up - l * np.cos(lie); ou = ou + l * np.sin(lie); return up[:, None] * [0, 1., 0] + out * ou[:, None]
    def layers(s):
        """which cloth lies on which: points with the groups of triangles that are beneath them"""
        nm = np.array(s.names)[s.vp]; u, v = s.flat.T; col = nm == 'collar'; tn = np.array(s.names)[s.piece]; bit = np.zeros(len(s.T), int); f = s.flat[s.tri].mean(1); pm = np.zeros(s.n, int); body_ = (nm == 'back') | np.char.startswith(nm, 'front'); far = np.full(len(u), 9.)
        for n, q in (('sleeveL', ('capF', 'capB')), ('sleeveR', ('capF', 'capB')), ('frontL', ('arm',)), ('frontR', ('arm',))): m = nm == n; e = np.concatenate([s.g.P[s.names.index(n)][s.g.bound[n, x] - s.g.off[s.names.index(n)][0]] for x in q]); far[m] = cKDTree(e).query(s.flat[m])[0]
        for n in ('armL', 'armR'): m = nm == 'back'; e = s.g.P[2][s.g.bound['back', n] - s.g.off[2][0]]; far[m] = np.minimum(far[m], cKDTree(e).query(s.flat[m])[0])
        ft = far[s.tri].min(1); trunk = np.char.startswith(tn, 'front') | (tn == 'back'); left = np.where(tn == 'back', f[:, 0] < 0, tn == 'frontL')
        bit[trunk] |= 1; bit[(tn == 'collar') & ((s.cv - s.stand)[s.tri].max(1) < -.003)] |= 1; bit[(tn == 'frontR') & (f[:, 0] > -.12)] |= 2; bit[trunk & left & (ft > .04)] |= 4; bit[trunk & ~left & (ft > .04)] |= 8; bit[(tn == 'sleeveL') & (ft > .04)] |= 16; bit[(tn == 'sleeveR') & (ft > .04)] |= 32
        pm[s.w[col & (s.cv > s.stand + .012)]] = 1; pm[s.w[(nm == 'frontL') & (u < .075) & (v < s.L - .10)]] = 2; pm[s.w[(nm == 'sleeveL') & (far > .045)]] = 4; pm[s.w[(nm == 'sleeveR') & (far > .045)]] = 8; pl = np.where(nm == 'back', u < 0, nm == 'frontL'); q = body_ & (far > .045) & (np.abs(u) > .16); pm[s.w[q & pl]] = 16; pm[s.w[q & ~pl]] = 32; i = np.where(pm)[0]; return np.stack([i, pm[i]], 1), bit

def hinges(T, split=None):
    """inner edges: a, b, tip, tip"""
    n = T.max() + 1; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); tip = np.concatenate([T[:, 2], T[:, 0], T[:, 1]]); f = np.tile(np.arange(len(T)), 3); key = np.sort(e, 1); key = key[:, 0].astype(np.int64) * n + key[:, 1]; o = np.argsort(key, kind='stable'); k = key[o]; d = np.where(k[1:] == k[:-1])[0]; i, j = o[d], o[d + 1]; ok = tip[i] != tip[j]; i, j = i[ok], j[ok]
    return np.stack([e[i, 0], e[i, 1], tip[i], tip[j]], 1), f[i], f[j]

def angle(X, E):
    a, b, c, d = (X[E[:, k]] for k in range(4)); ed = b - a; n1 = unit(np.cross(c - a, c - b)); n2 = unit(np.cross(d - b, d - a)); return np.arctan2((np.cross(n1, n2) * unit(ed)).sum(1), (n1 * n2).sum(1))

def write(path, *arrs):
    with open(path, 'wb') as f:
        for a in arrs: a = np.asarray(a); a = a.astype(np.float32) if a.dtype.kind == 'f' else a.astype(np.int32); f.write(struct.pack('i', a.size)); f.write(np.ascontiguousarray(a).tobytes())

BIN = os.environ.get('CLOTH', os.path.join(WORK, 'cloth'))
def first():
    """the cloth machine goes before other work: its threads wait for each other, so losing one to another job stops them all"""
    if os.geteuid(): return
    os.nice(-10)
    try: os.setsid(); open('/proc/self/autogroup', 'w').write('-15')
    except OSError: pass
def run(job, out, n, log=True):
    t = time.time(); r = subprocess.run([BIN, job, out], stderr=subprocess.PIPE, text=True, preexec_fn=first); L = r.stderr.strip().split('\n')
    if log: print('\n'.join(L[:1] + L[-3:]), f'\n{time.time() - t:.0f}s, code {r.returncode}', flush=True)
    a = np.fromfile(out, np.float32); i = np.frombuffer(a.tobytes(), np.int32); k = np.where(i == -7)[0]; nf = None
    for c in k:
        if c % (3 * n) == 0: nf = c // (3 * n)
    if nf is None: return a[:len(a) // (3 * n) * 3 * n].reshape(-1, n, 3), None
    return a[:nf * 3 * n].reshape(-1, n, 3), a[nf * 3 * n + 1:]

# --- the body as the cloth meets it
def neck_seam(g):
    """the sewn points where collar meets jacket, in order round the neck, and how far along each lies (0..1)"""
    q = np.concatenate([g.g.bound['collar', k] for k in ('neckL', 'neckB', 'neckR')]); w = g.w[q]; _, i = np.unique(w, return_index=True); i = np.sort(i); q, w = q[i], w[i]; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(g.flat[q], axis=0), axis=1))]; return w, d / d[-1]
def rest_neck(g, wear, Y, bx):
    """where the neck seam lies on him once the jacket hangs on a standing man: triangle, weights, distance"""
    w, u = neck_seam(g); t = wear.tri; ti = np.where((wear.neck[t].mean(1) < .35) & (wear.arm[t].mean(1) < .3) & (wear.head[t].mean(1) < .05))[0]; A, B, C = (bx[t[ti][:, q]].astype(float) for q in range(3)); P = Y[w].astype(float); _, k = cKDTree((A + B + C) / 3).query(P); A, B, C = A[k], B[k], C[k]; n = unit(np.cross(B - A, C - A)); h = ((P - A) * n).sum(1); D = P - n * h[:, None] - A; e1, e2 = B - A, C - A
    a, b, c, p, q = (e1 * e1).sum(1), (e1 * e2).sum(1), (e2 * e2).sum(1), (D * e1).sum(1), (D * e2).sum(1); det = a * c - b * b; v, z = (c * p - b * q) / det, (a * q - b * p) / det; np.savez(os.path.join(WORK, 'neck.npz'), u=u, tri=ti[k], w=np.stack([1 - v - z, v, z, h], 1))
def neck(g, soft=float(os.environ.get('NECK', .03))):
    """a collar sits round a neck and the lining grips the jumper: the neck seam may ride a little, it does not slide off his shoulders"""
    p = os.path.join(WORK, 'neck.npz')
    if soft <= 0 or not os.path.exists(p): return None
    d = np.load(p); w, u = neck_seam(g); k = np.abs(d['u'][None] - u[:, None]).argmin(1); return np.stack([w, d['tri'][k]], 1), np.concatenate([d['w'][k], np.full((len(w), 1), soft * len(w) / 77)], 1)
class Wearer:
    """the docker in motion: his skin as a moving surface, with what he wears beneath as thickness"""
    def __init__(s, F, coarse=True):
        s.F = F; B = F.B; nm = B.names; W = B.W; js = lambda *p: [i for i, n in enumerate(nm) if n[2:].startswith(p) or n.startswith(p)]
        arm = np.asarray(W[:, js('uparm', 'lowarm', 'wrist', 'pinky', 'ring', 'middle', 'index', 'thumb')].sum(1)).ravel(); hand = np.asarray(W[:, js('wrist', 'pinky', 'ring', 'middle', 'index', 'thumb')].sum(1)).ravel(); head = np.asarray(W[:, js('c_head', 'c_jaw', 'c_teeth', 'c_tongue', 'r_eye', 'l_eye')].sum(1)).ravel(); foot = np.asarray(W[:, js('foot', 'talo', 'subt', 'trans', 'ball')].sum(1)).ravel(); neck = np.asarray(W[:, js('c_neck')].sum(1)).ravel(); leg = np.asarray(W[:, js('upleg', 'lowleg')].sum(1)).ravel()
        s.arm, s.hand, s.head, s.foot, s.neck, s.leg = arm, hand, head, foot, neck, leg; s.fore = np.asarray(W[:, js('lowarm', 'wrist', 'pinky', 'ring', 'middle', 'index', 'thumb')].sum(1)).ravel(); v = F.v0; T = F.T0; d = np.minimum(*(np.linalg.norm(v - T[B.J[f'{q}_uparm']], axis=1) for q in 'lr')); s.capz = d < .15
        t = B.tri; keep = (head[t].max(1) < .9); s.tri = t[keep]; bit = np.zeros(len(s.tri), int); a = arm[s.tri].mean(1); c = s.capz[s.tri].all(1); bit[a > .5] |= 2; bit[a <= .5] |= 1; bit[c] |= 4; bit[hand[s.tri].mean(1) > .5] |= 8; s.bit = bit
        s.under = np.where(hand > .5, .0, np.where(arm > .5, .006, .009)) * (1 - .5 * np.clip(neck, 0, 1)); s.under = s.under + .004 * np.clip(leg, 0, 1)
    def frames(s, th, go):
        """the skin for every frame (metres, in the world)"""
        from multiprocessing import Pool
        global _W; _W = s; k = np.array_split(np.arange(len(th)), 16)
        with Pool(4) as p: return np.concatenate(p.map(_some, [(th[i], go[i]) for i in k if len(i)]))
    def squeeze(s, bx):
        from multiprocessing import Pool
        global _W; _W = s; t = s.F.B.tri; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); s.edges = np.concatenate([e, e[:, ::-1]])
        with Pool(4) as p: return np.concatenate(p.map(_squeeze, np.array_split(bx, 16)))
    def prelude(s, th, go, hold=.7, move=1.3, still=.5):
        """arms-away shape, then into the first shape of the movement, all on the spot"""
        a = [s.F.th0] * int(hold * 60) + [s.F.th0 * (1 - q) + th[0] * q for q in sm(np.arange(1, int(move * 60) + 1) / int(move * 60))] + [th[0]] * int(still * 60); return np.array(a), np.repeat(go[:1], len(a), 0)

def _some(q): return np.stack([world(_W.F.B.pose(_W.F.rest, a)[0], g) for a, g in zip(*q)]).astype(np.float32)
def _squeeze(bx):
    """room under the arms, in the crook of the elbow and in the lap: where two parts of him press together (or run through each other) the thickness between them shrinks to the middle"""
    from embreex import rtcore_scene as rts; from embreex.mesh_construction import TriangleMesh
    s = _W; t = s.tri; x0 = s.F.v0; side = x0[:, 0] > 0; part = np.where(s.arm > .5, np.where(s.fore > .5, 4, 6) + side, np.where(s.leg > .5, 2 + side, 0)); q = part[t]; tp = np.where(q[:, 1] == q[:, 2], q[:, 1], q[:, 0]); lap = (s.arm < .5) & (x0[:, 1] > .55) & (x0[:, 1] < 1.30); near = np.where((s.capz | (np.abs(x0[:, 0]) > .10) | lap) & (s.head < .5) & (x0[:, 1] > .55) & (s.hand < .5))[0]; out = np.zeros((len(bx), s.F.B.n), np.float32)
    for f, v in enumerate(bx):
        v = v.astype(np.float64); n = body.normals(v, s.F.B.tri); sc = rts.EmbreeScene(); TriangleMesh(sc, v.astype(np.float32), t.astype(np.int32)); th = s.under.copy(); fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
        for sg in (1, -1):
            d = n[near] * sg; r = sc.run((v[near] + d * 1e-3).astype(np.float32), d.astype(np.float32), output=True, dists=np.full(len(near), .07, np.float32)); k = r['primID']; hit = k >= 0; i = near[hit]; k = k[hit]; g = r['tfar'][hit] + 1e-3; other = tp[k] != part[i]; face = (fn[k] * d[hit]).sum(1)
            if sg > 0: m = other & (face < 0); th[i[m]] = np.minimum(th[i[m]], g[m] / 2 - .003)
            else: m = other & (face > 0) & (g < .05); th[i[m]] = np.minimum(th[i[m]], -g[m] / 2 - .003)
        # smooth over neighbours so that no point stands alone
        e = s.edges; c = np.bincount(e[:, 0], minlength=len(th))
        for _ in range(3): a = np.bincount(e[:, 0], th[e[:, 1]], len(th)) / np.maximum(c, 1); th = np.where(th < s.under - 1e-6, np.minimum(th, .5 * th + .5 * a), np.minimum(s.under, .5 * th + .5 * a))
        out[f] = th
    return out
def world(v, g): c, s = np.cos(g[0]), np.sin(g[0]); return np.stack([v[..., 0] * c + v[..., 2] * s + g[1], v[..., 1], -v[..., 0] * s + v[..., 2] * c + g[2]], -1)

MELTON = dict(mass=.80, stretch=2500., shear=110., bend=float(os.environ.get('BEND', 5.2e-5)))        # wool gone soft with years: a strip bends under its own weight after 19 mm
# Folds that years of wear have pressed into it, as strokes on the flat pieces: from (x, y) to (x, y), height, half width, bow, 1 = runs out at the hem.
# They are only where the cloth likes to bend; the machine still decides what they do in every moment.
FOLDS = dict(
    back=[(-.225, .30, -.275, 0, .011, .021, .012, 1), (-.095, .24, -.150, 0, .008, .020, -.010, 1), (.110, .33, .075, 0, .009, .022, .012, 1), (.215, .27, .270, 0, .012, .020, -.010, 1),
          (-.290, .395, -.130, .19, .011, .014, .014, 0), (.290, .40, .120, .225, .011, .014, -.016, 0), (.300, .335, .190, .13, .007, .013, .008, 0), (-.300, .30, -.200, .10, .006, .012, -.008, 0), (-.300, .095, -.120, .175, .006, .014, .010, 0), (.300, .120, .130, .215, .005, .014, -.010, 0), (-.16, .262, .05, .236, .0035, .012, .008, 0), (.02, .205, .20, .165, .003, .012, -.008, 0),
          (.070, .628, .228, .535, .0042, .0075, .006, 0), (.100, .588, .232, .500, .0036, .007, -.005, 0), (-.060, .610, -.215, .548, .0042, .0075, -.007, 0), (-.110, .528, -.235, .560, .0034, .007, .006, 0), (-.17, .60, -.222, .50, .003, .007, .004, 0), (-.055, .548, .070, .532, .0022, .010, .006, 0), (.02, .60, .12, .615, .002, .009, -.004, 0)],
    front=[(.255, .34, .288, 0, .010, .019, .010, 1), (.170, .470, .150, .285, .008, .015, -.010, 0), (.062, .41, .070, .27, .004, .013, .005, 0), (.292, .40, .130, .265, .010, .013, .014, 0), (.292, .33, .175, .175, .007, .013, .010, 0), (.300, .215, .110, .235, .0055, .012, -.010, 0), (.100, .612, .216, .530, .0040, .0075, .006, 0), (.115, .562, .222, .505, .0032, .007, -.005, 0),
                  (.016, .312, .150, .352, .0062, .0095, .006, 0), (.016, .300, .125, .262, .0052, .0085, -.006, 0), (.016, .200, .175, .238, .0070, .0100, .008, 0), (.016, .188, .130, .138, .0058, .0095, -.006, 0), (.016, .424, .110, .452, .0042, .0080, .004, 0), (.016, .412, .090, .386, .0036, .0080, -.004, 0)],      # last six: the pull at the buttons
    sleeve=[(-.100, -.105, .085, -.048, .008, .011, .006, 0), (-.105, -.132, .100, -.106, .007, .010, -.005, 0), (-.100, -.155, .090, -.178, .008, .011, .006, 0), (-.085, -.178, .070, -.234, .007, .011, -.006, 0), (-.150, .040, .015, -.068, .006, .014, .010, 0), (.160, .035, .035, -.062, .007, .014, -.010, 0),
            (-.080, -.240, .072, -.278, .006, .010, .005, 0), (.092, -.292, -.035, -.340, .005, .009, -.005, 0), (.040, .120, .110, .020, .005, .012, .006, 0)])
def pressed_in(g, E, fa, fb, much=float(os.environ.get('FOLD', 1.35))):
    """the bend every joint of the net would rest at, from the strokes above"""
    out = np.zeros(len(E)); ids = (g.tri[fa][:, :, None] == g.tri[fb][:, None, :]).sum((1, 2)) == 2; nm = np.array(g.names); rng = np.random.default_rng(58)
    for n in g.names:
        kind = 'back' if n.startswith('back') else 'front' if n.startswith('front') else 'sleeve' if n.startswith('sleeve') else None
        if kind is None or much == 0: continue
        pv = nm[g.vp] == n; u, v = g.flat[pv].T; turned = n in getattr(g, 'TURNED', ('frontR', 'sleeveR')); x = -u if turned else u; h = np.zeros(len(x))
        for x0, y0, x1, y1, A, w, bow, hem in getattr(g, 'FOLDS', FOLDS)[kind]:
            if turned: j = rng.uniform(-1, 1, 4); x0, x1, y0, A = x0 + .012 * j[0], x1 + .014 * j[1], y0 + .014 * j[2] * (1 - hem), A * (1 + .3 * j[3])
            dx, dy = x1 - x0, y1 - y0; L = np.hypot(dx, dy); t = ((x - x0) * dx + (y := v - y0) * dy) / L ** 2; s = ((x - x0) * dy - y * dx) / L - bow * 4 * t * (1 - t); h += A * (.8 if kind == 'sleeve' else 1) * ((t > 0) & (t < (1.2 if hem else 1))) * sm(t / .35) * (1 if hem else sm((1 - t) / .35)) * np.exp(-.5 * (s / w) ** 2)
        H = np.zeros((len(g.vp), 3)); H[pv] = np.stack([u, v, h * much], 1); on = np.where(ids & (nm[g.piece[fa]] == n) & (nm[g.piece[fb]] == n))[0]; ta, tb = g.tri[fa[on]], g.tri[fb[on]]; q = np.zeros((len(on), 4), int)
        for c in range(4): q[:, c] = np.where((w4 := g.w[ta] == E[on][:, c, None]).any(1), ta[np.arange(len(on)), w4.argmax(1)], tb[np.arange(len(on)), (g.w[tb] == E[on][:, c, None]).argmax(1)])
        out[on] = angle(H, q)
    return out
def job(path, g, X, wear, bx, first, sub=20, warm=0, buttons=(1, 2, 3), th0=None, creep=0., cloth=MELTON, gravity=9.81, mu=float(os.environ.get('MU', .28)), idamp=float(os.environ.get('IDAMP', .03)), bendk=1., extra=None, write_every=1, calm=6., compress=float(os.environ.get('COMP', 6)), rest0=None, grip=.35, yield_=.10, held=None, box=(), cling=float(os.environ.get('CLING', 5)), swing=float(os.environ.get('SWING', 9))):
    """everything the machine needs to know about jacket, body and movement"""
    z = g.zones(); T = g.T; f = (g.cut() if hasattr(g, 'cut') else g.flat)[g.tri]; e1, e2 = f[:, 1] - f[:, 0], f[:, 2] - f[:, 0]; tz = {k: a[g.tri].mean(1) > .5 for k, a in z.items() if k != 'name'}
    # the collar was pressed into its shape with steam: its rest is that shape, not the flat piece
    c = tz['collar']; c = c if c.any() else np.zeros(len(T), bool); m0, m1, m2 = (g.mould[g.tri[c][:, k]] for k in range(3)); a1, a2 = m1 - m0, m2 - m0; E0 = np.stack([e1[c], e2[c]], 2); F0 = np.einsum('nij,njk->nik', np.stack([a1, a2], 2), np.linalg.inv(E0)); C = np.einsum('nji,njk->nik', F0, F0); w_, V_ = np.linalg.eigh(C); U = np.einsum('nij,nj,nkj->nik', V_, np.sqrt(np.maximum(w_, 1e-6)), V_); e1, e2 = e1.copy(), e2.copy(); e1[c] = np.einsum('nij,nj->ni', U, e1[c]); e2[c] = np.einsum('nij,nj->ni', U, e2[c])
    det = e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]; A = np.abs(det) / 2; Dm = np.stack([e2[:, 1], -e2[:, 0], -e1[:, 1], e1[:, 0]], 1) / det[:, None]        # inverse of [e1 e2]
    fl_ = np.char.startswith(np.array(g.names)[g.piece], 'front') & (not hasattr(g, 'cut')); soft = np.where(fl_, .12 + .88 * np.clip((f[..., 1].mean(1) - .05) / .16, 0, 1), 1.)      # below the last button the front edge has gone limp
    dbl = tz['hem'] | tz['cuff'] | tz['facing'] | tz['collar']; rho = cloth['mass'] * (1 + .9 * dbl + float(os.environ.get('HEAVY', .5)) * (tz['hem'] | tz['facing']) + .55 * tz['yoke'] + .9 * tz['pocket']); low_ = tz['facing'] & (g.flat[g.tri].mean(1)[:, 1] < .19); rho = rho * (1 + float(os.environ.get('CORNER', 0)) * low_); m = np.bincount(T.ravel(), np.repeat(rho * A / 3, 3), g.n)
    kst = cloth['stretch'] * (1 + 1. * dbl + 1. * tz['yoke']); ksh = cloth['shear'] * (1 + 1. * dbl + .8 * tz['yoke'] + 3 * tz['collar']); ts = np.stack([1 / (kst * A), 1 / (kst * .8 * A), 1 / (ksh * A)], 1)
    E, fa, fb = hinges(T); ed = np.zeros(len(E)); L3 = np.stack([np.linalg.norm(e1, axis=1), np.linalg.norm(e2 - e1, axis=1), np.linalg.norm(e2, axis=1)], 1)
    for q in range(3): p, r = T[fa][:, q], T[fa][:, (q + 1) % 3]; on = (p == E[:, 0]) & (r == E[:, 1]); ed[on] = L3[fa[on], q]
    B_ = cloth['bend'] * bendk * np.where(tz['collar'], 7. / bendk, 1 + float(os.environ.get('DBL', 2.2)) * dbl * soft + float(os.environ.get('FACE', 1.6)) * tz['facing'] * soft + float(os.environ.get('YOKE', .5)) * tz['yoke'] + 1.2 * tz['pocket']) * np.where(low_ & (float(os.environ.get('CORNER', 0)) > 0), .45, 1.); seam = g.piece[fa] != g.piece[fb]; Bh = (B_[fa] + B_[fb]) / 2 * np.where(seam, 2.2, 1); kb = 3 * Bh * ed * ed / (A[fa] + A[fb])
    on = c[fa] & c[fb]; Q = np.zeros((g.n, 3)); cc = z['collar']; Q[g.w[cc]] = g.mould[cc]; pressed = np.zeros(len(E)); pressed[on] = angle(Q, E[on])
    FL = pressed_in(g, E, fa, fb)
    if th0 is not None and tz['collar'].any():                                     # wear creases the sleeves and a little the body; hem and front edges hang straight, the collar keeps the shape it was pressed into
        nm_ = np.array(g.names)[g.piece[fa]]; mid = g.flat[g.tri[fa]].mean(1); keep = np.where(np.char.startswith(nm_, 'sleeve'), 1., .6 * np.clip((mid[:, 1] - .12) / .15, 0, 1) * np.where(np.char.startswith(nm_, 'front'), np.clip((np.abs(mid[:, 0]) - .05) / .06, 0, 1), 1)); th0 = np.where(on, pressed, th0 * keep + FL)
    elif th0 is not None: low = g.flat[g.tri[fa]].mean(1)[:, 1]; th0 = (th0 + FL) * (.22 + .78 * np.clip((low - .10) / .18, 0, 1))      # the old creases of a trouser leg fade above the boot: there it slides and breaks anew with every step
    if th0 is None:
        th0 = pressed + FL
        if rest0 is not None: th0 = th0 + np.where(on, 0, rest0(E))
    rub = np.where(wear.hand > .5, .5, 1.)                                       # how much his skin and what he wears there grips: hands slide, the jacket's lining slides over the trousers
    if hasattr(wear, 'bP'): rub[-len(wear.bP):] = .25                            # greased boots: a trouser leg slides down over them
    if tz['collar'].any(): rub = np.where(wear.leg > .5, float(os.environ.get('SLIDE', .35)), rub)
    pins, pw = [], []
    fL, fR = (np.where(z['name'] == n)[0] for n in ('frontL', 'frontR'))
    for b in buttons: q = np.array([0, g.BUTTONS[b]]); i = fL[np.argmin(np.linalg.norm(g.flat[fL] - q, axis=1))]; j = fR[np.argmin(np.linalg.norm(g.flat[fR] - q, axis=1))]; pins.append([g.w[i], g.w[j]]); pw.append([.005, 1e-6])
    if tz['collar'].any():                                                    # years of rain and hands have laid the collar points flat on the chest: they may stir, not fly
        ci = np.where(z['name'] == 'collar')[0]; uu = np.arctan2(g.flat[ci, 0], g.flat[ci, 1] + g.R) / g.A * g.Ln; top = g.cv[ci] > g.cv[ci].max() - g.h * .7
        for sg, side in ((-1, fL), (1, fR)):
            for back, a, b, most in ((.0, .033, .495, .014), (.02, .061, .510, .013), (.045, .082, .532, .012)): q = ci[top & (np.sign(uu) == sg)]; i = q[np.argmin(np.abs(np.abs(uu[top & (np.sign(uu) == sg)]) - (g.Ln / 2 + .01 - back)))]; j = side[np.argmin(np.linalg.norm(g.flat[side] - [-sg * a, b], axis=1))]; pins.append([g.w[i], g.w[j]]); pw.append([most, 4e-6])
    first_flat = np.zeros((g.n, 3)); first_flat[g.w, :2] = g.flat; first_flat[g.w, 2] = g.vp; mask = np.zeros(g.n, int); sl = np.char.startswith(z['name'], 'sleeve'); np.bitwise_or.at(mask, g.w, np.where(sl, 2 | 4, 1 | 4 | 8)); lp, lt = g.layers()
    P = [1 / 60, sub, gravity, .002, min(.0068, g.h * .92), mu, .15, 0, idamp, yield_, creep, 1.1, .25, 6, warm, 3, compress, calm, cling, swing]
    write(path, np.array(P, np.float32), X.ravel().astype(np.float32), m, T.ravel(), Dm.ravel(), ts.ravel(), E.ravel(), np.stack([th0, kb], 1).ravel(), np.array(pins).ravel().astype(int), np.array(pw, float).ravel(), first_flat.ravel(), wear.tri.ravel(), np.asarray(bx, np.float32).ravel(), wear.under if extra is None else extra, rub, *((np.zeros(0, int), np.zeros(0)) if held is None else (held[0].ravel(), held[1].ravel())), np.concatenate([mask if hasattr(g, 'mould') and hasattr(g, 'cu') else np.ones(g.n, int), wear.bit]), np.array([write_every, first]), lp.ravel(), lt, np.array([.0035, grip]), np.array(box, float)); return E
