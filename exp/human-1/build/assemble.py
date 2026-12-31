"""Puts him together and writes what the page reads. usage: assemble.py [sheet size] [what to redo: all | look]"""
import sys, os, time, numpy as np, cv2, json
import man, mesh, skin, body, bake, env, eyes, pack
R = int(sys.argv[1]) if len(sys.argv) > 1 else 2048; T0 = time.time(); log = lambda *a: print(f'{time.time() - T0:7.1f}', *a, flush=True)
OUT = os.environ.get('HUMAN_OUT', os.path.join(man.ROOT, 'dist')); os.makedirs(OUT, exist_ok=True)
g = man.load(); I = man.identity(g); sk = man.Skin(g); full = g.bind(I); v = full[sk.ids]; J = g.joints(I)

def webp(name, im, q, alpha=False):
    from PIL import Image
    a = np.clip(im * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(a[::1]).save(os.path.join(OUT, name), quality=q, method=5, exact=True); return name

def at(im, uv):
    """read the sheet at given places"""
    R = im.shape[0]; x = np.clip(uv[:, 0] * R - .5, 0, R - 1.001); y = np.clip((1 - uv[:, 1]) * R - .5, 0, R - 1.001); i, j = x.astype(int), y.astype(int); a, b = x - i, y - j
    if im.ndim == 3: a, b = a[:, None], b[:, None]
    return (im[j, i] * (1 - a) + im[j, i + 1] * a) * (1 - b) + (im[j + 1, i] * (1 - a) + im[j + 1, i + 1] * a) * b

def ball_fit():
    """the eyeball: middle, radius, and the dome over the iris"""
    out = []
    for n, j in (('left_eye', 2), ('right_eye', 3)):
        i = (g.groups[n] > 0) & (g.groups['eyeball_exterior'] > 0); p = full[i]; back = p[p[:, 2] < J[j][2] + .008]
        A = np.c_[2 * back, np.ones(len(back))]; c = np.linalg.lstsq(A, (back ** 2).sum(1), rcond=None)[0]; r = np.sqrt(c[3] + (c[:3] ** 2).sum()); out.append((c[:3], r))
    return out

def caruncles(g, full, MD):
    """the small pink knob in the inner corner of each eye, joined on to the parts inside the mouth, which use the same wet pink"""
    n, k = 9, 12; T, F = np.meshgrid(np.linspace(0, np.pi, n), np.arange(k) / k * 2 * np.pi, indexing='ij'); d = np.stack([np.sin(T) * np.cos(F), np.cos(T), np.sin(T) * np.sin(F)], -1).reshape(-1, 3); new = []; q = []; uvs = []; V0 = len(full); add = 0
    for (c, r) in ball_fit():
        sx = np.sign(c[0]); o = np.array([-sx * 10.9e-3, -3.4e-3, 0]); o[2] = np.sqrt(r * r - (o[:2] ** 2).sum()) - .25e-3; rad = np.array([2.7, 1.45, 1.5]) * 1e-3; P = c + o + d * rad * (1 + .10 * np.sin(d[:, :1] * 5 + 1.3) * np.cos(d[:, 1:2] * 7)); i = V0 + add + np.arange(n * k).reshape(n, k); a, b = i[:-1], i[1:]
        q.append(np.stack([a, b, np.roll(b, -1, 1), np.roll(a, -1, 1)], -1).reshape(-1, 4)); u = np.stack([F / 40 + .02, T / 40 + .02], -1); uu = np.concatenate([u, u[:, :1]], 1); uvs.append(np.stack([uu[:-1, :-1], uu[1:, :-1], uu[1:, 1:], uu[:-1, 1:]], 2).reshape(-1, 4, 2)); new.append(P); add += n * k
    g.quads = np.concatenate([g.quads] + q); g.quad_uvs = np.concatenate([g.quad_uvs] + uvs); g.V = V0 + add; g.groups = {a: np.concatenate([b, np.zeros(add, b.dtype)]) for a, b in g.groups.items()}; c = np.zeros(g.V); c[V0:] = 1; g.groups['caruncle'] = c; g.groups['tongue'] = np.maximum(g.groups['tongue'], c)
    return np.concatenate([full] + new), np.concatenate([MD, np.zeros((len(MD), add, 3))], 1)

def backing(g, full, MD):
    """a narrow wall inside each row of teeth, so that the gaps between them are dark ivory and not the black of the throat"""
    V0 = len(full); new, q, uvs, mv = [], [], [], []; crown = g.groups['teeth'] > .5
    for n, up in (('upper_teeth', 1), ('lower_teeth', -1)):
        i = np.where(crown & (g.groups[n] > .5))[0]; P = full[i]; zc = P[:, 2].max() - .040; th = np.arctan2(P[:, 0], P[:, 2] - zc); r = np.hypot(P[:, 0], P[:, 2] - zc); T = np.radians(np.linspace(-78, 78, 53)); rows = []
        for t in T: k = np.abs(th - t) < np.radians(5); k = k if k.sum() > 6 else np.argsort(np.abs(th - t))[:12]; rr = np.percentile(r[k], [15, 85]); y = P[k, 1] * up; rows.append((rr.mean() - .0002, np.percentile(y, 97) * up, (np.percentile(y, 4) + .0014) * up))
        a = np.array(rows); a = np.stack([np.convolve(np.pad(a[:, c], 3, mode='edge'), np.ones(7) / 7, 'valid') for c in range(3)], 1); S = np.stack([np.sin(T) * a[:, 0], 0 * T, zc + np.cos(T) * a[:, 0]], 1); Q = np.concatenate([S + np.outer(a[:, 1], [0, 1, 0]), S + np.outer(a[:, 2], [0, 1, 0])]); b = V0 + sum(map(len, new)); m = len(T); j = np.arange(m - 1); f = np.stack([b + j, b + m + j, b + m + j + 1, b + j + 1], 1); f = f if up > 0 else f[:, ::-1]
        near = i[((Q[:, None] - P[None]) ** 2).sum(2).argmin(1)]; new.append(Q); q.append(f); u = np.stack([np.r_[T, T] / 40 + .10, np.repeat([.02, .04], m)], 1); uvs.append(u[f - b]); mv.append(MD[:, near])
    add = sum(map(len, new)); g.quads = np.concatenate([g.quads] + q); g.quad_uvs = np.concatenate([g.quad_uvs] + uvs); g.V = V0 + add; g.groups = {a: np.concatenate([b, np.zeros(add, b.dtype)]) for a, b in g.groups.items()}; c = np.zeros(g.V); c[V0:] = 1; g.groups['backing'] = c; g.groups['tongue'] = np.maximum(g.groups['tongue'], c)
    return np.concatenate([full] + new), np.concatenate([MD] + mv, 1)

if __name__ == '__main__':
    s = skin.Sheet(g, sk, v, R); log('sheet', s.md, 'mm a pixel'); o = skin.relief(s, log=log); Z = skin.hair_zones(s); col, mat = skin.colour(s, o, Z, log=log)
    H = o['big'] + o['wr'] + o['fine']; sl = skin.slopes(s, H); SL = 1.6; enc = np.sign(sl) * np.sqrt(np.clip(np.abs(sl) / SL, 0, 1))
    files = {'skin-relief': webp('skin-relief.webp', mesh.fill(np.dstack([enc * .5 + .5, np.full((R, R), .5)]), s.m), 92), 'skin-colour': webp('skin-colour.webp', mesh.fill(skin.srgb(col), s.m), 90)}
    # shine travels with an alpha channel kept lossless
    from PIL import Image
    mm = np.clip(mesh.fill(mat, s.m) * 255 + .5, 0, 255).astype(np.uint8); mm[..., 3] = np.maximum(mm[..., 3], 1); Image.fromarray(mm).save(os.path.join(OUT, 'skin-shine.webp'), quality=84, alpha_quality=80, method=5, exact=True); files['skin-shine'] = 'skin-shine.webp'
    files['iris'] = webp('iris.webp', eyes.iris(), 93); files['white'] = webp('white.webp', eyes.white(), 90); log('sheets written')
    np.savez(os.path.join(man.WORK, 'zones.npz'), H=H.astype(np.float32), **{k: a.astype(np.float32) for k, a in Z.items()}, lids=o['lids'], lips=o['lips'], ears=o['ears'], mm=s.md)
    # mesh
    P1 = sk.L1 @ v; N1 = mesh.normals(P1, sk.q1); vid, uvv, qs = body.split(sk.q1, sk.uv1, sk.n1); nv = len(vid)
    low = skin.coarse(s, mesh.fill(o['big'] + o['wr'], s.m).astype(np.float32)); disp = at(low, uvv) / 1000
    first = np.full(sk.n1, -1); first[vid[::-1]] = np.arange(nv)[::-1]; disp = disp[first][vid]                        # both sides of the seam move alike
    nb, A, B, T = body.neighbours(sk.q1, vid, sk.n1, P1, N1, uvv, qs); log('neighbours', nv)
    # teeth, gums, tongue: extra points at the end of the same lists
    mv = np.load(os.path.join(man.WORK, 'moves.npz')); names = [str(n) for n in mv['names']]; MD = mv['D'].astype(np.float64); import teeth; full, tone = teeth.make(g, full, log=log); full, MD = caruncles(g, full, MD); full, MD = backing(g, full, MD); inside = (g.groups['upper_teeth'] > .5) | (g.groups['lower_teeth'] > .5) | (g.groups['tongue'] > .5); pid = np.where(inside)[0]; re = np.full(g.V, -1); re[pid] = np.arange(len(pid)); on = inside[g.quads].all(1); pq = re[g.quads[on]]; pv, puv, pqs = body.split(pq, g.quad_uvs[on].astype(np.float64), len(pid)); PP = full[pid]; pnb, pA, pB, _ = body.neighbours(pq, pv, len(pid), PP, mesh.normals(PP, pq), puv, pqs); mats = np.where(g.groups['backing'] > .5, 5, np.where(g.groups['caruncle'] > .5, 4, np.where(g.groups['teeth'] > .5, 1, np.where(g.groups['tongue'] > .5, 3, 2))))[pid][pv]; log('inside the mouth', len(pv), 'points', 2 * len(pqs), 'triangles')
    b = pack.Box(); PD = P1[vid] + N1[vid] * disp[:, None]; jp = os.path.join(man.WORK, 'jumper.npz'); jm = np.load(jp) if os.path.exists(jp) else None
    if jm is not None: import shell; hid = ((np.hypot(PD[:, 0], PD[:, 2] + .02) > .15) | (shell.NECK(PD) < -.012)) & (PD[:, 1] < .165); qs = qs[~hid[qs].all(1)]              # what the wool covers is not drawn
    tri = np.concatenate([qs[:, [0, 1, 2]], qs[:, [0, 2, 3]]])
    balls = ball_fit(); r = np.mean([x[1] for x in balls]); lim = np.arcsin(5.95e-3 / r); rc = 7.9e-3; k = r * np.cos(lim) - np.sqrt(rc ** 2 - (r * np.sin(lim)) ** 2); log('eyeball radius mm', r * 1000, 'limbus deg', np.degrees(lim), 'dome', k * 1000)
    # eye patch: directions on a disc round straight ahead
    n = 64; a = np.linspace(-1, 1, n); X, Y = np.meshgrid(a, a); m = np.maximum(np.abs(X), np.abs(Y)); e = np.sqrt(X * X + Y * Y) + 1e-9; X, Y = X * m / e, Y * m / e; th = np.sqrt(X * X + Y * Y) * np.radians(78); ph = np.arctan2(Y, X); ed = np.stack([np.sin(th) * np.cos(ph), np.sin(th) * np.sin(ph), np.cos(th)], -1).reshape(-1, 3); q = np.arange(n * n).reshape(n, n); eq = np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4); et = np.concatenate([eq[:, [0, 1, 2]], eq[:, [0, 2, 3]]])
    NG = mesh.normals(P1 + N1 * disp[first][:, None], sk.q1)[vid]; parts = [(PD, tri)] + [(c + ed * rr, et) for c, rr in balls]; parts += [(jm['P'], jm['tri'])] if jm is not None else []; tr = bake.Tracer(parts); d, bn = bake.transfer(PD, NG, tr, n=320, own=np.arange(nv)); thin = bake.thickness(PD, NG, tr); log('light baked, open', d[:, 0].mean())
    # the folds under the chin open when he lifts his head: they may not keep the dark of the bent neck
    from scipy.spatial import cKDTree; y_, z_, x_ = PD[:, 1], PD[:, 2], np.abs(PD[:, 0]); s_ = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); w_ = s_(.214, .200, y_) * s_(.135, .150, y_) * s_(-.01, .02, z_) * s_(.068, .045, x_); i_ = np.where(w_ > .01)[0]; k_ = i_[::5]; d[i_] += (.65 * w_[i_])[:, None] * (d[k_][cKDTree(PD[k_]).query(PD[i_], k=min(180, len(k_)))[1]].mean(1) - d[i_]); log('throat evened', len(i_))
    wet = (sk.L1 @ mv['rim'][sk.ids])[vid] > .12; from scipy.spatial import cKDTree; dry = np.where(~wet & (((sk.L1 @ sk.groups['near_eyelids']) > .3)[vid]))[0]; j = dry[cKDTree(PD[dry]).query(PD[wet])[1]]; d[wet] = np.maximum(d[wet] * 0, .85 * d[j]); bn[wet] = np.maximum(bn[wet], bn[j]); log('inner edges of the lids', wet.sum())
    kh = names.index('EH'); om = MD[kh][sk.ids]; PO = sk.L1 @ (v + om); NO = mesh.normals(PO, sk.q1); io = PP + MD[kh][pid]; ptri = np.concatenate([pqs[:, [0, 1, 2]], pqs[:, [0, 2, 3]]]); mo = bake.Tracer([(PO[vid], tri), (io[pv], ptri)]); pt, pbn = bake.transfer(io[pv], mesh.normals(io, pq)[pv], mo, n=256, own=np.arange(nv, nv + len(pv))); d = np.concatenate([d, pt]); bn = np.concatenate([bn, pbn]); thin = np.concatenate([thin, np.zeros(len(pv))]); log('mouth light, open', pt[:, 0].max())
    only = bake.Tracer([(PD, tri)]); ep = [bake.transfer(c + ed * rr, ed, only, n=512, own=None, bounce=0)[0] for c, rr in balls]
    b.add('rest', np.concatenate([P1[vid], PP[pv]]), 'f32'); b.add('headw', np.concatenate([(sk.L1 @ g.skinning_weights[1:, sk.ids].sum(0))[vid], np.ones(len(pv))]), 'q8'); b.add('disp', np.concatenate([disp, np.zeros(len(pv))]), 's16'); lid = np.clip(sk.L1 @ np.clip(sk.groups['eyelid_shrinkwrap'] + 0 * sk.groups['full_eyelids'], 0, 1), 0, 1); lid = ((sk.L1 @ sk.groups['near_eyelids']) > .3)[vid].astype(np.float32); lid += lid * wet; b.add('lid', np.concatenate([lid, 0 * pv]), 'u8'); b.add('bare', np.concatenate([np.clip(sk.L1 @ mv['bare'][sk.ids], 0, 1)[vid], np.concatenate([tone, np.ones(len(full) - len(tone))])[pid][pv]]), 'q8'); b.add('kind', np.concatenate([0 * vid, mats]), 'u8')
    b.add('nb', np.concatenate([nb, pnb + nv]), 'u16'); b.add('na', np.concatenate([A, pA]), 'f32'); b.add('nbw', np.concatenate([B, pB]), 'f32'); b.add('uv', np.round(np.concatenate([uvv, puv]) * 65535), 'u16'); b.add('idm', ptri + nv, 'u16')
    # movements: at the coarse points; a fine point is the middle of one, two or four of them
    he = np.stack([sk.q0, np.roll(sk.q0, -1, 1)], -1).reshape(-1, 2); key = np.sort(he, 1); uk = np.unique(key[:, 0].astype(np.int64) * sk.n0 + key[:, 1]); par = [(i,) for i in range(sk.n0)] + [(int(a), int(c)) for a, c in zip(uk // sk.n0, uk % sk.n0)] + [tuple(f) for f in sk.q0.tolist()]; assert len(par) == sk.n1
    rows = [par[i] for i in vid.tolist()] + [(sk.n0 + int(i),) for i in pv]; b.add('subp', np.r_[0, np.cumsum([len(r) for r in rows])], 'u32'); b.add('subi', np.concatenate([np.array(r) for r in rows]), 'u16'); limM = mesh.limit(sk.q0, sk.n0); mo = np.concatenate([np.stack([limM @ m[sk.ids] for m in MD]), MD[:, pid]], 1); b.add('morph', mo, 's16')
    chk = np.stack([mo[names.index('AA')][list(r)].mean(0) for r in rows[:nv:37]]) - (sk.L1 @ MD[names.index('AA')][sk.ids])[vid][::37]; log('movement on fine points off by at most mm', np.abs(chk).max() * 1000)
    b.add('prt', np.concatenate([d, bn], 1), 's16'); b.add('thin', thin, 'q8'); b.add('idx', tri, 'u32')
    b.add('eyed', ed, 'f32'); b.add('eyei', et, 'u16'); [b.add(f'eyeprt{i}', x, 's16') for i, x in enumerate(ep)]
    # what each movement does to the mouth: the gap between the lips and their width (mm), and how the moustache's middle and two ends are carried (m)
    iu, il = np.where(g.groups['inner_upper_lip'] > .5)[0], np.where(g.groups['inner_lower_lip'] > .5)[0]; F = full; c_ = [iu[F[iu, 0].argmin()], iu[F[iu, 0].argmax()]]; mu, ml = iu[np.abs(F[iu, 0]) < .008], il[np.abs(F[il, 0]) < .008]; sn = np.where(g.groups['skin'] > .5)[0]; an = [sn[np.argsort(np.linalg.norm(F[sn] - np.array(a), axis=1))[:12]] for a in ((-.031, .226, .108), (0, .243, .126), (.031, .226, .108))]
    tn = np.where(g.groups['tongue'] > .5)[0]; tn = tn[tn < mv['D'].shape[1]]; tg = tn[np.argsort(-F[tn, 2])[:20]]; lt_ = np.where(g.groups['lower_teeth'] > .5)[0]; el = lt_[(F[lt_, 1] > F[lt_, 1].max() - .0012) & (np.abs(F[lt_, 0]) < .014)]; tf = tn[(np.abs(F[tn, 0]) < .007) & (F[tn, 2] > F[tn, 2].max() - .026) & (F[tn, 2] < F[tn, 2].max() - .003)]; tu = tf[F[tf, 1] > np.median(F[tf, 1])]          # how high the front of the tongue stands over the edge of the lower teeth
    ut_ = np.where(g.groups['upper_teeth'] > .5)[0]; ut_ = ut_[np.abs(F[ut_, 0]) < .009]; ed = ut_[F[ut_, 1] < F[ut_, 1].min() + .001]; lr_ = np.unique(np.concatenate([np.where(g.groups[k] > .5)[0] for k in ('inner_lower_lip', 'lower_lip_region')])); lr_ = lr_[(np.abs(F[lr_, 0]) < .009) & (F[lr_, 2] > .112)]; lr_ = lr_[F[lr_, 1] > F[lr_, 1].max() - .001]          # the top of the lower lip against the edge of the upper teeth
    mouth = dict(gap0=float((F[mu, 1].mean() - F[ml, 1].mean()) * 1000), width0=float((F[c_[1], 0] - F[c_[0], 0]) * 1000), gap=((MD[:, mu, 1].mean(1) - MD[:, ml, 1].mean(1)) * 1000).round(3).tolist(), width=((MD[:, c_[1], 0] - MD[:, c_[0], 0]) * 1000).round(3).tolist(), tip=(MD[:, tg, 1].mean(1) * 1000).round(3).tolist(), over0=float((F[tu, 1].mean() - F[el, 1].mean()) * 1000), teeth0=float((F[ed, 1].min() - F[el, 1].mean()) * 1000), jaw=(MD[:, el, 1].mean(1) * 1000).round(3).tolist(), over=((MD[:, tu, 1].mean(1) - MD[:, el, 1].mean(1)) * 1000).round(3).tolist(), bite0=float((F[lr_, 1].mean() - F[ed, 1].min()) * 1000), bite=((MD[:, lr_, 1].mean(1) - MD[:, ed, 1].mean(1)) * 1000).round(3).tolist(), swing=np.stack([MD[:, a].mean(1) for a in an], 1).round(6).tolist())
    b.meta = dict(mouth=mouth, nv=nv + len(pv), nskin=nv, nc=sk.n0 + len(pid), morphs=names, files=files, slope=SL, mm=s.md * R / 1024, eye=dict(ball=[r, k, rc, float(lim)], iris=[5.9e-3, .34, 0, float(r * np.cos(lim) - .0004)], centres=[c.tolist() for c, _ in balls]), triangles=len(tri) + 2 * len(et) + len(ptri), head=J[1].tolist())
    log('box', b.save(os.path.join(OUT, 'man.bin')) / 1e6, 'MB', b.meta['triangles'], 'triangles')
