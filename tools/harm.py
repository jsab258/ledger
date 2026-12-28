"""harm.py: strength of each beat (1 = once a stride, 2 = once a step ...) in every joint: people against the code. And how alike the people are in its timing (0..1)."""
import sys, os, subprocess; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
from compare import lab
def four(c, n=9): return np.fft.rfft(np.asarray(c)[:100])[1:n] / 50
if __name__ == '__main__':
    v = float(sys.argv[1]) if len(sys.argv) > 1 else 1.25; subprocess.run(['node', H + '/walk-out.mjs', '/tmp/h.bin', str(v), '30'], check=True)
    P, R = load('/tmp/h.bin'); me = average(strides(signals(P, R))); pp = people((v - 0.3, v + 0.35)) if v < 2.3 else people('run'); L, _ = lab(v - 0.12, v + 0.15) if v < 2.3 else ({}, 0)
    for k in SIDED + MID:
        F = np.array([four(p[k]) for p in pp.values()]); a = np.median(abs(F), 0); lock = abs((F / abs(F)).mean(0)); m = abs(four(me[k])); print(f'{k:8s} people', ' '.join(f'{x:5.2f}' for x in a), '  timing', ' '.join(f'{x:.1f}' for x in lock[:6]), '  phase', ' '.join(f'{x:4.0f}' for x in np.degrees(np.angle(F.mean(0)))[:4]))
        if k in L: G = np.array([four(p) for p in L[k]]); print(f'{"":8s} lab   ', ' '.join(f'{x:5.2f}' for x in np.median(abs(G), 0)), '  timing', ' '.join(f'{x:.1f}' for x in abs((G / abs(G)).mean(0))[:6]), '  phase', ' '.join(f'{x:4.0f}' for x in np.degrees(np.angle(G.mean(0)))[:4]))
        print(f'{"":8s} code  ', ' '.join(f'{x:5.2f}' for x in m), ' ' * 34, 'phase', ' '.join(f'{x:4.0f}' for x in np.degrees(np.angle(four(me[k])))[:4]))
