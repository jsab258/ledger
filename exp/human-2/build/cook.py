"""From simulated cloth to what the browser plays: a light net that follows the skeleton, the folds as a few dozen shapes with a number for
each moment, the fine folds as small sheets of slopes, and for every point how much sky it sees.
usage: cook.py jacket [clips] ; reads work/<what>-<clip>.npz ; writes dist/<what>.bin"""
import numpy as np, os, sys, time
import moves, garment, body, pack
from body import WORK, qrot, qmul, qinv
from scipy.spatial import cKDTree
from embreex import rtcore_scene as rts
from embreex.mesh_construction import TriangleMesh
DIST = os.environ.get('HUMAN_OUT', os.path.join(body.ROOT, 'dist')); os.makedirs(DIST, exist_ok=True)
unit = garment.unit
BONES = ['root', 'c_spine0', 'c_spine1', 'c_spine2', 'c_spine3', 'c_neck', 'c_head'] + [f'{d}_{b}' for d in 'lr' for b in ('clavicle', 'uparm', 'lowarm', 'wrist', 'upleg', 'lowleg', 'foot', 'ball')]

class Frame:
    """the bones that carry the clothes: place and turn, in the walker's own frame (heading taken out)"""
    def __init__(s, F):
        s.F = F; J = F.B.J; s.j = np.array([J[b] for b in BONES]); s.near = np.zeros(len(F.B.names), int)
        for i in range(len(F.B.names)):
            k = i
            while k >= 0 and k not in s.j: k = F.B.parent[k]
            s.near[i] = list(s.j).index(k) if k >= 0 else 0
        W = F.B.W.tocoo(); s.W = np.zeros((F.B.n, len(BONES)), np.float32); np.add.at(s.W, (W.row, s.near[W.col]), W.data); s.W /= s.W.sum(1, keepdims=True)
        t, q = F.R.fk(F.th0[None]); s.t0, s.q0 = t[0, s.j] / 100, q[0, s.j]
    def bones(s, th):
        """change from the first shape: turn (xyzw) and move, per frame and bone"""
        t, q = s.F.R.fk(th); t, q = t[:, s.j] / 100, q[:, s.j]; Q = qmul(q, np.broadcast_to(qinv(s.q0), q.shape)); T = t - qrot(Q, np.broadcast_to(s.t0, t.shape)); s.boots(t, q, Q, T); Q *= np.where(Q[..., 3:] < 0, -1, 1); return Q, T
    def boots(s, t, q, Q, T, level=.92, most=38.):
        """a heavy boot is one stiff piece from heel to ball. Its sole lies level from side to side whatever the shin does; the toe cap bends up only while it stands on the ground and the heel lifts"""
        n = len(t); dot = lambda a, b: (a * b).sum(-1, keepdims=True); turn = lambda ax, an: np.concatenate([ax * np.sin(an / 2), np.cos(an / 2)], -1); up = np.broadcast_to([0., 1, 0], (n, 3)); base = s.F.floor
        for d in 'lr':
            f, b = BONES.index(f'{d}_foot'), BONES.index(f'{d}_ball'); at = lambda o: t[:, f] + qrot(q[:, f], np.broadcast_to(o / 100, (n, 3))); heel, tip = at(s.F.heel[d]), at(s.F.tip[d]); a = unit(tip - heel); v = unit(up - a * dot(a, up)); side = np.cross(v, a); u = qrot(Q[:, f], up); roll = np.arctan2(dot(u, side), dot(u, v)); r = turn(a, -roll * level)
            if dot(qrot(r, u), side).__abs__().max() > np.abs(dot(u, side)).max() + 1e-6: r = turn(a, roll * level)
            Q[:, f] = qmul(r, Q[:, f]); T[:, f] = heel + qrot(r, T[:, f] - heel); lift = np.arcsin(np.clip(-a[:, 1:2], -1, 1)); k = np.clip((tip[:, 1:2] - base - .015) / .04, 0, 1); bend = np.clip(lift, 0, np.radians(most)) * (1 - k * k * (3 - 2 * k))
            ball = s.t0[b]; d0 = (s.F.tip[d] - s.F.heel[d]) / 100; d0 = unit(qrot(s.q0[f], d0)); ax = unit(np.cross([0., 1, 0], d0)); Q[:, b] = qmul(Q[:, f], turn(np.broadcast_to(ax, (n, 3)), -bend)); T[:, b] = qrot(Q[:, f], np.broadcast_to(ball, (n, 3))) + T[:, f] - qrot(Q[:, b], np.broadcast_to(ball, (n, 3)))
def mats(Q, T):
    x, y, z, w = np.moveaxis(Q, -1, 0); return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), T[..., 0]], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), T[..., 1]], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y), T[..., 2]], -1)], -2)
def home(X, go):
    """world -> the walker's own frame"""
    c, s = np.cos(go[:, 0])[:, None], np.sin(go[:, 0])[:, None]; x, z = X[..., 0] - go[:, 1:2], X[..., 2] - go[:, 2:3]; return np.stack([x * c - z * s, X[..., 1], x * s + z * c], -1)

def locate(gf, gr):
    """where every corner of the light net lies in the fine one: triangle and weights, inside the same flat piece"""
    k = np.zeros(len(gr.flat), int); w = np.zeros((len(gr.flat), 3))
    for p in range(len(gr.names)):
        m = np.where(gr.vp == p)[0]; tr = np.where(gf.piece == p)[0]; a, b, c = (gf.flat[gf.tri[tr][:, i]] for i in range(3)); tree = cKDTree((a + b + c) / 3); _, nn = tree.query(gr.flat[m], k=min(24, len(tr))); q = gr.flat[m][:, None]; A, B, C = a[nn], b[nn], c[nn]; v0, v1, v2 = B - A, C - A, q - A; d = v0[..., 0] * v1[..., 1] - v0[..., 1] * v1[..., 0]; v = (v2[..., 0] * v1[..., 1] - v2[..., 1] * v1[..., 0]) / d; u = (v0[..., 0] * v2[..., 1] - v0[..., 1] * v2[..., 0]) / d; W = np.stack([1 - v - u, v, u], -1); best = np.argmax(W.min(-1), 1); r = np.arange(len(m)); k[m] = tr[nn[r, best]]; ww = np.clip(W[r, best], -.6, 1.6); w[m] = ww / ww.sum(1, keepdims=True)
    return k, w

class Net:
    """the light net with its neighbours, so that numpy and the shader find the same normals"""
    def __init__(s, g):
        s.g = g; n = g.n; T = g.T; E = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); nxt = [dict() for _ in range(n)]
        for a, b, c in T.tolist(): nxt[a][b] = c; nxt[b][c] = a; nxt[c][a] = b
        ring = []
        for i in range(n):
            d = nxt[i]; st = [b for b in d if b not in set(d.values())]; k = st[0] if st else next(iter(d)); r = [k]
            while k in d and len(r) < 40:
                k = d[k]
                if k == r[0]: break
                r.append(k)
            ring.append((r, bool(st)))
        s.ring = ring; N4 = np.zeros((n, 4), int); s.edge = np.zeros(n, bool)
        for i, (r, open_) in enumerate(ring):
            m = len(r); s.edge[i] = open_
            if open_: N4[i] = (r[0], r[m // 2], r[-1], i) if m > 2 else (r[0], r[-1], i, i)   # half a ring: first, middle, last, itself
            else: q = [r[int(round(j * m / 4)) % m] for j in range(4)]; N4[i] = q
        s.N4 = N4
        # direction of the thread (flat u) from the neighbours on the same piece
        F = g.flat; tr = g.tri; nb = [set() for _ in range(len(F))]
        for a, b, c in tr.tolist(): nb[a] |= {b, c}; nb[b] |= {a, c}; nb[c] |= {a, b}
        s.T4 = np.zeros((len(F), 4), int); s.A4 = np.zeros((len(F), 4), np.float32)
        for i, q in enumerate(nb):
            q = list(q); d = F[q] - F[i]
            if len(q) > 4: a = np.arctan2(d[:, 1], d[:, 0]); o = np.argsort(a); q = [q[j] for j in o[np.round(np.linspace(0, len(q), 4, endpoint=False)).astype(int)]]; d = F[q] - F[i]
            if len(q) == 0: q = [i]; d = np.zeros((1, 2))
            P = np.linalg.pinv(d, rcond=1e-6); s.T4[i, :len(q)] = g.w[q]; s.T4[i, len(q):] = g.w[i]; s.A4[i, :len(q)] = P[0]
        # which way round: the outside is where the triangles face
    def frames(s, X):
        """X (n,3) -> normal per sewn point, thread direction per flat corner"""
        a, b, c, d = (X[s.N4[:, k]] for k in range(4)); N = np.where(s.edge[:, None], np.cross(b - a, c - a), np.cross(c - a, d - b)); N = np.where((s.N4[:, 2] == s.N4[:, 3])[:, None], np.cross(a - X, b - X), N); N = unit(N); w = s.g.w; T = sum(s.A4[:, k:k + 1] * (X[s.T4[:, k]] - X[w]) for k in range(4)); n = N[w]; T = unit(T - n * (T * n).sum(1, keepdims=True)); return N, T

def weights(fr, th, X, body_arm, W_, sleeve, step=24):
    """how much each bone carries each point: from the skin nearest to it, over many moments"""
    n = X.shape[1]; out = np.zeros((n, len(BONES))); arm = body_arm
    for f in range(0, len(th), step):
        v = fr.F.B.pose(fr.F.rest, th[f])[0]
        for m, pick in ((sleeve, arm > .5), (~sleeve, arm < .6)):
            if not m.any(): continue
            i = np.where(pick)[0]; d, k = cKDTree(v[i]).query(X[f][m], k=6); w = 1 / (d + .01) ** 2; w /= w.sum(1, keepdims=True); out[m] += (fr.W[i[k]] * w[..., None]).sum(1)
    out /= out.sum(1, keepdims=True); return out
def smooth(net, A, it=12):
    r = [np.array(q[0]) for q in net.ring]; L = max(map(len, r)); I = np.array([np.r_[q, np.full(L - len(q), i)] for i, q in enumerate(r)]); M = np.array([np.r_[np.ones(len(q)), np.zeros(L - len(q))] for q in r]); M /= M.sum(1, keepdims=True)
    for _ in range(it): A = .5 * A + .5 * (A[I] * M[..., None]).sum(1)
    return A
def top(W, k=4):
    i = np.argsort(-W, 1)[:, :k]; w = np.take_along_axis(W, i, 1); w /= w.sum(1, keepdims=True); return i, w
def pca(D, K, log=''):
    """D (frames, numbers) -> mean, shapes (K, numbers), amounts (frames, K)"""
    m = D.mean(0); A = (D - m).astype(np.float32); C = A @ A.T; e, V = np.linalg.eigh(C.astype(np.float64)); o = np.argsort(-e)[:K]; c = V[:, o] * np.sqrt(np.maximum(e[o], 0)); U = (V[:, o] / np.sqrt(np.maximum(e[o], 1e-12))).T.astype(np.float32) @ A; r = A - c.astype(np.float32) @ U; print(log, 'shapes', K, 'left over (rms)', float(np.sqrt((r ** 2).mean())), 'most', float(np.abs(r).max()), flush=True); return m, U, c

def atlas(g, pad=.012):
    """flat pieces side by side on one square sheet: offset per piece, side of the square in metres"""
    box = {n: (g.flat[g.vp == i].min(0), g.flat[g.vp == i].max(0)) for i, n in enumerate(g.names)}; rows = g.ROWS; side = 0; y = pad; off = {}
    for row in rows:
        x = pad; h = 0
        for n in row: lo, hi = box[n]; off[n] = np.array([x, y]) - lo; x += hi[0] - lo[0] + pad; h = max(h, hi[1] - lo[1])
        side = max(side, x); y += h + pad
    side = max(side, y); return np.array([off[n] for n in g.names]), side

def sheet_net(gf, off, side, S):
    """for every spot of a small sheet: the fine triangle beneath it and the weights"""
    import cv2; uv = (gf.flat + off[gf.vp]) / side * S - .5; idx = np.full((S, S), -1, np.int32)
    for i, t in enumerate(gf.tri): cv2.fillConvexPoly(idx, np.round(uv[t] * 256).astype(np.int32), int(i), 8, 8)
    return idx, uv
def raster(flat_uv, tri, S, grow=2):
    """spots of an S x S sheet -> triangle, weights (spots just outside take the nearest edge)"""
    c = flat_uv[tri]; lo = np.floor(c.min(1)).astype(int) - grow; hi = np.ceil(c.max(1)).astype(int) + grow; best = np.full(S * S, -9.); T = np.full(S * S, -1, int); W = np.zeros((S * S, 3))
    a, b, d = c[:, 0], c[:, 1], c[:, 2]; det = (b[:, 0] - a[:, 0]) * (d[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (d[:, 0] - a[:, 0]); mx = (hi - lo).max(0) + 1
    for dy in range(mx[1]):
        for dx in range(mx[0]):
            x, y = lo[:, 0] + dx, lo[:, 1] + dy; ok = (x <= hi[:, 0]) & (y <= hi[:, 1]) & (x >= 0) & (y >= 0) & (x < S) & (y < S); i = np.where(ok)[0]; px, py = x[i] + .5, y[i] + .5; q = np.stack([px, py], 1) - a[i]; v = (q[:, 0] * (d[i, 1] - a[i, 1]) - q[:, 1] * (d[i, 0] - a[i, 0])) / det[i]; u = ((b[i, 0] - a[i, 0]) * q[:, 1] - (b[i, 1] - a[i, 1]) * q[:, 0]) / det[i]; w = np.stack([1 - u - v, v, u], 1); m = w.min(1) * np.sqrt(np.abs(det[i])); k = y[i] * S + x[i]; o = np.argsort(m); better = m[o] > best[k[o]]; o = o[better]; best[k[o]] = m[o]; T[k[o]] = i[o]; W[k[o]] = w[o]
            fix = T >= 0
    T[best < -grow * 1.0] = -1; W = np.clip(W, -.5, 1.5); W /= np.maximum(W.sum(1, keepdims=True), 1e-9); return T.reshape(S, S), W.reshape(S, S, 3)
def vnormals(X, T):
    f = np.cross(X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]]); return unit(np.stack([np.bincount(T.ravel(), np.repeat(f[:, k], 3), len(X)) for k in range(3)], 1))

def sh9(d):
    x, y, z = d[..., 0], d[..., 1], d[..., 2]; return np.stack([np.full_like(x, .282095), .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)], -1)
def cosdirs(n):
    k = np.arange(n) + .5; g = (1 + 5 ** .5) / 2; r = np.sqrt(k / n); t = 2 * np.pi * k / g; return np.stack([r * np.cos(t), r * np.sin(t), np.sqrt(1 - r * r)], 1)
_G = {}
def _sky(f):
    """nine numbers a point: the light of the sky it can see (own frame)"""
    X, N, P, T, n = _G['X'][f], None, *_G['occ'](f), _G['rays']; N = _G['N'](f); sc = rts.EmbreeScene(); TriangleMesh(sc, P.astype(np.float32), T.astype(np.int32)); D = cosdirs(n); s = np.where(N[:, 2] >= 0, 1., -1.); a = -1 / (s + N[:, 2]); b = N[:, 0] * N[:, 1] * a; t1 = np.stack([1 + s * N[:, 0] ** 2 * a, s * b, -s * N[:, 0]], 1); t2 = np.stack([b, s + N[:, 1] ** 2 * a, -N[:, 1]], 1); rng = np.random.default_rng(f); ph = rng.random(len(X)) * 6.283; c, z = np.cos(ph)[:, None], np.sin(ph)[:, None]; dx, dy = D[None, :, 0] * c - D[None, :, 1] * z, D[None, :, 0] * z + D[None, :, 1] * c
    d = t1[:, None] * dx[..., None] + t2[:, None] * dy[..., None] + N[:, None] * D[None, :, 2:3]; o = np.broadcast_to((X + N * _G['lift'])[:, None], d.shape); hit = sc.run(o.reshape(-1, 3).astype(np.float32), d.reshape(-1, 3).astype(np.float32), dists=np.full(o.size // 3, 2.5, np.float32)) >= 0; return ((sh9(d) * ~hit.reshape(len(X), n)[..., None]).sum(1) * np.pi / n).astype(np.float32)
def sky(X, N, occ, rays=64, lift=.004, workers=4):
    """X (frames, n, 3), N(f) -> normals, occ(f) -> (points, triangles) of everything that hides the sky"""
    from multiprocessing import Pool
    _G.update(X=X, N=N, occ=occ, rays=rays, lift=lift)
    with Pool(workers) as p: return np.stack(p.map(_sky, range(len(X)), chunksize=4))

class Patch:
    """a pocket sewn on: its own small net lying on a front, hanging a little open at the mouth"""
    def __init__(s, g, piece, sg, h):
        import pattern as pt; a, b, c, d = g.POCKET; r = .022; k = np.linspace(0, np.pi / 2, 7); bl = np.stack([a + r - r * np.sin(k[::-1]), c + r - r * np.cos(k[::-1])], 1); br = np.stack([b - r + r * np.sin(k), c + r - r * np.cos(k)], 1); poly = np.concatenate([[[a, d]], bl, br, [[b, d]]]); side = pt.even(poly, int(pt.length(poly) / h)); mouth = pt.even([[b, d], [a, d]], int((b - a) / h)); out = np.concatenate([side[:-1], mouth[:-1]]); P, T = pt.fill(out, h, 5); s.x = P * [sg, 1]; T = T if sg > 0 else T[:, ::-1]; s.piece = piece; s.sg = sg; s.mouth = np.zeros(len(P), bool); s.mouth[len(side) - 1:len(out)] = True; s.mouth[0] = True
        u = (P[:, 0] - a) / (b - a); v = (P[:, 1] - c) / (d - c); mid = np.sin(np.pi * np.clip(u, 0, 1)) ** .8; s.lift = .0035 + mid * (.009 * np.clip(v, 0, 1) ** 2.5 + .003 * np.sin(np.pi * np.clip(v, 0, 1))); s.sag = .007 * mid * np.clip(v, 0, 1) ** 3
        s.flat = P * [sg, 1]; s.T = T; s.n = len(P)
class Whole:
    """the jacket as drawn: the light net, pockets, and what is seen at every open edge"""
    def __init__(s, g, h, patches=()):
        s.g = g; s.names = list(g.names); flat = [g.flat]; tri = [g.tri]; T = [g.T]; piece = [g.piece]; vp = [g.vp]; w = [g.w]; nf, n = len(g.flat), g.n; s.base = n; s.patches = patches
        for i, p in enumerate(patches): flat.append(p.flat); tri.append(p.T + nf); T.append(p.T + n); piece.append(np.full(len(p.T), len(s.names))); vp.append(np.full(p.n, len(s.names))); w.append(np.arange(p.n) + n); s.names.append(f'pocket{i}'); nf += p.n; n += p.n
        s.flat, s.tri, s.T, s.piece, s.vp, s.w, s.n = [*map(np.concatenate, (flat, tri, T, piece, vp, w)), n]; s.ROWS = [list(r) for r in g.ROWS]; s.ROWS[-1 if len(g.ROWS) < 2 else 1] += [f'pocket{i}' for i in range(len(patches))]
def calm(g, times, by=.5):
    """evens out what is finer than the light net: folds it cannot follow would turn into notches along the outline. The slopes on the sheet still show them. A free edge is evened out along itself, so that it does not draw in"""
    from scipy.sparse import csr_matrix, identity, diags
    e = np.sort(np.concatenate([g.T[:, [0, 1]], g.T[:, [1, 2]], g.T[:, [2, 0]]]), 1); e, c = np.unique(e, axis=0, return_counts=True); rim = np.zeros(g.n, bool); rim[e[c == 1].ravel()] = True; keep = (c == 1) | ~(rim[e[:, 0]] | rim[e[:, 1]])
    i = np.concatenate([e[keep, 0], e[keep, 1], e[~keep, 0], e[~keep, 1]]); j = np.concatenate([e[keep, 1], e[keep, 0], e[~keep, 1], e[~keep, 0]]); free = ~rim[i] | (np.concatenate([c[keep], c[keep], c[~keep], c[~keep]]) == 1); W = csr_matrix((np.ones(free.sum()), (i[free], j[free])), (g.n, g.n)); d = np.asarray(W.sum(1)).ravel(); A = diags(np.where(d > 0, 1 - by, 1.)) + diags(np.where(d > 0, by / np.maximum(d, 1), 0)) @ W; return A.tocsr().astype(np.float32), times
def tamed(g, Y, v0=.30, wide=.26, lean=.25):
    """the open lower front may lean out with the thigh, but it hangs: past some twenty degrees it is held back, softly, and what it loses in reach it gains in length downwards"""
    from scipy.spatial import cKDTree
    names = list(g.names); Y = np.array(Y, np.float32); flat, w = g.flat, g.w
    for n in ('frontL', 'frontR'):
        c = np.where(g.vp == names.index(n))[0]; u = flat[c, 0] * (1 if n == 'frontL' else -1); v = flat[c, 1]; e = u - u.min(); k = c[(v < v0) & (e < wide)]; ek, vk = (flat[k, 0] * (1 if n == 'frontL' else -1)) - u.min(), flat[k, 1]; top = c[cKDTree(flat[c]).query(np.stack([flat[k, 0], np.full(len(k), v0)], 1))[1]]
        part = np.clip(1 - ek / wide, 0, 1); part = (part * part * (3 - 2 * part))[None]; L = (lean * (v0 - vk) + .003)[None]
        for a in range(0, len(Y), 64):
            y = Y[a:a + 64]; d = y[:, w[k]] - y[:, w[top]]; q = d.copy(); q[..., 1] = 0; out = np.maximum(np.linalg.norm(q, axis=-1), 1e-6); by = (L * np.tanh(out / L) - out) * part; move = q * (by / out)[..., None]; down = -np.sqrt(np.maximum(d[..., 1] ** 2 + out ** 2 - (out + by) ** 2, 0)); move[..., 1] = np.where(d[..., 1] < 0, down - d[..., 1], 0); y[:, w[k]] += move
    return Y
def place(gf, gr, whole, Y):
    """light net's points for every frame, from the fine cloth"""
    k, w = locate(gf, gr); T = gf.T[k]; first = np.zeros(gr.n, int); cnt = np.bincount(gr.w, minlength=gr.n); out = np.zeros((len(Y), whole.n, 3), np.float32); pl = []
    for p in whole.patches:
        class Q: pass
        q = Q(); q.flat = p.flat; q.vp = np.full(p.n, gf.names.index(p.piece)); q.names = gf.names; pk, pw = locate(gf, q); pl.append((p, gf.T[pk], pw))
    a = whole.base; A, times = calm(gf, int(round((.55 * gr.h) ** 2 / (.25 * gf.h ** 2))))
    for f, y in enumerate(Y):
        for _ in range(times): y = A @ y
        x = (y[T] * w[..., None]).sum(1); o = np.stack([np.bincount(gr.w, x[:, c], gr.n) for c in range(3)], 1) / cnt[:, None]; out[f, :a] = o; b = a
        if pl: nr = vnormals(y, gf.T)
        for p, pt_, pw in pl:
            q = (y[pt_] * pw[..., None]).sum(1); nn = unit((nr[pt_] * pw[..., None]).sum(1)); q = q + nn * p.lift[:, None] - np.array([0, 1., 0]) * p.sag[:, None]; out[f, b:b + p.n] = q; b += p.n
    return out

def drawn(whole, net, off, side, thick, strips, buttons=()):
    """triangles as drawn: outside, inside near the edges, rolled edges, buttons. Every corner: which net corner, shift and normal in that corner's own frame, place on the sheet, what it is made of (0 cloth, 1 yoke, 2 button), which sky point. 8 more: the inside; 16 more: the other side worn outwards (the collar turned down)"""
    g = whole; uv = (g.flat + off[g.vp]) / side; I = [np.arange(len(g.flat))]; O = [np.stack([0 * thick, 0 * thick, thick / 2], 1)]; N = [np.tile([0, 0, 1.], (len(g.flat), 1))]; U = [uv]; S = [g.w.copy()]; M = [np.zeros(len(g.flat), int)]; T = [g.tri]; k = len(g.flat)
    # inside
    ins = strips[g.tri].min(1) > 0; used = np.unique(g.tri[ins]); m = np.full(len(g.flat), -1); m[used] = np.arange(len(used)) + k; sp_in, inv = np.unique(g.w[used], return_inverse=True); I.append(used); O.append(np.stack([0 * thick[used], 0 * thick[used], -thick[used] / 2], 1)); N.append(np.tile([0, 0, -1.], (len(used), 1))); U.append(uv[used]); S.append(inv + g.n); M.append(np.full(len(used), 8)); T.append(m[g.tri[ins]][:, ::-1]); k += len(used)
    # rolled edges
    e = np.concatenate([g.T[:, [0, 1]], g.T[:, [1, 2]], g.T[:, [2, 0]]]); c = np.concatenate([g.tri[:, [0, 1]], g.tri[:, [1, 2]], g.tri[:, [2, 0]]]); opp = np.concatenate([g.tri[:, 2], g.tri[:, 0], g.tri[:, 1]]); key = np.sort(e, 1); key = key[:, 0].astype(np.int64) * g.n + key[:, 1]; _, ix, ct = np.unique(key, return_index=True, return_counts=True); b = ix[ct == 1]; c, opp = c[b], opp[b]; ok = (strips[c] > 0).all(1); c, opp = c[ok], opp[ok]; d = g.flat[c[:, 1]] - g.flat[c[:, 0]]; nn = np.stack([d[:, 1], -d[:, 0]], 1); nn = unit(nn); sgn = np.sign(((g.flat[c].mean(1) - g.flat[opp]) * nn).sum(1)); nn *= sgn[:, None]; acc = np.zeros((len(g.flat), 2)); np.add.at(acc, c[:, 0], nn); np.add.at(acc, c[:, 1], nn); v = np.unique(c); dr = unit(acc[v]); t = thick[v]; loc = np.full(len(g.flat), -1); loc[v] = np.arange(len(v)); rows = []; inn = np.full(g.n, 0); inn[sp_in] = np.arange(len(sp_in)) + g.n
    for ang in (0., 60., 120., 180.): a = np.radians(ang); I.append(v); O.append(np.concatenate([dr * (np.sin(a) * t * .5)[:, None], (np.cos(a) * t / 2)[:, None]], 1)); q = np.sin(a) * .92; N.append(unit(np.concatenate([dr * np.sin(a), np.full((len(v), 1), np.cos(a))], 1))); U.append(uv[v]); S.append(g.w[v] if ang < 100 else inn[g.w[v]]); M.append(np.full(len(v), 0 if ang < 100 else 8)); rows.append(k); k += len(v)
    for r0, r1 in zip(rows[:-1], rows[1:]): a0, a1 = loc[c[:, 0]], loc[c[:, 1]]; T.append(np.stack([a1 + r0, a0 + r0, a0 + r1], 1)); T.append(np.stack([a1 + r0, a0 + r1, a1 + r1], 1))
    for corner, (bv, bn, bt, buv) in buttons: I.append(np.full(len(bv), corner)); O.append(bv); N.append(bn); U.append(buv); S.append(np.full(len(bv), g.w[corner])); M.append(np.full(len(bv), 2)); T.append(bt + k); k += len(bv)
    I, O, N, U, S, M, T = map(np.concatenate, (I, O, N, U, S, M, T)); M[(M == 8) & (np.array(g.names)[g.vp[I]] == 'collar')] = 16; return dict(corner=I, shift=O, normal=N, uv=U, sky=S, mat=M, tri=T, inner=sp_in)

def button(r=.0142, seg=14):
    """a big four-hole coat button, dished, in its own frame (z outward)"""
    prof = [(0, .0022, 0, 1), (.0052, .0022, 0, 1), (.0088, .0026, -.35, .94), (.0112, .0040, -.3, .95), (.0131, .0040, .55, .83), (r, .0026, .96, .28), (r - .0006, .0004, 1, 0)]; V, N, UV = [], [], []; T = []
    for j, (x, z, nx, nz) in enumerate(prof):
        for i in range(seg): a = 2 * np.pi * i / seg; V.append([x * np.cos(a), x * np.sin(a), z]); N.append([nx * np.cos(a), nx * np.sin(a), nz]); UV.append([x / r * np.cos(a), x / r * np.sin(a)])
        for i in range(seg if j else 0): a0, b0, i1 = (j - 1) * seg + i, j * seg + i, (i + 1) % seg; T += [(a0, b0, j * seg + i1)] + ([(a0, j * seg + i1, (j - 1) * seg + i1)] if j > 1 else [])
    return np.array(V), unit(np.array(N)), np.array(T), np.array(UV)

def crease(whole, X, B, go, fr, gap=.005, deep=.030, rounds=10):
    """in the crook of a bent elbow the cloth of upper and lower sleeve meets: where one has slipped through the other both go back to the middle"""
    J = fr.F.B.J; T0 = fr.F.T0; nm = np.array(whole.names)[whole.vp]; X = X.copy(); Q, T = B; most = 0; n4 = [np.r_[whole.T[:, [0, 1]], whole.T[:, [1, 2]], whole.T[:, [2, 0]]]][0]; n4 = np.r_[n4, n4[:, ::-1]]; o4 = np.argsort(n4[:, 0], kind='stable'); deg = np.maximum(np.bincount(n4[:, 0], minlength=whole.n), 1)[:, None]
    for d, pc in (('l', 'sleeveL'), ('r', 'sleeveR')):
        p = np.unique(whole.w[nm == pc]); f0 = np.zeros((whole.n, 2)); f0[whole.w[nm == pc]] = whole.flat[nm == pc]; at = lambda b, o: qrot(Q[:, BONES.index(f'{d}_{b}')], np.broadcast_to(T0[J[f'{d}_{o}']], (len(X), 3))) + T[:, BONES.index(f'{d}_{b}')]; S, E, W = at('uparm', 'uparm'), at('lowarm', 'lowarm'), at('lowarm', 'wrist'); on = np.zeros(whole.n, bool); on[p] = True; tr = whole.T[on[whole.T].all(1)]
        for f in range(len(X)):
            a, b = unit(S[f] - E[f]), unit(W[f] - E[f])
            if (a * b).sum() < -.72: continue                                         # nearly straight
            H = home(X[f][None, p], go[f][None])[0].astype(float); q = H - E[f]; up = (q * a).sum(1) > (q * b).sum(1); x = np.zeros((whole.n, 3)); x[p] = H
            near_ = np.zeros(whole.n)
            for r in range(rounds + 8):
                if r == rounds and near_.any():                                    # the seam where they meet runs smooth, not in teeth
                    for _ in range(3): near_ = np.maximum(near_, .8 * np.maximum.reduceat(np.r_[near_[n4[o4, 1]], 0], np.searchsorted(n4[o4, 0], np.arange(whole.n))) * (deg[:, 0] > 1))
                    for _ in range(4): x += (.5 * near_)[:, None] * (np.stack([np.bincount(n4[:, 0], x[n4[:, 1], c], whole.n) for c in range(3)], 1) / deg - x)
                N = vnormals(x, tr)[p]; H = x[p]; A = np.where(up & ((N * b).sum(1) > .05) & ((H - E[f]) @ unit(a + b) > .02))[0]; C = np.where(~up & ((N * a).sum(1) > .05) & ((H - E[f]) @ unit(a + b) > .02))[0]
                if not len(A) or not len(C): break
                D = np.zeros((whole.n, 3)); hit = 0
                for I, K in ((A, C), (C, A)):
                    dd, k = cKDTree(H[K]).query(H[I], k=min(8, len(K)), distance_upper_bound=deep + .012); ok = np.isfinite(dd); kk = K[np.where(ok, k, 0)]; v = H[I][:, None] - H[kk]; h = (v * N[kk]).sum(2); side = np.linalg.norm(v - N[kk] * h[..., None], axis=2); ok &= (side < .013) & ((N[I][:, None] * N[kk]).sum(2) < -.1) & (h > -deep); pen = np.where(ok, gap - h, 0).clip(0); m = pen.argmax(1); g_ = pen[np.arange(len(I)), m]; D[p[I]] += N[kk[np.arange(len(I)), m]] * (g_ * .5)[:, None]; hit = max(hit, g_.max())
                most = max(most, hit if r == 0 else 0)
                near_[p] = np.maximum(near_[p], (np.abs(D[p]).sum(1) > 0) * 1.)
                if hit < .0015 and (r > rounds or not near_.any()): break
                D += .6 * (np.stack([np.bincount(n4[:, 0], D[n4[:, 1], c], whole.n) for c in range(3)], 1) / deg - D) * (np.abs(D).sum(1, keepdims=True) == 0); x += D
            X[f, p] = _turn(x[p], go[f, 0]) + [go[f, 1], 0, go[f, 2]]
    print('elbow crooks: slipped through by at most', round(most * 1000, 1), 'mm', flush=True); return X
KP, KN, KS, SHEET = 64, 40, 36, 384
def skies(whole, draw, names, cnt, Xh, Nh, occ, rays, say):
    """how much sky each point sees: the middle, its shapes in bytes, their amounts"""
    n = whole.n; inner = draw['inner']; pick = np.concatenate([np.arange(n), inner]); sg = np.r_[np.ones(n), -np.ones(len(inner))][:, None]; where = np.concatenate([np.full(cnt[a], a) for a in range(len(names))]); loc = np.concatenate([np.arange(q) for q in cnt])
    sh = sky(Xh[:, pick], lambda f: Nh[f][pick] * sg, lambda f: occ(names[where[f]], loc[f], Xh[f]), rays); mk, Uk, ck = pca(sh.reshape(len(sh), -1), min(KS, len(sh) - 1), 'sky'); say('sky'); kk = np.abs(Uk).max(1)
    return len(pick), dict(sky0=mk.astype(np.float16), sky_shapes=np.round(Uk / kk[:, None] * 127).astype(np.int8), sky_amounts=(ck * kk).astype(np.float32))
def hems(whole, names, cnt, Xh, B, fr):
    """how far each sleeve has slid up from the wrist, a picture: metres along the forearm, left and right"""
    F = fr.F; J = F.B.J; g = whole.g; nm = np.array(whole.names)[whole.vp]; out = {}; j = 0; edge = np.char.startswith(nm, 'sleeve') & (whole.flat[:, 1] + g.Lu < .004) if hasattr(g, 'Lu') else np.zeros(len(nm), bool)
    for a, k in enumerate(names):
        Q, T = B[k]; h = np.zeros((cnt[a], 2), np.float32)
        for i, d in enumerate('lr'):
            b = BONES.index(f'{d}_lowarm'); at = lambda o: qrot(Q[:, b], np.broadcast_to(F.T0[J[o]], (cnt[a], 3))) + T[:, b]; w, e = at(f'{d}_wrist'), at(f'{d}_lowarm'); ax = unit(e - w); side = np.unique(whole.w[edge]); X = Xh[j:j + cnt[a], side]; mine = (np.linalg.norm(X - w[:, None], axis=2) < np.linalg.norm(X - (qrot(Q[:, BONES.index(f"{'r' if d == 'l' else 'l'}_lowarm")], np.broadcast_to(F.T0[J[f"{'r' if d == 'l' else 'l'}_wrist"]], (cnt[a], 3))) + T[:, BONES.index(f"{'r' if d == 'l' else 'l'}_lowarm")])[:, None], axis=2)).mean(0) > .5; h[:, i] = ((X[:, mine] - w[:, None]) * ax[:, None]).sum(2).mean(1)
        out['hem_' + k] = h; j += cnt[a]; print(k, 'sleeves slid up, cm', np.round(np.percentile(h, [0, 50, 100], 0) * 100, 1).tolist(), flush=True)
    return out
def again(what, whole, draw, names, cnt, Xh, Nh, occ, rays, B, sleeve, fr, say):
    """a box already packed gets its sky (and hems, and bones) anew"""
    import web; p = os.path.join(DIST, what + '.bin'); j, a = web.load(p); b = pack.Box(); b.meta = j['meta']
    for n, x in a.items(): b.a[n] = (np.array(x), {q: v for q, v in j['arrays'][n].items() if q in ('lo', 'hi', 'k')})
    if sleeve.any(): [b.a.__setitem__(k, (v, {})) for k, v in hems(whole, names, cnt, Xh, B, fr).items()]
    if os.environ['SKYONLY'] != 'hems': m, d = skies(whole, draw, names, cnt, Xh, Nh, occ, rays, say); b.meta.update(ks=len(d['sky_shapes']), sky=m); [b.a.__setitem__(k, (v, {})) for k, v in d.items()]
    b.a['d_tri'] = (draw['tri'].astype(np.uint16), {}); say(p, b.save(p) // 1000, 'kB;', len(draw['tri']), 'triangles drawn')
def hemline(rest, whole, seed=58):
    """years on hooks and in the rain: the hem runs a few millimetres up and down and in and out, its front corners are rounded and curl a little"""
    r = np.random.default_rng(seed); names = list(whole.names); own = np.isin(whole.vp, [names.index(q) for q in ('back', 'frontL', 'frontR', 'pocket0', 'pocket1') if q in names]); v = np.full(len(rest), 9.); v[whole.w[own]] = whole.flat[own, 1]; e = np.full(len(rest), 9.); fr = np.isin(whole.vp, [names.index(q) for q in ('frontL', 'frontR')]); k_ = whole.w[fr]; x = whole.flat[fr, 0]
    edge = {i: (x[whole.vp[fr] == i] * (1 if names[i] == 'frontL' else -1)).min() for i in set(whole.vp[fr])}; e[k_] = [a * (1 if names[i] == 'frontL' else -1) - edge[i] for a, i in zip(x, whole.vp[fr])]
    c = rest[v < .5].mean(0); phi = np.arctan2(rest[:, 0] - c[0], rest[:, 2] - c[2]); wave = lambda lo, hi, rms: (lambda K, P, G: rms * (G[:, None] * np.cos(K[:, None] * phi + P[:, None])).sum(0) / np.sqrt((G ** 2).sum() / 2))(np.arange(lo, hi), r.uniform(0, 7, hi - lo), 1 / np.sqrt(np.arange(lo, hi)))
    up, out = wave(2, 15, .0050), wave(6, 17, .0055); f = lambda h: np.clip(1 - v / h, 0, 1); corner = np.clip(1 - np.hypot(np.maximum(v, 0), np.maximum(e, 0)) / .045, 0, 1); rad = np.stack([np.sin(phi), 0 * phi, np.cos(phi)], 1); rest = rest.copy()
    rest[:, 1] += up * f(.10) + .010 * corner ** 1.5; rest += rad * (out * f(.12) - .012 * corner)[:, None]; print('hemline: up and down', np.round(np.abs(up[v < .01]).max() * 1e3, 1), 'mm at most; corner points', int((corner > .5).sum()), flush=True); return rest
def encode(what, fr, whole, net, draw, off, side, clips, fine, sleeve, arms, occ, fine_at, rays=64, extra=None):
    """clips: {name: (th, go, X world (frames, n, 3))} at 30 a second ; fine(name, f) -> fine cloth's points and normals ; writes the box"""
    t0 = time.time(); names = list(clips); say = lambda *a: print(f'{time.time() - t0:.0f}s', *a, flush=True); H = {k: home(X, go) for k, (th, go, X) in clips.items()}; n = whole.n
    W = sum(weights(fr, th, H[k], arms, None, sleeve) for k, (th, go, X) in clips.items()) / len(names); W = smooth(net, W, 10); wi, ww = top(W); ww = np.round(ww * 255); ww /= ww.sum(1, keepdims=True); say('weights')
    # out of the skeleton's pose: what is left is the cloth's own doing
    R, D, B = [], [], {}
    for k, (th, go, X) in clips.items():
        Q, T = fr.bones(th); M = mats(Q, T); B[k] = (Q, T); A = np.einsum('nk,fnkij->fnij', ww, M[:, wi]); q = np.linalg.solve(A[..., :3], (H[k] - A[..., 3])[..., None])[..., 0]; D.append(q.reshape(len(q), -1))
    D = np.concatenate(D); first = np.arange(n); cnt = [len(clips[k][0]) for k in names]; cut = np.cumsum([0] + cnt); m, U, c = pca(D, min(KP, len(D) - 1), 'places (m)'); rest = m.reshape(n, 3)
    if what == 'jacket': rest = hemline(rest, whole)
    # as the browser will see them (half floats), and the frames that go with them
    scale = np.abs(U).max(1); Uh = (U / scale[:, None]).astype(np.float16); ch = (c * scale).astype(np.float32); Xh, Nh, Th = [], [], []
    for a, k in enumerate(names):
        q = (rest.ravel() + ch[cut[a]:cut[a + 1]] @ Uh.astype(np.float32)).reshape(-1, n, 3); M = mats(*B[k]); A = np.einsum('nk,fnkij->fnij', ww, M[:, wi]); x = np.einsum('fnij,fnj->fni', A[..., :3], q) + A[..., 3]; Xh.append(x); say(k, 'error in place, mm: mean', np.round(np.linalg.norm(x - H[k], axis=-1).mean() * 1e3, 2), 'most', np.round(np.linalg.norm(x - H[k], axis=-1).max() * 1e3, 1))
    Xh = np.concatenate(Xh).astype(np.float32)
    for x in Xh: a, b = net.frames(x); Nh.append(a.astype(np.float32)); Th.append(b.astype(np.float32))
    if os.environ.get('SKYONLY'): return again(what, whole, draw, names, cnt, Xh, Nh, occ, rays, B, sleeve, fr, say)
    # slopes of the fine folds, seen from the light net
    S = SHEET; uvn = (whole.flat + off[whole.vp]) / side * S; tn, wn = raster(uvn, whole.tri, S); on = tn >= 0; tc = whole.tri[tn[on]]; wc = wn[on]; piece = whole.vp[tc[:, 0]]; flat = (np.stack(np.meshgrid(np.arange(S), np.arange(S)), -1)[on] + .5) / S * side - off[piece]; fm = fine_at(flat, piece); sl = np.zeros((len(Xh), on.sum(), 2), np.float32); j = 0
    for a, k in enumerate(names):
        go = clips[k][1]
        for f in range(cnt[a]):
            nf = fm(k, f); h = go[f, 0]; cs, sn = np.cos(h), np.sin(h); nf = np.stack([nf[:, 0] * cs - nf[:, 2] * sn, nf[:, 1], nf[:, 0] * sn + nf[:, 2] * cs], 1); N, T = Nh[j], Th[j]; Nc = unit((N[whole.w[tc]] * wc[..., None]).sum(1)); Tc = (T[tc] * wc[..., None]).sum(1); Tc = unit(Tc - Nc * (Tc * Nc).sum(1, keepdims=True)); Bc = np.cross(Nc, Tc); sl[j] = np.clip(np.stack([(nf * Tc).sum(1), (nf * Bc).sum(1)], 1), -.8, .8); j += 1
    sl[:, piece >= len(whole.g.names)] = 0; ms, Us, cs_ = pca(sl.reshape(len(sl), -1), min(KN, len(sl) - 1), 'slopes'); say('slopes')
    m_, dk = skies(whole, draw, names, cnt, Xh, Nh, occ, rays, say)
    X = pack.Box(); X.meta = dict(what=what, bones=BONES, side=side, sheet=S, kp=len(ch[0]), kn=len(cs_[0]), ks=len(dk['sky_shapes']), clips=[dict(name=k, n=cnt[a], at=int(cut[a])) for a, k in enumerate(names)], n=n, corners=len(whole.flat), sky=m_); X.meta.update(extra or {})
    X.add('rest', rest, 'f32'); X.add('shapes', Uh); X.add('amounts', ch, 'f32'); X.add('wi', wi, 'u8'); X.add('ww', np.round(ww * 255), 'u8'); X.add('n4', net.N4, 'u16'); X.add('nk', np.where(net.N4[:, 2] == net.N4[:, 3], 2, net.edge.astype(int)), 'u8'); X.add('t4', net.T4, 'u16'); X.add('a4', net.A4, 'f32'); X.add('cw', whole.w, 'u16')
    full = np.zeros((S * S, 2), np.float32); k_ = np.abs(Us).max(1); sheets = np.full((len(Us) + 1, S, S, 2), 128, np.uint8); mg = float(np.abs(ms).max())
    for i in range(len(Us) + 1): full[:] = 0; full[on.ravel()] = (ms / mg if i == 0 else Us[i - 1] / k_[i - 1]).reshape(-1, 2); sheets[i] = np.round(full.reshape(S, S, 2) * 127 + 128).astype(np.uint8)
    X.add('sheets', sheets); X.meta['slope0'] = mg; X.add('slope_amounts', cs_ * k_, 'f32'); [X.add(k, v) for k, v in dk.items()]
    if sleeve.any(): [X.add(k, v) for k, v in hems(whole, names, cnt, Xh, B, fr).items()]
    for a, k in enumerate(names): Q, T = B[k]; X.add('turn_' + k, Q, 'f32'); X.add('move_' + k, T, 'f32'); X.add('go_' + k, clips[k][1], 'f32')
    X.add('d_corner', draw['corner'], 'u16'); X.add('d_shift', draw['shift'], 'f32'); X.add('d_normal', np.round(draw['normal'] * 127).astype(np.int8)); X.add('d_uv', draw['uv'], 'f32'); X.add('d_sky', draw['sky'], 'u16'); X.add('d_mat', draw['mat'], 'u8'); X.add('d_tri', draw['tri'], 'u16' if len(draw['corner']) < 65536 else 'u32'); p = os.path.join(DIST, what + '.bin'); say(p, X.save(p) // 1000, 'kB;', len(draw['tri']), 'triangles drawn'); return Xh, Nh, D

def jacket(names, tag='', h=.0143, rays=64):
    F = moves.Fit(); fr = Frame(F); M = np.load(os.path.join(WORK, 'moves.npz')); gr = garment.Jacket(h); d0 = {k: np.load(os.path.join(WORK, f'jacket-{k}.npz')) for k in names}; gf = garment.Jacket(float(d0[names[0]]['net'])); whole = Whole(gr, h, [Patch(gr, 'frontL', 1, h), Patch(gr, 'frontR', -1, h)]); net = Net(whole); off, side = atlas(whole)
    clips, fineY = {}, {}
    for k in names: Y = tamed(gf, d0[k]['Y'][::2]); go = d0[k]['go'][::2]; th = M[k + '_th'][::2]; clips[k] = (th, go, crease(whole, place(gf, gr, whole, Y), fr.bones(th), go, fr)); fineY[k] = Y
    # how near the open edges
    u, v = whole.flat.T; nm = np.array(whole.names)[whole.vp]; x = np.where(nm == 'frontL', u, -u); fr_ = np.char.startswith(nm, 'front'); bd = (nm == 'back') | fr_; dist = np.full(len(u), 9.); dist[bd] = np.minimum(dist[bd], v[bd] + np.where(fr_[bd], .014, 0)); dist[fr_] = np.minimum(dist[fr_], x[fr_] + gr.LAP); sl = np.char.startswith(nm, 'sleeve'); dist[sl] = v[sl] + gr.Lu; col = nm == 'collar'; cv = np.zeros(len(u)); cv[:len(gr.flat)] = np.hypot(gr.flat[:, 0], gr.flat[:, 1] + gr.R) - gr.R; dist[col] = np.minimum(gr.COLLAR - cv[col], .5 * gr.Ln - np.abs((np.arctan2(u[col], v[col] + gr.R)) / gr.A) * gr.Ln + .01); poc = np.char.startswith(nm, 'pocket'); dist[poc] = gr.POCKET[3] - v[poc]
    q = np.clip((dist - .018) / .010, 0, 1); thick = .0030 + .0021 * (1 - q * q * (3 - 2 * q)); thick[col] = .0040; thick[poc] = .0040; strips = np.where(bd, (dist < .055) | (fr_ & (v < .20 - .55 * np.clip(x - .02, 0, 1)) & (x < .20)), np.where(sl, dist < .085, np.where(col, 1, np.where(poc, dist < .03, 0)))).astype(int)
    V, N, T, UV = button(); buttons = []
    rb = np.random.default_rng(1990)                                        # sewn on by hand, each its own way: turned, tipped, a little off the line
    for b in gr.BUTTONS:
        i = np.where(nm == 'frontL')[0]; c = i[np.argmin(np.linalg.norm(whole.flat[i] - [0, b], axis=1))]; d = np.r_[np.array([rb.uniform(-.003, .003), b + rb.uniform(-.004, .004)]) - whole.flat[c], 0]; turn, tip, to = rb.uniform(0, np.pi), np.radians(rb.uniform(6, 19)), rb.uniform(0, 2 * np.pi); ca, sa = np.cos(turn), np.sin(turn); Rz = np.array([[ca, -sa, 0], [sa, ca, 0], [0, 0, 1.]]); k = np.array([np.cos(to), np.sin(to), 0]); Kx = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); Rt = np.eye(3) + np.sin(tip) * Kx + (1 - np.cos(tip)) * Kx @ Kx; R = Rt @ Rz
        buttons.append((c, (V @ R.T + d + [0, 0, thick[c] / 2 + .0010], N @ R.T, T, UV)))
    draw = drawn(whole, net, off, side, thick, strips, buttons); z = gr.zones()['yoke']; m0 = draw['mat'] == 0; ci = draw['corner']; draw['mat'][m0 & (ci < len(z)) & z[np.minimum(ci, len(z) - 1)]] = 1; sleeve = np.zeros(whole.n, bool); sleeve[whole.w[sl]] = True; W = garment.Wearer(F)
    def fine_at(flat, piece):
        class Q: pass
        q = Q(); q.flat = flat; q.names = gf.names; q.vp = np.where(piece < len(gf.names), piece, 0); k, w = locate(gf, q); tr = gf.T[k]; return lambda name, f: unit((vnormals(fineY[name][f], gf.T)[tr] * w[..., None]).sum(1))
    bt = F.B.tri[W.arm[F.B.tri].max(1) * 0 + (W.arm[F.B.tri].min(1) < 2) > 0]
    thin = (.024 - .012 * np.clip(W.arm, 0, 1))[:, None]                       # the body hides the sky a little slimmer than he is: cloth that lies close on him must not think it is inside him
    def occ(name, f, x):
        v = F.B.pose(F.rest, clips[name][0][f])[0]; v = v - vnormals(v, F.B.tri) * thin; return np.concatenate([x, v]), np.concatenate([whole.T, bt + len(x)])
    return encode('jacket' + tag, fr, whole, net, draw, off, side, clips, None, sleeve, W.arm, occ, fine_at, rays, dict(buttons=gr.BUTTONS))
def _turn(v, h): c, s = np.cos(h), np.sin(h); return np.stack([v[:, 0] * c + v[:, 2] * s, v[:, 1], -v[:, 0] * s + v[:, 2] * c], 1)          # his own frame -> the world
def trousers(names, tag='', h=.0225, rays=64):
    """the same for the trousers; the jacket hangs over them and takes their light"""
    import trousers as tr; F = moves.Fit(); fr = Frame(F); M = np.load(os.path.join(WORK, 'moves.npz')); gr = tr.Trousers(h); d0 = {k: np.load(os.path.join(WORK, f'trousers-{k}.npz')) for k in names}; gf = tr.Trousers(float(d0[names[0]]['net'])); whole = Whole(gr, h); net = Net(whole); off, side = atlas(whole); clips, fineY, over = {}, {}, {}
    for k in names: Y = d0[k]['Y'][::2]; go = d0[k]['go'][::2]; clips[k] = (M[k + '_th'][::2], go, place(gf, gr, whole, Y)); fineY[k] = Y; j = np.load(os.path.join(WORK, f'jacket-{k}.npz')); over[k] = home(j['Y'][::2], go); gj = garment.Jacket(float(j['net']))
    body_ = ~np.char.startswith(np.array(gj.names)[gj.vp], 'sleeve') & (gj.flat[:, 1] < .45); jp = np.unique(gj.w[body_]); most = 0
    for k in names:                                                              # under the jacket the trousers stay under it
        th, go, X = clips[k]; H = home(X, go)
        for f in range(len(H)):
            j = over[k][f]; nj = vnormals(j, gj.T); d, i = cKDTree(j[jp]).query(H[f], distance_upper_bound=.05); m = np.isfinite(d); i = jp[np.where(m, i, 0)]; r = H[f] - j[i]; h_ = (r * nj[i]).sum(1); away = np.linalg.norm(r - nj[i] * h_[:, None], axis=1); push = np.where(m, np.clip(h_ + .007, 0, .04) * np.clip((.022 - away) / .008, 0, 1), 0); most = max(most, push.max()); X[f] -= _turn(nj[i] * push[:, None], go[f, 0])
    print('trousers pushed under the jacket by at most', round(most * 1000, 1), 'mm', flush=True)
    u, v = whole.flat.T; q = np.clip((v - .020) / .010, 0, 1); thick = .0018 + .0026 * (1 - q * q * (3 - 2 * q)); strips = (v < .055).astype(int); draw = drawn(whole, net, off, side, thick, strips); draw['mat'] = draw['mat'] + 3
    top_ = whole.flat[:, 1][draw['corner']] > gr.VC + (9 if {'reach', 'wait'} & set(names) else .20); T = draw['tri']; T = T[~top_[T].all(1)]; draw['tri'] = T                    # what the jacket always hides is not drawn
    W = tr.Legs(F); arm = garment.Wearer(F).arm
    def fine_at(flat, piece):
        class Q: pass
        q = Q(); q.flat = flat; q.names = gf.names; q.vp = piece; k, w = locate(gf, q); t = gf.T[k]; return lambda name, f: unit((vnormals(fineY[name][f], gf.T)[t] * w[..., None]).sum(1))
    hand = F.B.tri[arm[F.B.tri].min(1) > .5]; bt = np.concatenate([hand, W.bT + F.B.n])
    def occ(name, f, x):
        th = clips[name][0][f]; v = np.concatenate([F.B.pose(F.rest, th)[0], W.boots(th[None])[0]]); j = over[name][f]; return np.concatenate([x, v, j]), np.concatenate([whole.T, bt + len(x), gj.T + len(x) + len(v)])
    return encode('trousers' + tag, fr, whole, net, draw, off, side, clips, None, np.zeros(whole.n, bool), arm, occ, fine_at, rays, dict(what='trousers'))
if __name__ == '__main__':
    for k in sys.argv[2:] or ['walk']: globals()[sys.argv[1]]([k], os.environ.get('OUT', '-' + k))
