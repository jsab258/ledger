"""The second head made ready for its picture: skin once finer, how much sky every point sees, plain painted colours. usage: bundle.py head2.npz out_dir"""
import sys, os, json, numpy as np
from scipy.sparse import coo_matrix; from scipy.spatial import cKDTree
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../human-1/build')); import bake
def finer(F, n):
    """one step of Loop's rule: every edge gets a point; -> matrix from old points to new ones, new triangles"""
    e = np.sort(np.concatenate([F[:, [1, 2]], F[:, [2, 0]], F[:, [0, 1]]]), 1); opp = np.concatenate([F[:, 0], F[:, 1], F[:, 2]]); u, inv, cnt = np.unique(e, axis=0, return_inverse=True, return_counts=True); inv = inv.ravel(); m = len(u); a = np.zeros((m, 2), int); k = np.zeros(m, int)
    for i, o in zip(inv, opp):
        if k[i] < 2: a[i, k[i]] = o
        k[i] += 1
    r, c, v = [], [], []; full = cnt == 2; add = lambda i, j, w: (r.append(i), c.append(j), v.append(w)); ids = np.arange(m)
    add(n + ids[full], u[full, 0], np.full(full.sum(), .375)); add(n + ids[full], u[full, 1], np.full(full.sum(), .375)); add(n + ids[full], a[full, 0], np.full(full.sum(), .125)); add(n + ids[full], a[full, 1], np.full(full.sum(), .125)); add(n + ids[~full], u[~full, 0], np.full((~full).sum(), .5)); add(n + ids[~full], u[~full, 1], np.full((~full).sum(), .5))
    edge = np.zeros(n, bool); edge[u[~full].ravel()] = True; deg = np.bincount(u.ravel(), minlength=n); b = np.where(deg == 3, 3 / 16, 3 / (8 * np.maximum(deg, 1))); b[edge] = 0; on = ~edge[u]; both = [(u[:, 0], u[:, 1]), (u[:, 1], u[:, 0])]
    for p, q in both: w = ~edge[p]; add(p[w], q[w], b[p[w]])
    x = u[~full]; add(x[:, 0], x[:, 1], np.full(len(x), .125)); add(x[:, 1], x[:, 0], np.full(len(x), .125)); eb = np.bincount(x.ravel(), minlength=n); add(np.arange(n), np.arange(n), np.where(edge, 1 - .125 * eb, 1 - deg * b)); M = coo_matrix((np.concatenate(v), (np.concatenate(r), np.concatenate(c))), (n + m, n)).tocsr(); i = inv.reshape(3, -1).T + n; T = np.concatenate([np.stack([F[:, 0], i[:, 2], i[:, 1]], 1), np.stack([F[:, 1], i[:, 0], i[:, 2]], 1), np.stack([F[:, 2], i[:, 1], i[:, 0]], 1), i]); return M, T
def normals(V, T): f = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V); [np.add.at(N, T[:, k], f) for k in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def main(f, out):
    z = np.load(f); V = z['V'].astype(float); D = z['D'].astype(float); part = z['part']; tri = z['tri']; L = V[z['named']]; names = [str(n) for n in z['names']]; rng = np.random.default_rng(2)
    sk = np.where(part == 1)[0]; re = np.full(len(V), -1); re[sk] = np.arange(len(sk)); M, T = finer(re[tri[(part[tri] == 1).all(1)]], len(sk)); P = M @ V[sk]; Ds = np.stack([M @ d[sk] for d in D]); inn = M @ z['inner'][sk].astype(float); sd = M @ z['side'][sk]; N = normals(P, T)
    rest = np.where(np.isin(part, (2, 3, 4, 6)))[0]; re2 = np.full(len(V), -1); re2[rest] = np.arange(len(rest)); T2 = re2[tri[np.isin(part[tri], (2, 3, 4, 6)).all(1)]]; Q = V[rest]; pr = part[rest]
    # how much of the sky each point sees, his mouth a little open
    k = names.index('EH'); Po = P + .45 * Ds[k]; tr = bake.Tracer([(Po / 1000, T), ((V[rest] + .45 * D[k][rest]) / 1000, T2)]); dirs = rng.normal(size=(96, 3)); dirs /= np.linalg.norm(dirs, axis=1, keepdims=True)
    def sky(p, n):
        o = np.zeros(len(p)); w = np.zeros(len(p))
        for d in dirs: c = n @ d; d2 = np.where(c[:, None] > 0, d, -d); up = .55 + .45 * d2[:, 1]; hit = tr.hit(p + n * 2e-4, d2)['primID'] >= 0; o += np.abs(c) * up * ~hit; w += np.abs(c)
        return o / w / .62
    ao = sky(Po / 1000, normals(Po, T)); ao2 = sky((V[rest] + .45 * D[k][rest]) / 1000, normals(V[rest], T2))
    # colours, painted: skin, lips, brows, cropped hair, a shaved chin
    lin = lambda c: (np.array(c) / 255.) ** 2.2; x, y, zz = P.T; C = np.tile(lin([198, 148, 122]), (len(P), 1)); blob = lambda p, r: np.exp(-((P - p) ** 2).sum(1) / r ** 2); red = blob(L[33], 15) * .6 + blob(L[31] + [-26, -4, -6], 24) * .55 + blob(L[35] + [26, -4, -6], 24) * .55 + .35 * (blob(V[z['named'][36]] + [0, -8, 0], 9) + blob(V[z['named'][45]] + [0, -8, 0], 9)); C += np.clip(red, 0, 1)[:, None] * (lin([190, 112, 92]) - C)
    ol = L[48:60]; il = L[60:68]; c0 = ol.mean(0); ang = lambda p: np.arctan2(p[:, 1] - c0[1], p[:, 0] - c0[0]); a = ang(P); ro = np.interp(a, np.sort(ang(ol)), np.hypot(*(ol[np.argsort(ang(ol))] - c0)[:, :2].T), period=2 * np.pi); rr = np.hypot(x - c0[0], y - c0[1]); lip = np.clip((ro * 1.02 - rr) / 1.6 + .5, 0, 1) * (np.abs(x) < 26) * (zz > L[48, 2] - 6) * (1 - np.clip(inn, 0, 1)); C += lip[:, None] * .75 * (lin([160, 92, 84]) - C)
    chin = np.clip((L[33, 1] - 4 - y) / 6, 0, 1) * np.clip((zz - 25) / 20, 0, 1) * np.clip((y - L[8, 1] + 14) / 8, 0, 1) * (1 - lip); C *= 1 - chin[:, None] * np.array([.17, .13, .08]) * (.8 + .4 * rng.random((len(P), 1)))
    def dist(line): d = np.full(len(P), 1e9); [d.__setitem__(slice(None), np.minimum(d, np.linalg.norm(P - (p + (q - p) * t), axis=1))) for p, q in zip(line[:-1], line[1:]) for t in np.linspace(0, 1, 6)]; return d
    brow = np.maximum(np.clip(1.25 - dist(L[17:22]) / 4.2, 0, 1), np.clip(1.25 - dist(L[22:27]) / 4.2, 0, 1)) * (.65 + .5 * rng.random(len(P))); C += np.clip(brow, 0, 1)[:, None] * .85 * (lin([70, 50, 38]) - C)
    hl = np.interp(zz, [-92, -60, -10, 15, 35, 55, 80, 105], [-70, -55, -22, 8, 42, 66, 80, 84]); hair = np.clip((y - hl) / 7 + .5 + .35 * (rng.random(len(P)) - .5), 0, 1); C += hair[:, None] * .93 * (lin([58, 44, 36]) * (.7 + .6 * rng.random((len(P), 1))) - C); dark = np.exp(-np.maximum(104 - zz, 0) / 13.); ins = np.clip(inn, 0, 1)[:, None]; C += ins * (lin([140, 62, 58]) * (.05 + .95 * dark[:, None]) - C)
    q = Q; dk = np.exp(-np.maximum(106 - q[:, 2], 0) / 15.); C2 = np.zeros((len(Q), 3)); C2[pr == 2] = lin([206, 192, 166]) * (.12 + .88 * dk[pr == 2])[:, None]; C2[pr == 3] = lin([150, 78, 74]) * (.05 + .95 * dk[pr == 3] ** 1.5)[:, None]; C2[pr == 8] = lin([40, 28, 22]); eyes = []
    for e in (4, 6):
        i = np.where(pr == e)[0]; c = .5 * (Q[i].min(0) + Q[i].max(0)); r = np.ptp(Q[i, 0]) / 2; eyes.append([*c.tolist(), r]); d = Q[i] - c; an = np.arcsin(np.clip(np.hypot(d[:, 0], d[:, 1]) / np.linalg.norm(d, axis=1), 0, 1)) * r * np.where(d[:, 2] > 0, 1, 9); C2[i] = lin([214, 204, 194]); g = np.clip((6.2 - an) / .7, 0, 1)[:, None]; C2[i] += g * (lin([86, 74, 58]) - C2[i]); p = np.clip((2.1 - an) / .5, 0, 1)[:, None]; C2[i] += p * (lin([6, 6, 6]) - C2[i])
    A = np.concatenate([P, Q]); CC = np.concatenate([C, C2]); AO = np.clip(np.concatenate([ao, ao2]), 0, 1); AO[len(P):][np.isin(pr, (4, 6))] = .62; kind = np.concatenate([np.where(inn > .5, 9, 1), pr]); Dn = np.concatenate([Ds, D[:, rest]], 1); FF = np.concatenate([T, T2 + len(P)]); sc = float(np.abs(Dn).max()); parts = dict(pos=A.astype(np.float32), col=(np.clip(CC, 0, 1) ** (1 / 2.2) * 255).round().astype(np.uint8), sky=(AO * 255).astype(np.uint8), kind=kind.astype(np.uint8), idx=FF.astype(np.uint32), morph=(Dn / sc * 32767).round().astype(np.int16)); at, blob_ = {}, b''
    for n, v in parts.items(): blob_ += b'\0' * (-len(blob_) % 8); at[n] = [len(blob_), v.size]; blob_ += v.tobytes()
    open(os.path.join(out, 'head2.bin'), 'wb').write(blob_); json.dump(dict(at=at, n=len(A), names=names, scale=sc / 32767, eyes=eyes, lids=[]), open(os.path.join(out, 'head2.json'), 'w')); print(len(A), 'points', len(FF), 'triangles', len(blob_) // 1000, 'KB')
if __name__ == '__main__': main(*sys.argv[1:3])
