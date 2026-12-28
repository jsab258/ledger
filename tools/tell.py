"""tell.py outdir [seeds] [walk|stand|run|turn|all] [top] : what tells the code from the recordings, on the same paths with the same bodies.
   For every number a recording and its copy give: how far the code lies off on average (in spreads of the people), and in how many of the clips it lies on the same side."""
import sys, os, json, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from life import band
def hands(P, R, h):
    s, c = np.sin(h), np.cos(h); T = len(P); Hd = np.zeros((T, 3, 3)); Hd[:, 0, 0] = c; Hd[:, 0, 2] = s; Hd[:, 1, 1] = 1; Hd[:, 2, 0] = -s; Hd[:, 2, 2] = c; inv = np.swapaxes(Hd, 1, 2); o = {}
    for S, z in (('L', 1), ('R', -1)):
        M = inv @ R[:, J['hand' + S]]; n = -z * M[:, :, 0]                                                                  # out of the palm: hanging straight, towards the thigh
        o['palmyaw' + S] = np.unwrap(np.arctan2(-n[:, 2], -z * n[:, 0])) * D; f = -M[:, :, 1]; o['fingers' + S] = np.arctan2(f[:, 2], -f[:, 1]) * D
        u = np.swapaxes(R[:, J['fore' + S]], 1, 2) @ R[:, J['hand' + S]]; o['wrist' + S] = np.arcsin(np.clip(-u[:, 1, 2], -1, 1)) * D; o['wristside' + S] = z * np.arctan2(u[:, 1, 0], u[:, 1, 1]) * D
        k = np.swapaxes(R[:, J['hand' + S]], 1, 2) @ R[:, J['fing' + S]]; o['curl' + S] = z * np.arctan2(k[:, 1, 0], k[:, 1, 1]) * D
        hd = np.einsum('tij,tj->ti', inv, P[:, J['hand' + S]] - P[:, 0]); o['handout' + S] = z * hd[:, 0] * 100; o['handfwd' + S] = hd[:, 2] * 100
        c1 = np.swapaxes(R[:, 3], 1, 2) @ R[:, J['clav' + S]]; o['shouldup' + S] = z * np.arctan2(c1[:, 1, 0], c1[:, 1, 1]) * D; o['shouldfwd' + S] = -z * np.arctan2(c1[:, 0, 2], c1[:, 2, 2]) * D
    return o
def numbers(P, R, fps=60):
    o = signals(P, R); r = {}; o.update(hands(P, R, o['h'])); v = o['v']
    keys = {k[:-1] for k in o if k[-1] in 'LR' and k[:-1] + 'R' in o and k[:-1] + 'L' in o}
    for k in sorted(keys):
        a, b = o[k + 'L'], o[k + 'R']; r['mean ' + k] = (a.mean() + b.mean()) / 2; r['swing ' + k] = (a.std() + b.std()) / 2; r['uneven ' + k] = abs(a.mean() - b.mean())
        if len(a) > 40: r['quick ' + k] = np.log((band(a, 3, 8) + band(b, 3, 8)) / 2 + 1e-3); r['fine ' + k] = np.log((band(a, 8, 20) + band(b, 8, 20)) / 2 + 1e-3)
    for k in MID:
        if k in ('side', 'fwdv', 'up', 'hup'):
            x = o[k]; x = x - smooth(x, 30) if len(x) > 130 else x - np.polyval(np.polyfit(np.arange(len(x)), x, 1), np.arange(len(x)))
        else: x = o[k]; r['mean ' + k] = x.mean()
        r['swing ' + k] = x.std()
        if len(x) > 40: r['quick ' + k] = np.log(band(x, 3, 8) + 1e-3); r['fine ' + k] = np.log(band(x, 8, 20) + 1e-3)
    # feet: how far apart sideways, how high, how much they slip while they stand
    s, c = np.sin(o['h']), np.cos(o['h']); d = P[:, J['footL']] - P[:, J['footR']]; r['feet apart'] = np.median(d[:, 0] * c - d[:, 2] * s) * 100; r['feet apart least'] = np.percentile(d[:, 0] * c - d[:, 2] * s, 5) * 100
    for q in ('foot', 'toe'):
        z = np.concatenate([P[:, J[q + S], 1] for S in 'LR']); r[q + ' high'] = (np.percentile(z, 97) - np.percentile(z, 3)) * 100
    slip = []
    for S in 'LR': f = P[:, J['toe' + S]]; w = np.linalg.norm(np.diff(f[:, [0, 2]], axis=0), axis=1) * fps; lo = f[1:, 1] < np.percentile(f[:, 1], 20) + 0.01; slip.append(np.median(w[lo]) if lo.any() else 0)
    r['slip'] = np.mean(slip) * 100
    # rhythm
    if v.mean() > 0.4:
        try: n = [len(strikes(o, S)) for S in 'LR']; r['steps a second'] = np.mean([1 / np.mean(np.diff(strikes(o, S)) / fps) * 2 for S in 'LR' if len(strikes(o, S)) > 1])
        except Exception: pass
    return r
GROUPS = {'stand': '77_01 77_02 82_08 69_16 69_18'.split(), 'run': RUNS, 'turn': '16_17 16_19 69_20 69_24 69_28 69_31 83_36 38_04 69_06 69_13 36_02 47_01 39_11 15_01'.split(), 'stairs': '13_35 14_21 83_25 83_27 83_28 83_35'.split()}
def group(g): L = [d['clip'] for d in json.load(open(H + '/../ref/LIST.json'))]; return GROUPS[g] if g in GROUPS else [c for c in L if c not in sum([GROUPS[k] for k in ('stand', 'run', 'stairs')], []) and c != '86_11'] if g == 'walk' else L
def table(out, seeds, clips):
    A = {}; B = {}
    for c in clips:
        d = canon(c); A[c] = numbers(d['P'], d['R']); q = []
        for s in range(1, seeds + 1):
            P, R = load(f'{out}/{c}.{s}.bin'); q.append(numbers(P, R))
        B[c] = q
    return A, B
def rows(A, B):
    out = []; keys = set.intersection(*[set(a) for a in A.values()])
    for k in sorted(keys):
        a = np.array([A[c][k] for c in A]); m = np.array([np.mean([q[k] for q in B[c] if k in q]) for c in A]); dv = m - a; sd = max((np.percentile(a, 90) - np.percentile(a, 10)) / 2.56, 1e-3)
        side = np.mean([np.mean([q[k] > A[c][k] for q in B[c] if k in q]) for c in A]); out.append((dv.mean() / sd, k, np.median(a), np.median(m), side, np.std(m) / sd))
    return out
if __name__ == '__main__':
    out = sys.argv[1]; seeds = int(sys.argv[2]) if len(sys.argv) > 2 else 2; g = sys.argv[3] if len(sys.argv) > 3 else 'walk'; top = int(sys.argv[4]) if len(sys.argv) > 4 else 50; A, B = table(out, seeds, group(g)); r = rows(A, B)
    r.sort(key=lambda x: -abs(x[4] - 0.5) - 0.12 * min(abs(x[0]), 3)); print(f'{len(A)} clips. how far off (spreads of people) / what / middle of people, of code / share of clips where the code is higher / spread of the code against the people')
    for q in r[:top]: print(f'{q[0]:6.2f}  {q[1]:22s}{q[2]:9.2f}{q[3]:9.2f}   {q[4]:.2f}   {q[5]:.2f}')
    s = np.array([abs(q[4] - .5) * 2 for q in r]); print('mean one-sidedness (0 = cannot be told):', s.mean().round(3), ' numbers beyond .8:', int((s > .8).sum()), 'of', len(s))
