"""CMU recordings (mocap.cs.cmu.edu, free for any use), as bvh by B. Hahne: read, and place the joints."""
import numpy as np, os
from scipy.spatial.transform import Rotation as Rot
U = 0.056444                                              # one unit of the recordings in metres

class Clip:
    def __init__(s, path, step=2):
        """step 2: 120 a second -> 60 a second"""
        s.names, s.parent, s.off, s.ch = [], [], [], []; stack = []; end = False; f = open(path)
        for line in f:
            w = line.split()
            if not w: continue
            if w[0] in ('ROOT', 'JOINT'): s.names.append(w[1]); s.parent.append(stack[-1] if stack else -1); s.off.append([0, 0, 0]); s.ch.append([]); cur = len(s.names) - 1
            elif w[0] == 'End': end = True; s.names.append(s.names[cur] + '_end'); s.parent.append(cur); s.off.append([0, 0, 0]); s.ch.append([]); cur = len(s.names) - 1
            elif w[0] == '{': stack.append(cur)
            elif w[0] == '}': stack.pop()
            elif w[0] == 'OFFSET': s.off[cur] = [float(a) for a in w[1:4]]
            elif w[0] == 'CHANNELS': s.ch[cur] = w[2:]
            elif w[0] == 'Frames:': n = int(w[1])
            elif w[0] == 'Frame': break
        D = np.array([[float(a) for a in l.split()] for l in f if l.strip()])[1:][::step]            # the first frame is the T of the skeleton
        s.off = np.array(s.off) * U; s.J = {n: i for i, n in enumerate(s.names)}; s.n = len(D); s.fps = 120 / step; k = 0; m = len(s.names); s.R = np.zeros((s.n, m, 3, 3)); s.X = np.zeros((s.n, m, 3)); s.rest = np.zeros((m, 3))
        for j in range(m):
            p = s.parent[j]; c = s.ch[j]; loc = np.broadcast_to(np.eye(3), (s.n, 3, 3)); tr = s.off[j][None]
            if len(c) == 6: tr = D[:, k:k + 3] * U; k += 3
            if c: loc = Rot.from_euler('ZYX', D[:, k:k + 3], degrees=True).as_matrix(); k += 3      # channels Z Y X, turned one inside the other
            if p < 0: s.R[:, j] = loc; s.X[:, j] = tr
            else: s.R[:, j] = s.R[:, p] @ loc; s.X[:, j] = s.X[:, p] + np.einsum('nij,j->ni', s.R[:, p], s.off[j]); s.rest[j] = s.rest[p] + s.off[j]
    def bones(s): return [(s.parent[j], j) for j in range(len(s.names)) if s.parent[j] >= 0]
