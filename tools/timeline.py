"""timeline.py followdir clip:from:to ... : what the body does in time, recorded person and code: speed, trunk, knees, height, distance of the feet"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from ruler import *
def show(tag, P, R, t0, t1, dt=0.1):
    o = signals(P, R); k = np.arange(int(t0 * 60), min(int(t1 * 60), len(P)), max(1, int(dt * 60))); y = np.unwrap(np.arctan2(R[:, 0, 0, 2], R[:, 0, 2, 2])); s, c = np.sin(y), np.cos(y)
    v = np.hypot(np.gradient(smooth(P[:, 0, 0], 3)), np.gradient(smooth(P[:, 0, 2], 3))) * 60; f = lambda j: (P[:, J[j], 0] - P[:, 0, 0]) * s + (P[:, J[j], 2] - P[:, 0, 2]) * c
    hy = np.unwrap(np.arctan2(R[:, J['head']][:, 0, 2], R[:, J['head']][:, 2, 2])); L = lambda x, n=0: ' '.join(f'{q:6.{n}f}' for q in x[k])
    print(f'  {tag}\n   time      ' + ' '.join(f'{q/60:6.2f}' for q in k)); print('   speed     ' + L(v, 2)); print('   pelvis up ' + L(P[:, 0, 1] * 100, 1)); print('   trunk fwd ' + L(o['trk_pit'], 1)); print('   chest fwd ' + L(o['che_pit'], 1)); print('   head down ' + L(o['hea_pit'], 1)); print('   pelvis yaw' + L(np.degrees(y - y[k[0]]))); print('   head yaw  ' + L(np.degrees(hy - y[k[0]])))
    for S in 'LR': print(f'   knee {S}    ' + L(o['kne' + S])); print(f'   ankle {S} fw' + L(f('foot' + S) * 100)); print(f'   ankle {S} up' + L(P[:, J['foot' + S], 1] * 100, 1)); print(f'   arm {S}     ' + L(o['arm' + S])); print(f'   elbow {S}   ' + L(o['elb' + S]))
if __name__ == '__main__':
    for a in sys.argv[2:]:
        c, *t = a.split(':'); d = canon(c); t0, t1 = (float(t[0]), float(t[1])) if t else (0, min(3, len(d['P']) / 60)); print('==', c); show('real', d['P'], d['R'], t0, t1); show('code', *load(f'{sys.argv[1]}/{c}.1.bin'), t0, t1)
