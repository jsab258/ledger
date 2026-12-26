"""The body under the jumper: MakeHuman's free body (CC0), an older heavy man, arms let down, set under his neck."""
import numpy as np, json, os
import man, mesh
D = os.path.join(man.SRC, 'mh')
def load():
    V = []; G = {}; cur = None
    for l in open(os.path.join(D, 'base.obj')):
        if l[:2] == 'v ': V.append([float(x) for x in l.split()[1:4]])
        elif l[:2] == 'g ': cur = l.split()[1]; G.setdefault(cur, [])
        elif l[:2] == 'f ': G[cur].append([int(t.split('/')[0]) - 1 for t in l.split()[1:]])
    V = np.array(V)
    for f, k in (('caucasian-male-old', 1.0), ('universal-male-old-averagemuscle-maxweight', .34), ('universal-male-old-maxmuscle-maxweight', .16), ('universal-male-old-maxmuscle-averageweight', .30)):
        for l in open(os.path.join(D, f + '.target')):
            if l.strip() and l[0] != '#': i, x, y, z = l.split()[:4]; V[int(i)] += k * np.array([float(x), float(y), float(z)])
    return V, {k: np.array(v) for k, v in G.items()}
def rot(a, b):
    """the turn that takes direction a to b"""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v = np.cross(a, b); c = a @ b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + K + K @ K / (1 + c)
def pose(V, bend=.20, drop=0.0):
    sk = json.load(open(os.path.join(D, 'default.mhskel'))); W = json.load(open(os.path.join(D, 'default_weights.mhw')))['weights']; J = lambda n, e='head': V[sk['joints'][sk['bones'][n][e]]].mean(0)
    kids = {}; [kids.setdefault(b['parent'], []).append(n) for n, b in sk['bones'].items()]; under = lambda n: [n] + [y for x in kids.get(n, []) for y in under(x)]
    out = V.copy()
    for s, S in ((1, '.L'), (-1, '.R')):
        def turn(P, name, R, c):
            w = np.zeros(len(V))
            for b in under(name):
                for i, k in W.get(b, []): w[i] += k
            for g in ('helper-tights',): pass
            return P + ((P - c) @ R.T + c - P) * np.clip(w, 0, 1)[:, None], w
        if drop:                                               # collarbones sink: older, heavier shoulders
            c0 = J('clavicle' + S); a = np.radians(drop) * -s; Rz = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]]); out, _ = turn(out, 'clavicle' + S, Rz, c0)
        moved = lambda p: (p - c0) @ Rz.T + c0 if drop else p
        sh, el, wr = moved(J('upperarm01' + S)), moved(J('lowerarm01' + S)), moved(J('wrist' + S)); R1 = rot(el - sh, np.array([s * .20, -.975, .03])); out, w1 = turn(out, 'upperarm01' + S, R1, sh); el2 = (el - sh) @ R1.T + sh; fd = (wr - el) @ R1.T; R2 = rot(fd, np.array([-s * .02, -.96, bend * 1.4])); out, w2 = turn(out, 'lowerarm01' + S, R2, el2)
    return out, W
def fit(P, g, v, q=None):
    """size and place: his own neck and shoulders decide, surface against surface. returns the change to metres and the mean gap"""
    from scipy.spatial import cKDTree
    q = man.Skin(g).q0 if q is None else q; vn = mesh.normals(v, q); sel = (v[:, 1] < .150) & (v[:, 1] > .068) & (np.abs(v[:, 0]) < .13); a, an = v[sel], vn[sel]; G = globals().setdefault('_body', load()[1]['body']); pn = mesh.normals(P, G); u = np.unique(G); near = u[(P[u, 1] > 4.6) & (np.abs(P[u, 0]) < 2.4)]; n0, nn = P[near], pn[near]; s = .0985; t = np.array([0, -.48, -.019]); tr = cKDTree(np.c_[n0, nn * .35])
    for i in range(120):
        d, j = tr.query(np.c_[(a - t) / s, an * .35]); k = d < np.quantile(d, .9); A, B, N = n0[j][k], a[k], an[k]; M = np.stack([(A * N).sum(1), N[:, 1], N[:, 2]], 1); r = (B * N).sum(1); x = np.linalg.lstsq(np.vstack([M, [30, 0, 0]]), np.r_[r, 30 * .0985], rcond=None)[0]; s = .5 * s + .5 * x[0]; t = .5 * t + .5 * np.array([0, x[1], x[2]])
    d, j = tr.query(np.c_[(a - t) / s, an * .35]); gap = ((n0[j] * s + t - a) * an).sum(1); return s, t, float(np.sqrt((gap ** 2).mean()) * 1000)
def body(bend=.12, drop=17):
    """everything the jumper needs: first shape (arms out) and last (arms down) in metres, weights and faces; his shoulders eased into his own neck"""
    g = man.load(); sk = man.Skin(g); v = g.bind(man.identity(g))[sk.ids]; V, G = load(); P, W = pose(V, bend, drop); s, t, e = fit(P, g, v, sk.q0); A, B = V * s + t, P * s + t
    from scipy.spatial import cKDTree
    vn = mesh.normals(v, sk.q0); sel = (v[:, 1] < .155) & (v[:, 1] > .066) & (np.abs(v[:, 0]) < .131); a, an = v[sel], vn[sel]; bn = mesh.normals(B, G['body'])
    for sg, nit in ((.030, 3), (.018, 3)):
        for _ in range(nit):
            bn = mesh.normals(B, G['body']); u = np.unique(G['body']); near = u[B[u, 1] > -.05]; tr = cKDTree(np.c_[B[near], bn[near] * .035]); d, j = tr.query(np.c_[a, an * .035]); gap = ((a - B[near][j]) * an).sum(1)[:, None] * an; ta = cKDTree(a); dd, k = ta.query(B[near], k=60); w = np.exp(-(dd / sg) ** 2 / 2) + 1e-12; mv = (gap[k] * w[..., None]).sum(1) / w.sum(1, keepdims=True); B[near] += mv * np.exp(-(dd[:, :1] / .055) ** 2)
    print('gap to his own shoulders after easing, mm', np.abs((a - B[near][j]) * an).sum(1).mean().round(4) * 1000, 'scale', round(s, 4)); return g, v, A, B, W, G
if __name__ == '__main__':
    g, v, A, B, W, G = body(); np.savez(os.path.join(man.WORK, 'torso.npz'), P=B, body=G['body'], v=v, q=man.Skin(g).q0)
