"""pops.py [names] : does anything jump? Acceleration of every joint and quickness of every bone turn, picture by picture; the worst moments of the code beside the worst of the recordings."""
import sys, os, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from real import NAMES
def rough(P, R):
    a = np.linalg.norm(P[2:] - 2 * P[1:-1] + P[:-2], axis=2) * 3600                                   # m/s2 of every joint
    r = np.einsum('tjki,tjkl->tjil', R[:-1], R[1:]); w = np.arccos(np.clip((np.trace(r, axis1=2, axis2=3) - 1) / 2, -1, 1)) * D * 60; ax = np.stack([r[..., 2, 1] - r[..., 1, 2], r[..., 0, 2] - r[..., 2, 0], r[..., 1, 0] - r[..., 0, 1]], -1); n = np.linalg.norm(ax, axis=-1, keepdims=True); W = ax / np.maximum(n, 1e-9) * w[..., None]
    return a, np.linalg.norm(np.diff(W, axis=0), axis=2) * 60                                           # degrees / s2 of every bone
if __name__ == '__main__':
    names = sys.argv[1:] or 'walk start stop turnL turnR turnBack spotL spotBack stand'.split(); seeds = (3, 5)
    ref = 'walk' if 'run' not in names[0] else 'run'; C = (['07_01', '35_01', '69_01', '16_15', '16_33', '16_34', '16_17', '16_19', '69_20', '69_24', '69_16', '82_08'] if ref == 'walk' else RUNS)
    A = []; B = []
    for c in C: d = canon(c); a, b = rough(d['P'], d['R']); A.append(np.percentile(a, [99, 100], axis=0)); B.append(np.percentile(b, [99, 100], axis=0))
    A = np.median(A, 0); B = np.median(B, 0)
    for m in names:
        for s in seeds:
            subprocess.run(['node', H + '/moves.mjs', '/tmp/p.bin', m, str(s)], check=True); P, R = load('/tmp/p.bin'); a, b = rough(P, R); out = []
            for q, ref_, u in ((a, A, 'm/s2'), (b, B, 'deg/s2')):
                x = q / np.maximum(ref_[1], 1e-6); 
                for j in np.argsort(-x.max(0))[:4]:
                    t = x[:, j].argmax()
                    if x[t, j] > 1.25: out.append(f'{NAMES[j]} {q[t, j]:.0f} {u} ({x[t, j]:.1f}x) at {t / 60:.2f}')
            print(f'{m:9s} seed {s}:', '; '.join(out) or 'calm')
