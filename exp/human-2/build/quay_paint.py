"""Painted surfaces for the quay, all our own: numbers in, pictures out. Metres throughout; row 0 of every array is the lowest y (or the foot of a wall)."""
import numpy as np, cv2, math
import scipy.fft as sf
from numba import njit, prange

def fbm(shape, px, lo, hi, a=1.5, seed=0, stretch=(1., 1.)):
    """noise that closes on itself, mean 0 and spread 1: wavelengths lo..hi metres, strength falling as f^-a; stretch (up, along): below 1 draws it out that way"""
    h, w = shape; k = max(1, int(min(lo * .33 / px, min(h, w) / 64)))
    if k > 1:
        k = 2 ** int(math.log2(k)); s = fbm((h // k, w // k), px * k, lo, hi, a, seed, stretch); return cv2.resize(np.pad(s, 2, mode='wrap'), ((w // k + 4) * k, (h // k + 4) * k), interpolation=cv2.INTER_CUBIC)[2 * k:2 * k + h, 2 * k:2 * k + w] if (h % k == 0 and w % k == 0) else cv2.resize(s, (w, h), interpolation=cv2.INTER_CUBIC)
    F = sf.rfft2(np.random.default_rng(seed).standard_normal((h, w), np.float32), workers=2); fy = (sf.fftfreq(h, px) / stretch[0]).astype('f4')[:, None]; fx = (sf.rfftfreq(w, px) / stretch[1]).astype('f4')[None]; f = np.sqrt(fx * fx + fy * fy); f[0, 0] = 1
    A = f ** -a * np.exp(-(f * lo * .6) ** 2) / np.sqrt(1 + (1 / (f * hi)) ** 6); A[0, 0] = 0; r = sf.irfft2(F * A, (h, w), workers=2).astype('f4'); return r / r.std()
def ss(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): return a + (b - a) * (t[..., None] if np.ndim(a) == 3 or np.ndim(b) == 3 or (np.ndim(b) == 1 and np.ndim(t) == 2) else t)
def enc(x): x = np.clip(x, 0, 1); return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)
def save(path, a, srgb=True):
    a = enc(a) if srgb else np.clip(a, 0, 1); a = (a * 255 + .5).astype(np.uint8)[::-1]; cv2.imwrite(path, a[..., ::-1] if a.ndim == 3 else a, [cv2.IMWRITE_PNG_COMPRESSION, 1])

# ------------------------------------------------------------------ the ground
@njit(parallel=True, cache=True, fastmath=True)
def _setts(X, Y, ce, se, R, wob, wob2):
    """X, Y warped places; ce the course lines; se[j] the stone ends in course j; R[j, i, 8] chance numbers -> depth inside the stone, height of its face, course, stone"""
    h, w = X.shape; E = np.empty((h, w), np.float32); H = np.empty((h, w), np.float32); J = np.empty((h, w), np.int32); I = np.empty((h, w), np.int32); nc = len(ce) - 1; ns = se.shape[1] - 1
    for r in prange(h):
        for c in range(w):
            x, y = X[r, c], Y[r, c]; j = min(max(np.searchsorted(ce, y) - 1, 0), nc - 1); i = min(max(np.searchsorted(se[j], x) - 1, 0), ns - 1); q = R[j, i]
            hx = .5 * (se[j, i + 1] - se[j, i]); hy = .5 * (ce[j + 1] - ce[j]); px = x - se[j, i] - hx; py = y - ce[j] - hy; t = (q[0] - .5) * .07; px, py = px + t * py, py - t * px; px += (q[1] - .5) * .006; py += (q[2] - .5) * .006
            g = .0045 + .0055 * q[3]; rr = .010 + .020 * q[4]; ax = abs(px) - (hx - g - rr); ay = abs(py) - (hy - g - rr); d = math.hypot(max(ax, 0), max(ay, 0)) + min(max(ax, ay), 0) - rr; e = -d + wob[r, c]
            E[r, c] = e; J[r, c] = j; I[r, c] = i
            H[r, c] = (q[5] - .5) * .009 + (q[6] - .5) * .035 * px + (q[7] - .5) * .05 * py - .055 * (px * px + 2.2 * py * py) + wob2[r, c]
    return E, H, J, I
def box_sd(X, Y, cx, cy, sx, sy, rot=0): c, s = math.cos(rot), math.sin(rot); x, y = X - cx, Y - cy; x, y = c * x + s * y, c * y - s * x; ax, ay = np.abs(x) - sx / 2, np.abs(y) - sy / 2; return np.hypot(np.maximum(ax, 0), np.maximum(ay, 0)) + np.minimum(np.maximum(ax, ay), 0), x, y
RAILS = (3.55, 4.985); KERB = -8.35; COPE = 8.32; EDGE = 9.55; WALL = -11.0; COVER = (-2.75, -2.55); GULLY = (-7.95, 3.4)
def ground(n=4096, size=32., seed=11):
    """32 x 32 m round the middle: colour, height, roughness and how wet"""
    px = size / n; S = (n, n); rng = np.random.default_rng(seed); t = (np.arange(n, dtype='f4') + .5) * px - size / 2; X, Y = np.meshgrid(t, t); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 100 + k, **q)
    big, mid, sm, fine, grit = N(.9, 7, 1.6, 1), N(.18, 1.6, 1.3, 2), N(.05, .5, 1.2, 3), N(.017, .12, 1., 4), N(.0156, .03, .3, 5)
    # stones in courses across the quay
    nc = 330; ce = np.cumsum(np.r_[-17.2, rng.normal(.118, .009, nc).clip(.092, .145)]); ns = 190; ln = rng.normal(.186, .034, (nc, ns)).clip(.115, .285); se = np.concatenate([-17.5 - rng.random((nc, 1)) * .2, ln], 1).cumsum(1); R = rng.random((nc, ns, 8)).astype('f4')
    WX = X + .030 * N(1.2, 6, 2, 6) + .0035 * sm; WY = Y + .045 * N(1.6, 9, 2, 7) + .0035 * N(.05, .5, 1.2, 8)
    E, H, J, I = _setts(WX.astype('f4'), WY.astype('f4'), ce.astype('f4'), se.astype('f4'), R, (.0022 * fine + .0012 * sm).astype('f4'), (.0012 * fine + .0010 * sm + .0005 * grit).astype('f4'))
    tone = rng.normal(0, 1, (nc, ns)).astype('f4'); hue = rng.random((nc, ns)).astype('f4'); T, U = tone[J, I], hue[J, I]
    base = np.array([.200, .190, .175], 'f4') * np.exp(.19 * T + .05 * mid)[..., None]; base *= 1 + (np.stack([U, .5 + 0 * U, 1 - U], -1) - .5) * np.where(U > .93, .40, .15)[..., None]; base *= np.exp(.10 * grit + .07 * fine)[..., None]
    worn = ss(E, .002, .020); base *= (.72 + .28 * worn)[..., None]                       # shoulders hold the dirt, faces are polished pale
    fill = .5 + .28 * mid + .30 * big + .12 * sm; depth = -.0115 + .0095 * ss(fill, .15, .95) + .0009 * fine + .0008 * grit
    dirt = np.array([.088, .076, .060], 'f4') * np.exp(.22 * sm + .22 * grit + .25 * mid)[..., None]; moss = ss(N(.5, 5, 1.6, 9) + .5 * mid - .35 * (np.abs(X - .2) < 3) + .7 * (X < -7), .75, 1.5); dirt = mix(dirt, np.array([.052, .070, .026], 'f4') * np.exp(.3 * fine)[..., None], moss * .85)
    k = 1 - np.exp(-np.maximum(E, 0) / .0042); h = depth + (H - depth) * k; edge = ss(E, .0, .0045); col = mix(dirt, base, edge)
    sand = ss(.8 * big + .7 * mid + .35 * sm + .25 * fine - 14 * np.maximum(h + .004, -.004), .95, 2.1) * .75; col = mix(col, np.array([.250, .215, .165], 'f4') * np.exp(.10 * grit)[..., None], sand); h = np.maximum(h, h * (1 - sand) + sand * (-.0035 + .0006 * grit)); rough = .58 + .14 * (1 - edge) + .24 * sand - .15 * worn * ss(big, -1., .8)
    # laid over: old asphalt fills and concrete
    def patch(sd, c, hh, kind, nz=.02):
        nonlocal col, h, rough
        s = sd + nz * sm + nz * .5 * fine + nz * .9 * mid; m = ss(-s, 0, .010); cr = np.abs(N(.16, 1.3, 1.5, 20 + kind) + .25 * sm); crack = (1 - ss(cr, .012, .05)) * ss(N(.6, 3, 1.5, 30 + kind), -.3, .6); st = N(.0156, .034, .2, 40 + kind)
        if kind % 2: cc = np.array(c, 'f4') * np.exp(.13 * st + .16 * mid + .10 * big)[..., None]; cc = mix(cc, cc * .0 + np.array([.21, .20, .185], 'f4'), ss(st, 1.0, 2.0) * .5 * ss(mid, -.8, .8)); hh2 = hh + .0011 * st + .003 * mid; rr = .86
        else: cc = np.array(c, 'f4') * np.exp(.11 * mid + .10 * big + .05 * fine + .05 * grit)[..., None]; hh2 = hh + .0004 * fine + .0012 * sm; rr = .74
        cc = cc * (1 - .72 * crack)[..., None]; hh2 = hh2 - .007 * crack - .010 * ss(s, -.05, .0); col = mix(col, cc, m); h = h * (1 - m) + m * hh2; rough = rough * (1 - m) + m * rr; return m
    asph, conc = (.066, .064, .062), (.265, .250, .222)
    patch(np.abs(Y - 3.15 + .09 * X + .10 * N(1.5, 6, 2, 50)) - .42 + 9 * (X > 3.2) + 9 * (X < KERB), asph, .0045, 1)
    patch(box_sd(X, Y, 1.55, -.95, .74, .52, .2)[0] - .05, asph, .005, 3); patch(box_sd(X, Y, -4.6, -6.2, 2.6, 1.5, -.12)[0] - .1, asph, .003, 5)
    patch(np.maximum(box_sd(X, Y, 6.75, -5.0, 3.05, 7.4, .0)[0], 5.35 - X), conc, .001, 2, .012); patch(box_sd(X, Y, COVER[0], COVER[1], 1.18, 1.10, .04)[0] - .02, (.225, .212, .190), .000, 4, .010); patch(box_sd(X, Y, -1.0, 11.6, 5.0, 3.6, .03)[0] - .1, conc, .002, 6, .015)
    # the old dock rails, sunk flush, with a groove for the wheel
    for x0 in RAILS:
        d = X - x0; bed = ss(.088 - np.abs(d) + .010 * sm, 0, .012); col = mix(col, np.array([.105, .088, .070], 'f4') * np.exp(.2 * grit + .2 * mid)[..., None], bed); h = h * (1 - bed) + bed * (-.006 + .002 * sm + .001 * grit); s = 1 if x0 == RAILS[0] else -1
        hd = ss(.034 - np.abs(d), 0, .005); col = mix(col, mix(np.array([.215, .200, .185], 'f4')[None, None] * np.exp(.12 * N(.03, 2, 1.2, 61, stretch=(.05, 1.)))[..., None], np.array([.165, .075, .035], 'f4'), ss(.5 * big + .6 * mid + .3 * sm, .0, 1.3) * .8), hd); h = h * (1 - hd) + hd * (.0015 - .3 * np.maximum(np.abs(d) - .026, 0)); rough = rough * (1 - hd) + hd * (.42 + .1 * mid.clip(-1, 1))
        gv = ss(.020 - np.abs(d - s * .056), 0, .006); col = mix(col, np.array([.045, .036, .028], 'f4'), gv * .8); h = h - .016 * gv; run = np.exp(-np.maximum(np.abs(d) - .04, 0) / .09) * ss(mid + .5 * big, -.4, 1.4); col = mix(col, col * np.array([.95, .60, .38], 'f4'), run * .55)
    # iron cover with raised squares, and a gully grate at the kerb
    sd, u, v = box_sd(X, Y, *COVER, .62, .56, .04); m = ss(-sd, 0, .006); fr = ss(.030 - np.abs(sd + .022), 0, .006); st = (np.abs((u / .052) % 1 - .5) < .33) & (np.abs((v / .052) % 1 - .5) < .33); st = cv2.GaussianBlur(st.astype('f4'), (0, 0), .7) * (1 - fr); ic = mix(np.array([.060, .054, .050], 'f4') * np.exp(.12 * fine)[..., None], np.array([.135, .072, .040], 'f4'), ss(.7 * mid + .5 * sm, -.2, 1.5) * .75); ic *= (.62 + .5 * st + .35 * fr)[..., None]; gap = ss(.005 - np.abs(sd + .046), 0, .004); col = mix(col, ic * (1 - .8 * gap)[..., None], m); h = h * (1 - m) + m * (-.003 + .0042 * st + .003 * fr - .012 * gap); rough = rough * (1 - m) + m * (.45 + .12 * mid.clip(-1, 1))
    sd, u, v = box_sd(X, Y, *GULLY, .42, .46); m = ss(-sd, 0, .006); sl = ss(np.abs((v / .056) % 1 - .5), .24, .30) * (np.abs(u) < .17); col = mix(col, np.array([.075, .058, .046], 'f4') * (1 - .93 * sl)[..., None], m); h = h * (1 - m) + m * (-.002 - .05 * sl); rough = rough * (1 - m) + m * .5
    # granite coping at the edge, kerb and stone flags along the houses
    cj = np.cumsum(np.r_[-17, rng.normal(1.45, .28, 40).clip(.8, 2.2)]); q = np.searchsorted(cj, Y[:, 0]) - 1; dj = np.minimum(Y[:, 0] - cj[q], cj[q + 1] - Y[:, 0])[:, None]; e = np.minimum(np.minimum(dj + 0 * X, X - COPE), EDGE - X) + .004 * sm + .003 * fine; cop = X > COPE; k = 1 - np.exp(-np.maximum(e - .006, 0) / .011); ct = rng.normal(0, .13, 41)[q][:, None]
    cc = np.array([.300, .288, .262], 'f4') * np.exp(ct + .10 * grit + .10 * fine + .12 * mid + .08 * big)[..., None] * (.45 + .55 * k)[..., None]; cc = mix(cc, np.array([.115, .060, .030], 'f4') * np.exp(.2 * fine)[..., None], ss(N(.25, 2, 1.5, 70) + .3 * sm, 1.1, 2.2) * .7); hh = (-.018 + .020 * k + .0008 * fine + .002 * mid + rng.normal(0, .003, 41)[q][:, None]) - .05 * np.maximum(X - EDGE + .035, 0) ** .5 * (X > EDGE - .035); col = np.where(cop[..., None], cc, col); h = np.where(cop, hh, h); rough = np.where(cop, .70, rough)
    pav = X < KERB; kr = pav & (X > KERB - .15); fx = np.searchsorted(np.array([-20, -11.0, -10.3, -9.45, KERB - .15, KERB]), X[0]) - 1; row = np.array([-20, -11.0, -10.3, -9.45, KERB - .15, KERB]); lens = [np.cumsum(np.r_[-17 - rng.random(), rng.uniform(*((.55, 1.0) if c < 4 else (.75, 1.0)), 60)]) for c in range(5)]; e = np.full(S, .5, 'f4'); tt = np.zeros(S, 'f4')
    for c in range(5):
        a = np.where(fx == c)[0]
        if len(a) == 0: continue
        q = np.searchsorted(lens[c], Y[:, 0]) - 1; dy = np.minimum(Y[:, 0] - lens[c][q], lens[c][q + 1] - Y[:, 0])[:, None]; e[:, a] = np.minimum(dy, np.minimum(X[:, a] - row[c], row[c + 1] - X[:, a])); tt[:, a] = rng.normal(0, .13, 61)[q][:, None]
    e = e + .003 * fine + .002 * sm; k = 1 - np.exp(-np.maximum(e - .004, 0) / .006); fc = np.where(kr[..., None], np.array([.27, .262, .245], 'f4'), np.array([.240, .215, .170], 'f4')) * np.exp(tt + .14 * mid + .12 * big + .06 * fine + .05 * grit)[..., None]; fc = mix(np.array([.06, .06, .035], 'f4') * np.exp(.3 * fine)[..., None], fc, k); foot = np.exp(-(X - WALL).clip(0) / .13) * ss(mid + .6 * sm, -.9, .8); fc = mix(fc, np.array([.045, .065, .022], 'f4') * np.exp(.35 * fine)[..., None], foot * .85)
    hh = .115 - .012 + .012 * k + .0012 * sm + .0006 * fine - .10 * (1 - ss(KERB - X, .0, .016)); col = np.where(pav[..., None], fc, col); h = np.where(pav, hh, h); rough = np.where(pav, .78, rough)
    # rises and dips, then water in the dips
    und = .0055 * N(1.3, 6, 2, 80) + .0012 * mid - .010 * np.exp(-((X - KERB - .22) / .22) ** 2) - .006 * np.exp(-((X - 6.4) / .8) ** 2) - .007 * np.exp(-((X + 2.6) ** 2 + (Y - 1.9) ** 2) / .5) - .006 * np.exp(-((X - 2.7) ** 2 / .12 + (Y + 1.6) ** 2 / 1.6)); road = (~pav & ~cop); h = h + und * np.where(cop, .3, np.where(pav, .3, 1)); low = und + .35 * np.minimum(h - und, .004)
    pool = np.where(road, -.0098 - low + .0006 * mid, -1.); wat = ss(pool, 0, .0010); damp = ss(np.where(road, pool + .0040 + .0016 * sm + .0008 * fine, 0 * h - .001 + .003 * (big - 1.1) + .0015 * mid), -.0006, .0042)
    h = np.where(wat > 0, np.maximum(h, -.0098 + (und - low) * 0 - .0006), h); col *= (1 - .50 * damp)[..., None]; col *= (1 - .22 * wat)[..., None]; rough = rough * (1 - damp) + damp * .33; rough = rough * (1 - wat) + wat * .035
    # what falls and stays: oil, gull droppings, grit, leaves, ends, twine
    oil = ss(N(.12, .9, 1.4, 90) + .4 * N(.8, 5, 1.6, 91), 1.7, 2.9) * road * .6; col *= (1 - .62 * oil)[..., None]; rough = rough * (1 - oil * .4) + oil * .4 * .3
    lay = np.zeros((n, n, 4), 'f4'); up = np.zeros(S, 'f4'); c2 = lambda x, y: (int((x + size / 2) / px * 16), int((y + size / 2) / px * 16))
    def blob(x, y, L, W, a, c, k=9, jag=.25, hh=.002, al=1.):
        th = np.linspace(0, 2 * np.pi, k, endpoint=False) + rng.random() * .3; r = 1 + jag * rng.normal(0, 1, k); p = np.stack([np.cos(th) * L / 2 * r, np.sin(th) * W / 2 * r], 1) @ np.array([[math.cos(a), math.sin(a)], [-math.sin(a), math.cos(a)]]); q = np.array([c2(x + u, y + v) for u, v in p], np.int32); cv2.fillPoly(lay, [q], (*[float(z) for z in c], al), cv2.LINE_AA, 4); cv2.fillPoly(up, [q], hh, cv2.LINE_AA, 4)
    def at(lim=15.): return rng.uniform(-8.2, 8.2) if rng.random() < .8 else rng.uniform(-lim, 9.3), rng.uniform(-lim, lim)
    for _ in range(420): x, y = at(); s = rng.uniform(.012, .05); blob(x, y, s, s * rng.uniform(.5, 1), rng.random() * 6, np.array([.62, .62, .58]) * rng.uniform(.6, 1), 11, .35, .0004, .85)
    for _ in range(900): x, y = at(); s = rng.uniform(.008, .022); blob(x, y, s, s * .8, rng.random() * 6, np.array([.24, .22, .20]) * rng.uniform(.4, 1.7), 6, .2, s * .45)
    for _ in range(300):
        x, y = at(); x = KERB + abs(rng.normal(0, .5)) if rng.random() < .45 else x; s = rng.uniform(.03, .075); c = [(.20, .115, .035), (.14, .070, .028), (.26, .19, .05), (.09, .055, .03)][rng.integers(4)]; blob(x, y, s, s * rng.uniform(.45, .8), rng.random() * 6, np.array(c) * rng.uniform(.6, 1.1), 10, .16, .0035)
    for _ in range(210): x, y = at(); a = rng.random() * 6; L = rng.uniform(.018, .034); blob(x, y, L, .0085, a, (.60, .57, .50), 8, .03, .004); blob(x + math.cos(a) * L * .6, y + math.sin(a) * L * .6, .017, .0085, a, (.42, .22, .07), 8, .03, .004)
    for _ in range(46):
        x, y = at(); a = rng.random() * 6; c = [(.50, .17, .03), (.05, .16, .36), (.09, .24, .12), (.34, .29, .20)][rng.integers(4)]; p = [(x, y)]
        for _ in range(rng.integers(5, 16)): a += rng.normal(0, .55); p.append((p[-1][0] + .022 * math.cos(a), p[-1][1] + .022 * math.sin(a)))
        q = np.array([c2(*z) for z in p], np.int32); cv2.polylines(lay, [q], False, (*c, .9), 1, cv2.LINE_AA, 4); cv2.polylines(up, [q], False, .003, 1, cv2.LINE_AA, 4)
    a = lay[..., 3:].clip(0, 1); a = a * (1 - .7 * wat[..., None]); col = col * (1 - a) + lay[..., :3] / np.maximum(lay[..., 3:], .3) * a; h = h + up * (1 - wat); rough = rough * (1 - a[..., 0]) + .7 * a[..., 0]
    return np.clip(col, .004, .8).astype('f4'), h.astype('f4'), np.clip(rough, .03, 1).astype('f4'), wat.astype('f4'), damp.astype('f4')
def detail(n=1024, seed=5):
    """1.28 m of the ground's grain below the size of the big map's dots: pits, grit, scratches; closes on itself, mean 1"""
    px = 1.28 / n; S = (n, n); N = lambda lo, hi, a, k, **q: fbm(S, px, lo, hi, a, seed + k, **q); g = N(.0024, .012, .55, 0); f = N(.0024, .004, 0, 1); m = N(.006, .03, 1., 2); pits = ss(N(.0045, .012, .5, 3), 1.5, 2.6) + .8 * ss(N(.008, .020, .5, 7), 1.9, 2.8); grains = ss(N(.003, .009, .4, 4), 1.8, 2.9); hgt = .5 * g + .35 * f + .50 * m - 2.6 * pits + .9 * grains
    r = np.random.default_rng(seed); scr = np.zeros((n * 2, n * 2), 'f4')                      # scratches from wheels and boxes, wrapped round the edges
    for _ in range(70):
        x, y, a, L = *(r.random(2) * n), r.normal(.4, .5), r.uniform(20, 170)
        for ox in (0, n):
            for oy in (0, n): cv2.line(scr, (int((x + ox) * 16), int((y + oy) * 16)), (int((x + ox + L * math.cos(a)) * 16), int((y + oy + L * math.sin(a)) * 16)), float(r.uniform(.2, .8)), 1, cv2.LINE_AA, 4)
    scr = np.maximum.reduce([scr[n:, n:], scr[:n, n:] * 0, scr[n:, :n] * 0]); dx = np.roll(hgt, -1, 1) - np.roll(hgt, 1, 1); dy = np.roll(hgt, -1, 0) - np.roll(hgt, 1, 0); lit = 1 + .060 * dx + .080 * dy + .055 * hgt + .07 * scr; sp = N(.0025, .006, 0, 6); lit += .15 * ss(sp, 1.4, 2.6) - .20 * ss(-sp, 1.4, 2.6); big = cv2.GaussianBlur(np.pad(lit, 64, mode='wrap'), (0, 0), 9)[64:-64, 64:-64]; lit = np.clip(lit / big, .35, 1.8); return (lit / lit.mean()).astype('f4')

# ------------------------------------------------------------------ walls
def brick(w, hgt, px, seed, cols, mortar=(.30, .275, .235), soot=.5, spread=.22, bond=3, course=.0755, pale=.03, dark=.10):
    """w x hgt metres of old brickwork: colour and height; cols = kinds of brick (rgb, share)"""
    nx, ny = int(round(w / px)), int(round(hgt / px)); S = (ny, nx); rng = np.random.default_rng(seed); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 77 + k, **q); y, x = np.mgrid[0:ny, 0:nx].astype('f4'); x = (x + .5) * px; y = (y + .5) * px
    y = y + .010 * N(1.5, 9, 2, 1) + .0022 * N(.06, .4, 1.2, 2); x = x + .0025 * N(.06, .4, 1.2, 3); r = np.floor(y / course).astype(np.int32); fy = y - r * course; nr = int(r.max()) + 3; r = r.clip(0)
    head = (np.arange(nr) % (bond + 1) == bond); L = np.where(head, .1125, .225); off = rng.normal(0, .008, nr) + np.where(head, 0, (np.arange(nr) % 2) * .1125); u = x + off[r] + 1; i = np.floor(u / L[r]).astype(np.int32); fx = u - i * L[r]; nb = int(i.max()) + 2; m = np.minimum(np.minimum(fx, L[r] - fx), np.minimum(fy, course - fy)) - .0050 + .0014 * N(.03, .12, .8, 4)
    kind = rng.choice(len(cols), (nr, nb), p=np.array([c[1] for c in cols]) / sum(c[1] for c in cols)); pal = np.array([c[0] for c in cols], 'f4'); t = np.exp(rng.normal(0, spread, (nr, nb))).astype('f4'); q = rng.random((nr, nb)); t = np.where(q < pale, t * 1.5, np.where(q > 1 - dark, t * .5, t)).astype('f4')
    c = pal[kind[r, i]] * t[r, i][..., None] * np.exp(.10 * N(.025, .12, .8, 5) + .08 * N(.1, .8, 1.3, 6))[..., None]; e = ss(m, -.0005, .0035); mo = np.array(mortar, 'f4') * np.exp(.13 * N(.03, .3, 1, 7) + .25 * N(.4, 4, 1.6, 8))[..., None]; c = mix(mo, c, e); hh = -.006 + .006 * e
    big = N(.7, 7, 1.7, 9); st = N(.10, 1.4, 1.2, 10, stretch=(.12, 1.)); z = (np.mgrid[0:ny, 0:nx][0] + .5) * px / hgt; s = soot * (.50 + .30 * big + .22 * st + .55 * ss(z, .55, 1.) + .35 * (1 - ss(z, .0, .10))); c = c * np.exp(-np.maximum(s, 0) * 1.05)[..., None]; g = c.mean(-1, keepdims=True); c = c + (g * np.array([1.04, 1., .93], 'f4') - c) * np.clip(.45 * s, 0, .6)[..., None]
    lime = ss(N(.25, 2.5, 1.5, 11) + .4 * st, 1.35, 2.4) * .30; c = mix(c, np.array([.42, .40, .36], 'f4'), lime); wet = np.exp(-np.maximum((z * hgt) + .10 * st + .12 * N(.3, 2, 1.4, 12), 0) / .33); c = mix(c * (1 - .45 * wet)[..., None], np.array([.045, .062, .026], 'f4'), wet * .40); return c.astype('f4'), hh.astype('f4')
def render_wall(w, hgt, px, seed, col, under=None, age=.5):
    """painted render, streaked, cracked, fallen away in places to the brick"""
    nx, ny = int(round(w / px)), int(round(hgt / px)); S = (ny, nx); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 91 + k, **q); z = (np.mgrid[0:ny, 0:nx][0] + .5) * px; st = N(.06, 1.0, 1.2, 1, stretch=(.10, 1.)); big = N(.7, 6, 1.7, 2); mid = N(.12, 1.2, 1.4, 3); fine = N(.03, .15, .9, 4)
    c = np.array(col, 'f4') * np.exp(.05 * mid + .06 * big + .03 * fine)[..., None]; s = age * (.40 + .42 * st + .30 * big + .5 * ss(z / hgt, .75, 1)); c = mix(c, c * np.array([.44, .43, .38], 'f4'), np.clip(s, 0, 1)); wet = np.exp(-np.maximum(z + .12 * mid + .10 * st, 0) / .38); c = mix(c, np.array([.085, .095, .055], 'f4'), wet * .72); cr = np.abs(N(.3, 3, 1.6, 5) + .10 * mid); c = c * (1 - .45 * (1 - ss(cr, .006, .022)) * ss(big, -.2, 1))[..., None]; h = .0012 * fine + .002 * mid
    if under is not None: gone = ss(N(.25, 2.2, 1.5, 6) + .22 * fine + .5 * wet, 1.75, 1.85) ; c = mix(c, under[0], gone); h = h - .012 * gone + under[1] * gone
    return c.astype('f4'), h.astype('f4')
def slates(w, hgt, px, seed, col=(.100, .104, .112), moss=.5):
    nx, ny = int(round(w / px)), int(round(hgt / px)); S = (ny, nx); rng = np.random.default_rng(seed); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 53 + k, **q); y, x = np.mgrid[0:ny, 0:nx].astype('f4'); x = (x + .5) * px; y = (y + .5) * px + .012 * N(1, 5, 2, 1); r = np.floor(y / .20).astype(int).clip(0); fy = y / .20 - r; nr = r.max() + 2; u = x / .30 + (r % 2) * .5 + rng.normal(0, .04, nr)[r]; i = np.floor(u).astype(int); fx = u - i; nb = i.max() + 2; t = np.exp(rng.normal(0, .20, (nr, nb)))[r, i]; hu = rng.normal(0, 1, (nr, nb))[r, i]
    c = np.array(col, 'f4') * t[..., None] * (1 + np.stack([.06 * hu, 0 * hu, -.06 * hu], -1)) * np.exp(.12 * N(.05, .6, 1.2, 2) + .12 * N(.7, 5, 1.6, 3))[..., None]; e = np.minimum(np.minimum(fx, 1 - fx) * .3, fy * .2 + .002); c = c * (.35 + .65 * ss(e, .001, .010))[..., None]; m = ss(N(.12, 1.5, 1.4, 4) + .5 * (1 - fy) + .4 * N(.8, 5, 1.6, 5), 1.0, 2.3) * moss; c = mix(c, np.array([.085, .090, .035], 'f4'), m); return c.astype('f4'), (.006 * (1 - fy)).astype('f4')
def tin(w, hgt, px, seed, col=(.34, .35, .35), rust=.5, pitch=.076):
    """corrugated iron, sheets lapped, rust run down from the nails"""
    nx, ny = int(round(w / px)), int(round(hgt / px)); S = (ny, nx); rng = np.random.default_rng(seed); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 31 + k, **q); y, x = np.mgrid[0:ny, 0:nx].astype('f4'); x = (x + .5) * px; y = (y + .5) * px; s = np.floor(x / .66).astype(int); t = rng.normal(0, .16, s.max() + 2)[s]; st = N(.05, .8, 1.2, 1, stretch=(.08, 1.)); c = np.array(col, 'f4') * np.exp(t + .10 * N(.1, 1.2, 1.3, 2) + .08 * st)[..., None]
    lap = ss(.02 - np.abs((y % 1.8) - .02), 0, .02); ru = ss(st + .7 * N(.3, 3, 1.5, 3) + .8 * lap, 1.6 - 1.9 * rust, 2.8 - 1.9 * rust); c = mix(c, np.array([.155, .062, .026], 'f4') * np.exp(.25 * N(.04, .4, 1.1, 4))[..., None], ru); c *= (1 - .35 * lap)[..., None]; h = .009 * np.cos(x / pitch * 2 * np.pi); c *= (.86 + .14 * np.cos(x / pitch * 2 * np.pi))[..., None]; return c.astype('f4'), h.astype('f4')
def planks(w, hgt, px, seed, col, wear=.5, board=.14, bare=(.20, .165, .125)):
    """upright boards, painted once, weathered since"""
    nx, ny = int(round(w / px)), int(round(hgt / px)); S = (ny, nx); rng = np.random.default_rng(seed); N = lambda lo, hi, a=1.4, k=0, **q: fbm(S, px, lo, hi, a, seed * 41 + k, **q); y, x = np.mgrid[0:ny, 0:nx].astype('f4'); x = (x + .5) * px; y = (y + .5) * px; b = np.floor(x / board).astype(int); fx = x / board - b; t = rng.normal(0, .12, b.max() + 2)[b]; g = N(.008, .08, 1., 1, stretch=(.05, 1.)); st = N(.04, .5, 1.2, 2, stretch=(.12, 1.)); big = N(.4, 3, 1.5, 3)
    p = np.array(col, 'f4') * np.exp(t + .06 * g + .10 * st)[..., None]; q = np.array(bare, 'f4') * np.exp(1.5 * t + .22 * g + .15 * st)[..., None]; off = ss(.55 * st + .45 * g + .6 * big + 1.2 * np.exp(-y / .25), 1.7 - 2.2 * wear, 2.5 - 2.2 * wear); c = mix(p, q, off); e = np.minimum(fx, 1 - fx) * board; c *= (.25 + .75 * ss(e, .001, .006))[..., None]; c *= (1 - .4 * np.exp(-y / .12))[..., None]; return c.astype('f4'), (-.004 * (1 - ss(e, .001, .006)) + .0006 * g - .0008 * off).astype('f4')
def grime(n=1024, seed=3):
    """a grey tile of dirt to lay over plain things: 4 m, closes on itself, mean near .8"""
    px = 4 / n; S = (n, n); a = fbm(S, px, .3, 3, 1.5, seed); b = fbm(S, px, .02, .4, 1.1, seed + 1); s = fbm(S, px, .03, .6, 1.1, seed + 2, stretch=(.10, 1.)); return np.clip(.80 + .10 * a + .07 * b + .10 * s, .18, 1.25).astype('f4') / 1.25

# ------------------------------------------------------------------ sky
def clouds(kind, W=4096, sun=(0, 0, 1), seed=7):
    """looking out over the upper half: how thick the cloud is (0..1) and how it is lit; columns follow Blender's round picture (middle = +y)"""
    H = W // 4; v, u = np.mgrid[0:H, 0:W].astype('f4'); az = ((u + .5) / W - .5) * 2 * np.pi; el = (v + .5) / H * np.pi / 2; dx, dy, dz = np.cos(el) * np.sin(az), np.cos(el) * np.cos(az), np.sin(el); n = 2048
    def lay(scale, lo, hi, a, k, st=(1., 1.), turn=.5, R=.045):
        f = fbm((n, n), 1 / n, lo, hi, a, seed * 13 + k, stretch=st); f = np.pad(f, ((0, 1), (0, 1)), mode='wrap'); q = 1 / np.sqrt(dz * dz + R); X, Y = dx * q * scale, dy * q * scale; X, Y = X * math.cos(turn) - Y * math.sin(turn), X * math.sin(turn) + Y * math.cos(turn); return cv2.remap(f, ((X + 5) % 1 * n).astype('f4'), ((Y + 5) % 1 * n).astype('f4'), cv2.INTER_LINEAR)
    c = dx * sun[0] + dy * sun[1] + dz * sun[2]
    if kind == 'grey-shade':
        a = lay(.055, .06, .7, 2.2, 1); b = lay(.10, .03, .25, 1.9, 2, (.45, 1.)); d = lay(.17, .012, .10, 1.7, 3, (.6, 1.)); t = (.62 * a + .46 * b + .15 * d) * ss(el, -.03, .16); return t, el
    if kind == 'low-sun':
        a = lay(.055, .05, .7, 2.0, 1); b = lay(.12, .012, .16, 1.75, 2, (.5, 1.), .9); hi = .7 * lay(.045, .010, .6, 1.9, 4, (.22, 1.), -.5) + .5 * lay(.09, .008, .25, 1.6, 5, (.14, 1.), -.35); t = .70 * a + .62 * b; return t, hi, c, el
    a = lay(.05, .06, .7, 2.1, 1); b = lay(.10, .012, .20, 1.8, 2, (.5, 1.)); return (.75 * a + .5 * b) * ss(el, -.02, .16), el
