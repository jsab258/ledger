"""posture.py followdir seeds walk|run|stand|turn : what stays the same all the time in a film. For every joint the mean turn against its parent and how much it moves, recorded people against the code;
sorted by how surely it would betray him: (mean of code - mean of people) / spread. A watcher sorts films by such constant signs."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ruler import *
NAMES = 'pelvis spine loin chest neck head crown clavL armL foreL handL fingL clavR armR foreR handR fingR thighL shinL footL toeL thighR shinR footR toeR'.split(); PAR = [-1, 0, 1, 2, 3, 4, 5, 3, 7, 8, 9, 10, 3, 12, 13, 14, 15, 0, 17, 18, 19, 0, 21, 22, 23]
SETS = {'walk': '07_01 08_01 12_01 16_15 35_01 38_01 39_01 43_01 45_01 49_01 69_01 82_11 07_12 91_10 02_01 05_01 06_01 55_04 07_04 08_04 37_01', 'run': '09_01 09_05 16_35 35_17', 'stand': '77_02 82_08 86_11', 'turn': '16_17 16_19 69_20 69_24 69_28 69_31 83_36 36_02 39_11 47_01', 'stop': '16_33 16_34 16_57 16_08 82_14'}
def local(R):
    """each joint's turn seen from its parent, as turn about the parent's own axes: nod (x), twist (y), tilt (z), degrees"""
    o = {}
    y = np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])); c, s = np.cos(y), np.sin(y); Z = np.zeros_like(c); O = np.ones_like(c); H = np.stack([np.stack([c, Z, s], -1), np.stack([Z, O, Z], -1), np.stack([-s, Z, c], -1)], -2)
    for j, n in enumerate(NAMES):
        A = H if j == 0 else R[:, PAR[j]]; L = np.einsum('nji,njk->nik', A, R[:, j]); w = np.clip((np.trace(L, axis1=1, axis2=2) - 1) / 2, -1, 1); a = np.arccos(w); k = np.where(a > 1e-5, a / np.maximum(2 * np.sin(a), 1e-6), .5)
        v = np.stack([L[:, 2, 1] - L[:, 1, 2], L[:, 0, 2] - L[:, 2, 0], L[:, 1, 0] - L[:, 0, 1]], -1) * k[:, None]; o[n] = np.degrees(v)
    return o
if __name__ == '__main__':
    fol, seeds, g = sys.argv[1], int(sys.argv[2]), sys.argv[3]; A, B = {}, {}
    for c in SETS[g].split():
        d = canon(c); X = [(A, d['P'], d['R'])] + [(B,) + tuple(load(f'{fol}/{c}.{q}.bin')) for q in range(1, seeds + 1)]
        for D, P, R in X:
            for n, v in local(R).items():
                sg = -1 if n.endswith('R') else 1                           # the right side seen in the mirror
                for i, ax in enumerate(('nod', 'twist', 'tilt')):
                    q = v[:, i] * (sg if i else 1); m = n[:-1] if n[-1] in 'LR' and n not in ('L', 'R') else n; D.setdefault((m, ax, 'mean'), []).append(q.mean()); D.setdefault((m, ax, 'moves'), []).append(np.log(max(q.std(), .05)))
    rows = []
    for k in A:
        a, b = np.array(A[k]), np.array(B[k]); mv = k[2] == 'moves'; f = np.exp if mv else (lambda x: x); hi = (b[:, None] > a[None]).mean(); rows.append((abs(hi - .5) * 2, (b.mean() - a.mean()) / max(a.std(), .15 if mv else 1.5), k, f(a.mean()), a.std(), f(b.mean()), b.std(), hi))
    rows.sort(key=lambda r: -r[0] - .02 * min(abs(r[1]), 10)); print(f'{g}: how sure / spreads off / joint / people / code / share of code above')
    for r in rows[:int(sys.argv[4]) if len(sys.argv) > 4 else 40]: print(f' {r[0]:.2f} {r[1]:6.1f}  {r[2][0]:7s}{r[2][1]:6s}{r[2][2]:6s} {r[3]:7.2f} (+-{r[4]:.2f}) {r[5]:7.2f} (+-{r[6]:.2f})  {r[7]:.2f}')
    print('mean', round(float(np.mean([r[0] for r in rows])), 3))
