"""Where the 478 points of the film reader (MediaPipe) lie on his head: for each point a triangle of his skin and where in it.
First the 68 named points both know, then a soft bend that carries the rest along, then the nearest place on his skin; the lips are matched ring to ring.
usage: points.py geometry_pipeline_metadata_landmarks.binarypb head_sparse_68.txt out.npz      needs HUMAN_WORK"""
import sys, os, struct, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../human-1/build'))
def fields(b):
    i = 0
    def vint(i):
        s = v = 0
        while True:
            c = b[i]; i += 1; v |= (c & 127) << s; s += 7
            if c < 128: return v, i
    while i < len(b):
        k, i = vint(i); w = k & 7
        if w == 0: v, i = vint(i)
        elif w == 1: v = b[i:i + 8]; i += 8
        elif w == 2: n, i = vint(i); v = b[i:i + n]; i += n
        elif w == 5: v = b[i:i + 4]; i += 4
        yield k >> 3, w, v
def canonical(f):
    b = open(f, 'rb').read(); best = None
    def dig(b, d=0):
        nonlocal best
        fl = [];
        try: fl = list(fields(b))
        except Exception: return
        ver = [v for n, w, v in fl if w == 5]
        if len(ver) >= 468 * 5: best = np.frombuffer(b''.join(ver[:468 * 5]), '<f4').reshape(-1, 5)[:, :3]
        for n, w, v in fl:
            if w == 2 and len(v) == 468 * 5 * 4: best = np.frombuffer(v, '<f4').reshape(-1, 5)[:, :3]
            elif w == 2 and len(v) > 2000 and d < 5: dig(v, d + 1)
    dig(b); return best.astype(float)
DLIB = [[127], [234], [93], [132, 58], [58, 172], [136], [150], [176], [152], [400], [379], [365], [397, 288], [361], [323], [454], [356], [70], [63], [105], [66], [107], [336], [296], [334], [293], [300], [168, 6], [197, 195], [5], [4], [75], [97], [2], [326], [305], [33], [160], [158], [133], [153], [144], [362], [385], [387], [263], [373], [380], [61], [39], [37], [0], [267], [269], [291], [321], [314], [17], [84], [91], [78], [82], [13], [312], [308], [317], [14], [87]]
RINGS = dict(ou=[61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291], ol=[61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291], iu=[78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308], il=[78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308])
# points that sit on bone and do not move when he talks: the pose of the head is taken from these
STILL = [10, 109, 338, 67, 297, 103, 332, 54, 284, 21, 251, 162, 389, 127, 356, 151, 9, 8, 168, 6, 197, 195, 33, 133, 362, 263, 130, 359, 243, 463, 122, 351, 193, 417, 188, 412, 71, 301, 68, 298, 104, 333, 69, 299, 108, 337]
def bend(src, dst, x, soft=.02):
    """thin plate in space through the named points"""
    n = len(src); K = np.linalg.norm(src[:, None] - src[None], axis=2); A = np.zeros((n + 4, n + 4)); A[:n, :n] = K + np.eye(n) * soft * K.mean(); A[:n, n] = 1; A[:n, n + 1:] = src; A[n, :n] = 1; A[n + 1:, :n] = src.T; c = np.linalg.solve(A, np.concatenate([dst, np.zeros((4, 3))])); return np.linalg.norm(x[:, None] - src[None], axis=2) @ c[:n] + c[n] + x @ c[n + 1:]
def nearest(p, V, F):
    """nearest place on triangles F for every p -> triangle, weights"""
    out = []
    A, B, C = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; ab, ac = B - A, C - A; cen = (A + B + C) / 3
    for q in p:
        near = np.argsort(((cen - q) ** 2).sum(1))[:60]; best = (1e9, None)
        for t in near:
            a, u, v = A[t], ab[t], ac[t]; w = q - a; uu, uv, vv, wu, wv = u @ u, u @ v, v @ v, w @ u, w @ v; D = uu * vv - uv * uv
            if D < 1e-12: continue
            s = (vv * wu - uv * wv) / D; r = (uu * wv - uv * wu) / D
            if s < 0 or r < 0 or s + r > 1:                                       # outside: nearest on the three edges
                c = []; 
                for (x0, d, f) in ((a, u, lambda k: (1 - k, k, 0)), (a, v, lambda k: (1 - k, 0, k)), (a + u, v - u, lambda k: (0, 1 - k, k))): k = np.clip((q - x0) @ d / (d @ d), 0, 1); c.append((np.sum((q - x0 - k * d) ** 2), f(k)))
                m = min(c, key=lambda z: z[0]); e, w3 = m
            else: w3 = (1 - s - r, s, r); e = np.sum((q - a - s * u - r * v) ** 2)
            if e < best[0]: best = (e, (t, w3))
        out.append((best[1][0], *best[1][1], np.sqrt(best[0])))
    o = np.array(out); return o[:, 0].astype(int), o[:, 1:4], o[:, 4]
def main(canon, sparse, out):
    import man
    g = man.load(); P = g.bind(man.identity(g)) * 1000; C = canonical(canon) * 10; print('canonical', C.shape, C.min(0).round(1), C.max(0).round(1))
    R = np.array([[float(v) for v in l.split()] for l in open(sparse)]); L = (P[R[:, ::2].astype(int)] * R[:, 1::2][:, :, None]).sum(1); M = np.stack([C[k].mean(0) for k in DLIB]); 
    use = np.r_[0:17, 17:68]; W = bend(M[use], L[use], C)
    on = (g.groups['skin'] > .5) ; Q = g.quads[on[g.quads].all(1)]; F = np.concatenate([Q[:, [0, 1, 2]], Q[:, [0, 2, 3]]]); G = {k: np.where(v > .5)[0] for k, v in g.groups.items()}
    # the front of the lips and of the skin only: not the inside of the mouth or the nose
    t, w, e = nearest(W, P, F); idx = F[t]; print('distance to his skin mm: median', np.median(e).round(2), 'worst', e.max().round(1))
    # lips: ring to ring, by the share of the way from corner to corner
    for r, n in dict(ou='outer_upper_lip', ol='outer_lower_lip', iu='inner_upper_lip', il='inner_lower_lip').items():
        v = G[n]; v = v[np.argsort(P[v, 0])]; s = lambda q: np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; a = s(P[v]); a /= a[-1]; c = C[RINGS[r]]; b = s(c); b /= b[-1]
        for k, m in enumerate(RINGS[r]):
            if k in (0, len(RINGS[r]) - 1) and r in ('ol', 'il'): continue
            i = min(np.searchsorted(a, b[k], 'right') - 1, len(v) - 2); f = (b[k] - a[i]) / (a[i + 1] - a[i]); idx[m] = [v[i], v[i + 1], v[i]]; w[m] = [1 - f, f, 0]
    at = (P[idx] * w[:, :, None]).sum(1); np.savez(out, idx=idx, w=w, at=at, canon=C, named=L, still=np.array(STILL)); print('left and right mirrored, mm:', np.abs(at[33] * [-1, 1, 1] - at[263]).round(1), np.abs(at[61] * [-1, 1, 1] - at[291]).round(1)); return P, at, L, C
if __name__ == '__main__': main(*sys.argv[1:4])
