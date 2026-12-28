"""standing.py realdir followdir seeds : he who stands still. Every stretch of half a second or more in which hips and feet rest, in the recordings and in the code on the same paths: posture and restlessness"""
import sys, os, glob; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ruler import *
real, fol, K = sys.argv[1], sys.argv[2], int(sys.argv[3])
def look(P, R):
    o = signals(P, R); k = 86 / (np.linalg.norm(P[0, J['shinL']] - P[0, J['thighL']]) + np.linalg.norm(P[0, J['footL']] - P[0, J['shinL']])); v = lambda a: np.linalg.norm(np.gradient(smooth3(a, 3), axis=0), axis=1) * 60
    still = (v(P[:, 0] * [1, 0, 1]) < .10) & (v(P[:, J['footL']]) < .05) & (v(P[:, J['footR']]) < .05); n = len(P); runs = []; i = 0
    while i < n:
        if still[i]:
            j = i
            while j < n and still[j]: j += 1
            if j - i >= 30: runs.append((i, j))
            i = j
        else: i += 1
    if not runs: return None
    ix = np.concatenate([np.arange(a, b) for a, b in runs]); py = np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])); s, c = np.sin(py), np.cos(py); lat = lambda a: a[:, 0] * c - a[:, 2] * s; fw = lambda a: a[:, 0] * s + a[:, 2] * c; q = {}
    m = lambda x: float(np.mean(x[ix]))
    for S, z in (('L', 1), ('R', -1)):
        h, t, f = P[:, J['hand' + S]], P[:, J['thigh' + S]], P[:, J['foot' + S]]
        q['hand out ' + S] = m(z * lat(h - t)) * k; q['hand ahead ' + S] = m(fw(h - t)) * k; q['hand high ' + S] = m(h[:, 1] - t[:, 1]) * k; q['elbow ' + S] = m(o['elb' + S]); q['arm out ' + S] = m(o['aab' + S]); q['arm ahead ' + S] = m(o['arm' + S]); q['knee ' + S] = m(o['kne' + S]); a = np.arctan2(R[:, J['foot' + S], 0, 2], R[:, J['foot' + S], 2, 2]); q['toe out ' + S] = m(np.degrees(np.angle(np.exp(1j * (a - py)))) * z)
    d = P[:, J['footL']] - P[:, J['footR']]; q['feet apart'] = m(lat(d)) * k; q['one foot ahead'] = m(np.abs(fw(d))) * k; mid = (P[:, J['footL']] + P[:, J['footR']]) / 2; q['hips over feet, ahead'] = m(fw(P[:, 0] - mid)) * k; q['hips to one side'] = m(np.abs(lat(P[:, 0] - mid))) * k; q['hips tilt'] = abs(m(o['pel_rol'])); q['shoulders tilt'] = abs(m(o['sho_rol'])); q['neck before hips'] = m(fw(P[:, J['neck']] - P[:, 0])) * k; q['head before neck'] = m(fw(P[:, J['head']] - P[:, J['neck']])) * k
    for nm, j in (('hips', 0), ('head', J['head']), ('hand', J['handL']), ('hand r', J['handR'])):
        w = v(P[:, j]) * 100; q['speed of ' + nm] = m(w)
    q['turn of head'] = float(np.mean(np.abs(np.gradient(smooth(np.unwrap(np.arctan2(R[:, J['head'], 0, 2], R[:, J['head'], 2, 2])), 3)))[ix])) * 60 * 57.3; q['seconds'] = len(ix) / 60
    return q
def smooth3(a, s): return np.stack([smooth(a[:, i], s) for i in range(a.shape[1])], 1)
A, B = [], []
for f in sorted(glob.glob(real + '/*.bin')):
    c = os.path.basename(f)[:-4]; q = look(*load(f))
    if q is None: continue
    A.append(q); b = [x for x in (look(*load(f'{fol}/{c}.{k}.bin')) for k in range(1, K + 1) if os.path.exists(f'{fol}/{c}.{k}.bin')) if x]; B += b; print(c, 'stands %.1f s' % q['seconds'], ' code ' + ' '.join('%.1f' % x['seconds'] for x in b))
print(f'{len(A)} recordings, {len(B)} of the code\nwhat                      people: low  middle  high   code: low  middle  high   how often the code is higher')
names = list(A[0]); done = set()
for n in names:
    b = n[:-2] if n[-2:] in (' L', ' R') else n
    if b in done: continue
    done.add(b); g = lambda M: np.array([x[y] for x in M for y in ([b + ' L', b + ' R'] if b != n else [n])]); a, c = g(A), g(B); p = lambda z: ' '.join('%6.1f' % v for v in np.percentile(z, [15, 50, 85])); print(f'{b:26s} {p(a)}      {p(c)}      {np.mean(c[:, None] > a[None]):.2f}')
