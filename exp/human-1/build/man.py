"""Who he is: the invented identity, his age, and the face's own folding directions."""
import numpy as np, os, sys
from gnm import GNM, Decoder
import mesh, shape

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
WORK = os.environ.get('HUMAN_WORK', os.path.join(ROOT, '.work')); os.makedirs(WORK, exist_ok=True)
SRC = os.path.join(WORK, 'src')

def load():
    g = GNM(os.path.join(SRC, 'gnm_head_v3.npz'))
    g.idec = Decoder(os.path.join(SRC, 'identity_decoder_model.npz')); g.edec = Decoder(os.path.join(SRC, 'expression_decoder_model.npz'))
    v, j, g.before = shape.him(g, chance(g)); g.template_vertex_positions, g.template_joint_positions = v, j; return g       # from here on the model's average man is him

def identity(g): return np.zeros(len(g.vertex_identity_basis))
def chance(g):
    """two invented heads out of 4000 drawn by chance, mixed: long ears, thin lips, broad nose, bags."""
    rng = np.random.default_rng(58); n = 4000
    Z = rng.normal(size=(n, g.idec.latent)); C = np.zeros((n, g.idec.cond)); C[:, 1] = 1; C[:, 4] = 1
    I = g.idec(Z[[91, 2007]], C[:2])
    return I[0] * .55 + I[1] * .55

def expression(g, cls, seed, k=1.0):
    rng = np.random.default_rng(seed); c = np.zeros((1, g.edec.cond)); c[0, cls] = 1
    return g.edec(rng.normal(size=(1, g.edec.latent)) * k, c)[0]

class Skin:
    """the skin part alone, subdivided once for the page and twice for the sheets."""
    def __init__(s, g):
        on = g.groups['skin'] > 0; s.ids = np.where(on)[0]; re = np.full(g.V, -1); re[s.ids] = np.arange(len(s.ids))
        m = on[g.quads].all(1); s.q0 = re[g.quads[m]]; s.uv0 = g.quad_uvs[m].astype(np.float64); s.n0 = len(s.ids)
        s.S1, s.q1, s.uv1 = mesh.subdivide(s.q0, s.n0, s.uv0); s.n1 = s.S1.shape[0]
        s.S2, s.q2, s.uv2 = mesh.subdivide(s.q1, s.n1, s.uv1); s.n2 = s.S2.shape[0]
        s.L1 = (mesh.limit(s.q1, s.n1) @ s.S1).tocsr(); s.L2 = (mesh.limit(s.q2, s.n2) @ s.S2 @ s.S1).tocsr()
        s.groups = {k: v[s.ids] for k, v in g.groups.items()}
