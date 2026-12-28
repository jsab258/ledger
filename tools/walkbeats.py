"""walkbeats.py [-w]: the beats of the trunk at a stroll (1.0 m/s) and a brisk walk (1.6). Measures how the code answers to a change of each beat, then sets them so that a typical person comes out:
   the moment of each beat is that of the average of all people, its size that of the middle person (the average of many is flatter than any one of them)."""
import sys, os, re, shutil, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from compare import lab
NAME = dict(pYaw='pel_yaw', pPit='pel_pit', pRol='pel_rol', cYaw='che_yaw', cPit='che_pit', cRol='che_rol', hYaw='hea_yaw', hPit='hea_pit', hRol='hea_rol')
def har(c, n=5): c = np.asarray(c)[:100]; F = np.fft.rfft(c - c.mean()) / 50; return F[1:n + 1]
T = '/tmp/wbsrc'; shutil.rmtree(T, ignore_errors=True); os.makedirs(T + '/tools'); shutil.copytree(H + '/../src', T + '/src'); shutil.copy(H + '/walk-out.mjs', T + '/tools/'); shutil.copy(H + '/../package.json', T)
src0 = open(H + '/../src/walker.js').read(); PAT = {(d, k): r'\n  ' + d + r': \{.*?' + k + r': (\[.*?\]), ' + n for d in NAME for k, n in (('slow', 'brisk'), ('brisk', 'run'))}; SP = dict(slow=1.0, brisk=1.6); odd = {d: d[1:] != 'Pit' for d in NAME}
def fmt(z, lim=.05): return '[' + ', '.join('0' if abs(x) < lim else f'[{abs(x):.2f}, {np.degrees(np.angle(x)):.0f}]' for x in z) + ']'
def put(Z, lim=.05):
    s = src0
    for q, z in Z.items(): m = re.search(PAT[q], s); s = s[:m.start(1)] + fmt(z, lim) + s[m.end(1):]
    return s
def meas(Z):
    open(T + '/src/walker.js', 'w').write(put(Z, 1e-9)); o = {}
    for k, v in SP.items():
        subprocess.run(['node', '-e', f"import('{T}/tools/walk-out.mjs').then(m=>require('fs').writeFileSync('/tmp/wb.bin',Buffer.from(m.straight({v},24,{{sheet:{{own:0,even:1,calm:1,shiver:0,uneven:0.3}}}}).buffer)))"], check=True); P, R = load('/tmp/wb.bin'); a = average(strides(signals(P, R), vmin=.3, hs={S: contacts(P, R, S) for S in 'LR'}))
        for d, n in NAME.items(): o[d, k] = har(a[n])
    return o
def want():
    W = {}
    for k, a, b in (('slow', (.7, 1.22), (.8, 1.2)), ('brisk', (1.38, 2.1), (1.4, 1.85))):
        C = people(a); L, _ = lab(*b)
        for d, n in NAME.items():
            X = [np.array([har(np.roll(q[n][:100], -6)) for q in C.values()])] + ([np.array([har(c) for c in L[n]])] if n in L and len(L[n]) else []); X = X[1:] if d == 'pRol' else X; m = np.mean([x.mean(0) for x in X], 0); A = np.mean([np.median(abs(x), 0) for x in X], 0); M = abs(m); W[d, k] = m / np.maximum(M, 1e-6) * (.3 * M + .7 * np.minimum(A, 2 * M))
    return W
W = want(); Z = {}
for q in PAT: cur = eval(re.search(PAT[q], src0).group(1)); Z[q] = np.array([0j if x == 0 else x[0] * np.exp(1j * np.radians(x[1])) for x in cur])
G0 = meas(Z); e = 0.6; G1 = meas({q: Z[q] + np.array([e if (i % 2 == 0) == odd[q[0]] else 0 for i in range(5)]) for q in Z}); gain = {q: (G1[q] - G0[q]) / e for q in Z}; g = G0
for it in range(4):
    for q in Z:
        for i in range(5):
            if (i % 2 == 0) == odd[q[0]] and abs(gain[q][i]) > .3: Z[q][i] += .8 * (W[q][i] - g[q][i]) / gain[q][i]
    g = meas(Z)
s = lambda F: ' '.join(f'{abs(x):.2f}@{np.degrees(np.angle(x)):.0f}' for x in F)
for q in Z: print(f'{q[0]} {q[1]}: want {s(W[q])}\n      was  {s(G0[q])}\n      now  {s(g[q])}\n      {fmt(Z[q])}')
if '-w' in sys.argv: open(H + '/../src/walker.js', 'w').write(put(Z))
