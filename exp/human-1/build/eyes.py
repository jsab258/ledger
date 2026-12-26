"""The iris and the white, painted by rule: pale grey-blue with a fibre pattern, a dark rim, a rust ring round the pupil."""
import numpy as np, cv2
from skin import _vn
from numba import njit
def ring(n, seed, k, oc=4):
    """noise that closes round the circle"""
    a = np.arange(n) / n * 2 * np.pi; o = np.zeros(n)
    for j in range(oc): o += .5 ** j * np.array([_vn(np.cos(t) * k * 2 ** j + 50, np.sin(t) * k * 2 ** j + 50, j * 7.7, seed) - .5 for t in a])
    return o * 2
def iris(S=512, seed=4):
    y, x = np.mgrid[0:S, 0:S]; x = (x + .5) / S * 2 - 1; y = 1 - (y + .5) / S * 2; r = np.sqrt(x * x + y * y); a = np.arctan2(y, x) / (2 * np.pi) % 1; n = 4096
    t = np.clip((r - .30) / .70, 0, 1); A = lambda q, sh: q[((a + sh) * n).astype(int) % n]
    f1, f2, f3 = ring(n, seed, 14, 4), ring(n, seed + 1, 30, 3), ring(n, seed + 2, 5, 3); wav = ring(n, seed + 3, 4, 3)
    sw = .012 * np.sin(t * 9 + 6 * A(wav, 0)); fib = .60 * A(f1, sw) + .55 * A(f2, -sw * .7) ; cr = A(f3, 0); col = .36 + .055 * cr      # the frilled ring a third of the way out
    pal = np.array([.60, .635, .625]); deep = np.array([.285, .325, .335]); rust = np.array([.43, .35, .24])
    v = np.clip(.50 + .62 * fib * (.55 + .45 * t), 0, 1)[..., None]; c = deep * (1 - v) + pal * v
    c = c * (1 - .28 * np.exp(-((t - col) / .05) ** 2))[..., None] + .10 * np.exp(-((t - col - .07) / .05) ** 2)[..., None]
    k = np.clip(.85 * np.exp(-(t / .20) ** 2) + .25 * A(f3, .3) * np.exp(-(t / .5) ** 2), 0, .85)[..., None]; c = c * (1 - k) + rust * (.55 + .9 * v) * k
    rng = np.random.default_rng(seed)                                    # small pits
    for _ in range(26):
        q, b, w = rng.uniform(.42, .85), rng.uniform(0, 1), rng.uniform(.010, .022); d = np.abs((a - b + .5) % 1 - .5); c *= (1 - .45 * np.exp(-(d / (w * .8)) ** 2 - ((t - q) / (w * 4.5)) ** 2))[..., None]
    c *= (1 - .60 * np.clip((t - .82) / .18, 0, 1) ** 1.3)[..., None]; c *= np.clip((r - .285) / .04, 0, 1)[..., None]; return np.clip(c, 0, 1).astype(np.float32)
@njit
def _vessel(im, x, y, a, w, n, seed, S, depth):
    for i in range(n):
        a += (_vn(i * .11, seed * 1.3, depth, 5) - .5) * .42; x += np.cos(a) * 1.1; y += np.sin(a) * 1.1; ww = w * (1 - i / n * .75)
        for q in range(int(y) - 3, int(y) + 4):
            for p in range(int(x) - 3, int(x) + 4):
                if 0 <= q < S and 0 <= p < S: d = (p - x) ** 2 + (q - y) ** 2; im[q, p] = max(im[q, p], np.exp(-d / (ww * ww)) * min(1.0, ww))
def white(S=1024, seed=6):
    """seen from the front, the eye's axis in the middle"""
    y, x = np.mgrid[0:S, 0:S]; x = (x + .5) / S * 2 - 1; y = 1 - (y + .5) / S * 2; r = np.sqrt(x * x + y * y); rng = np.random.default_rng(seed); im = np.zeros((S, S))
    for i in range(150):
        side = rng.choice([0, np.pi], p=[.5, .5]) + rng.normal(0, .55); q = rng.uniform(.80, .99); px, py = (q * np.cos(side) + 1) / 2 * S, (1 - q * np.sin(side)) / 2 * S; a = np.arctan2(S / 2 - py, S / 2 - px) + rng.normal(0, .5); n = int(rng.uniform(60, 230)); w = rng.uniform(.5, 1.5)
        _vessel(im, px, py, a, w, n, i, S, 0.)
        for b in range(rng.integers(0, 4)): _vessel(im, px + np.cos(a) * n * .3 * (b + 1) * .5, py + np.sin(a) * n * .3 * (b + 1) * .5, a + rng.normal(0, .6), w * .6, n // 2, i * 10 + b, S, 3.)
    im = cv2.GaussianBlur(im, (0, 0), .7); im = im / max(im.max(), 1e-6); soft = cv2.GaussianBlur(im, (0, 0), 9)
    c = np.array([.735, .69, .635]) * np.ones((S, S, 1)); c *= 1 - np.clip(im * .60, 0, 1)[..., None] * np.array([.14, .52, .50]); c *= 1 - np.clip(soft * 1.6, 0, .6)[..., None] * np.array([.06, .30, .30])
    e = np.clip((np.abs(x) - .50) / .45, 0, 1)[..., None]; c *= 1 - e * np.array([.10, .30, .34]); ye = np.exp(-((np.abs(x) - .60) / .12) ** 2 - (y / .16) ** 2)[..., None]; c *= 1 - ye * np.array([.02, .06, .22]); return np.clip(c, 0, 1).astype(np.float32)
