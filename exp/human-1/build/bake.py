"""How much sky each point of him can see, and what light the rest of him throws back: nine numbers a point (spherical harmonics), traced with rays."""
import numpy as np
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh

def sh9(d):
    x, y, z = d[..., 0], d[..., 1], d[..., 2]
    return np.stack([np.full_like(x, .282095), .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)], -1)

def frame(n):
    s = np.where(n[:, 2] >= 0, 1.0, -1.0); a = -1 / (s + n[:, 2]); b = n[:, 0] * n[:, 1] * a
    return np.stack([1 + s * n[:, 0] ** 2 * a, s * b, -s * n[:, 0]], 1), np.stack([b, s + n[:, 1] ** 2 * a, -n[:, 1]], 1)

def cosdirs(n, seed=0):
    k = np.arange(n) + .5; g = (1 + 5 ** .5) / 2; r = np.sqrt(k / n); t = 2 * np.pi * k / g
    return np.stack([r * np.cos(t), r * np.sin(t), np.sqrt(1 - r * r)], 1)

class Tracer:
    def __init__(s, parts):
        """parts: list of (vertices m, triangles)"""
        s.scene = rtcs.EmbreeScene(); s.off = []; k = 0; V = []; T = []
        for v, t in parts: T.append(t + k); V.append(v); k += len(v)
        s.V = np.vstack(V).astype(np.float32); s.T = np.vstack(T).astype(np.int32); s.mesh = TriangleMesh(s.scene, s.V, s.T)
    def hit(s, o, d, far=None):
        r = s.scene.run(o.astype(np.float32), d.astype(np.float32), query='INTERSECT', output=1, dists=None if far is None else np.full(len(o), far, np.float32))
        return r

def transfer(P, N, tr, n=384, eps=4e-4, bounce=2, chunk=4096, own=None, log=print):
    """per point: direct[9], bounced[9]; own = index of the traced vertices these points are (for the bounce)."""
    D = cosdirs(n); m = len(P); T0 = np.zeros((m, 9)); hits = []
    t, b = frame(N)
    for a in range(0, m, chunk):
        z = min(a + chunk, m); d = t[a:z, None] * D[None, :, 0:1] + b[a:z, None] * D[None, :, 1:2] + N[a:z, None] * D[None, :, 2:3]
        # turn the pattern a little from point to point so that no banding shows
        o = P[a:z, None] + N[a:z, None] * eps + d * eps * .3; o = np.broadcast_to(o, d.shape)
        r = tr.hit(o.reshape(-1, 3), d.reshape(-1, 3)); pid = r['primID'].reshape(z - a, n); free = pid < 0
        T0[a:z] = (sh9(d) * free[..., None]).sum(1) * np.pi / n
        hits.append((pid, r['u'].reshape(z - a, n).astype(np.float32), r['v'].reshape(z - a, n).astype(np.float32)))
    B = np.zeros_like(T0); src = T0.copy()
    for k in range(bounce):
        full = np.zeros((len(tr.V), 9)); full[own] = src if k == 0 else T0 * 0 + src
        new = np.zeros_like(T0); a = 0
        for pid, u, v in hits:
            c = tr.T[np.maximum(pid, 0)]; w = (1 - u - v)[..., None] * full[c[..., 0]] + u[..., None] * full[c[..., 1]] + v[..., None] * full[c[..., 2]]
            new[a:a + len(pid)] = (w * (pid >= 0)[..., None]).sum(1) / n; a += len(pid)
        B += new * (.45 ** k); src = new
    return T0, B

def thickness(P, N, tr, n=48, cap=.03):
    """average length of short ways through the flesh, metres: small at the ear's rim, the nostril, the lid."""
    D = cosdirs(n); t, b = frame(-N); d = t[:, None] * D[None, :, 0:1] + b[:, None] * D[None, :, 1:2] - N[:, None] * D[None, :, 2:3]
    o = P[:, None] - N[:, None] * 2e-4; o = np.broadcast_to(o, d.shape); r = tr.hit(o.reshape(-1, 3), d.reshape(-1, 3)); h = r['tfar'].reshape(len(P), n); h = np.where(r['primID'].reshape(len(P), n) < 0, cap, np.minimum(h, cap))
    return 1 / (1 / np.maximum(h, 5e-4)).mean(1)
