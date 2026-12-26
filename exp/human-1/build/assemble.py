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
    low = skin.blur(mesh.fill(o['big'] + o['wr'], s.m).astype(np.float32), .9, s.md); disp = at(low, uvv) / 1000
    first = np.full(sk.n1, -1); first[vid[::-1]] = np.arange(nv)[::-1]; disp = disp[first][vid]                        # both sides of the seam move alike
    nb, A, B, T = body.neighbours(sk.q1, vid, sk.n1, P1, N1, uvv, qs); log('neighbours', nv)
    b = pack.Box(); PD = P1[vid] + N1[vid] * disp[:, None]; tri = np.concatenate([qs[:, [0, 1, 2]], qs[:, [0, 2, 3]]])
    balls = ball_fit(); r = np.mean([x[1] for x in balls]); lim = np.arcsin(5.95e-3 / r); rc = 7.9e-3; k = r * np.cos(lim) - np.sqrt(rc ** 2 - (r * np.sin(lim)) ** 2); log('eyeball radius mm', r * 1000, 'limbus deg', np.degrees(lim), 'dome', k * 1000)
    # eye patch: directions on a disc round straight ahead
    n = 44; a = np.linspace(-1, 1, n); X, Y = np.meshgrid(a, a); m = np.maximum(np.abs(X), np.abs(Y)); e = np.sqrt(X * X + Y * Y) + 1e-9; X, Y = X * m / e, Y * m / e; th = np.sqrt(X * X + Y * Y) * np.radians(78); ph = np.arctan2(Y, X); ed = np.stack([np.sin(th) * np.cos(ph), np.sin(th) * np.sin(ph), np.cos(th)], -1).reshape(-1, 3); q = np.arange(n * n).reshape(n, n); eq = np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[1:, :-1]], -1).reshape(-1, 4); et = np.concatenate([eq[:, [0, 1, 2]], eq[:, [0, 2, 3]]])
    NG = mesh.normals(P1 + N1 * disp[first][:, None], sk.q1)[vid]; parts = [(PD, tri)] + [(c + ed * rr, et) for c, rr in balls]; tr = bake.Tracer(parts); d, bn = bake.transfer(PD, NG, tr, n=320, own=np.arange(nv)); thin = bake.thickness(PD, NG, tr); log('light baked, open', d[:, 0].mean())
    only = bake.Tracer([(PD, tri)]); ep = [bake.transfer(c + ed * rr, ed, only, n=512, own=None, bounce=0)[0] for c, rr in balls]
    b.add('rest', P1[vid], 'f32'); b.add('headw', (sk.L1 @ g.skinning_weights[1:, sk.ids].sum(0))[vid], 'q8'); b.add('disp', disp, 's16'); lid = np.clip(sk.L1 @ np.clip(sk.groups['eyelid_shrinkwrap'] + 0 * sk.groups['full_eyelids'], 0, 1), 0, 1); lid = ((sk.L1 @ sk.groups['near_eyelids']) > .3)[vid].astype(np.float32); b.add('lid', lid, 'u8')
    b.add('nb', nb, 'u16'); b.add('na', A, 'f32'); b.add('nbw', B, 'f32'); b.add('uv', np.round(uvv * 65535), 'u16'); b.add('prt', np.concatenate([d, bn], 1), 's16'); b.add('thin', thin, 'q8'); b.add('idx', tri, 'u32')
    b.add('eyed', ed, 'f32'); b.add('eyei', et, 'u16'); [b.add(f'eyeprt{i}', x, 's16') for i, x in enumerate(ep)]
    b.meta = dict(nv=nv, nc=sk.n0, morphs=[], files=files, slope=SL, mm=s.md * R / 1024, eye=dict(ball=[r, k, rc, float(lim)], iris=[5.9e-3, .34, 0, float(r * np.cos(lim) - .0004)], centres=[c.tolist() for c, _ in balls]), triangles=len(tri) + 2 * len(et), head=J[1].tolist())
    log('box', b.save(os.path.join(OUT, 'man.bin')) / 1e6, 'MB', b.meta['triangles'], 'triangles')
