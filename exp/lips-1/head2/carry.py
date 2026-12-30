"""His movements on another head. Some fifty named points are told once; a soft bend through them carries every point of the new head to its place on his, and what his skin does there comes back turned and sized for the new one.
Upper and lower lip lie on each other, so 'near' also means: on the same lip (counted along the skin from the line where the lips meet).
usage: carry.py folder_of_ICT out_dir        needs HUMAN_WORK (his moves.npz)"""
import sys, os, json, time, numpy as np
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra, connected_components; from scipy.spatial import cKDTree
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, '../films'), os.path.join(HERE, '../../human-1/build')]; import man, ict
class Bend:
    """thin plate in space through the named points, with its slope at every place"""
    def __init__(s, src, dst, soft=.02):
        n = len(src); K = np.linalg.norm(src[:, None] - src[None], axis=2); A = np.zeros((n + 4, n + 4)); A[:n, :n] = K + np.eye(n) * soft * K.mean(); A[:n, n] = 1; A[:n, n + 1:] = src; A[n, :n] = 1; A[n + 1:, :n] = src.T; c = np.linalg.solve(A, np.concatenate([dst, np.zeros((4, 3))])); s.src, s.c, s.b, s.L = src, c[:n], c[n], c[n + 1:]
    def __call__(s, x): return np.linalg.norm(x[:, None] - s.src[None], axis=2) @ s.c + s.b + x @ s.L
    def slope(s, x): d = x[:, None] - s.src[None]; r = np.linalg.norm(d, axis=2)[:, :, None] + 1e-6; return np.einsum('nka,kb->nba', d / r, s.c) + s.L.T[None]      # d(place on his head)_b / d(place on the new)_a
def graph(V, F): e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); w = np.linalg.norm(V[e[:, 0]] - V[e[:, 1]], axis=1) + 1e-6; return coo_matrix((np.r_[w, w], (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (len(V), len(V))).tocsr()
def path(G, a, b): d, p = dijkstra(G, indices=a, return_predecessors=True); o = [b]; [o.append(p[o[-1]]) for _ in iter(lambda: o[-1] != a, False)]; return o[::-1]
def side(G, up, low): du = dijkstra(G, indices=up, min_only=True); dl = dijkstra(G, indices=low, min_only=True); return np.tanh((np.where(np.isfinite(du), du, 1e3) - np.where(np.isfinite(dl), dl, 1e3)) / 7.)        # -1 on the upper lip, +1 on the lower
def main(folder, out, log=print):
    t0 = time.time(); os.makedirs(out, exist_ok=True); H = ict.load(folder); V, tri, part = H['V'], H['tri'], H['part']; g = man.load(); P = g.bind(man.identity(g)) * 1000; z = np.load(os.path.join(man.WORK, 'moves.npz')); names = [str(n) for n in z['names']]; D = z['D'].astype(np.float64) * 1000; Gp = {k: np.where(v > .5)[0] for k, v in g.groups.items()}
    L = np.load(os.environ.get('POINTS', os.path.join(man.WORK, 'named68.npz')))['named']; u = H['use']; u = u[u < 60]; both = lambda X: np.concatenate([X[u], X[[60, 64]], .5 * (X[[61, 62, 63]] + X[[67, 66, 65]])]); src, dst = both(V[H['named']]), both(L); W = Bend(src, dst);          # where the lips meet, upper and lower count as one point: closed lips lie so near that the bend would fold over
    log(len(src), 'named points'); Q = W(V); S = W.slope(V); back = np.linalg.inv(S + 0 * np.eye(3)); log('size of the new head against his: %.3f' % (1 / np.cbrt(np.abs(np.linalg.det(S[H['named'][27:]]))).mean()), 'named points left over, mm: %.2f' % np.linalg.norm(W(src) - dst, axis=1).mean())
    # his skin, with its lip side; the inside of the mouth belongs to it
    hs = np.where(g.groups['skin'] > .5)[0]; q = g.quads[(g.groups['skin'] > .5)[g.quads].all(1)]; HF = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); Gh = graph(P, HF); sh = side(Gh, Gp['inner_upper_lip'], Gp['inner_lower_lip'])
    skin = np.where(part == 1)[0]; f = tri[(part[tri] == 1).all(1)]; Gn = graph(V, f); c = H['contour']; up = sum([path(Gn, c[i], c[i + 1])[:-1] for i in range(4)], []) + [c[4]]; low = sum([path(Gn, c[i], c[(i + 1) % 8])[:-1] for i in range(4, 8)], []) + [c[0]]; sn = side(Gn, up[1:-1], low[1:-1])
    ring = np.unique(up + low); keep = np.ones(len(V), bool); keep[ring] = False; e = f[keep[f].all(1)]; _, lab = connected_components(graph(V, e), directed=False); inner = (lab == lab[H['deep']]) & keep & (part == 1); log('points inside the mouth', int(inner.sum()), 'on the line of the lips', len(ring))
    near = lambda x, s: np.concatenate([x, 13. * s[:, None]], 1); tree = cKDTree(near(P[hs], sh[hs])); d, j = tree.query(near(Q[skin], sn[skin]), k=14); w = np.exp(-.5 * (d / np.maximum(1.7, .75 * d[:, 2:3])) ** 2); w /= w.sum(1, keepdims=True); out_ = np.zeros((len(names), len(V), 3))
    for m in range(len(names)): out_[m][skin] = np.einsum('nab,nb->na', back[skin], (D[m][hs[j]] * w[:, :, None]).sum(1))
    # teeth and gums below ride on the jaw as one piece; what he does to his own lower teeth is a turn about the joint, taken as a slope in space
    lt = Gp['lower_teeth']; X = np.c_[P[lt], np.ones(len(lt))]; jaw = np.linalg.solve(X.T @ X + 1e-6 * np.eye(4), np.einsum('na,mnb->mab', X, D[:, lt])); lj = np.where(H['lower_jaw'])[0]; mid = back[np.where(H['lower_teeth'])[0]].mean(0)
    for m in range(len(names)): out_[m][lj] = (np.c_[Q[lj], np.ones(len(lj))] @ jaw[m]) @ mid.T
    # the tongue: his, laid into the box of the new one
    tg = Gp['tongue']; tn = np.where(H['tongue'] > .02)[0]; lo, hi = P[tg].min(0), P[tg].max(0); body = tn[H['tongue'][tn] > .5]; a, b = V[body].min(0), V[body].max(0); T = lo + (V[tn] - a) / (b - a) * (hi - lo); td, tj = cKDTree(P[tg]).query(np.clip(T, lo, hi), k=10); tw = np.exp(-.5 * (td / 3.) ** 2) + 1e-9; tw /= tw.sum(1, keepdims=True); k = H['tongue'][tn][:, None]; own = D[:, tg] - np.einsum('na,mab->mnb', np.c_[P[tg], np.ones(len(tg))], jaw)
    for m in range(len(names)): out_[m][tn] += k * (own[m][tj] * tw[:, :, None]).sum(1)
    # the walls inside the mouth go with the lip or the jaw they hang on, and fade towards the throat
    i = np.where(inner)[0]; dl = dijkstra(Gn, indices=low, min_only=True)[i]; du = dijkstra(Gn, indices=up, min_only=True)[i]; below = 1 / (1 + np.exp(np.clip((dl - du) / 3., -30, 30))); fade = np.clip((V[i, 2] - 15) / 45, 0, 1); lipw = np.exp(-np.minimum(dl, du) / 6.)
    for m in range(len(names)): r = (np.c_[Q[i], np.ones(len(i))] @ jaw[m]) @ mid.T; out_[m][i] = lipw[:, None] * out_[m][i] + (1 - lipw)[:, None] * r * (below * fade)[:, None]
    # lashes hang on the lid they grow from
    la = np.where(part == 8)[0]; dd, jj = cKDTree(V[skin]).query(V[la], k=4); ww = 1 / (dd + .3); ww /= ww.sum(1, keepdims=True); [out_[m].__setitem__(la, (out_[m][skin[jj]] * ww[:, :, None]).sum(1)) for m in range(len(names))]
    # eyelids are the head's own (every head in a game blinks already); only mouth, cheeks, chin, nose and brows are carried over
    lids = os.path.join(folder, 'lids')
    if os.path.isdir(lids):
        ob = lambda n: np.array([[float(x) for x in l.split()[1:4]] for l in open(os.path.join(lids, n + '.obj')) if l.startswith('v ')]) * 10 - V; own_ = {n + s_: ob(o + '_' + s_) for n, o in (('blink', 'eyeBlink'), ('down', 'eyeLookDown'), ('wide', 'eyeWide'), ('squint', 'eyeSquint')) for s_ in 'LR'}; hx = {s_: float(np.sign((np.abs(D[names.index('blink' + s_)]).sum(1) * P[:, 0]).sum())) for s_ in 'LR'}; nx = {s_: float(np.sign((np.abs(own_['blink' + s_]).sum(1) * V[:, 0]).sum())) for s_ in 'LR'}
        for n in ('blink', 'down', 'wide', 'squint'):
            for s_ in 'LR': m = names.index(n + s_); o = own_[n + (s_ if hx[s_] == nx[s_] else 'LR'.replace(s_, ''))].copy(); o[~np.isin(part, (1, 8))] = 0; out_[m] = o
    # ---- the few numbers the mouth's program needs of any head: gap, width, tongue
    front = (part == 1) & ~inner & (np.abs(V[:, 0]) < 9) & (V[:, 2] > V[c, 2].min()); mean = lambda ids: V[ids].mean(0); cu, cl = [], []
    for x in np.linspace(-8, 8, 9): a_ = [v for v in up if abs(V[v, 0] - x) < 1.6]; b_ = [v for v in low if abs(V[v, 0] - x) < 1.6]; cu += a_; cl += b_
    cu, cl = np.unique(cu), np.unique(cl); near_ = lambda S_: np.array([v for v in np.where((part == 1) & (np.abs(V[:, 0]) < 9))[0] if np.linalg.norm(V[S_] - V[v], axis=1).min() < 3.0]); U_, L_ = near_(cu), near_(cl); U_ = U_[sn[U_] < 0]; L_ = L_[sn[L_] > 0]
    def lowest(ids, sign): o = []; [o.append(b_[np.argmin(sign * V[b_, 1])]) for b_ in ([v for v in ids if abs(V[v, 0] - x) < 1.4] for x in np.linspace(-8, 8, 9)) if len(b_)]; return np.unique(o)
    cu, cl = lowest(U_, 1), lowest(L_, -1); C0, C1 = c[0], c[4]; tip = tn[np.argsort(-V[tn, 2] + 9 * (H['tongue'][tn] < .6))[:12]]; lt2 = np.where(H['lower_teeth'])[0]; el = lt2[(V[lt2, 1] > V[lt2][np.abs(V[lt2, 0]) < 14, 1].max() - 1.4) & (np.abs(V[lt2, 0]) < 14)]; tf = tn[(np.abs(V[tn, 0]) < 7) & (H['tongue'][tn] > .7) & (V[tn, 2] > V[body, 2].max() - 24) & (V[tn, 2] < V[body, 2].max() - 3)]; tu = tf[V[tf, 1] > np.median(V[tf, 1])]
    ut = np.where(H['upper_teeth'])[0]; ut = ut[np.abs(V[ut, 0]) < 7]; ed = ut[V[ut, 1] < V[ut, 1].min() + .6]; lr = np.where((part == 1) & (np.abs(V[:, 0]) < 7) & (sn > .3) & (V[:, 1] > V[H['named'][57], 1] - 1) & (V[:, 2] > V[ed, 2].mean() - 2) & (V[:, 1] < V[H['named'][33], 1] - 5))[0]; lr = lr[V[lr, 1] > V[lr, 1].max() - 1.0]          # the top of the lower lip against the edge of the upper teeth
    r = lambda a: np.round(a, 3).tolist(); mouth = dict(gap0=float(V[cu, 1].mean() - V[cl, 1].mean()), width0=float(abs(V[C1, 0] - V[C0, 0])), gap=r(out_[:, cu, 1].mean(1) - out_[:, cl, 1].mean(1)), width=r((out_[:, C1, 0] - out_[:, C0, 0]) * np.sign(V[C1, 0] - V[C0, 0])), tip=r(out_[:, tip, 1].mean(1)), over0=float(V[tu, 1].mean() - V[el, 1].mean()), over=r(out_[:, tu, 1].mean(1) - out_[:, el, 1].mean(1)), bite0=float(V[lr, 1].mean() - V[ed, 1].min()), bite=r(out_[:, lr, 1].mean(1) - out_[:, ed, 1].mean(1)), swing=np.zeros((len(names), 3, 3)).tolist())
    ix = names.index; log('gap at rest %.2f mm, width %.1f' % (mouth['gap0'], mouth['width0'])); log('gap per movement, his -> new:', {n: (round(float(D[ix(n)][Gp['inner_upper_lip'][np.abs(P[Gp['inner_upper_lip'], 0]) < 8], 1].mean() - D[ix(n)][Gp['inner_lower_lip'][np.abs(P[Gp['inner_lower_lip'], 0]) < 8], 1].mean()), 1), round(mouth['gap'][ix(n)], 1)) for n in ('AA', 'EH', 'EE', 'OH', 'OO', 'MB', 'FV', 'L0', 'L1')})
    np.savez_compressed(os.path.join(out, 'head2.npz'), V=V.astype(np.float32), D=out_.astype(np.float32), tri=tri, part=part, names=names, up=np.array(up), low=np.array(low), cu=cu, cl=cl, el=el, named=H['named'], upper_teeth=np.where(H['upper_teeth'])[0], lower_teeth=lt2, side=sn, inner=inner, tongue=H['tongue'])
    # a man.bin with only what say.mjs reads
    b = json.dumps(dict(meta=dict(morphs=names, mouth=mouth))).encode(); b += b' ' * (-len(b) % 4); open(os.path.join(out, 'man.bin'), 'wb').write(b'HEAD' + len(b).to_bytes(4, 'little') + b); log('done in %.1f s' % (time.time() - t0))
if __name__ == '__main__': main(*sys.argv[1:3])
