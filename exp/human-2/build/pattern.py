"""The cut: flat pieces with their seams, filled with even triangles, sewn into one net. Lengths in metres; v runs up the cloth (warp)."""
import numpy as np
from scipy.spatial import Delaunay, cKDTree

def bez(p, n=200):
    """smooth curve through a cubic Bezier"""
    p = np.asarray(p, float); t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * p[1] + 3 * t * t * (1 - t) * p[2] + t ** 3 * p[3]
def length(c): return np.linalg.norm(np.diff(c, axis=0), axis=1).sum()
def even(c, n):
    """n + 1 points at even steps along a curve"""
    c = np.asarray(c, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; t = np.linspace(0, s[-1], n + 1); return np.stack([np.interp(t, s, c[:, k]) for k in range(2)], 1)
def inside(poly, p):
    x, y = p[:, 0], p[:, 1]; a, b = poly, np.roll(poly, -1, 0); r = np.zeros(len(p), bool)
    for (x0, y0), (x1, y1) in zip(a, b): r ^= ((y0 > y) != (y1 > y)) & (x < (x1 - x0) * (y - y0) / ((y1 - y0) if y1 != y0 else 1e-12) + x0)
    return r

def fill(poly, h, seed=0, lines=()):
    """even, unordered triangles inside a closed outline; the outline's own points are kept, and so are points on inner lines"""
    rng = np.random.default_rng(seed); lo, hi = poly.min(0), poly.max(0); dy = h * np.sqrt(3) / 2; ny, nx = int((hi[1] - lo[1]) / dy) + 2, int((hi[0] - lo[0]) / h) + 2; g = np.stack(np.meshgrid(np.arange(nx), np.arange(ny)), -1).reshape(-1, 2).astype(float); g = np.stack([(g[:, 0] + .5 * (g[:, 1] % 2)) * h, g[:, 1] * dy], 1) + lo; g += rng.normal(0, .16 * h, g.shape); fixed = np.concatenate([poly] + [np.asarray(l) for l in lines]); g = g[inside(poly, g)]; d, _ = cKDTree(fixed).query(g); g = g[d > .62 * h]; nf = len(fixed); P = np.concatenate([fixed, g])
    for it in range(14):
        T = Delaunay(P).simplices; c = P[T].mean(1); T = T[inside(poly, c)]; e = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); s = np.stack([np.bincount(e[:, 0], P[e[:, 1], k], len(P)) for k in (0, 1)], 1); n = np.maximum(np.bincount(e[:, 0], minlength=len(P)), 1)[:, None]
        if it < 13: Q = P + .6 * (s / n - P); P[nf:] = Q[nf:]
    a = P[T[:, 1]] - P[T[:, 0]]; b = P[T[:, 2]] - P[T[:, 0]]; ar = a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]; T = np.where((ar < 0)[:, None], T[:, [0, 2, 1]], T); T = T[np.abs(ar) > .02 * h * h]; return P, T

class Sewn:
    """pieces -> one net. Every triangle remembers the flat place of its corners."""
    def __init__(s): s.P, s.T, s.F, s.names, s.off, s.links, s.n = [], [], [], [], [], [], 0; s.bound = {}
    def add(s, name, sides, h, seed=0, lines=()):
        """sides: list of (seam name, points, ends included at start only)"""
        poly = np.concatenate([p[:-1] for _, p in sides]); P, T = fill(poly, h, seed, lines); k = 0
        for nm, p in sides: s.bound[name, nm] = (np.arange(k, k + len(p)) % len(poly)) + s.n; k += len(p) - 1
        s.names.append(name); s.off.append((s.n, s.n + len(P), len(poly))); s.P.append(P); s.T.append(T + s.n); s.F.append(np.full(len(T), len(s.names) - 1)); s.n += len(P)
    def sew(s, a, b, flip=False):
        i, j = s.bound[a], s.bound[b]; j = j[::-1] if flip else j; assert len(i) == len(j), (a, b, len(i), len(j)); s.links += list(zip(i.tolist(), j.tolist()))
    def close(s):
        P = np.concatenate(s.P); T = np.concatenate(s.T); F = np.concatenate(s.F); par = np.arange(s.n)
        def find(a):
            while par[a] != a: par[a] = par[par[a]]; a = par[a]
            return a
        for a, b in s.links:
            a, b = find(a), find(b)
            if a != b: par[max(a, b)] = min(a, b)
        root = np.array([find(a) for a in range(s.n)]); u, inv = np.unique(root, return_inverse=True); piece = np.concatenate([np.full(b - a, k) for k, (a, b, _) in enumerate(s.off)])
        return dict(flat=P, tri=T, piece=F, w=inv, n=len(u), vp=piece)          # flat corners (split) ; w: split point -> sewn point
