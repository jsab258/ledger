"""beats.py : what beats 1 to 5 the trunk of the code still lacks against the people (rounded averages). Prints new rows for BEAT."""
import sys, os, json, re; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from fit import *
MAP = dict(pYaw='pel_yaw', pPit='pel_pit', pRol='pel_rol', cYaw='che_yaw', cPit='che_pit', cRol='che_rol', hYaw='hea_yaw', hPit='hea_pit', hRol='hea_rol')
def four(c, n=6): return np.fft.rfft(np.asarray(c)[:100])[1:n] / 50
def want(v):
    lo, hi = (0.75, 1.08) if v < 1.05 else (1.12, 1.42) if v < 1.45 else (1.40, 1.85); L, _ = lab(lo, hi); C = people((max(.6, v - .22), v + .25)); o = {}
    for d, k in MAP.items():
        F = [np.mean([four(c) for c in L[k]], 0)] * 2 if k in L else []
        G = np.mean([four(np.roll(q[k][:100], -6)) for q in C.values()], 0); o[d] = np.mean(F + [G], 0) if d != 'pRol' else F[0]
        # one person is livelier than the average of many whose beats do not fall together: give back part of what the averaging took
        A = np.median([abs(four(c)) for c in (L[k] if k in L else [np.roll(q[k][:100], -6) for q in C.values()])], 0); m = abs(o[d]); o[d] = o[d] / np.maximum(m, 1e-6) * (0.5 * m + 0.5 * np.minimum(A, 1.8 * m))
    return o
if __name__ == '__main__':
    src = open(H + '/../src/walker.js').read(); B = {}
    for d in MAP:
        row = re.search(r'\n  ' + d + r': \{ slow: (.*?), brisk: (.*?), run: (.*?), own: (.*?) \}', src); B[d] = [json.loads(x) for x in row.groups()]
    code = Code(); C = dict(zip((1.0, 1.6), code({}, [dict(v=v, sec=20) for v in (1.0, 1.6)], STILL)))
    for i, v in enumerate((1.0, 1.6)):
        me = average(strides(signals(*C[v]), vmin=.3)); W = want(v if v < 1.5 else 1.55)
        for d, k in MAP.items():
            now = np.array([(x[0] * np.exp(1j * np.radians(x[1])) if x else 0) for x in B[d][i]]); new = now + (W[d] - four(me[k])) * (1 if v < 1.5 else 1); sym = [0, 2, 4] if d[1:] != 'Pit' else [1, 3]
            B[d][i] = [[round(float(abs(new[j])), 2), int(round(float(np.degrees(np.angle(new[j])))))] if j in sym and abs(new[j]) > .02 else 0 for j in range(5)]
    for d in MAP: r = B[d]; src = re.sub(r'\n  ' + d + r': \{ slow: .*?own: ', lambda m: f'\n  {d}: {{ slow: {json.dumps(r[0])}, brisk: {json.dumps(r[1])}, run: {json.dumps(r[2])}, own: ', src); print(d, r[0], r[1])
    if '-w' in sys.argv: open(H + '/../src/walker.js', 'w').write(src)
