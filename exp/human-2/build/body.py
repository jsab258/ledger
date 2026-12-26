"""The man's body: Meta's MHR (Apache 2.0) worked out in plain numpy. Units: metres, y up, he faces +z."""
import numpy as np, os, scipy.sparse as sp

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
WORK = os.environ.get('HUMAN_WORK', os.path.join(ROOT, '.work')); os.makedirs(WORK, exist_ok=True)
SRC = os.environ.get('HUMAN_SRC', os.path.join(WORK, 'src'))

def qmul(a, b):
    x1, y1, z1, w1 = np.moveaxis(a, -1, 0); x2, y2, z2, w2 = np.moveaxis(b, -1, 0)
    return np.stack([w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2, w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2, w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2, w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2], -1)
def qrot(q, v): t = 2 * np.cross(q[..., :3], v); return v + q[..., 3:] * t + np.cross(q[..., :3], t)
def qinv(q): return q * np.array([-1, -1, -1, 1.])
def euler_q(e):
    r, p, y = np.moveaxis(e * .5, -1, 0); cy, sy, cp, sp_, cr, sr = np.cos(y), np.sin(y), np.cos(p), np.sin(p), np.cos(r), np.sin(r)
    return np.stack([sr * cp * cy - cr * sp_ * sy, cr * sp_ * cy + sr * cp * sy, cr * cp * sy - sr * sp_ * cy, cr * cp * cy + sr * sp_ * sy], -1)
def mat_q(R):
    """rotation matrices -> quaternions xyzw"""
    from scipy.spatial.transform import Rotation; return Rotation.from_matrix(R.reshape(-1, 3, 3)).as_quat().reshape(R.shape[:-2] + (4,))

class Body:
    def __init__(s, lod=1):
        r = np.load(os.path.join(SRC, 'mhr', 'rig.npz')); m = np.load(os.path.join(SRC, 'mhr', f'lod{lod}.npz'))
        s.names = r['joint_names'].tolist(); s.J = {n: i for i, n in enumerate(s.names)}; s.pn = r['parameter_names'].tolist(); s.P = {n: i for i, n in enumerate(s.pn)}
        s.parent = r['joint_parents']; s.off = r['joint_offsets'].astype(float); s.pre = r['joint_prerotations'].astype(float); s.PT = sp.csr_matrix(r['parameter_transform'].astype(float))
        s.ibp = r['inverse_bind_pose'].astype(float); s.lim = {s.pn[int(i)]: (a, b) for i, a, b in zip(r['limit_parameter_index'], r['limit_min'], r['limit_max'])}
        s.base = m['base_shape'].astype(np.float32); s.shapes = m['shape_vectors']; s.tri = m['faces'].astype(np.int64); s.uv = m['texcoords']; s.uvtri = m['texcoord_faces'].astype(np.int64)
        s.si, s.sw = m['skin_indices'], m['skin_weights'].astype(np.float32); s.n = len(s.base)
        s.act = sp.csr_matrix((r['0.sparse_weight'], tuple(r['0.sparse_indices'])), r['posedirs_sparse_mask'].shape); s._corr = m['corrective_blendshapes'].reshape(3000, -1)
        s.W = sp.csr_matrix((s.sw.ravel(), (np.repeat(np.arange(s.n), 8), s.si.ravel())), (s.n, len(s.names)))
    def joints(s, theta):
        """model numbers -> (local joint numbers, world state: place, turn, size)"""
        q = (s.PT @ np.r_[theta, np.zeros(s.PT.shape[1] - len(theta))]).reshape(-1, 7); n = len(q); T = np.zeros((n, 3)); Q = np.zeros((n, 4)); S = np.zeros(n)
        lt = q[:, :3] + s.off; lq = qmul(s.pre, euler_q(q[:, 3:6])); ls = np.exp2(q[:, 6])
        for i in range(n):
            p = s.parent[i]
            if p < 0: T[i], Q[i], S[i] = lt[i], lq[i], ls[i]
            else: T[i] = T[p] + S[p] * qrot(Q[p], lt[i]); Q[i] = qmul(Q[p], lq[i]); S[i] = S[p] * ls[i]
        return q, T, Q / np.linalg.norm(Q, axis=1, keepdims=True), S
    def rest(s, ident): return s.base + np.tensordot(ident.astype(np.float32), s.shapes[:len(ident)], 1)
    def correct(s, q):
        e = q[2:, 3:6]; c, n = np.cos(e), np.sin(e); cx, cy, cz, sx, sy, sz = c[:, 0], c[:, 1], c[:, 2], n[:, 0], n[:, 1], n[:, 2]
        f = np.stack([cy * cz - 1, cy * sz, -sy, -cx * sz + sx * sy * cz, cx * cz + sx * sy * sz - 1, sx * cy], 1).ravel().astype(np.float32)
        a = np.maximum(s.act @ f, 0); on = a > 1e-6; return (a[on] @ s._corr[on]).reshape(-1, 3)
    def pose(s, rest, theta, correct=True):
        """points of the skin in metres, and the joints' places and turns"""
        q, T, Q, S = s.joints(theta); v = rest + s.correct(q) if correct else rest
        # skin = joint state * inverse of the bind state
        t0, q0, s0 = s.ibp[:, :3], s.ibp[:, 3:7], s.ibp[:, 7]; Qa = qmul(Q, q0); Sa = S * s0; Ta = T + S[:, None] * qrot(Q, t0)
        x, y, z, w = Qa.T; R = np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], 1).reshape(-1, 3, 3) * Sa[:, None, None]
        A = np.concatenate([R, Ta[:, :, None]], 2).reshape(-1, 12); M = (s.W @ A).reshape(-1, 3, 4)
        return (np.einsum('nij,nj->ni', M[:, :, :3], v) + M[:, :, 3]) / 100, T / 100, Q, S

def normals(v, tri):
    f = np.cross(v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]]); n = np.stack([np.bincount(tri.ravel(), np.repeat(f[:, k], 3), len(v)) for k in range(3)], 1)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-20)
