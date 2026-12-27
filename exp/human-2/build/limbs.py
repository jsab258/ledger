"""What shows of him besides the head: hands, a finger's breadth of jumper sleeve at the wrists, socks, and his boots. Moved by the bones alone.
usage: limbs.py ; writes dist/limbs.bin, dist/boot-*.webp"""
import numpy as np, os, sys
import moves, garment, trousers, cook, pack, body
from body import WORK, normals, qinv
from cook import BONES, DIST, unit
from scipy.spatial import cKDTree
from embreex import rtcore_scene as rts
from embreex.mesh_construction import TriangleMesh

def back(fr, th, v, W):
    """a posed skin taken back to the first shape by the bones that carry it"""
    Q, T = fr.bones(th[None]); M = cook.mats(Q, T)[0]; A = np.einsum('nk,kij->nij', W, M); return np.linalg.solve(A[..., :3], (v - A[..., 3])[..., None])[..., 0]
def open_sky(P, N, parts, n=96, far=1.2):
    sc = rts.EmbreeScene()
    for v, t in parts: TriangleMesh(sc, v.astype(np.float32), t.astype(np.int32))
    D = cook.cosdirs(n); s = np.where(N[:, 2] >= 0, 1., -1.); a = -1 / (s + N[:, 2]); b = N[:, 0] * N[:, 1] * a; t1 = np.stack([1 + s * N[:, 0] ** 2 * a, s * b, -s * N[:, 0]], 1); t2 = np.stack([b, s + N[:, 1] ** 2 * a, -N[:, 1]], 1); d = t1[:, None] * D[None, :, :1] + t2[:, None] * D[None, :, 1:2] + N[:, None] * D[None, :, 2:3]; o = np.broadcast_to((P + N * .0015)[:, None], d.shape); return 1 - (sc.run(o.reshape(-1, 3).astype(np.float32), d.reshape(-1, 3).astype(np.float32), dists=np.full(o.size // 3, far, np.float32)) >= 0).reshape(len(P), n).mean(1)
def cut(tri, keep):
    t = tri[keep]; u, inv = np.unique(t, return_inverse=True); return u, inv.reshape(-1, 3)

if __name__ == '__main__':
    F = moves.Fit(); B = F.B; fr = cook.Frame(F); W_ = garment.Wearer(F); M = np.load(os.path.join(WORK, 'moves.npz')); th = M['stand_th'][0].copy()
    # no two hands hang alike: the right one half closed, the left one looser, the little finger off by itself (bend at the three joints, spread, thumb)
    HOLD = {'r': dict(index=(.20, .56, .30, .05), middle=(.44, .66, .36, .01), ring=(.60, .74, .42, -.02), pinky=(.62, .80, .46, -.05), thumb=(-.34, .10, .02, -.06, .42, .46)), 'l': dict(index=(.27, .46, .26, .02), middle=(.38, .55, .31, .0), ring=(.50, .62, .36, -.01), pinky=(.55, .68, .40, -.03), thumb=(-.28, .06, .01, -.08, .34, .38))}
    for d, H in HOLD.items():
        for f, x in H.items():
            for k, y in zip(('0_ry', '0_rz', '1_ry', '1_rz', '2_rz', '3_rz') if f == 'thumb' else ('1_rz', '2_rz', '3_rz', '1_ry'), x): th[B.pn.index(f'{d}_{f}{k}')] = y
    v = B.pose(F.rest, th)[0]; N = normals(v, B.tri); out = []
    # hands: as he holds them, with colour from where joints, nails and veins are
    t_, q_ = F.R.fk(th[None]); J = t_[0] / 100
    for d in 'lr':
        w = J[B.J[f'{d}_wrist']]; e = J[B.J[f'{d}_lowarm']]; ax = unit(e - w); on = W_.arm > .5; side = (v[:, 0] > 0) == (d == 'l'); al = ((v - w) * ax).sum(1); keep = (on & side & (al < .035))[B.tri].all(1); u, t = cut(B.tri, keep); p, n = v[u], N[u]; al = al[u]
        tips = [k for k in B.J if k.startswith(d + '_') and any(k[2:].startswith(f) for f in ('thumb', 'index', 'middle', 'ring', 'pinky'))]; P = np.array([J[B.J[k]] for k in tips]); knuckle = np.zeros(len(u)); 
        for k, x in zip(tips, P):
            if k.endswith(('1', '2', '3')): knuckle = np.maximum(knuckle, np.exp(-(np.linalg.norm(p - x, axis=1) / .0125) ** 2))
        # the back of the hand looks away from the palm
        mid = J[B.J[f'{d}_middle1']]; ix, pk = J[B.J[f'{d}_index1']], J[B.J[f'{d}_pinky1']]; bk = unit(np.cross(mid - w, pk - ix)) * (1 if d == 'l' else -1); bk = bk * np.sign((bk * (N[u] * np.exp(-al[:, None] ** 2 / .002)).sum(0)).sum() * 0 + (bk[0] if d == 'l' else -bk[0]) + 1e-9); backness = np.clip((n * bk).sum(1), -1, 1)
        nail = np.zeros(len(u))
        for f in ('thumb', 'index', 'middle', 'ring', 'pinky'):
            ks = sorted([k for k in tips if k[2:].startswith(f)]); a, b = J[B.J[ks[-2]]], J[B.J[ks[-1]]]; dr = unit(b - a); g = p[(np.linalg.norm(p - b, axis=1) < .045)]; reach = ((g - b) @ dr).max(); s = (p - b) @ dr; r = p - b - s[:, None] * dr; up = bk if f != 'thumb' else unit(bk + .9 * unit(ix - pk)); upn = unit(up - dr * (up @ dr)); lat = np.cross(dr, upn); nail = np.maximum(nail, np.exp(-(((s - reach + .0085) / .0068) ** 4)) * np.exp(-((r @ lat) / .0062) ** 4) * ((n @ upn) > .35))
        out.append(dict(p=back(fr, th, p, fr.W[u]), n=None, t=t, W=fr.W[u], kind=np.full(len(u), 6), uv=np.stack([knuckle, nail], 1), extra=np.stack([backness * .5 + .5, np.clip((al + .06) / .10, 0, 1)], 1), posed=p, pn=n))
        # the jumper's cuff under the jacket sleeve: a ribbed band round the wrist
        a_ = np.linspace(0, 2 * np.pi, 41)[:-1]; e1 = unit(np.cross(ax, [0, 0, 1.])); e2 = np.cross(ax, e1); m = on & side & (al_ := ((v - w) * ax).sum(1)) .__gt__(-.02) if False else None; aa = ((v - w) * ax).sum(1); sk = on & side & (aa > -.03) & (aa < .19); rel = v[sk] - w - aa[sk][:, None] * ax; ang = np.arctan2(rel @ e2, rel @ e1); rad = np.linalg.norm(rel, axis=1); rows = np.r_[-.004, 0, .004, .014, .026, .040, .060, .085, .115, .15]; ps, us = [], []
        for y in rows:
            k = np.abs(aa[sk] - max(y, .004)) < .011; A = ang[k]; o = np.argsort(A); r = np.interp(a_, np.r_[A[o] - 2 * np.pi, A[o], A[o] + 2 * np.pi], np.tile(rad[k][o], 3)); f = np.exp(-np.minimum((a_[:, None] - a_[None]) % (2 * np.pi), (a_[None] - a_[:, None]) % (2 * np.pi)) ** 2 / .18); r = (f @ r) / f.sum(1); r = r + (np.interp(y, [.016, .045, .10], [.0062, .0022, .0012]) if y > 0 else .0035) + .0010 * np.sin(a_ * 3 + y * 60) * (y < .03); ps.append(w + y * ax + (np.cos(a_)[:, None] * e1 + np.sin(a_)[:, None] * e2) * r[:, None]); us.append(np.stack([a_ / (2 * np.pi) * .21, np.full(40, y)], 1))
        ps = np.concatenate(ps); us = np.concatenate(us); q = []
        for i in range(len(rows) - 1):
            for j in range(40): a, b, c, e_ = i * 40 + j, i * 40 + (j + 1) % 40, (i + 1) * 40 + (j + 1) % 40, (i + 1) * 40 + j; q += [(a, b, c), (a, c, e_)]
        q = np.array(q); pn = normals(ps, q); q = q if ((pn * (ps - w - ((ps - w) @ ax)[:, None] * ax)).sum(1) > 0).mean() > .5 else q[:, ::-1]; pn = normals(ps, q); _, k = cKDTree(v[on & side]).query(ps); Wc = fr.W[np.where(on & side)[0][k]]; out.append(dict(p=back(fr, th, ps, Wc), t=q, W=Wc, kind=np.full(len(ps), 4), uv=us, extra=np.tile([float(d == 'l'), 1.], (len(ps), 1)), posed=ps, pn=pn))
        # a sock, for when the trouser leg rides up: from inside the boot to half way up the shin
        w = J[B.J[f'{d}_foot']]; e = J[B.J[f'{d}_lowleg']]; ax = unit(e - w); a_ = np.linspace(0, 2 * np.pi, 25)[:-1]; e1 = unit(np.cross(ax, [0, 0, 1.])); e2 = np.cross(ax, e1); aa = ((v - w) * ax).sum(1); sk = (W_.leg > .3) & side & (aa > .02) & (aa < .30); rel = v[sk] - w - aa[sk][:, None] * ax; ang = np.arctan2(rel @ e2, rel @ e1); rad = np.linalg.norm(rel, axis=1); rows = np.r_[.045, .07, .095, .12, .14, .155, .165]; ps, us = [], []
        for y in rows:
            k = np.abs(aa[sk] - y) < .018; A = ang[k]; f = np.exp(-(np.abs((a_[:, None] - A[None] + np.pi) % (2 * np.pi) - np.pi)) ** 2 / .05) + 1e-9; r = (f @ rad[k]) / f.sum(1) + .0022 - .010 * np.clip((y - .13) / .035, 0, 1); ps.append(w + y * ax + (np.cos(a_)[:, None] * e1 + np.sin(a_)[:, None] * e2) * r[:, None]); us.append(np.stack([a_ / (2 * np.pi) * .31, np.full(24, y)], 1))
        ps = np.concatenate(ps); us = np.concatenate(us); q = np.array([t for i in range(len(rows) - 1) for j in range(24) for t in ((i * 24 + j, i * 24 + (j + 1) % 24, (i + 1) * 24 + (j + 1) % 24), (i * 24 + j, (i + 1) * 24 + (j + 1) % 24, (i + 1) * 24 + j))]); pn = normals(ps, q); q = q if ((pn * (ps - w - ((ps - w) @ ax)[:, None] * ax)).sum(1) > 0).mean() > .5 else q[:, ::-1]; pn = normals(ps, q); on_ = np.where((W_.leg > .3) & side)[0]; _, k = cKDTree(v[on_]).query(ps); Wc = fr.W[on_[k]]; out.append(dict(p=back(fr, th, ps, Wc), t=q, W=Wc, kind=np.full(len(ps), 4), uv=us, extra=np.zeros((len(ps), 2)), posed=ps, pn=pn))
    # the jumper's hem over the trousers, for when the jacket rides up
    a_ = np.linspace(0, 2 * np.pi, 49)[:-1]; ps, us = [], []; trunk = (W_.arm < .02); r0 = None
    for y in (.925, .940, .965, 1.00, 1.05, 1.11, 1.18):
        k = trunk & (np.abs(v[:, 1] - max(y, .965)) < .022); c = np.array([0, 0, (v[k, 2].min() + v[k, 2].max()) / 2]); A = np.arctan2(v[k, 0], v[k, 2] - c[2]); R = np.hypot(v[k, 0], v[k, 2] - c[2]); D = np.abs((a_[:, None] - A[None] + np.pi) % (2 * np.pi) - np.pi); r = np.array([R[d < .10].max() if (d < .10).any() else R[np.argmin(d)] for d in D]); q = np.exp(-(np.minimum((a_[:, None] - a_[None]) % (2 * np.pi), (a_[None] - a_[:, None]) % (2 * np.pi))) ** 2 / .05); r = (q @ r) / q.sum(1) + np.interp(y, [.925, .94, 1., 1.18], [.008, .011, .009, .004]) + .0018 * np.sin(a_ * 7 + y * 21); ps.append(np.stack([np.sin(a_) * r, np.full(48, y), c[2] + np.cos(a_) * r], 1)); us.append(np.stack([a_ * .16, np.full(48, y)], 1))
    ps = np.concatenate(ps); us = np.concatenate(us); q = np.array([t for i in range(6) for j in range(48) for t in ((i * 48 + j, i * 48 + (j + 1) % 48, (i + 1) * 48 + (j + 1) % 48), (i * 48 + j, (i + 1) * 48 + (j + 1) % 48, (i + 1) * 48 + j))]); pn = normals(ps, q); q = q if (pn * (ps * [1, 0, 1])).sum(1).mean() > 0 else q[:, ::-1]; pn = normals(ps, q); on_ = np.where(trunk)[0]; _, k = cKDTree(v[on_]).query(ps, k=8); Wc = fr.W[on_[k]].mean(1); out.append(dict(p=back(fr, th, ps, Wc), t=q, W=Wc, kind=np.full(len(ps), 4), uv=us, extra=np.tile([1., 0.], (len(ps), 1)), posed=ps, pn=pn))
    # boots
    b = np.load(os.path.join(WORK, 'boots.npz')); Wb = np.zeros((len(b['P']), len(BONES))); left = b['side'] > 0 if b['side'].min() < 0 else b['side'] == 0
    for k, nm in enumerate(('lowleg', 'foot', 'ball')):
        for m, d in ((left, 'l'), (~left, 'r')): Wb[m, BONES.index(f'{d}_{nm}')] = b['W'][m, k]
    for m in (left, ~left):
        k = m[b['T']].all(1); u, t = cut(b['T'], k); out.append(dict(p=b['P'][u], t=t, W=Wb[u], kind=np.full(len(u), 5), uv=b['UV'][u], extra=np.zeros((len(u), 2)), posed=b['P'][u], pn=b['N'][u], tg=b['TG'][u]))
    # one list ; open sky from what is near: the hand itself, the sleeve and trunk in several moments
    pos, nor, tan, uv, ex, kind, wi, ww, ao, tri = [], [], [], [], [], [], [], [], [], []; k = 0; clip = 'walk'; jk = os.path.join(WORK, f'jacket-{clip}.npz'); J_ = np.load(jk) if os.path.exists(jk) else None; gj = garment.Jacket(float(J_['net'])) if J_ is not None else None; tk = os.path.join(WORK, f'trousers-{clip}.npz'); L_ = np.load(tk) if os.path.exists(tk) else None; gt = trousers.Trousers(float(L_['net'])) if L_ is not None else None; JY = J_['Y'] if J_ is not None else None; LY = L_['Y'] if L_ is not None else None
    for i, o in enumerate(out):
        n = normals(o['p'], o['t']) if o['kind'][0] != 5 else o['pn']; w4, i4 = None, None; i4, w4 = cook.top(o['W']); a = open_sky(o['p'] if o['kind'][0] == 5 else o['posed'], n if o['kind'][0] == 5 else o['pn'], [(o['p'] if o['kind'][0] == 5 else o['posed'], o['t'])]); acc = 0; c = 0
        if gj is not None:
            for f in range(0, len(JY), 60):                                       # what hangs about it as he walks: sleeves and trunk, or the trouser legs
                Q, T = fr.bones(M[clip + '_th'][f][None]); A = np.einsum('nk,kij->nij', o['W'], cook.mats(Q, T)[0]); x = np.einsum('nij,nj->ni', A[..., :3], o['p']) + A[..., 3]; y = cook.home(JY[f][None], J_['go'][f][None])[0]; leg = W_.arm[B.tri].max(1) < .5; near = [(x, o['t']), (y, gj.T)]
                if gt is not None: near.append((cook.home(LY[f][None], L_['go'][f][None])[0], gt.T))
                if o['kind'][0] != 5: near.append((B.pose(F.rest, M[clip + '_th'][f])[0], B.tri[leg]))
                acc = acc + open_sky(x, normals(x, o['t']), near); c += 1
            a = acc / c
        pos.append(o['p']); nor.append(n); tan.append(o.get('tg', np.zeros_like(o['p']))); uv.append(o['uv']); ex.append(o['extra']); kind.append(o['kind']); wi.append(i4); ww.append(w4); ao.append(a); tri.append(o['t'] + k); k += len(o['p']); print(i, o['kind'][0], len(o['t']), 'triangles, open', a.mean().round(2), flush=True)
    b_ = pack.Box(); C = np.concatenate; bl = []
    for d in 'lr':
        A = lambda k: F.T0[B.J[f'{d}_{k}']]; g = F.floor - moves.SOLE; mid = lambda a, b, t: a * (1 - t) + b * t; f, b0, k_, h_, w = A('foot'), A('ball'), A('lowleg'), A('upleg'), A('wrist')
        bl += [('foot', [f[0], g + .055, f[2] - .03], .055), ('foot', mid(f, b0, .6) * [1, 0, 1] + [0, g + .05, 0], .05), ('ball', b0 * [1, 0, 1] + [0, g + .04, .035], .045), ('lowleg', mid(k_, f, .62), .072), ('lowleg', mid(k_, f, .12), .085), ('upleg', mid(h_, k_, .45), .10), ('wrist', mid(w, w * 2 - A('lowarm'), .3), .06)]; bl[-7:] = [(f'{d}_{n}', p, r) for n, p, r in bl[-7:]]
    bl += [('root', F.T0[B.J['root']] + [0, -.02, 0], .19), ('c_spine2', F.T0[B.J['c_spine2']] + [0, 0, .03], .20)]; balls = [[BONES.index(n), *np.round(np.asarray(p, float), 4).tolist(), r] for n, p, r in bl]
    b_.meta = dict(balls=balls, eyes=np.round((F.T0[B.J['l_eye']] + F.T0[B.J['r_eye']]) / 2, 4).tolist(), seat=moves.SEAT, bones=BONES, clothes=int(sum(len(t) for t, o in zip(tri, out) if o['kind'][0] != 6))); b_.add('pos', C(pos), 'f32'); b_.add('nor', np.round(C(nor) * 127).astype(np.int8)); b_.add('tan', np.round(C(tan) * 127).astype(np.int8)); b_.add('uv', C(uv), 'f32'); b_.add('ex', np.round(C(ex) * 255), 'u8'); b_.add('kind', C(kind), 'u8'); b_.add('wi', C(wi), 'u8'); b_.add('ww', np.round(C(ww) * 255), 'u8'); b_.add('ao', np.round(C(ao) * 255), 'u8'); b_.add('tri', C(tri), 'u16'); print(b_.save(os.path.join(DIST, 'limbs.bin')) // 1000, 'kB')
    from PIL import Image
    for q in ('albedo', 'normal', 'rough'): Image.open(os.path.join(WORK, 'boots', q + '.png')).save(os.path.join(DIST, f'boot-{q}.webp'), quality=90, method=5)
