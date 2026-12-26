"""Surroundings as light: nine numbers for matt light, blurred copies for shine, and the picture behind him."""
import numpy as np, cv2, os
from numba import njit, prange

def sh9(d):
    x, y, z = d[..., 0], d[..., 1], d[..., 2]
    return np.stack([np.full_like(x, .282095), .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)], -1)

def read(p):
    im = cv2.imread(p, cv2.IMREAD_UNCHANGED | cv2.IMREAD_ANYDEPTH | cv2.IMREAD_ANYCOLOR); return im[..., 2::-1].astype(np.float32)
def dirs(h, w):
    """equirect: u=0 looks along -z, turning towards +x ; v=0 is up."""
    v, u = np.mgrid[0:h, 0:w]; ph = (u + .5) / w * 2 * np.pi; th = (v + .5) / h * np.pi
    return np.stack([np.sin(th) * np.sin(ph), np.cos(th), -np.sin(th) * np.cos(ph)], -1).astype(np.float32), (np.sin(th) * np.pi / h * 2 * np.pi / w).astype(np.float32)
def sh(im):
    h, w = im.shape[:2]; d, o = dirs(h, w); Y = sh9(d.astype(np.float64)); return np.einsum('hwc,hwk,hw->kc', im.astype(np.float64), Y, o.astype(np.float64))
@njit(parallel=True, cache=True)
def _pre(src, sd, so, dst, a):
    n = len(dst); out = np.zeros((n, 3), np.float32); a2 = a * a
    for i in prange(n):
        r = g = b = w = 0.0; N = dst[i]
        for j in range(len(src)):
            c = N[0] * sd[j, 0] + N[1] * sd[j, 1] + N[2] * sd[j, 2]
            if c <= 0: continue
            nh2 = (1 + c) * .5; k = nh2 * (a2 - 1) + 1; q = a2 / (k * k) * c * so[j]
            if q < 1e-9: continue
            r += q * src[j, 0]; g += q * src[j, 1]; b += q * src[j, 2]; w += q
        out[i, 0] = r / w; out[i, 1] = g / w; out[i, 2] = b / w
    return out
ROUGH = [.0, .12, .22, .34, .48, .64, .82, 1.0]
def prefilter(im, H=128):
    """eight copies, sharper to blunter, stacked; each with a border so that filtering closes the circle."""
    out = []
    for r in ROUGH:
        h = H; s = cv2.resize(im, (2 * h, h), interpolation=cv2.INTER_AREA)
        if r > 0:
            hs = H if r < .3 else 64; ss = cv2.resize(im, (2 * hs, hs), interpolation=cv2.INTER_AREA); d, o = dirs(hs, 2 * hs); hd = H if r < .3 else 64; dd, _ = dirs(hd, 2 * hd)
            s = _pre(ss.reshape(-1, 3), d.reshape(-1, 3), o.ravel(), dd.reshape(-1, 3), max(r * r, .015)).reshape(hd, 2 * hd, 3)
            if hd != h: s = cv2.resize(np.concatenate([s[:, -2:], s, s[:, :2]], 1), ((2 * hd + 4) * h // hd, h), interpolation=cv2.INTER_LINEAR)[:, 2 * h // hd:2 * h // hd + 2 * h]
        s = np.concatenate([s[:, -1:], s, s[:, :1]], 1); out.append(np.concatenate([s[:1], s, s[-1:]], 0))
    return np.concatenate(out, 0).astype(np.float32)
def key_out(im, thr):
    """cut the sun out of the sky: returns the rest, its direction and its strength."""
    l = im.mean(2); h, w = l.shape; d, o = dirs(h, w); m = l > thr; e = np.maximum(im - thr, 0) * m[..., None]; E = (e * o[..., None]).sum((0, 1)); D = (d * (e.mean(2) * o)[..., None]).sum((0, 1)); D /= np.linalg.norm(D) + 1e-9
    return np.where(m[..., None], np.minimum(im, thr), im), D, E
