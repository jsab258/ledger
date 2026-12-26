"""Quick looks at a mesh without a browser: rays through embree, soft light from above and one lamp."""
import numpy as np
from embreex import rtcore_scene as rts
from embreex.mesh_construction import TriangleMesh
from PIL import Image, ImageDraw

def cam(eye, at, fov, W, H):
    eye, at = np.asarray(eye, float), np.asarray(at, float); f = at - eye; f /= np.linalg.norm(f); r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f)
    t = np.tan(np.radians(fov) / 2); x = (np.arange(W) + .5) / W * 2 - 1; y = 1 - (np.arange(H) + .5) / H * 2; X, Y = np.meshgrid(x * t * W / H, y * t)
    d = f + X[..., None] * r + Y[..., None] * u; return eye, (d / np.linalg.norm(d, axis=-1, keepdims=True)).reshape(-1, 3)

def render(parts, eye, at, fov=30, W=500, H=800, ao=8, sun=(.5, .7, .6), seed=0, flat=False):
    """parts: list of (points, triangles, colour or per-point colour)"""
    P, T, C, off = [], [], [], 0
    for v, t, c in parts:
        c = np.asarray(c, float); P.append(np.asarray(v, float)); T.append(np.asarray(t) + off); C.append(np.broadcast_to(c, (len(v), 3))); off += len(v)
    P, T, C = np.concatenate(P), np.concatenate(T), np.concatenate(C); sc = rts.EmbreeScene(); TriangleMesh(sc, P.astype(np.float32), T.astype(np.int32))
    fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); N = np.stack([np.bincount(T.ravel(), np.repeat(fn[:, k], 3), len(P)) for k in range(3)], 1); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-20)
    o, d = cam(eye, at, fov, W, H); O = np.broadcast_to(o, d.shape).astype(np.float32); r = sc.run(O, d.astype(np.float32), output=True, dists=np.full(len(d), 50, np.float32)); hit = r['primID'] >= 0; k = r['primID'][hit]; u, v = r['u'][hit][:, None], r['v'][hit][:, None]; w = 1 - u - v
    t = T[k]; p = P[t[:, 0]] * w + P[t[:, 1]] * u + P[t[:, 2]] * v; n = N[t[:, 0]] * w + N[t[:, 1]] * u + N[t[:, 2]] * v
    if flat: n = fn[k]
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-20); n = np.where((n * d[hit]).sum(1, keepdims=True) > 0, -n, n); c = C[t[:, 0]] * w + C[t[:, 1]] * u + C[t[:, 2]] * v; rng = np.random.default_rng(seed); e = 1.5e-3
    sky = np.zeros(len(p))
    for i in range(ao):
        z = rng.normal(size=(len(p), 3)); z /= np.linalg.norm(z, axis=1, keepdims=True); q = n + z * .999; q /= np.linalg.norm(q, axis=1, keepdims=True); h = sc.run((p + n * e).astype(np.float32), q.astype(np.float32), dists=np.full(len(p), 3, np.float32)); sky += (h < 0) * (.55 + .45 * q[:, 1])
    s = np.asarray(sun, float); s /= np.linalg.norm(s); l = np.maximum((n * s).sum(1), 0); h = sc.run((p + n * e).astype(np.float32), np.broadcast_to(s, p.shape).astype(np.float32), dists=np.full(len(p), 9, np.float32)); l = l * (h < 0)
    im = np.full((W * H, 3), .16); im[hit] = c * (sky / max(ao, 1) * .55 + l * .9)[:, None]; im = np.clip(im, 0, None); im = (im / (1 + im * .35)) ** (1 / 2.2)
    return (np.clip(im.reshape(H, W, 3), 0, 1) * 255).astype(np.uint8)

def sheet(ims, path, cols=None, labels=None, q=88):
    cols = cols or len(ims); rows = -(-len(ims) // cols); h, w = ims[0].shape[:2]; S = Image.new('RGB', (w * cols, h * rows)); d = ImageDraw.Draw(S)
    for i, im in enumerate(ims):
        S.paste(Image.fromarray(im), (i % cols * w, i // cols * h))
        if labels: d.text((i % cols * w + 6, i // cols * h + 4), str(labels[i]), fill=(255, 230, 120))
    S.save(path, quality=q)
