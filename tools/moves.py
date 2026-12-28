"""moves.py [names] : starts, stops, turns of the code in the same numbers as the recordings: time line of speed and of pelvis, chest, head."""
import sys, os, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
def lines(P, R):
    x = smooth(P[:, 0, 0], 5); z = smooth(P[:, 0, 2], 5); v = np.hypot(np.gradient(x), np.gradient(z)) * 60; y = lambda j: np.unwrap(np.arctan2(R[:, j, 0, 2], R[:, j, 2, 2])) * D
    return v, y(0), y(3), y(5)
def times(v, py, hy, kind):
    n = len(v); r = {}
    if kind == 'start': top = np.median(v[-40:]); a = np.where(v > .1 * top)[0][0]; b = np.where(v > .9 * top)[0][0]; r['10-90 % speed'] = (b - a) / 60
    if kind == 'stop': top = np.median(v[:40]); b = np.where(v > .1 * top)[0][-1]; a = np.where(v > .9 * top)[0]; a = a[a < b][-1]; r['90-10 % speed'] = (b - a) / 60
    if kind == 'turn':
        def cross(q, f): A = np.median(q[:30]); B = np.median(q[-30:]); s = (q - A) / (B - A); return np.where(s > f)[0][0]
        r['10-90 % pelvis'] = (cross(py, .9) - cross(py, .1)) / 60; r['head before pelvis'] = (cross(py, .5) - cross(hy, .5)) / 60; r['slowest'] = v[cross(py, .1) - 20:cross(py, .9) + 20].min() / np.median(v[:30])
    return r
if __name__ == '__main__':
    for m in sys.argv[1:] or ['start', 'stop', 'turnL', 'turnR', 'spotL']:
        subprocess.run(['node', H + '/moves.mjs', '/tmp/m.bin', m], check=True); P, R = load('/tmp/m.bin'); v, p, c, h = lines(P, R); s = 12; a = 84 if m != 'stand' else 0
        print('==', m); print(' t  ', ' '.join(f'{i / 60:5.1f}' for i in range(a, len(P), s))[:300])
        for n, q, f in ((' v  ', v, '5.2f'), (' pel', p, '5.0f'), (' che', c, '5.0f'), (' hea', h, '5.0f')): print(n, ' '.join(f'{x:{f}}' for x in q[a::s])[:300])
        k = 'start' if m.startswith('start') else 'stop' if m.startswith('stop') else 'turn' if m[:4] in ('turn', 'spot') else ''; print('   ', times(v, p, h, k) if k else '')
