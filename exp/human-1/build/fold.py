"""Where a face folds when it moves: the direction and strength of its creases, read off the model's own expressions."""
import numpy as np, man

NAMES = ['SURPRISE','DISGUST','SUCK','COMPRESS_FACE','STRETCH_FACE','HAPPY','SQUINT','PLATYSMA','BLOW','FUNNELER','SMILE_WIDE','CORNERS_DOWN','PUCKER','WINK_LEFT','WINK_RIGHT','MOUTH_LEFT','MOUTH_RIGHT','LIPS_ROLL_IN','SNARL','TONGUE_CENTER']
WEIGHT = {'SURPRISE':1.6,'DISGUST':1,'COMPRESS_FACE':1,'HAPPY':1.2,'SQUINT':1.4,'SMILE_WIDE':1,'CORNERS_DOWN':1,'WINK_LEFT':.6,'WINK_RIGHT':.6,'SNARL':.8,'PLATYSMA':.8,'PUCKER':.5}

def grad(p, q, uv):
    a, b, c, d = (p[q[:, i]] for i in range(4)); ua, ub, uc, ud = (uv[:, i] for i in range(4))
    r = (b + c - a - d) / 2; t = (c + d - a - b) / 2; ru = (ub + uc - ua - ud) / 2; tu = (uc + ud - ua - ub) / 2
    det = ru[:, 0] * tu[:, 1] - ru[:, 1] * tu[:, 0]; det = np.where(np.abs(det) < 1e-12, 1e-12, det)[:, None]
    return (r * tu[:, 1:2] - t * ru[:, 1:2]) / det, (t * ru[:, 0:1] - r * tu[:, 0:1]) / det

def tensor(g, s, v):
    """per vertex 2x2 tensor in sheet axes: squeeze direction and amount, averaged over many expressions."""
    q, uv = s.q0, s.uv0
    met = lambda A, B: np.stack([np.stack([(A * A).sum(1), (A * B).sum(1)], 1), np.stack([(A * B).sum(1), (B * B).sum(1)], 1)], 1)
    w, Q = np.linalg.eigh(met(*grad(v, q, uv))); Gi = np.einsum('nij,nj,nkj->nik', Q, 1 / np.sqrt(np.maximum(w, 1e-12)), Q)
    T = np.zeros((len(q), 2, 2))
    for n, wt in WEIGHT.items():
        for sd in range(8):
            e = man.expression(g, NAMES.index(n), 100 + sd); p = v + np.tensordot(e, g.expression_basis[:, s.ids], 1)
            C = Gi @ met(*grad(p, q, uv)) @ Gi; w, Q = np.linalg.eigh(C)
            comp = np.clip(1 - np.sqrt(np.maximum(w[:, 0], 1e-6)), 0, .6); d = Q[:, :, 0]
            T += wt / 8 * comp[:, None, None] ** 2 * np.einsum('ni,nj->nij', d, d)
    out = np.zeros((s.n0, 3)); cnt = np.zeros(s.n0)
    for i in range(4):
        np.add.at(out, q[:, i], np.stack([T[:, 0, 0], T[:, 0, 1], T[:, 1, 1]], 1)); np.add.at(cnt, q[:, i], 1)
    return out / np.maximum(cnt, 1)[:, None]
