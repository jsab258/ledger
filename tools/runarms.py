"""runarms.py [-w]: the arms of a runner: how the code's upper arm and elbow answer to a change of the wished swing, then set to the middle runner."""
import sys, os, json, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from fit import Code
from tune import now
def har(c, n=3): c = np.asarray(c)[:100]; F = np.fft.rfft(c) / 50; F[0] /= 2; return F[:n]
C = people('run'); W = {k: np.mean([har(q[k]) for q in C.values()], 0) for k in ('arm', 'elb')}; how = now(); code = Code()
def cx(a): return np.array([a[0] * np.exp(1j * np.radians(a[1])), a[2] * np.exp(1j * np.radians(a[3]))])
def un(z): return [round(abs(z[0]), 2), round(float(np.degrees(np.angle(z[0]))), 1), round(abs(z[1]), 2), round(float(np.degrees(np.angle(z[1]))), 1)]
def meas(a, e, a0, e0): (P, R), = code({**how, 'runArm': un(a), 'runElb': un(e), 'arm0Run': a0, 'elbow0Run': e0}, [dict(v=3.2, sec=14)], dict(calm=1, uneven=0, own=0, shiver=0, even=1)); q = average(strides(signals(P, R), vmin=.3)); return har(q['arm']), har(q['elb']), q
a, e, a0, e0 = cx(how['runArm']), cx(how['runElb']), how['arm0Run'], how['elbow0Run']
for it in range(8):
    A, E, q = meas(a, e, a0, e0); err = np.concatenate([W['arm'][1:] - A[1:], W['elb'][1:] - E[1:]]); print(it, 'arm', np.round(np.abs(err), 2), 'mean', round(W['arm'][0].real, 1), round(A[0].real, 1), '| elbow mean', round(W['elb'][0].real, 1), round(E[0].real, 1)); d = 2.0
    Aa, Ea, _ = meas(a + d, e, a0, e0); Ab, Eb, _ = meas(a, e + d, a0, e0); K = np.zeros((4, 4), complex)
    for i in range(2): K[i, i] = (Aa[i + 1] - A[i + 1]) / d; K[2 + i, i] = (Ea[i + 1] - E[i + 1]) / d; K[i, 2 + i] = (Ab[i + 1] - A[i + 1]) / d; K[2 + i, 2 + i] = (Eb[i + 1] - E[i + 1]) / d
    dx = np.linalg.solve(K, err) * .8; a = a + dx[:2]; e = e + dx[2:]; a0 += .8 * (W['arm'][0].real - A[0].real); e0 += .8 * (W['elb'][0].real - E[0].real)
A, E, q = meas(a, e, a0, e0); out = dict(runArm=un(a), runElb=un(e), arm0Run=round(a0, 1), elbow0Run=round(e0, 1)); print(out)
for k in ('arm', 'elb', 'for', 'aab'): print(k, 'code', ' '.join(f'{x:6.1f}' for x in q[k][:100:5])); print('    want', ' '.join(f'{x:6.1f}' for x in np.mean([c[k] for c in C.values()], 0)[:100:5]))
json.dump(out, open('/tmp/runarms.json', 'w'))
if '-w' in sys.argv: subprocess.run(['python3', H + '/set-how.py', '/tmp/runarms.json'])
