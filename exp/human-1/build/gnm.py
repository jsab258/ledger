"""The GNM head (google/GNM, Apache 2.0) in plain numpy: shape, expression, pose."""
import numpy as np, os

class GNM:
    def __init__(s, path):
        d = np.load(path)
        for k in d.files: setattr(s, k, d[k])
        s.groups = {str(n): s.vertex_groups[i] for i, n in enumerate(s.vertex_group_names)}
        s.V = len(s.template_vertex_positions)

    def bind(s, identity=None, expression=None):
        v = s.template_vertex_positions.astype(np.float64).copy()
        if identity is not None:
            v += np.tensordot(identity[:len(s.vertex_identity_basis)], s.vertex_identity_basis, 1)
        if expression is not None:
            v += np.tensordot(expression, s.expression_basis, 1)
        return v

    def joints(s, identity=None):
        j = s.template_joint_positions.astype(np.float64).copy()
        if identity is not None: j += np.tensordot(identity, s.joint_identity_basis, 1)
        return j

    @staticmethod
    def rot(a):
        a = np.asarray(a, float); t = np.linalg.norm(a)
        if t < 1e-9: return np.eye(3)
        k = a / t; K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]])
        return np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K

    def pose(s, v, joints, rotations):
        """rotations: 4 axis-angles (neck, head, left eye, right eye)."""
        R = np.stack([s.rot(a) for a in rotations])
        v = v + ((R - np.eye(3)).reshape(-1) @ s.pose_correctives_regressor).reshape(-1, 3)
        W = []
        for j, p in enumerate(s.joint_parent_indices):
            T = np.eye(4); T[:3, :3] = R[j]
            T[:3, 3] = joints[j] - (joints[p] if p >= 0 and j > 0 else 0)
            W.append(W[p] @ T if j > 0 else T)
        out = np.zeros_like(v)
        for j in range(4):
            A = W[j][:3, :3]; t = W[j][:3, 3] - A @ joints[j]
            out += s.skinning_weights[j][:, None] * (v @ A.T + t)
        return out

class Decoder:
    """The small network that turns (chance, class) into identity or expression numbers."""
    def __init__(s, path):
        d = np.load(path, allow_pickle=False)
        s.latent, s.cond = int(d['latent_dim']), int(d['condition_dim'])
        s.L = [(d[f'kernel_{i}'], d[f'bias_{i}'], str(a if not isinstance(a, bytes) else a.decode())) for i, a in enumerate(d['activations'])]
    def __call__(s, z, c):
        x = np.concatenate([z, c], -1).astype(np.float32)
        for k, b, a in s.L:
            x = x @ k + b
            if a == 'relu': x = np.maximum(x, 0)
        return x
