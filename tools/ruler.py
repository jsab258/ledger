"""ruler.py - the measuring program. The same angles, worked out the same way, for real people and for the code.
   signals(P, R) -> dict of curves over time; strides(sig) -> each stride cut heel to heel, 101 steps; people(kind) -> mean and spread of the recordings."""
import sys, os, json, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from real import canon, J, mat
D = 180 / np.pi
def smooth(x, s):
    if s <= 0: return x
    k = int(4 * s); w = np.exp(-0.5 * (np.arange(-k, k + 1) / s) ** 2); w /= w.sum(); y = np.concatenate([2 * x[:1] - x[1:k + 1][::-1], x, 2 * x[-1:] - x[-k - 1:-1][::-1]]) if len(x) > k + 1 else np.pad(x, (k, k), 'edge'); return np.convolve(y, w, 'valid')
def wrap(a): return (a + np.pi) % (2 * np.pi) - np.pi
def heading(P, R, fps=60, sg=32):
    """way he is going; where he hardly moves, the way his pelvis faces"""
    sg = min(sg, max(4, len(P) // 9)); x = smooth(P[:, 0, 0], sg); z = smooth(P[:, 0, 2], sg); vx = np.gradient(x) * fps; vz = np.gradient(z) * fps; v = np.hypot(vx, vz)
    py = np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])); pyS = smooth(py, sg); t = np.arctan2(vx, vz); w = np.clip((v - 0.25) / 0.35, 0, 1); return pyS + w * wrap(t - pyS), v
def signals(P, R, fps=60, th=None):
    h, v = heading(P, R, fps); h = h if th is None else th; s, c = np.sin(h), np.cos(h); T = len(P); o = {'v': v, 'h': h}
    Hd = np.zeros((T, 3, 3)); Hd[:, 0, 0] = c; Hd[:, 0, 2] = s; Hd[:, 1, 1] = 1; Hd[:, 2, 0] = -s; Hd[:, 2, 2] = c; inv = np.swapaxes(Hd, 1, 2)
    def ypr(M): return np.stack([np.arctan2(M[:, 0, 2], M[:, 2, 2]), np.arcsin(np.clip(-M[:, 1, 2], -1, 1)), np.arctan2(M[:, 1, 0], M[:, 1, 1])], 1) * D
    for n, j in (('pel', 'pelvis'), ('che', 'chest'), ('hea', 'head')):
        a = ypr(inv @ R[:, J[j]]); o[n + '_yaw'], o[n + '_pit'], o[n + '_rol'] = a.T
    o['tws_yaw'] = o['che_yaw'] - o['pel_yaw']
    loc = lambda a, b: np.einsum('tij,tj->ti', inv, P[:, J[a]] - P[:, J[b]])
    sh = loc('armL', 'armR'); o['sho_yaw'] = -np.arctan2(sh[:, 2], sh[:, 0]) * D; o['sho_rol'] = np.arctan2(sh[:, 1], np.hypot(sh[:, 0], sh[:, 2])) * D
    tk = loc('neck', 'pelvis'); o['trk_pit'] = np.arctan2(tk[:, 2], tk[:, 1]) * D; o['trk_rol'] = -np.arctan2(tk[:, 0], tk[:, 1]) * D
    for S, z in (('L', 1), ('R', -1)):
        t = loc('shin' + S, 'thigh' + S); k = loc('foot' + S, 'shin' + S); u = loc('fore' + S, 'arm' + S); f = loc('hand' + S, 'fore' + S); ft = loc('toe' + S, 'foot' + S)
        ang = lambda a, b: np.arccos(np.clip((a * b).sum(1) / np.linalg.norm(a, axis=1) / np.linalg.norm(b, axis=1), -1, 1)) * D
        o['hip' + S] = np.arctan2(t[:, 2], -t[:, 1]) * D; o['hab' + S] = np.arctan2(z * t[:, 0], -t[:, 1]) * D; o['kne' + S] = ang(t, k)
        a = ypr(inv @ R[:, J['foot' + S]]); o['fpi' + S] = -a[:, 1]; o['fya' + S] = z * a[:, 0]; o['ank' + S] = o['fpi' + S] + np.arctan2(-k[:, 2], -k[:, 1]) * D
        o['arm' + S] = np.arctan2(u[:, 2], -u[:, 1]) * D; o['aab' + S] = np.arctan2(z * u[:, 0], -u[:, 1]) * D; o['elb' + S] = ang(u, f); o['for' + S] = np.arctan2(f[:, 2], -f[:, 1]) * D
        an = loc('foot' + S, 'pelvis'); o['ax' + S] = an[:, 2]; o['ay' + S] = P[:, J['foot' + S], 1]
        for n, j in (('anh', 'foot'), ('toh', 'toe')): q = P[:, J[j + S], 1]; o[n + S] = (q - np.percentile(q, 15)) * 100
    sac = P[:, 0] + np.einsum('tij,j->ti', R[:, 0], np.array([0, 0.05, -0.115])); x = P[:, 0]; o['up'] = sac[:, 1] * 100
    y = sac; lat = np.cumsum(np.concatenate([[0], (np.diff(y[:, 0]) * (c[1:] + c[:-1]) - np.diff(y[:, 2]) * (s[1:] + s[:-1])) / 2])); o['side'] = lat * 100; o['fwdv'] = np.gradient(x[:, 0]) * fps * s + np.gradient(x[:, 2]) * fps * c
    hd = P[:, J['head']]; o['hup'] = hd[:, 1] * 100
    return o
def peaks(x, dist, prom):
    i = np.where((x[1:-1] >= x[:-2]) & (x[1:-1] > x[2:]))[0] + 1; out = []
    for k in i[np.argsort(-x[i])]:
        a, b = max(0, k - dist), min(len(x), k + dist)
        if x[k] >= x[a:b].max() - 1e-9 and x[k] - x[a:b].min() > prom and all(abs(k - q) >= dist for q in out): out.append(int(k))
    return sorted(out)
def strikes(o, S, fps=60):
    v = np.median(o['v']); d = int(fps * (0.42 if v > 2.2 else 0.62)); return peaks(smooth(o['ax' + S], 1.2), d, 0.15)
SIDED = ['hip', 'hab', 'kne', 'ank', 'fpi', 'fya', 'arm', 'aab', 'elb', 'for', 'anh', 'toh']; MID = ['pel_yaw', 'pel_pit', 'pel_rol', 'che_yaw', 'che_pit', 'che_rol', 'sho_yaw', 'sho_rol', 'trk_pit', 'trk_rol', 'tws_yaw', 'hea_yaw', 'hea_pit', 'hea_rol', 'up', 'side', 'fwdv', 'hup']
FLIP = {'pel_yaw', 'pel_rol', 'che_yaw', 'che_rol', 'sho_yaw', 'sho_rol', 'trk_rol', 'tws_yaw', 'hea_yaw', 'hea_rol', 'side'}
def contacts(P, R, S, ankle=0.084, heel=0.0612):
    """for the code only, whose feet are exact: the pictures in which the heel meets the ground"""
    y = P[:, J['foot' + S], 1] + R[:, J['foot' + S]] [:, 1] @ np.array([0, -ankle, -heel]); d = y < 0.004; k = np.where(d[1:] & ~d[:-1])[0] + 1; out = []
    for i in k:
        if not out or i - out[-1] > 20: out.append(int(i))
    return out
def strides(o, fps=60, vmin=0.3, straight=True, hs=None):
    """every stride of either foot, seen as if it were the left one"""
    out = []
    for S, z in (('L', 1), ('R', -1)):
        H1 = hs[S] if hs else strikes(o, S, fps); other = 'R' if S == 'L' else 'L'
        for a, b in zip(H1[:-1], H1[1:]):
            T = (b - a) / fps
            if not 0.45 < T < 2.2: continue
            v = o['v'][a:b].mean()
            if v < vmin or (straight and np.ptp(o['h'][a:b]) > 0.30) or np.ptp(o['v'][a:b]) > 0.45 * v: continue
            t = np.linspace(a, b, 101); g = lambda x: np.interp(t, np.arange(len(x)), x); c = {}
            for n in SIDED: c[n] = g(o[n + S]); c[n + '2'] = g(o[n + other])
            for n in MID:
                y = g(o[n]); y = y * (z if n in FLIP else 1)
                if n in ('up', 'side', 'hup'): y = y - np.linspace(y[0], y[-1], 101); y -= y.mean()
                if n == 'fwdv': y = y - y.mean()
                c[n] = y
            c['T'] = T; c['v'] = v; c['L'] = v * T; c['a'] = a; c['S'] = S; out.append(c)
    return out
def average(st): return {k: np.mean([s[k] for s in st], 0) for k in st[0] if k != 'S'}
WALKS = '02_01 05_01 06_01 07_01 07_04 07_05 07_12 08_01 08_04 08_11 10_04 12_01 15_01 16_15 16_32 16_47 26_01 27_01 29_01 32_01 35_01 35_28 37_01 38_01 38_04 39_01 39_11 43_01 45_01 46_01 47_01 49_01 55_04 69_01 69_06 69_13 82_11 82_12 82_08 82_14 91_04 91_10 91_17'.split()
RUNS = '09_01 09_05 16_35 35_17 16_08 16_41 16_57'.split()
def people(kind):
    """kind: (vmin, vmax) for walking, or 'run'. One averaged stride a person."""
    by = {}
    for c in (RUNS if kind == 'run' else WALKS):
        o = _sig(c); st = strides(o, vmin=2.2 if kind == 'run' else kind[0])
        for s in st:
            if kind == 'run' or kind[0] <= s['v'] < kind[1]: by.setdefault(c[:2], []).append(s)
    return {p: average(st) for p, st in by.items()}
_C = {}
def _sigs(c): return _sig(c)
def _sig(c):
    if c not in _C: d = canon(c); _C[c] = signals(d['P'], d['R'])
    return _C[c]
def load(path):
    """frames written by the code: P and Q of 25 joints, 4-byte floats"""
    a = np.fromfile(path, 'f4').reshape(-1, 175).astype(float); return a[:, :75].reshape(-1, 25, 3), mat(a[:, 75:].reshape(-1, 25, 4))
if __name__ == '__main__':
    for kind in ((0.7, 1.05), (1.05, 1.4), (1.4, 2.1), 'run'):
        p = people(kind); print('==', kind, len(p), 'people', {k: (round(float(v['v']), 2), round(float(v['T']), 2)) for k, v in p.items()})
        M = {k: np.array([q[k] for q in p.values()]) for k in SIDED + MID}
        for k in SIDED + MID: m = M[k].mean(0); s = M[k].std(0); print(f'{k:8s}', ' '.join(f'{x:6.1f}' for x in m[::10]), '| sd', ' '.join(f'{x:4.1f}' for x in s[::20]), '| range', f'{np.ptp(M[k],1).mean():.1f} +- {np.ptp(M[k],1).std():.1f}')
