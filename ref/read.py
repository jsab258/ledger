"""read(clip) -> dict: names, parent, fps (60), pos (T, J, 3) in metres, y up, floor at 0; quat (T, J, 4) local, x y z w.
   Real people, CMU Graphics Lab, mocap.cs.cmu.edu. A ruler and the other half of the blind test. Never part of the result."""
import numpy as np, os
H = os.path.dirname(os.path.abspath(__file__))
def mat(q):
    x, y, z, w = np.moveaxis(q, -1, 0)
    return np.stack([1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w), 2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w), 2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)], -1).reshape(q.shape[:-1]+(3, 3))
def read(clip):
    d = np.load(os.path.join(H, clip + '.npz'))
    q = d['quat'] / 32767.0; q /= np.linalg.norm(q, axis=-1, keepdims=True)
    L = mat(q); par = d['parent']; off = d['offset']; G = np.empty_like(L); P = np.empty(q.shape[:2] + (3,))
    for j, p in enumerate(par):
        if p < 0: G[:, j] = L[:, j]; P[:, j] = d['root'] + off[j]
        else: G[:, j] = G[:, p] @ L[:, j]; P[:, j] = P[:, p] + G[:, p] @ off[j]
    return dict(names=[str(n) for n in d['names']], parent=par, offset=off, fps=float(d['fps']), quat=q, pos=P, turn=G)
if __name__ == '__main__':
    import json
    for r in json.load(open(os.path.join(H, 'LIST.json'))): print(r['clip'], r['what'], r['seconds'], 's', r['speed'], 'm/s')
