"""winlife.py realdir codedir [rows] [kinds] : the small life of a film in numbers. Cuts from the recordings, and from the code on the same paths (follow.mjs),
the windows of 4.3 seconds the blind test can draw, and asks of every channel (head, chest, hips, arms, palms, feet ...): its mean, how far it wanders, how much it
trembles, how quick it is, how unlike left and right are. Prints what tells people and code apart most: 0.50 = nothing, 1.00 = always; quarter, middle, three quarters."""
import sys, glob, os, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); from ruler import *
real, code = sys.argv[1], sys.argv[2]; rows = int(sys.argv[3]) if len(sys.argv) > 3 else 12; only = sys.argv[4].split(',') if len(sys.argv) > 4 else None; D = 57.29578
POOL = {'straight': '07_04 08_04 37_01 91_10 02_01 05_01 06_01 07_01 08_01 12_01 16_15 35_01 35_28 38_01 39_01 43_01 45_01 46_01 49_01 55_04 69_01 82_11 07_12 82_12', 'stop': '16_33 16_34 82_14 16_57 16_08', 'stand': '77_02 82_08:0:8 82_08:7.6:12',
        'turn': '16_17 16_19 69_20 69_24 69_28 69_31 83_36 16_41', 'round': '36_02 39_11 47_01 69_06 38_04', 'spot': '69_13 69_16 69_18', 'long': '15_01 91_04 91_17'}

def turned(R, j, y):
    """yaw against the hips, forward tip, sideways tilt (to his left +) of bone j, degrees"""
    f, u = R[:, j][:, :, 2], R[:, j][:, :, 1]; yy = np.unwrap(np.arctan2(f[:, 0], f[:, 2]))
    return ((yy - y + np.pi) % (2 * np.pi) - np.pi) * D, np.arcsin(np.clip(-f[:, 1], -1, 1)) * D, np.arcsin(np.clip(u[:, 0] * np.cos(yy) - u[:, 2] * np.sin(yy), -1, 1)) * D

def channels(P, R):
    y = smooth(np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])), 12); si, co = np.sin(y), np.cos(y); C = {}
    for n, j in (('head', J['head']), ('chest', J['chest']), ('hips', 0)): C[n + ' turn'], C[n + ' nod'], C[n + ' tilt'] = turned(R, j, y)
    C['height'] = P[:, 0, 1] * 100; C['turn speed'] = np.gradient(y) * 60 * D; aside = lambda v: (v[:, 0] * co - v[:, 2] * si) * 100; ahead = lambda v: (v[:, 0] * si + v[:, 2] * co) * 100
    bend = lambda a, b: np.degrees(np.arccos(np.clip((a * b).sum(1) / np.linalg.norm(a, axis=1) / np.linalg.norm(b, axis=1), -1, 1))); face = lambda j, s: s * ((np.degrees(np.arctan2(-R[:, j, 2, 0], R[:, j, 0, 0]) - y) + 180) % 360 - 180)
    for s, sg in (('L', 1), ('R', -1)):
        a, e, h, k, sh, th = (P[:, J[x + s]] for x in ('arm', 'fore', 'hand', 'foot', 'shin', 'thigh')); up, fo = e - a, h - e
        C['arm fwd ' + s] = np.degrees(np.arctan2(ahead(up), -up[:, 1] * 100)); C['arm side ' + s] = sg * np.degrees(np.arctan2(aside(up), -up[:, 1] * 100)); C['elbow ' + s] = bend(up, fo); C['palm ' + s] = face(J['hand' + s], sg)
        C['hand height ' + s] = (h[:, 1] - P[:, 0, 1]) * 100; C['hand side ' + s] = sg * aside(h - P[:, 0]); C['hand fwd ' + s] = ahead(h - P[:, 0])
        C['knee ' + s] = bend(sh - th, k - sh); C['foot side ' + s] = sg * aside(k - P[:, 0]); C['foot turn ' + s] = face(J['foot' + s], sg); C['foot height ' + s] = k[:, 1] * 100
    return C

def features(C, a, b):
    out = {}
    def one(x):
        x = x[a:b]; s = smooth(x, 10); return x.mean(), np.ptp(np.percentile(s, (5, 95))), (x - s)[3:-3].std(), np.percentile(np.abs(np.gradient(s))[3:-3] * 60, 95)
    names = ('mean', 'wanders', 'trembles', 'speed')
    for c in C:
        if c.endswith(' R'): continue
        if c.endswith(' L'):
            for n, z, w in zip(names, one(C[c]), one(C[c[:-2] + ' R'])): out[f'{c[:-2]} | {n}'] = (z + w) / 2; out[f'{c[:-2]} | {n} L-R'] = abs(z - w)
        else:
            for n, z in zip(names, one(C[c])): out[f'{c} | {n}'] = z
    return out

def cut(f, lo, hi):
    P, R = load(f); n = len(P); lo, hi = int(lo * 60), min(int(hi * 60), n) if hi else n; L = min(hi - lo, 258); k = max(1, int(np.ceil((hi - lo - L) / 130)) + 1) if hi - lo > L else 1; C = channels(P, R)
    return [features(C, int(s), int(s) + L) for s in np.linspace(lo, hi - L, k)]

for g, clips in POOL.items():
    if only and g not in only: continue
    X, Y, wx, wy = [], [], [], []
    for c in clips.split():
        q = c.split(':'); lo, hi = (float(q[1]), float(q[2])) if len(q) > 1 else (0, 0); r = cut(f'{real}/{q[0]}.bin', lo, hi); X += r; wx += [1 / len(r)] * len(r); F = sorted(glob.glob(f'{code}/{q[0]}.*.bin'))
        for f in F: r = cut(f, lo, hi); Y += r; wy += [1 / len(r) / len(F)] * len(r)
    wx, wy, o = np.array(wx), np.array(wy), []
    for k in X[0]:
        p, c = np.array([x[k] for x in X]), np.array([x[k] for x in Y]); w = (p[:, None] > c[None]) * 1. + .5 * (p[:, None] == c[None]); A = (w * wx[:, None] * wy[None]).sum() / wx.sum() / wy.sum(); o.append((abs(A - .5) + .5, k, np.percentile(p, (25, 50, 75)), np.percentile(c, (25, 50, 75))))
    o.sort(key=lambda z: -z[0]); print(f'== {g}: {len(X)} windows of people, {len(Y)} of the code, all features together {np.mean([z[0] for z in o]):.3f}')
    for z in o[:rows]: print('  %.2f  %-28s people %7.1f %7.1f %7.1f   code %7.1f %7.1f %7.1f' % (z[0], z[1], *z[2], *z[3]))
