"""single('115_01') or pair('18_05') -> dict (pair: two of them, one room, one clock):
   names, parent, fps (60), pos (T, J, 3) in metres, y up, floor at 0; quat (T, J, 4) local, x y z w; offset (J, 3).
   Real people, CMU Graphics Lab, mocap.cs.cmu.edu."""
import numpy as np, os, json
H = os.path.dirname(os.path.abspath(__file__))
def mat(q):
    x, y, z, w = np.moveaxis(q, -1, 0)
    return np.stack([1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w), 2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w), 2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)], -1).reshape(q.shape[:-1]+(3, 3))
def _read(f):
    d = np.load(f); q = d['quat'] / 32767.0; q /= np.linalg.norm(q, axis=-1, keepdims=True)
    L = mat(q); par = d['parent']; off = d['offset']; G = np.empty_like(L); P = np.empty(q.shape[:2] + (3,))
    for j, p in enumerate(par):
        if p < 0: G[:, j] = L[:, j]; P[:, j] = d['root'] + off[j]
        else: G[:, j] = G[:, p] @ L[:, j]; P[:, j] = P[:, p] + G[:, p] @ off[j]
    return dict(names=[str(n) for n in d['names']], parent=par, offset=off, fps=float(d['fps']), quat=q, root=d['root'], pos=P, turn=G)
single = lambda c: _read(os.path.join(H, 'singles', c + '.npz'))
pair = lambda c: (_read(os.path.join(H, 'pairs', c + 'a.npz')), _read(os.path.join(H, 'pairs', c + 'b.npz')))
if __name__ == '__main__':
    L = json.load(open(os.path.join(H, 'LIST.json')))
    for r in L['pairs']: print('pair', r['pair'], r['what'], r['seconds'], 's, nearest', r['nearest_cm'], 'cm at', r['nearest_at'], 's')
    for r in L['singles']: print('single', r['clip'], r['what'], r['seconds'], 's')
