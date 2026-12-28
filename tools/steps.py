"""steps.py followdir clip[:from:to] ... : every step of the recorded person and of the code on the same path, side by side: when the foot leaves and lands, how far it goes, where it lands beside the other"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ruler import *
def feet(P, R):
    o = signals(P, R); y = np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])); ev = []
    for S in 'LR':
        T = np.stack([smooth((P[:, J['toe' + S], k] + P[:, J['foot' + S], k]) / 2, 1.0) for k in range(3)], 1); q = np.linalg.norm(np.gradient(T, axis=0), axis=1) * 60; m = q > 0.40; a = None
        for t in range(len(q) + 1):
            on = t < len(q) and m[t]
            if on and a is None: a = t
            if not on and a is not None:
                if t - a > 7:
                    b = min(t, len(q) - 1); X = P[b, J['foot' + S]]; O = P[b, J['foot' + ('R' if S == 'L' else 'L')]]; F = P[max(a - 1, 0), J['foot' + S]]; d = X - O; s, c = np.sin(y[b]), np.cos(y[b]); f = R[b, J['foot' + S]]; fy = np.degrees(wrap(np.arctan2(f[0, 2], f[2, 2]) - y[b])); pit = -np.degrees(np.arcsin(np.clip(-R[min(b - 3, len(q) - 1), J['foot' + S]][1, 2], -1, 1)))
                    ev.append((a / 60, t / 60, S, np.hypot(*(X - F)[[0, 2]]), d[0] * s + d[2] * c, (d[0] * c - d[2] * s) * (1 if S == 'L' else -1), fy * (1 if S == 'L' else -1), np.degrees(y[b]), o['v'][b], T[a:t, 1].max() - min(T[a, 1], T[min(t, len(q) - 1), 1])))
                a = None
    return sorted(ev), o, np.degrees(y)
def show(tag, P, R, t0, t1):
    ev, o, y = feet(P, R); k = np.arange(int(t0 * 60), min(int(t1 * 60), len(y)), 12); print(f'  {tag:5s} yaw  ', ' '.join(f'{x:5.0f}' for x in y[k] - y[k[0]]), '\n        speed', ' '.join(f'{x:5.2f}' for x in np.hypot(np.gradient(smooth(P[:, 0, 0], 6)), np.gradient(smooth(P[:, 0, 2], 6)))[k] * 60), '\n        lean ', ' '.join(f'{x:5.1f}' for x in smooth(o['trk_rol'], 4)[k]))
    for e in ev:
        if e[1] >= t0 and e[0] <= t1: print(f'     {e[2]} off {e[0]:.2f} down {e[1]:.2f} ({e[1]-e[0]:.2f} s) goes {e[3]:.2f} m, lands {e[4]:+.2f} ahead {e[5]:+.2f} beside the other, toes out {e[6]:+4.0f}, body at {e[7]-y[k[0]]:4.0f} deg, lifts {e[9]*100:.0f} cm')
if __name__ == '__main__':
    for a in sys.argv[2:]:
        c, *t = a.split(':'); d = canon(c); t0, t1 = (float(t[0]), float(t[1])) if t else (0, len(d['P']) / 60); print('==', c); show('real', d['P'], d['R'], t0, t1); show('code', *load(f'{sys.argv[1]}/{c}.1.bin'), t0, t1)
