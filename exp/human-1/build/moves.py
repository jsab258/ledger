"""How he moves: every movement is solved in the face model's own space of expressions. We say where lids, lips and teeth should go;
the model's experience of real faces fills in cheeks, nose and chin. writes work/moves.npz"""
import numpy as np, os, man, lids
def solver(g):
    X = np.concatenate([g.edec(np.random.default_rng(900 + c).normal(size=(250, g.edec.latent)), np.eye(g.edec.cond)[np.full(250, c)]) for c in range(20)]); X = np.concatenate([X, X[:, np.r_[100:200, 0:100, 200:383]] * 0 + X]); M = X.T @ X / len(X); M += np.eye(383) * np.trace(M) / 383 * .004; L = np.linalg.cholesky(M); B = g.expression_basis.astype(np.float64) * 1000
    def solve(targets, lam=1.0):
        """targets: (points, wanted shift mm [n x 3], weight [scalar or 3])"""
        A, t = [], []
        for idx, d, w in targets:
            idx = np.asarray(idx); d = np.broadcast_to(np.asarray(d, float), (len(idx), 3)); w = np.broadcast_to(np.asarray(w, float), (3,)) / np.sqrt(len(idx)) * 4
            for a in range(3):
                if w[a] > 0: A.append((B[:, idx, a].T @ L) * w[a]); t.append(d[:, a] * w[a])
        A = np.concatenate(A); t = np.concatenate(t); z = np.linalg.solve(A.T @ A + lam * np.eye(383), A.T @ t); return L @ z
    return solve, B
def build(g, I, log=print):
    more = {}; full = g.bind(I) * 1000; G = {k: np.where(v > .5)[0] for k, v in g.groups.items()}; solve, B = solver(g); out = {}; J = g.joints(I) * 1000; P = full
    still = lambda *n: [(G[k], 0, w) for k, w in n]; brow = still(('forehead_region', .8), ('left_brow_region', .6), ('right_brow_region', .6)); low = still(('chin_region', .8), ('upper_lip_region', .8), ('lower_lip_region', .8), ('left_cheek_region', .4), ('right_cheek_region', .4), ('tongue', 3), ('lower_teeth', 3)); nose = still(('nose_region', .6),); eyes = still(('left_upper_eyelid', 1.5), ('left_lower_eyelid', 1.5), ('right_upper_eyelid', 1.5), ('right_lower_eyelid', 1.5))
    tn0 = G['tongue']; side = {'L': ('left', 2), 'R': ('right', 3)}
    # ---- lids
    skin = g.groups['skin'] > 0; web = lids.web(P, g.quads, skin); bare = np.zeros(len(P)); rim = np.zeros(len(P))
    for s, (n, j) in side.items():
        U, D = G[n + '_upper_eyelid'], G[n + '_lower_eyelid']; oth = {'left': 'right', 'right': 'left'}[n]; c = J[j]; rest = still((oth + '_upper_eyelid', 1.5), (oth + '_lower_eyelid', 1.5)) + low
        od = np.argsort(P[D, 0]); ou = np.argsort(P[U, 0]); ly = lambda x: np.interp(x, P[D[od], 0], P[D[od], 1]); uy = lambda x: np.interp(x, P[U[ou], 0], P[U[ou], 1])
        def to(idx, y, inn=0.0):
            p = P[idx] - c; r = np.linalg.norm(p, axis=1); q = p.copy(); q[:, 1] = y - c[1]; q[:, 0] -= inn * np.sign(c[0]); q[:, 2] = np.sqrt(np.maximum(r ** 2 - q[:, 0] ** 2 - q[:, 1] ** 2, 1)); return q - p
        mid = lambda x, k: ly(x) * (1 - k) + uy(x) * k; lid = lids.Lid(P, c, U, D, web); wu, wd = lid.margins()
        e = solve([(lid.U, wu, 6), (lid.D, wd, 5)] + [(G[n + '_brow_region'], [0, -.35, 0], .7), (G['forehead_region'], 0, .8)] + rest + nose, .30); out['blink' + s] = e; own = np.tensordot(e, B, 1)
        # a blink is made by the lid alone: the brow stays where it is, the cheek hardly stirs
        st = lids.step; near = lid.dU < lid.dD; quiet = np.where(near, st(7, 15, lid.dU), .62 * st(5, 22, lid.dD)); calm = lambda d, k: d * (1 - k * quiet)[:, None]; own = calm(own, .94); own[:, 1] -= .30 * (near & skin) * st(8, 14, lid.dU) * st(34, 20, lid.dU)
        # the lower edge goes exactly to the shutting line; the upper lid is laid over the ball
        k = np.exp(-((P[:, None] - P[lid.D][None]) ** 2).sum(2) / 5.0); k *= (lid.dD < lid.dU)[:, None]; own = own + (k @ (wd - own[lid.D])) / (k.sum(1, keepdims=True) + 1e-9) * (np.exp(-(lid.dD / 5.0) ** 2) * skin * (lid.dD < lid.dU))[:, None]; laid, b_ = lid.lay(own); more['blink' + s] = laid - np.tensordot(e, B, 1); bare = np.maximum(bare, b_); rim = np.maximum(rim, lid.rim)
        log('blink', s, 'gap left mm', np.round((P[U, 1] + laid[U, 1] - np.interp(P[U, 0], P[D[od], 0], (P[D, 1] + laid[D, 1])[od]))[ou], 1), 'opening', np.round((uy(P[U, 0]) - ly(P[U, 0])).max(), 2))
        out['down' + s] = solve([(U, to(U, mid(P[U, 0], .45)), 6), (D, to(D, P[D, 1] - 1.0), 4)] + [(G[n + '_brow_region'], [0, -.6, 0], .5)] + rest + nose, .35)
        d0 = np.tensordot(out['down' + s], B, 1); dn = calm(d0, .7); z = np.clip(np.abs(laid - own).sum(1) / .4, 0, 1)[:, None]; more['down' + s] = dn - d0 + (.50 * laid - dn) * z * (lid.dU < lid.dD)[:, None]        # looking down, the lid comes half way along the same path
        out['wide' + s] = solve([(U, to(U, P[U, 1] + 1.7 * np.sin(np.pi * np.clip((P[U, 0] - P[U, 0].min()) / np.ptp(P[U, 0]), 0, 1))), 6), (D, 0, 2)] + [(G[n + '_brow_region'], [0, .9, 0], .4)] + rest + nose, .35)
        out['squint' + s] = solve([(D, to(D, mid(P[D, 0], .30)), 5), (U, to(U, mid(P[U, 0], .80)), 5), (G[n + '_infraorbital_region'], [0, 1.8, .5], 1.2), (G[n + '_zygomatic_region'], [0, 1.3, .3], .8)] + rest, .5)
        out['brow' + s] = solve([(G[n + '_brow_region'], [0, 5.0, 0], 2.5), (G['middle_brow_region'], [0, 1.8, 0], 1.0), (U, to(U, P[U, 1] + .6), 3), (D, 0, 3)] + rest + nose, .5)
        out['smile' + s] = solve([([i for i in G['full_lips'] if P[i, 0] * np.sign(c[0]) > 24], [2.6 * np.sign(c[0]), 2.6, -1.2], 3), ([i for i in G['full_lips'] if P[i, 0] * np.sign(c[0]) < 6], 0, 2), (G[n + '_zygomatic_region'], [0, 1.6, .6], 1), (G['lower_teeth'], 0, 2), (tn0, 0, 3)] + brow + eyes, .6)
    out['frown'] = solve([(G['middle_brow_region'], [0, -2.6, .4], 2.2), (G['left_brow_region'], [-1.6, -1.8, 0], 1.6), (G['right_brow_region'], [1.6, -1.8, 0], 1.6)] + low + eyes, .5)
    # ---- the mouth: jaw turns round the joint before the ear; lips given as rings
    tmj = np.array([0, P[G['left_ear'], 1].mean() - 6, P[G['ear_front'], 2].mean() + 8]); lo, up, chin, tn = G['lower_teeth'], G['upper_teeth'], G['chin_region'], G['tongue']; iu, il, ou_, ol = G['inner_upper_lip'], G['inner_lower_lip'], G['outer_upper_lip'], G['outer_lower_lip']; cx = np.abs(P[iu, 0]).max(); log('hinge', tmj.round(1), 'mouth half width', cx.round(1), 'gap of lips at rest', np.round(P[iu, 1].mean() - P[il, 1].mean(), 2))
    def jaw(idx, a):
        p = P[idx] - tmj; t = np.radians(a); q = p.copy(); q[:, 1] = p[:, 1] * np.cos(t) - p[:, 2] * np.sin(t); q[:, 2] = p[:, 1] * np.sin(t) + p[:, 2] * np.cos(t); return q - p + np.array([0, 0, .05 * a])
    def mouth(a, wide, fwd, upy, loy, lam=.5, tongue=None, lipk=1.0, roll=0.0, press=0.0, pt=.9, hole=None, thin=0.0, thinu=.30):
        """a jaw degrees; wide mm each corner; fwd lips forward; upy, loy: extra lift of the upper lip, extra drop of the lower; pt: 1 opens like a lens with pointed corners, .5 like a ring; hole (half width as a share of the lips, mm up, mm down, mm the sides are drawn together); thin: pressed lips roll in, so the edge of the red follows the lips and less of it is seen: pursed lips meet at the sides and leave a small round opening in the middle"""
        T = [(lo, jaw(lo, a), 6), (up, 0, 6), (chin, jaw(chin, a * .36), 2.6)]          # the skin of the chin slides over the bone: in men talking it goes two thirds as far as the jaw
        for idx, u, inner in ((iu, 1, 1), (ou_, 1, 0), (il, 0, 1), (ol, 0, 0)):
            x = np.clip(P[idx, 0] / cx, -1, 1); k = np.maximum(1 - np.abs(x) ** 2.4, 0) ** pt; d = np.zeros((len(idx), 3)); d[:, 0] = wide * x; d[:, 2] = fwd * (.35 + .65 * k)
            if hole: hw, hu, hd, hs = hole; mid_ = np.exp(-(np.abs(x) / hw) ** 2.6); by = np.exp(-((np.abs(x) - .74) / .24) ** 2)
            if u: d[:, 1] = upy * k * (1 if inner else .75) - press * k * .5 * inner - thinu * thin * k * (1 - inner) + (hu * mid_ - .4 * hs * by if hole else 0) * (1 if inner else .6)
            else: d += jaw(idx, a) * (k * .95 + .42 * (1 - k))[:, None]; d[:, 1] += -loy * k * (1 if inner else .8) * (1 + .16 * x) + press * k * inner + thin * k * (1 - inner) + (-hd * mid_ + .6 * hs * by if hole else 0) * (1 if inner else .6)
            d[:, 1] += (1 - k) * (jaw(idx, a)[:, 1] * .45 if u else 0); d[:, 2] -= roll * (inner + (.35 if thin else 0) * (1 - inner)) * k; T.append((idx, d, 4 * lipk))
        if tongue is not None: T += [(G[k], jaw(G[k], a) + np.array(t, float), w) for k, t, w in (('tongue_tip', tongue[0], 2.2), ('tongue_middle', tongue[1], 1.8))]          # it lies in the jaw; what is given is where it goes from there
        else: T.append((tn, jaw(tn, a), 1.0))
        return solve(T + brow + eyes + [(G['left_ear'], 0, .3), (G['right_ear'], 0, .3)], lam)
    V = dict(AA=mouth(11.2, -.6, .2, 3.4, .5, tongue=([0, -.4, -1.0], [0, -.6, .5])), EH=mouth(7.2, 1.7, -.3, 3.0, .6, tongue=([0, -.8, 0], [0, .6, .5])), EE=mouth(2.4, 2.8, -1.0, 2.2, 1.1, tongue=([0, -.5, 0], [0, 1.6, 1.5]), pt=.8), OH=mouth(8.4, -6.8, 4.8, 3.4, -2.2, tongue=([0, -.2, -2.0], [0, -.5, -.5]), pt=.62, hole=(.55, .6, .8, 2.4)), OO=mouth(2.8, -8.6, 7.4, .3, -3.2, pt=.5, lam=.3, hole=(.42, 2.7, .2, 3.2)), MB=mouth(.8, .2, -.6, -.7, 0, press=2.0, roll=1.9, pt=.5, thin=4.2), FV=mouth(1.8, .6, -.4, 1.5, -4.1, roll=3.0, pt=.6, thin=4.4, thinu=0), OM=mouth(.6, -8.2, 6.4, -.5, 0, press=1.7, roll=.7, pt=.5, lam=.3, thin=1.6), SS=mouth(1.2, .5, -.3, 1.1, 1.0, tongue=([0, 1.5, -.5], [0, 1.0, 0]), pt=.8), SH=mouth(2.6, -5.2, 5.2, 1.3, 1.5, pt=.6, hole=(.6, .2, .3, 1.2)), TH=mouth(3.6, .6, .2, 1.2, 1.0, tongue=([0, 5.0, 3.5], [0, 2.5, 2.0]), pt=.8), RR=mouth(3.0, -4.6, 3.8, 1.2, -1.0, pt=.65, hole=(.55, .3, .6, 1.8)), press=mouth(-.2, .8, -.9, -.4, -.4, press=2.2, roll=2.2, pt=.5, thin=3.8), UL=mouth(0, 0, .3, 3.0, 0, pt=.55))
    # for the open sounds the tongue lies low in the jaw but stays a thick, rounded body: a hump just behind the lower teeth, higher in the middle than at its sides
    tx, ty, tz = P[tn].T; top = np.clip((ty - 224) / 14, .25, 1); back = np.clip((tz - 44) / 22, 0, 1); hump = np.exp(-((tz - 91) / 15) ** 2) * np.clip(1 - (tx / 21) ** 2, 0, 1); tip = np.clip((tz - 76) / 36, 0, 1); tip = tip * tip * (3 - 2 * tip)
    for k, (low_, hu) in dict(AA=(6.6, 6.0), EH=(4.6, 4.6), OH=(7.4, 5.6), OO=(2.0, 1.6), EE=(.4, 1.4), FV=(2.0, 1.0), SH=(0, 1.4), RR=(1.0, 3.0)).items():
        m = np.zeros_like(P); m[tn, 1] = -low_ * top * back + hu * hump; m[tn, 0] = .012 * low_ * tx * back; more[k] = m
    # the tip goes up behind the upper teeth (T, D, N, L), the back of the tongue up to the palate (K, G, NG), and TL lays it low and flat in the jaw: how high it lies is set for every sound, whatever moves the jaw
    # when the tip goes up its underside stands like a wall behind the lower teeth, from the floor of the mouth to the ridge: through the gap one sees pink, not a hole
    import mesh; under = np.clip(-mesh.normals(P, g.quads)[tn, 1] * 1.6, 0, 1); arch = 1 - .52 * np.clip((np.abs(tx) - 3) / 14, 0, 1) ** 1.6; arc = np.interp(np.abs(tx), [0, 4, 6, 8, 10, 12, 14, 16, 18], [115.6, 115.5, 114.9, 114.3, 112.3, 110.3, 108.5, 105.4, 98]); wall = under * np.clip(arc - tz, 0, 16) * np.clip((tz - 90) / 12, 0, 1) * np.clip(1.25 - (tx / 17) ** 2, 0, 1)          # its upper edge is an arch, not a shelf, and it follows the row of the lower teeth from behind (arc) and never goes through them
    # for th: first the front of the tongue flattens to a thin blade as high as the edge of the lower teeth (TF), then it slides forward over them until its tip lies between the two rows (TO); the floor of the mouth stays behind
    blade = np.clip((ty - 225.6) / 1.4, 0, 1); go = np.clip((tz - 84) / 28, 0, 1); go = go * go * (3 - 2 * go) * blade; flat = np.clip((tz - 98) / 10, 0, 1) * blade
    for k, f in dict(TO=np.stack([.10 * tx * go, 0 * tx, 8.5 * go], 1), TF=np.stack([0 * tx, .68 * np.clip(236.2 - ty, 0, 9) * flat, 0 * tx], 1), TT=np.stack([-.10 * tx * tip, 10.0 * tip * arch * (1 - .58 * under) - 1.5 * hump * (1 - tip), 1.2 * tip * (1 - under) + wall], 1), KK=np.stack([0 * tx, 7.0 * np.exp(-((tz - 68) / 15) ** 2), -1.5 * tip], 1), TL=np.stack([.05 * tx * tip, -(1.6 + 3.8 * np.clip((tz - 58) / 26, 0, 1)) * top + .9 * np.clip((np.abs(tx) - 9) / 9, 0, 1) * tip, -1.6 * tip], 1)).items(): out[k] = np.zeros(383); m = np.zeros_like(P); m[tn] = f; more[k] = m
    # the cheek goes with the sound: hollow when the jaw drops, full when the corners go out; and the skin the moustache hangs over swings with the corner
    ax, sg, y = np.abs(P[:, 0]), np.sign(P[:, 0]), P[:, 1]; hold = np.zeros(len(P)); [hold.__setitem__(slice(None), np.maximum(hold, g.groups[n] > .5)) for n in ('upper_teeth', 'lower_teeth', 'tongue', 'teeth', 'gums') if n in g.groups]; fr = np.clip((P[:, 2] - 20) / 35, 0, 1); fr = fr * fr * (3 - 2 * fr) * (1 - hold); at = lambda x0, y0, rx, ry: np.exp(-((ax - x0) / rx) ** 2 - ((y - y0) / ry) ** 2) * fr
    hollow, end, full_ = at(49, 238, 14, 21), at(35, 224, 13, 14), at(43, 259, 13, 11)
    for k, (h_, ex, ey, f_) in dict(AA=(6.4, -2.4, -1.8, 0), EH=(4.6, -.3, -.8, .9), OH=(4.2, -3.2, -1.2, 0), EE=(-1.2, 1.3, 1.5, 2.9), OO=(2.4, -2.4, -.6, 0), OM=(1.6, -2.4, -.5, .3), SS=(-.4, .9, .6, 1.3), RR=(2.4, -2.4, -.2, 0), SH=(2.4, -2.8, -.2, 0), FV=(-.6, -.2, -1.4, .8), MB=(-1.6, .3, -.3, .5)).items():
        m = more.get(k, np.zeros_like(P)); m = m + np.stack([sg * (ex * end - h_ * hollow), ey * end + .7 * f_ * full_, -.40 * h_ * hollow + f_ * full_], 1); more[k] = m
    # the chin muscle: its pad goes up and forward under a pressed or bitten lip, the furrow above it deepens (it dimples too: page/glsl.js)
    g_ = lambda x0, y0, rx, ry: np.exp(-((P[:, 0] - x0) / rx) ** 2 - ((y - y0) / ry) ** 2) * fr * (P[:, 2] > 60); pad, two, fur = g_(0, 201, 17, 12), g_(-8, 200, 7, 8) + g_(8, 200, 7, 8), g_(0, 218, 19, 5.5)
    m = np.zeros_like(P); m[:, 1] = 3.4 * pad + 1.1 * g_(0, 214, 21, 9) + .35 * g_(0, 228, 20, 6); m[:, 2] = .9 * pad + .7 * two - 1.1 * fur; m[:, 0] = -.05 * P[:, 0] * pad; out['CH'] = np.zeros(383); more['CH'] = m
    # the wings of the nose open for a deep breath
    wing = np.exp(-((np.abs(P[:, 0]) - 18) / 6.5) ** 2 - ((y - 262) / 7.5) ** 2 - ((P[:, 2] - 129) / 9) ** 2) * (1 - hold); out['NO'] = np.zeros(383); more['NO'] = np.stack([np.sign(P[:, 0]) * 1.5 * wing, .7 * wing, .3 * wing], 1)
    # no mouth is even. SK: the lower lip and the jaw slide sideways, 1 mm in the middle of the lip; CR: one corner goes 1 mm lower and further out than the other
    sx = np.clip(P[:, 0] / cx, -1, 1); mk = np.maximum(1 - np.abs(sx) ** 2.4, 0); shift = lambda idx, a, b: np.stack([a * mk[idx] + b * (1 - mk[idx]), 0 * mk[idx], 0 * mk[idx]], 1); fl = G['full_lips']; near_ = lambda s_: fl[P[fl, 0] * s_ > .80 * cx]
    out['SK'] = solve([(il, shift(il, 1.0, .40), 5), (ol, shift(ol, 1.0, .40), 5), (iu, shift(iu, .16, .40), 5), (ou_, shift(ou_, .12, .40), 4), (chin, [.72, 0, 0], 2.6), (lo, [.50, 0, 0], 5), (up, 0, 5), (tn, [.50, 0, 0], 1.5)] + brow + eyes, .12)
    out['CR'] = solve([(near_(1), [.55, -.50, -.10], 5), (near_(-1), [.55, .50, .10], 5), (fl[np.abs(P[fl, 0]) < .3 * cx], 0, 4), (chin, 0, 2), (lo, 0, 5), (up, 0, 5), (tn, 0, 2)] + brow + eyes, .12)
    # squinting and blinking leave the forehead alone: its folds may not come and go with the lids
    up = P[:, 1]; k_ = np.clip((up - 315) / 10, 0, 1); k_ = (k_ * k_ * (3 - 2 * k_) * (P[:, 2] > 20))[:, None]
    for n in ('squintL', 'squintR', 'blinkL', 'blinkR'): m = more.get(n, np.zeros_like(P)); more[n] = m - (np.tensordot(out[n], B, 1) + m) * k_
    out.update(V); names = list(out); E = np.stack([out[n] for n in names]); D = np.einsum('mk,kva->mva', E, B); [D.__setitem__(names.index(k), D[names.index(k)] + v) for k, v in more.items()]; cs = cords(g, full); names += list(cs); D = np.concatenate([D, np.stack(list(cs.values()))]); log('largest shift mm', {n: float(np.round(np.linalg.norm(D[i], axis=1).max(), 1)) for i, n in enumerate(names)}); return names, E, D / 1000, bare, rim
def cords(g, P):
    """from the bone behind the ear slantwise to the pit of the throat: the muscle that turns the head, steep in front, with the hollow before it"""
    import form, mesh; from scipy.spatial import cKDTree
    ids = np.where(g.groups['skin'] > 0)[0]; re = np.full(g.V, -1); re[ids] = np.arange(len(ids)); q = re[g.quads[(g.groups['skin'] > 0)[g.quads].all(1)]]; N = np.zeros_like(P); N[ids] = mesh.normals(P[ids], q); out = {}; ear = np.maximum(g.groups['left_ear'], g.groups['right_ear'])
    dn, nn = cKDTree(P[ids]).query(P[ids], k=24); ww = np.exp(-(dn / 3.2) ** 2); ww /= ww.sum(1, keepdims=True); p = P[ids]; a = np.arctan2(p[:, 0], p[:, 2] - 5); f = lambda x, m, b: np.exp(-((x - m) / b) ** 2)
    for s, n in ((1, 'cordL'), (-1, 'cordR')):
        k = [ids[((57 * (a - s * np.radians(w))) ** 2 + (p[:, 1] - y) ** 2 + 1e4 * (N[ids, 0] * s < 0) + 1e4 * (ear[ids] > .2)).argmin()] for w, y in ((100, 237), (84, 222), (68, 205), (54, 188), (41, 172), (29, 157), (19, 144))]
        c = form.way(P[k]); c = np.stack([np.interp(np.linspace(0, len(c) - 1, len(c) * 8), np.arange(len(c)), c[:, i]) for i in range(3)], 1); d2 = ((P[:, None] - c[None]) ** 2).sum(2); j = d2.argmin(1); d = np.sqrt(d2.min(1)); t = np.gradient(c, axis=0)[j]; t /= np.linalg.norm(t, axis=1, keepdims=True)
        dd = d * np.sign(((P - c[j]) * np.cross(N, t)).sum(1) * s); u = j / len(c); w = np.interp(u, [0, .30, .62, .8, 1], [0, .08, 1, 1, .7]) * (g.groups['skin'] > 0) * (1 - np.clip(ear * 2, 0, 1)); b = np.interp(u, [.12, .32], [.25, 1])
        sb, sf = np.interp(u, [0, .30, .62], [12, 8, 3.9]), np.interp(u, [0, .30, .62], [14, 10, 6.2])          # flat below the ear, a cord only towards the throat
        o = N * ((6.2 * np.where(dd < 0, f(dd, 0, sb), f(dd, 0, sf)) - b * (4.4 * f(dd, -10.5, 5.5) + 2.0 * f(dd, 15, 7))) * w)[:, None]; o_ = o[ids]
        for _ in range(3): o_ = (o_[nn] * ww[..., None]).sum(1)          # laid smoothly over the skin: the outline of the neck may not ripple
        out[n] = 0 * o; out[n][ids] = o_ * 1.5
    return out
def learned(g, names, E, D, log=print):
    """ten more movements, found in films of men talking (exp/lips-1/films): they come as sets of the same 383 numbers; tongue and cheeks go along as they do with his own mouth shapes"""
    f = os.path.join(man.WORK, 'learned.npz')
    if not os.path.exists(f): return names, E, D
    g_P = man.load().bind(man.identity(g)) * 1000; L = np.load(f)['L'].astype(np.float64); B = g.expression_basis.astype(np.float64); sh = [names.index(n) for n in ('AA', 'EH', 'EE', 'OH', 'OO', 'SS', 'SH', 'RR', 'MB', 'FV')]; see = np.unique(np.concatenate([np.where(g.groups[n] > .5)[0] for n in ('full_lips', 'chin_region', 'lower_teeth')])); b = B[:, see].reshape(383, -1) * 1000; X, Y = E[sh] @ b, L @ b; k = np.linalg.solve(X @ X.T + .02 * np.trace(X @ X.T) / len(sh) * np.eye(len(sh)), X @ Y.T).T
    more = D[sh] - np.einsum('mk,kva->mva', E[sh], B) * (np.abs(D).max() > .5 and 1000 or 1); scale = 1000 if np.abs(D).max() > .5 else 1; N = np.einsum('mk,kva->mva', L, B) * scale + np.einsum('ks,sva->kva', k, more); c = np.exp(-(g_P[:, 0] / 34) ** 2 - ((g_P[:, 1] - 200) / 22) ** 2) * np.clip((g_P[:, 2] - 40) / 30, 0, 1); N = N * (1 - .25 * c)[None, :, None]; log('learned movements', len(L), 'largest shift', np.linalg.norm(N, axis=2).max(1).round(4)); return names + ['L%d' % i for i in range(len(L))], np.concatenate([E, L]), np.concatenate([D, N])
def settle(g, names, D, log=print):
    """What the filmed men showed about the rest of the face while the mouth moves: the wings of the nose and the cheeks beside it go with the UPPER lip (a third to a half of its way), hardly with the jaw; without this they hop at every M, B, F and V.
    And the learned movements know the skin only: the bone under the chin goes further than the skin that slides over it, so the lower teeth ride down with the lip instead of being bared"""
    P = man.load().bind(man.identity(g)) * 1000; G = {k: np.where(v > .5)[0] for k, v in g.groups.items()}; D = D * 1000; x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; st = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); inside = np.zeros(len(P), bool)
    for n in ('upper_teeth', 'lower_teeth', 'tongue', 'teeth', 'gums'): inside |= g.groups[n] > .5 if n in g.groups else False
    front = st(10, 45, z) * ~inside * (1 - st(292, 304, y)); nose = st(243, 254, y) * (1 - st(25, 33, x)) * front; cheek = st(230, 253, y) * st(20, 32, x) * front; m = np.maximum(nose, cheek); c = (.60 - .46 * st(252, 263, y)) * (1 - st(20, 30, x)) + .30 * st(20, 30, x); lip = G['outer_upper_lip'][np.abs(P[G['outer_upper_lip'], 0]) < 9]; lo, tn = G['lower_teeth'], G['tongue']; ch = G['chin_region'][np.abs(P[G['chin_region'], 0]) < 10]; tmj = np.array([0, P[G['left_ear'], 1].mean() - 6, P[G['ear_front'], 2].mean() + 8])
    def jaw(a): q = P[lo] - tmj; t = np.radians(a); return np.stack([0 * q[:, 0], q[:, 1] * (np.cos(t) - 1) - q[:, 2] * np.sin(t), q[:, 1] * np.sin(t) + q[:, 2] * (np.cos(t) - 1) + .05 * a], 1)
    for n in ('AA', 'EH', 'EE', 'OH', 'OO', 'SS', 'SH', 'TH', 'RR', 'FV', 'MB', 'OM', 'UL', 'press') + tuple(n for n in names if n[0] == 'L' and n[1:].isdigit()):
        d = D[names.index(n)]; up = d[lip, 1].mean(); d[:, 1] = d[:, 1] * (1 - m) + m * (.14 * d[:, 1] + c * up); d[:, 0] *= 1 - .75 * nose - .25 * cheek; d[:, 2] *= 1 - .75 * nose - .30 * cheek
        if n[0] == 'L': was = d[lo].mean(0); one = jaw(1.)[:, 1].mean(); d[lo] = jaw(1.42 * d[ch, 1].mean() / one); d[tn] += d[lo].mean(0) - was; log(n, 'chin', d[ch, 1].mean().round(2), 'teeth', was[1].round(2), '->', d[lo, 1].mean().round(2), 'lower lip', d[G['inner_lower_lip'], 1].min().round(2), d[G['inner_lower_lip'], 1].max().round(2))
    return D / 1000
if __name__ == '__main__':
    g = man.load(); I = man.identity(g); names, E, D, bare, rim = build(g, I); names, E, D = learned(g, names, E, D); D = settle(g, names, D); np.savez_compressed(os.path.join(man.WORK, 'moves.npz'), names=names, E=E, D=D.astype(np.float32), bare=bare.astype(np.float32), rim=rim.astype(np.float32))
