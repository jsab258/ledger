"""pen.py [N] : the handwriting of people in trunk and arms, and N persons with a handwriting of their own, drawn by chance.
   For every straight walk each angle of trunk and arms is written as a level and five beats of the stride (left and right apart). What the code does by itself is taken off;
   the rest is what this person adds. Out of all persons: the middle, and the ways in which they differ. A chance person = the middle and a throw of the dice along those ways.
   Written into crowd.json as "pen" (the levels of the trunk go into tilt, chestD, headDown, list ...). No single recording is ever used as such."""
import sys, os, json, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from tell import hands; from leg import runs
W = '02_01 05_01 06_01 07_01 07_04 07_05 07_12 08_01 08_04 08_11 10_04 12_01 16_15 16_32 16_47 26_01 27_01 29_01 32_01 35_01 35_28 37_01 38_01 39_01 43_01 45_01 46_01 49_01 55_04 69_01 82_11 82_12 91_17'.split()
TR = ['pel_yaw', 'pel_pit', 'pel_rol', 'che_yaw', 'che_pit', 'che_rol', 'hea_yaw', 'hea_pit', 'hea_rol', 'side']; TK = ['pYaw', 'pPit', 'pRol', 'cYaw', 'cPit', 'cRol', 'hYaw', 'hPit', 'hRol', 'pSid']; NT = len(TR); IL = 10 * NT; IU = IL + 9; IA = IU + 8; IB = IA + 12; AR = ['arm', 'elb', 'aab', 'palmyaw', 'wrist', 'wristside']
LV = dict(pel_pit='tilt', che_pit='chestD', hea_pit='headDown', che_rol='list', hea_rol='headT')
def beats(P, R):
    """trunk NT x 5 complex, levels of the trunk 9, up 4, arms 2 x 6 x (level + 5)"""
    o = signals(P, R); o.update(hands(P, R, o['h'])); g = {}
    def avg(x, S):
        st = strikes(o, S); L = []
        for a, b in zip(st, st[1:]):
            if 38 < b - a < 130 and o['v'][a:b].mean() > .5: y = x[a:b + 1]; L.append(np.interp(np.linspace(0, 1, 101)[:-1], np.linspace(0, 1, b - a + 1), y - np.linspace(0, y[-1] - y[0], b - a + 1)))
        return np.mean(L, 0) if L else None
    out = []; lev = []
    for k in TR:
        y = avg(o[k], 'L'); 
        if y is None: return None
        f = np.fft.rfft(y) / 50; out += list(f[1:6]); lev.append(y.mean()) if k != 'side' else None
    y = avg(o['up'], 'L'); f = np.fft.rfft(y) / 50; up = f[1:5]; arms = []
    for S in 'LR':
        for k in AR:
            x = o[k + S]; 
            if k == 'palmyaw': x = x - 360 * np.round(np.median(x) / 360)
            y = avg(x, S); 
            if y is None: return None
            f = np.fft.rfft(y) / 50; arms.append(np.concatenate([[y.mean() + 0j], f[1:6]]))
    return dict(tr=np.array(out).reshape(NT, 5), lev=np.array(lev), up=np.array(up), arm=np.array(arms).reshape(2, 6, 6), v=o['v'].mean())
kfac = lambda v: np.clip((12.5 + 10.5 * (v - 1.3)) / (12.5 - .05 * 10.5), .4, 1.7)
def pack(p): return np.concatenate([p['tr'].real.ravel(), p['tr'].imag.ravel(), p['lev'], p['up'].real, p['up'].imag, p['arm'][:, :, 0].real.ravel(), p['arm'][:, :, 1:].real.ravel(), p['arm'][:, :, 1:].imag.ravel()])
def unpack(x):
    i = 0
    def t(n): nonlocal i; i += n; return x[i - n:i]
    a = t(5 * NT).reshape(NT, 5); b = t(5 * NT).reshape(NT, 5); lev = t(9); u = t(4); w = t(4); l0 = t(12).reshape(2, 6); r = t(60).reshape(2, 6, 5); m = t(60).reshape(2, 6, 5)
    return dict(tr=a + 1j * b, lev=lev, up=u + 1j * w, arm=np.concatenate([l0[:, :, None] + 0j, r + 1j * m], 2))
BASE = None; CAP = [14, 14, 8, 14, 6, 8]; CAP2 = [5, 7, 4, 7, 4, 4]
def pen(w):
    """sheet part for the wished additions w (already divided by the code's own answer); cos/sin parts: x cos + y sin = Re((x - iy) e^{i th})"""
    p = {k: [round(float(z), 3) for c in w['tr'][i] for z in (c.real, -c.imag)] for i, k in enumerate(TK)}; p['up'] = [round(float(z), 3) for c in w['up'] for z in (c.real, -c.imag)]
    cap = lambda j, i, c: c * min(1, (CAP[j] if i == 0 else CAP2[j] / (1 + .5 * i)) / max(abs(c), 1e-9))          # nobody writes wilder than the wildest of the people
    w['arm'] = np.array([[[w['arm'][n, j, 0]] + [cap(j, i, c) for i, c in enumerate(w['arm'][n, j, 1:])] for j in range(6)] for n in (0, 1)])
    for n, S in enumerate('LR'): p[S] = [round(float(z), 3) for j in range(6) for z in ([w['arm'][n, j, 0].real] + [q for c in w['arm'][n, j, 1:] for q in (c.real, -c.imag)])]
    return p
def job(sheet, v=1.2, seed=3, sec=14): return dict(v=v, sec=sec, seed=seed, sheet={**sheet, 'own': 0, 'even': 1, 'calm': 1, 'shiver': 0, 'uneven': 0})      # nothing restless while the pen is measured
def people():
    L = {x['clip']: x for x in json.load(open(H + '/../ref/LIST.json'))}; by = {}
    for c in W:
        d = canon(c); b = beats(d['P'], d['R'])
        if b is None or not .72 < b['v'] < 2: continue
        by.setdefault(L[c]['person'], []).append(b)
    return by
if __name__ == '__main__':
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 0; F = H + '/crowd.json'; C = json.load(open(F)); rng = np.random.default_rng(1066)
    KEEP = 'toeD width stride neckD neckT armTwD kLand kLoad flat kneeDip kLowP kHold kSwing kEnd landD bob bob4 bobP how wristD wristSideD'.split(); clean = lambda s: {k: s[k] for k in KEEP if k in s}
    by = people(); V = sorted({round(b['v'], 2) for q in by.values() for b in q}); mid = clean(C[0]); print(len(by), 'people', sum(map(len, by.values())), 'walks')
    zero = dict(tr=np.zeros((NT, 5), complex), lev=np.zeros(9), up=np.zeros(4, complex), arm=np.zeros((2, 6, 6), complex))
    # the code by itself at every speed, and its answer to a stroke of the pen
    base = {v: beats(*r) for v, r in zip(V, runs([job(mid, v) for v in V]))}
    u = {k: (np.zeros_like(z)) for k, z in zero.items()}; ph = np.exp(1j * .7); u['tr'][:] = np.array([2, 1.2, 1, .6, .5]) * ph; u['up'][:] = .4 * ph; u['arm'][:, :, 0] = 4; u['arm'][:, :, 1:] = np.array([3, 1.5, 1, .8, .6]) * ph
    lv = {LV[k]: 4. for k in LV}; a, b = [beats(*r) for r in runs([job(mid), job({**mid, 'pen': pen(u), **lv})])]
    G = dict(tr=(b['tr'] - a['tr']) / u['tr'], up=(b['up'] - a['up']) / u['up'], arm=(b['arm'] - a['arm']) / u['arm'], lev=np.array([(b['lev'][i] - a['lev'][i]) / 4 if k in LV else 1 for i, k in enumerate(TR[:9])]))
    print('the code answers: trunk', np.round(np.abs(G['tr']), 2).tolist(), '\n  turned (%)', np.round(np.degrees(np.angle(G['tr'][:, 0])) / 3.6, 1), '\n  arms', np.round(np.abs(G['arm']), 2).tolist(), np.round(np.degrees(np.angle(G['arm'][:, :, 1])) / 3.6, 1).tolist(), '\n  levels', G['lev'].round(2), 'up', np.abs(G['up']).round(2))
    # in the arms everything hangs together: every stroke of the pen is tried once, and the answer of all six joints is kept
    flat = lambda a: np.concatenate([a[:, 0].real, a[:, 1:].real.ravel(), a[:, 1:].imag.ravel()])                     # one arm: 6 x (level + 5) -> 66 numbers
    def unflat(x): r = np.zeros((6, 6), complex); r[:, 0] = x[:6]; r[:, 1:] = x[6:36].reshape(6, 5) + 1j * x[36:].reshape(6, 5); return r
    def poke(i): z = {k: q * 0 for k, q in zero.items()}; x = np.zeros(66); x[i] = 3. if i < 6 else 1.5; z['arm'] = np.array([unflat(x)] * 2); return z
    r0 = beats(*runs([job(mid)])[0])['arm']; r = [beats(*q)['arm'] for q in runs([job({**mid, 'pen': pen(poke(i))}) for i in range(66)])]; Ja = [np.array([(flat(q[n]) - flat(r0[n])) / (3. if i < 6 else 1.5) for i, q in enumerate(r)]).T for n in (0, 1)]
    inv = [np.linalg.solve(j.T @ j + .03 * np.eye(66), j.T) for j in Ja]; print('arms: hardest to write', [np.linalg.svd(j, compute_uv=False)[-3:].round(2).tolist() for j in Ja])
    def diff(p, b):
        k = kfac(p['v']); d = {q: p[q] - b[q] for q in ('tr', 'lev', 'up', 'arm')}; d['arm'][:, 3, 0] = (d['arm'][:, 3, 0].real + 180) % 360 - 180; d['arm'][:, :, 1:] /= k; return pack(d)
    X = np.array([np.mean([diff(b, base[round(b['v'], 2)]) for b in q], 0) for q in by.values()])
    # the first beat of arm, elbow and sideways is a swing: how far, and when; so a man who hardly swings his arms still swings them in time
    b12 = base[min(V, key=lambda v: abs(v - 1.2))]['arm']; SW = [(IB + 30 * n + 5 * j, IB + 60 + 30 * n + 5 * j, n, j) for n in (0, 1) for j in (0, 1, 2)]; mean0 = {j: np.angle(np.mean([b['arm'][:, j, 1].mean() / abs(b['arm'][:, j, 1].mean()) for q in by.values() for b in q])) for j in (0, 1, 2)}
    def polar(x):
        x = x.copy()
        for a, b, n, j in SW: c = x[a] + 1j * x[b] + b12[n, j, 1]; x[a] = 6 * np.log(max(abs(c), .5)); x[b] = 6 * np.angle(c * np.exp(-1j * mean0[j]))
        return x
    def cart(x):
        x = x.copy()
        for a, b, n, j in SW: c = np.exp(x[a] / 6) * np.exp(1j * (x[b] / 6 + mean0[j])) - b12[n, j, 1]; x[a], x[b] = c.real, c.imag
        return x
    X = np.array([polar(x) for x in X]); m = np.median(X, 0); mad = 1.483 * np.median(np.abs(X - m), 0) + .02; X = np.clip(X, m - 2.2 * mad, m + 2.2 * mad)            # nobody so odd that it is the suit and not he
    sc = np.concatenate([np.tile(np.concatenate([np.full(45, 1.), np.full(5, .6)]), 2), np.full(9, 5.), np.full(8, .25), np.full(12, 6.), np.full(120, 1.5)]); Z = (X - X.mean(0)) / sc; U, s, Vt = np.linalg.svd(Z, full_matrices=False); print('ways to differ', (s ** 2 / (s ** 2).sum()).round(2)); sd = s / np.sqrt(len(X) - 1)
    M = unpack(cart(m)); print('what all share, arms (size of level, beats 1..5):'); [print('  ', k, M['arm'][:, j, 0].real.round(1), np.abs(M['arm'][:, j, 1:].mean(0)).round(2)) for j, k in enumerate(AR)]
    print('trunk:'); [print('  ', k, round(M['lev'][i], 1) if i < 9 else '', np.abs(M['tr'][i]).round(2)) for i, k in enumerate(TR)]
    def sheet(leg, x):
        w = unpack(x); w = dict(tr=w['tr'] / G['tr'], up=w['up'] / G['up'], arm=np.array([unflat(inv[n] @ flat(w['arm'][n])) for n in (0, 1)]), lev=w['lev'] / G['lev']); s = {**clean(leg), 'pen': pen(w)}
        for i, k in enumerate(TR):
            if k in LV: s[LV[k]] = round(float(w['lev'][i]), 3)
        return s
    M_ = min(12, len(s)); want = [cart(x) for x in [m] + [m + (np.clip(rng.standard_normal(M_), -1.8, 1.8) * .75 * sd[:M_]) @ Vt[:M_] * sc for n in range(N)]]; got = list(want)
    best = [1e9] * len(got); keep = list(got); gain = np.full(len(got), .8)
    for it in range(6):
        r = [beats(*q) for q in runs([job(sheet(C[n % len(C)], x)) for n, x in enumerate(got)])]
        have = [diff(dict(q, v=1.2), a0) for q, a0 in zip(r, [base[min(V, key=lambda v: abs(v - 1.2))]] * len(r))]; e = np.array([(h - w) / sc for h, w in zip(have, want)]); e[:, [IL, IL + 2, IL + 3, IL + 6]] = 0; each = np.abs(e).mean(1); w_ = each.argmax()                  # which way he faces on the whole is not for the pen
        print('round', it, 'left over', np.abs(e).mean().round(3), 'trunk', np.abs(e[:, :IL]).mean().round(3), 'levels', np.abs(e[:, IL:IU]).mean().round(3), 'arm levels', np.abs(e[:, IA:IB]).mean().round(3), 'arm beats', np.abs(e[:, IB:]).mean().round(3), '| worst person', w_, each[w_].round(2), 'which', np.abs(e[w_]).argsort()[-4:].tolist())
        if os.environ.get('V'): print('   levels', np.abs(e[:, IL:IU]).mean(0).round(2), 'arm levels', np.abs(e[:, IA:IB]).mean(0).round(2), 'arm beats by joint', [np.abs(e[:, [IB + 30 * a + 5 * j + i + c for a in (0, 1) for i in range(5) for c in (0, 60)]]).mean().round(2) for j in range(6)])
        for n in range(len(got)):
            if each[n] < best[n]: best[n] = each[n]; keep[n] = got[n]; got[n] = got[n] + gain[n] * (want[n] - have[n])
            else: gain[n] *= .4; got[n] = keep[n] + (got[n] - keep[n]) * .4                                          # it went wrong: back, and a smaller step
    got = keep; print('best of each', np.round(np.sort(best)[-6:], 2), 'middle', np.median(best).round(3))
    out = [sheet(C[n % len(C)], x) for n, x in enumerate(got)]
    if N: json.dump(out, open(F, 'w')); print('written', len(out))
