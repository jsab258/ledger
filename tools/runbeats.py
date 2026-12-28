"""runbeats.py [-w]: the beats of the trunk in a run. Measures how the code answers to a change of each beat, then sets them so that the middle runner comes out."""
import sys, os, re, shutil, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
NAME = dict(pYaw='pel_yaw', pPit='pel_pit', pRol='pel_rol', cYaw='che_yaw', cPit='che_pit', cRol='che_rol', hYaw='hea_yaw', hPit='hea_pit', hRol='hea_rol')
def har(c, n=5): c = np.asarray(c)[:100]; F = np.fft.rfft(c - c.mean()) / 50; return F[1:n + 1]
T = '/tmp/rbsrc'; shutil.rmtree(T, ignore_errors=True); os.makedirs(T + '/tools'); shutil.copytree(H + '/../src', T + '/src'); shutil.copy(H + '/walk-out.mjs', T + '/tools/'); shutil.copy(H + '/../package.json', T)
src0 = open(H + '/../src/walker.js').read(); PAT = {d: d + r': \{.*?run: (\[.*?\]), own' for d in NAME}
def fmt(z, lim=.10): return '[' + ', '.join('0' if abs(x) < lim else f'[{abs(x):.2f}, {np.degrees(np.angle(x)):.0f}]' for x in z) + ']'
def put(Z, lim=.10):
    s = src0
    for d, z in Z.items(): m = re.search(PAT[d], s); s = s[:m.start(1)] + fmt(z, lim) + s[m.end(1):]
    return s
def meas(Z):
    open(T + '/src/walker.js', 'w').write(put(Z, 1e-9)); subprocess.run(['node', T + '/tools/walk-out.mjs', '/tmp/rb.bin', '3.2', '40'], check=True); P, R = load('/tmp/rb.bin'); a = average(strides(signals(P, R), vmin=.3)); return {d: har(a[k]) for d, k in NAME.items()}, {d: a[k][:100].mean() for d, k in NAME.items()}
C = people('run'); W = {d: np.mean([har(q[k]) for q in C.values()], 0) for d, k in NAME.items()}; Z = {}
for d in NAME: cur = eval(re.search(PAT[d], src0).group(1)); Z[d] = np.array([0j if x == 0 else x[0] * np.exp(1j * np.radians(x[1])) for x in cur])
odd = {d: d[1:] != 'Pit' for d in NAME}; G0, M0 = meas(Z); e = 0.6; G1, _ = meas({d: Z[d] + np.array([e if (i % 2 == 0) == odd[d] else 0 for i in range(5)]) for d in NAME}); gain = {d: (G1[d] - G0[d]) / e for d in NAME}
g = G0
for it in range(4):
    for d in NAME:
        for i in range(4):
            if (i % 2 == 0) == odd[d] and abs(gain[d][i]) > .2: Z[d][i] += .8 * (W[d][i] - g[d][i]) / gain[d][i]
    g, M = meas(Z)
for d, k in NAME.items(): s = lambda F: ' '.join(f'{abs(x):.2f}@{np.degrees(np.angle(x)):.0f}' for x in F); print(f'{d}: want {s(W[d])}\n      was  {s(G0[d])}\n      now  {s(g[d])}   gain {s(gain[d])}  mean {np.mean([q[k][:100].mean() for q in C.values()]):.1f} / {M[d]:.1f}\n      {fmt(Z[d])}')
if '-w' in sys.argv: open(H + '/../src/walker.js', 'w').write(put(Z))
