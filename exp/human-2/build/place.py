"""Everything the page needs of the place, from one command: python build/place.py [low-sun grey-shade street-lamp distance seat detail]
Writes to $HUMAN_WORK: <light>.npy, <light>-ground-sky.npy, <light>-ground-key.npy, distance.npy, ground-detail.npy, ground-wet.npy, seat.npz, seat-albedo.png, place.json; pictures to $PLACE_OUT.
Sizes and samples: PANO (4096) GROUND (2048) SPP (16) GSPP (16) KSPP (16) VIEW (1280) MESH (1) THREADS (2). KEEP=1 leaves a round picture that is there already at the right size. A quick set: PANO=2048 GROUND=1024 SPP=10 GSPP=10 KSPP=8 VIEW=800 MESH=.6"""
import os, sys, math, json, time, numpy as np, cv2
from body import WORK
import quay_paint as P
E = lambda k, d: type(d)(os.environ.get(k, d)); OUT = E('PLACE_OUT', '/home/user/w/out/place'); os.makedirs(OUT, exist_ok=True); PANO, GROUND, SPP, GSPP, KSPP, VIEW = E('PANO', 4096), E('GROUND', 2048), E('SPP', 16), E('GSPP', 16), E('KSPP', 16), E('VIEW', 1280)
LOOK = {'low-sun': 1.7, 'grey-shade': .78, 'street-lamp': 5.}; EYE = 1.5; HALF = 8.
def page(p): return [float(p[0]), float(p[2]), float(-p[1])]                                # Blender -> page axes
def film(a, ex): x = np.maximum(a * ex, 0); x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14); return (np.clip(x, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)
def jpeg(name, a, ex, w=None, cap=390):
    im = film(a, ex) if a.dtype != np.uint8 else a; im = cv2.resize(im, (w, round(im.shape[0] * w / im.shape[1])), interpolation=cv2.INTER_AREA) if w and w < im.shape[1] else im
    for q in range(92, 40, -4):
        ok, b = cv2.imencode('.jpg', im[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, q])
        if len(b) < cap * 1000: break
    open(os.path.join(OUT, name), 'wb').write(b.tobytes())
def light(kind):
    import bpy, quay as Q
    t0 = time.time(); g, key, shade = Q.build(kind); s = bpy.context.scene; f = os.path.join(WORK, 'part-' + kind + '.exr'); log = {}; bg = s.world.node_tree.nodes['Background']; t = lambda n, a: (log.__setitem__(n, round(time.time() - a)), print(kind, n, log[n], 's', flush=True)); t('build', t0)
    link = lambda objs: None
    if key:                                                                                # who does not get the lamp's light: its own shade, and later the ground seen from above
        co = bpy.data.collections.new('unlit'); key.light_linking.receiver_collection = co; co.objects.link(shade)
        for c in co.collection_objects: c.light_linking.link_state = 'EXCLUDE'
    # 1 the round picture
    a0 = time.time(); was = os.path.join(WORK, kind + '.npy'); a = np.load(was) if E('KEEP', 0) and os.path.exists(was) and np.load(was, mmap_mode='r').shape[1] == PANO else np.roll(Q.panorama(PANO, SPP, f, at=(0, 0, EYE)), -PANO // 2, 1); np.save(was, a.astype(np.float32)); t('panorama', a0); jpeg(kind + '-round.jpg', a, LOOK[kind], 2048)
    # 6 an ordinary look: 4 m behind the middle, 1.6 m high, a bit down
    def cam(name, loc, rot, **k):
        ca = bpy.data.cameras.new(name); o = bpy.data.objects.new(name, ca); o.location = loc; o.rotation_euler = rot; s.collection.objects.link(o); s.camera = o; ca.clip_start = .02; ca.clip_end = 5000; [setattr(ca, a, b) for a, b in k.items()]; return o
    a0 = time.time()
    if VIEW: cam('look', (0, 4., 1.6), (math.radians(90 - 10), 0, math.pi), angle=math.radians(40)); v = Q.shoot(f, VIEW, VIEW * 10 // 16, max(SPP, 16)); jpeg(kind + '-view.jpg', v, LOOK[kind]); t('view', a0)
    # 2 the ground, seen from the same point: a pinhole looking straight down draws the flat ground to scale
    cam('down', (0, 0, EYE), (0, 0, 0), sensor_width=32., lens=16. * EYE / HALF)
    if key:
        low = bpy.data.objects.new('ground-below', g.data); low.location = (0, 0, -.0006); s.collection.objects.link(low); low.visible_camera = False
        for k in ('visible_diffuse', 'visible_glossy', 'visible_transmission', 'visible_shadow'): setattr(g, k, False)
        co.objects.link(g)
        for c in co.collection_objects: c.light_linking.link_state = 'EXCLUDE'
    a0 = time.time(); sky = Q.shoot(f, GROUND, GROUND, GSPP); np.save(os.path.join(WORK, kind + '-ground-sky.npy'), sky.astype(np.float32)); t('ground sky', a0); lit = sky; fact = dict(key=None)
    if key:
        co.objects.unlink(g); bpy.data.objects.remove(low); a0 = time.time(); st = bg.inputs[1].default_value; bg.inputs[1].default_value = 0; blind(s, g); k = Q.shoot(f, GROUND, GROUND, KSPP, False, 0); np.save(os.path.join(WORK, kind + '-ground-key.npy'), k.astype(np.float32)); t('ground key', a0); lit = sky + k
        for q in ('visible_diffuse', 'visible_glossy', 'visible_transmission', 'visible_shadow'): setattr(g, q, True)
        fact = check(kind, key, s, cam, Q, f); bg.inputs[1].default_value = st
    jpeg(kind + '-ground.jpg', lit, LOOK[kind], 1024); fact.update(seconds=log, sky_up=[float(x) for x in up(a)]); agree(kind, a, lit); return fact
def blind(s, g):
    """all but the ground turns black and stops glowing: it still throws its shadow, but sends no light of its own"""
    import bpy; m = bpy.data.materials.new('black'); m.use_nodes = True; N = m.node_tree.nodes; b = N.new('ShaderNodeBsdfDiffuse'); b.inputs[0].default_value = (0, 0, 0, 1); m.node_tree.links.new(b.outputs[0], N['Material Output'].inputs[0])
    for o in s.objects:
        if o.type == 'MESH' and o.data is not g.data:
            for i in range(len(o.data.materials)): o.data.materials[i] = m
        if o.type == 'LIGHT' and o.name.split('.')[0] != 'key': o.hide_render = True
def distance(w=2048):
    """how far the first surface is along every ray of the round picture (metres; sky 1000); wires, aerials and weeds left out"""
    import bpy, quay as Q
    a0 = time.time(); g, key, shade = Q.build('grey-shade'); s = bpy.context.scene; s.world.node_tree.nodes['Background'].inputs[1].default_value = 0; ms = []
    for thin in (False, True):
        m = bpy.data.materials.new('far%d' % thin); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; o = N['Material Output']
        if thin: b = N.new('ShaderNodeBsdfTransparent')
        else: b = N.new('ShaderNodeEmission'); L.new(N.new('ShaderNodeCameraData').outputs['View Distance'], b.inputs['Strength']); m.cycles.emission_sampling = 'NONE'
        L.new(b.outputs[0], o.inputs[0]); ms.append(m)
    for o in s.objects:
        if o.type == 'MESH':
            for i, m in enumerate(o.data.materials): o.data.materials[i] = ms[m.name.split('.')[0] in ('wire', 'alu') or m.name.startswith('weed')]
    d = Q.panorama(w, 1, os.path.join(WORK, 'part-distance.exr'), False, (0, 0, EYE), exact=True)[..., 0]; d = np.roll(d, -w // 2, 1); d = np.where(d <= 0, 1000, np.minimum(d, 1000)).astype(np.float32); np.save(os.path.join(WORK, 'distance.npy'), d); h = w // 2; th = (np.arange(h) + .5) / h * np.pi; low = th > np.radians(110); want = (-EYE / np.cos(th))[low]; near = np.median(np.abs(d[low] - want[:, None]) / want[:, None], 1).max(); print('distance', d.shape, 'nearest', d.min().round(3), 'sky', round(float((d >= 1000).mean()), 3), 'worst middle error on the ground %.2f%%' % (near * 100), round(time.time() - a0), 's', flush=True)
    im = np.clip(np.log(d / 1.4) / np.log(1000 / 1.4), 0, 1); jpeg('distance.jpg', np.repeat((255 - im * 255).astype(np.uint8)[..., None], 3, 2), 1); return dict(size=[w, h], unit='metres along the ray from (0, 1.5, 0) to the first surface; sky 1000; wires, aerials and weeds left out')
def up(a): h, w = a.shape[:2]; th = (np.arange(h // 2) + .5) / h * np.pi; o = np.sin(th) * np.cos(th) * (np.pi / h) * (2 * np.pi / w); return (a[:h // 2] * o[:, None, None]).sum((0, 1))
def agree(kind, a, lit):
    """does the ground from above equal the ground in the round picture?"""
    n = len(lit); y, x = np.mgrid[0:n:3, 0:n:3]; X, Z = (x + .5) / n * 2 * HALF - HALF, (y + .5) / n * 2 * HALF - HALF; r = np.hypot(X, Z); h, w = a.shape[:2]; ph = np.arctan2(X, -Z) % (2 * np.pi); th = np.arctan2(r, -EYE); s = cv2.remap(np.concatenate([a, a[:, :4]], 1), (ph / 2 / np.pi * w - .5).clip(0).astype('f4'), (th / np.pi * h - .5).astype('f4'), cv2.INTER_LINEAR); m = (r > .5) & (r < 5); q = lit[::3, ::3][m].mean(0) / s[m].mean(0); m2 = r > 6; q2 = lit[::3, ::3][m2].mean(0) / s[m2].mean(0); print(kind, 'ground from above / in the round picture:', q.round(3), 'beyond 6 m', q2.round(3), flush=True)
def check(kind, key, s, cam, Q, f):
    """a grey card (50%) at the middle, 1.2 m up, turned to the light: what it shows against what we say"""
    import bpy; from mathutils import Vector
    at = Vector((0, 0, 1.2)); sun = kind == 'low-sun'; d = Q.SUN.normalized() if sun else (Vector(Q.BULB) - at); dist = d.length; d = d.normalized()
    say = np.array(Q.SUN_E) if sun else np.array(Q.LAMP_C) * Q.LAMP_W / (4 * math.pi * dist ** 2)
    m = bpy.data.materials.new('card'); m.use_nodes = True; N = m.node_tree.nodes; b = N.new('ShaderNodeBsdfDiffuse'); b.inputs[0].default_value = (.5, .5, .5, 1); b.inputs[1].default_value = 0; m.node_tree.links.new(b.outputs[0], N['Material Output'].inputs[0]); me = bpy.data.meshes.new('card'); me.from_pydata([(-.05, -.05, 0), (.05, -.05, 0), (.05, .05, 0), (-.05, .05, 0)], [], [(0, 1, 2, 3)]); me.materials.append(m); res = {}
    for name, nrm in (('facing', d), ('upright', Vector((d.x, d.y, 0)).normalized()), ('flat', Vector((0, 0, 1)))):
        o = bpy.data.objects.new('card', me); o.location = at; o.rotation_euler = nrm.to_track_quat('Z', 'Y').to_euler(); s.collection.objects.link(o); c = cam('c-' + name, at + nrm * .3 + Vector((0, 0, 0)), nrm.to_track_quat('Z', 'Y').to_euler(), angle=math.radians(10)); a = Q.shoot(f, 32, 32, 64, False, 0); got = a[8:24, 8:24].mean((0, 1)) * math.pi / .5; want = say * max(nrm.dot(d), 0); res[name] = dict(blender=[float(x) for x in got], numbers=[float(x) for x in want], error_percent=float(abs(got.sum() / want.sum() - 1) * 100)); bpy.data.objects.remove(o); print(kind, 'card', name, 'Blender', got.round(4), 'numbers', want.round(4), 'error %.1f%%' % res[name]['error_percent'], flush=True)
    pos = Q.SUN * 1000 if sun else Vector(Q.BULB); return dict(key=dict(pos=page(pos), direction=page(d), far=sun, colour=[float(x) for x in say], angle=Q.SUN_ANGLE if sun else 2 * Q.LAMP_R / dist, radius=None if sun else Q.LAMP_R, distance=None if sun else dist), check=res)
# ------------------------------------------------------------------ something to sit on
def seat():
    """a stout old wooden crate: 0.62 x 0.46 m, 0.46 m high; every board its own piece of painted timber"""
    r = np.random.default_rng(46); n = 1024; mm = .00125; A = np.full((n, n, 3), .02, 'f4'); PT, UV, NN, T = [], [], [], []; H = .46; LX, LZ = .62, .46; rows = []; yy, xx = np.mgrid[0:n, 0:n]
    g = P.fbm((n, n), mm, .0026, .030, .9, 1, stretch=(1., .045)); g2 = P.fbm((n, n), mm, .006, .10, 1.2, 2, stretch=(1., .07)); blot = P.fbm((n, n), mm, .02, .35, 1.4, 3); fine = P.fbm((n, n), mm, .0026, .008, .2, 4)
    def paint(x0, y0, w, h, tone, low, top):
        """one board in the sheet, its length along x"""
        s = slice(y0, y0 + h), slice(x0, x0 + w); v = (yy[s] - y0 + .5) / h; u = (xx[s] - x0 + .5) / w; G, G2, B, F = (np.roll(q, (r.integers(n), r.integers(n)), (0, 1))[s] for q in (g, g2, blot, fine)); knots = np.zeros_like(G); warp = np.zeros_like(G)
        for _ in range(r.integers(0, 3)): cx, cy = r.uniform(.06, .94) * w, r.uniform(.15, .85) * h; d = np.hypot((xx[s] - x0 - cx) / 1.8, yy[s] - y0 - cy); k = r.uniform(4, 8); knots = np.maximum(knots, np.exp(-(d / k) ** 2.4)); warp += 1.4 * np.exp(-(d / (k * 2.6)) ** 2) * np.sin(d * 1.1)
        fig = .55 * G + .5 * G2 + warp * .6; fresh = np.array([.235, .165, .098]); grey = np.array([.215, .200, .178]); c = P.mix(fresh * np.ones(G.shape + (3,)), grey, P.ss(.55 + .30 * B + .16 * G2 + (.25 if top else 0), .1, 1.)); c = c * np.exp(tone + .17 * fig + .07 * F + .10 * B)[..., None]; c = c * (1 - .62 * P.ss(-.6 * G - .5 * G2, 1.0, 2.2))[..., None]; c = P.mix(c, np.array([.055, .034, .020]), knots * .85)
        e = np.minimum(np.minimum(v, 1 - v) * h, np.minimum(u, 1 - u) * w) + 1.2 * G; c = c * (.60 + .40 * P.ss(e, 0, 5))[..., None]; worn = P.ss(3.6 - e + 1.4 * B, 0, 3) * (.45 if top else .22); c = P.mix(c, np.array([.30, .265, .205]), worn * P.ss(F + B, .2, 1.6)); split = P.ss(1.2 - np.abs(yy[s] - y0 - h * r.uniform(.3, .7) - 3 * np.sin(u * 9 + tone * 20)), 0, 1.) * P.ss(np.abs(u - .5) * 2, r.uniform(.45, .8), .98); c = c * (1 - .8 * split)[..., None]; wet = np.exp(-low / .08) if low is not None else 0; c = c * (1 - .38 * wet * P.ss(.5 + .4 * B, 0, 1))[..., None]; c = P.mix(c, np.array([.050, .060, .025]), .45 * wet * P.ss(B, .1, 1.4)); c = c * (1 - .42 * P.ss(np.roll(blot, (91 * int(tone * 50), 333), (0, 1))[s], 1.1, 2.0))[..., None]
        for ex in (r.uniform(12, 20), w - r.uniform(12, 20)):
            for vy in (.27, .73): d = np.hypot(xx[s] - x0 - ex - r.normal(0, 1.5), yy[s] - y0 - vy * h - r.normal(0, 1.5)); run = np.exp(-np.maximum(np.abs(xx[s] - x0 - ex) - 1, 0) / 2.2) * np.exp(-d / 13.); c = P.mix(c, np.array([.110, .045, .018]), np.clip(.8 * np.exp(-(d / 5.5) ** 2) + .35 * run, 0, .9)); c = P.mix(c, np.array([.045, .030, .022]), P.ss(3.0 - d, 0, 1.2))
        A[s] = c
    place = []; y = 4
    for i in range(8): place += [(6, y, 496, 82), (510, y, 352, 82)]; y += 86
    tops = [(6 + (i % 2) * 508, y + (i // 2) * 76, 496, 72) for i in range(5)]; y += 3 * 76; post = (520, y - 76, 368, 40); inn = (6, y, 1000, 70)
    def board(c, ax, size, uv, dark=False, back=None):
        """c middle, ax = rows: length, width, thickness (outward) ; bevelled"""
        L, W, D = [q / 2 for q in size]; b = min(.0045, D * .45); ax = np.array(ax, float); x0, y0, w, h = uv; tilt = r.normal(0, .0016, 3); base = len(PT)
        def add(ps, ns, uvs):
            k = len(PT); PT.extend([np.array(c) + p @ ax + ax[2] * (tilt[0] * p[0] / L + tilt[1] * p[1] / W) for p in ps]); NN.extend([np.array(q) @ ax for q in ns]); UV.extend(uvs); T.extend([(k, k + 1, k + 2), (k, k + 2, k + 3)] if len(ps) == 4 else [(k, k + 1, k + 2)])
        tx = lambda p, side: ((x0 + 1.5 + (p[0] / L * .5 + .5) * (w - 3)) / n, 1 - (y0 + 1.5 + (.5 - p[1] / W * .5) * (h - 3)) / n) if side > 0 else ((inn[0] + (p[0] / .31 * .48 + .5) * inn[2]) / n, 1 - (inn[1] + 5 + (.5 - p[1] / .06 * .4) * (inn[3] - 10)) / n)
        S = np.array([L, W, D]); I = S - b
        for a in range(3):
            for sg in (-1, 1):
                q, w_ = (a + 1) % 3, (a + 2) % 3; ps = []
                for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1)): p = np.zeros(3); p[a] = sg * S[a]; p[q] = u * I[q]; p[w_] = v * I[w_]; ps.append(p)
                ps = ps if sg > 0 else ps[::-1]; nr = np.zeros(3); nr[a] = sg; add(ps, [nr] * 4, [tx(p, -1 if (a == 2 and sg < 0) else 1) for p in ps])
        for a in range(3):                                                                 # twelve worn edges
            q, w_ = (a + 1) % 3, (a + 2) % 3
            for sq in (-1, 1):
                for sw in (-1, 1):
                    ps, ns = [], []
                    for sa, f in ((-1, 0), (1, 0), (1, 1), (-1, 1)): p = np.zeros(3); p[a] = sa * I[a]; p[q] = sq * (S[q] if f == 0 else I[q]); p[w_] = sw * (I[w_] if f == 0 else S[w_]); m = np.zeros(3); m[q if f == 0 else w_] = sq if f == 0 else sw; ps.append(p); ns.append(m)
                    if np.dot(np.cross(ps[1] - ps[0], ps[2] - ps[0]), ns[0] + ns[2]) < 0: ps, ns = ps[::-1], ns[::-1]
                    add(ps, ns, [tx(p, 1) for p in ps])
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1):
                    q = np.array([sx, sy, sz]); ps = [np.array([S[0] if k == 0 else I[0], S[1] if k == 1 else I[1], S[2] if k == 2 else I[2]]) * q for k in range(3)]; ns = [np.eye(3)[k] * q for k in range(3)]
                    if np.dot(np.cross(ps[1] - ps[0], ps[2] - ps[0]), q) < 0: ps, ns = ps[::-1], ns[::-1]
                    add(ps, ns, [tx(p, 1) for p in ps])
    th = .016; k = 0
    for lev in range(4):
        zc = .008 + .0525 + lev * .1085; hh = .1005
        for sd in (0, 1):
            tone = r.normal(0, .13); paint(*place[k], tone, zc if lev < 2 else None, False); s = 1 if sd == 0 else -1; board((r.normal(0, .0015), zc, s * (LZ / 2 - th / 2)), ((s, 0, 0), (0, 1, 0), (0, 0, s)), (LX - .004 - r.random() * .005, hh, th), place[k]); k += 1
            tone = r.normal(0, .13); paint(*place[k], tone, zc if lev < 2 else None, False); board((s * (LX / 2 - th / 2 - .002), zc, r.normal(0, .001)), ((0, 0, -s), (0, 1, 0), (s, 0, 0)), (LZ - 2 * th - .001, hh, th), place[k]); k += 1
    for i in range(5): tone = r.normal(.10, .13); paint(*tops[i], tone, None, True); board((r.normal(0, .002), H - .0095, (i - 2) * .0935), ((1, 0, 0), (0, 0, -1), (0, 1, 0)), (LX + .012 + r.normal(0, .003), .0880 - r.random() * .003, .019), tops[i])
    paint(*inn, -.9, None, False); A[inn[1]:inn[1] + inn[3], inn[0]:inn[0] + inn[2]] *= .45; pt, uv, nn, tr = np.array(PT, 'f4'), np.array(UV, 'f4'), np.array(NN, 'f4'), np.array(T, 'i4'); pt[:, 1] = (pt[:, 1] - pt[:, 1].min()) * H / np.ptp(pt[:, 1]); pt[:, [0, 2]] -= (pt[:, [0, 2]].max(0) + pt[:, [0, 2]].min(0)) / 2; nn /= np.linalg.norm(nn, axis=1, keepdims=True)
    np.savez(os.path.join(WORK, 'seat.npz'), P=pt, T=tr, UV=uv, N=nn); im = (P.enc(A) * 255 + .5).astype(np.uint8); cv2.imwrite(os.path.join(WORK, 'seat-albedo.png'), im[..., ::-1]); print('seat', len(tr), 'triangles', 'top', pt[:, 1].max(), 'size', np.ptp(pt, 0).round(3), flush=True); return dict(top=float(pt[:, 1].max()), size=[float(x) for x in np.ptp(pt, 0)], triangles=len(tr), uv='v up: row 0 of the picture is v = 1')
def small():
    d = P.detail(); np.save(os.path.join(WORK, 'ground-detail.npy'), d); print('ground-detail', d.shape, 'mean', d.mean(), 'spread', d.std().round(3), flush=True); return dict(metres=1.28, pixels=len(d))
if __name__ == '__main__':
    import quay as Q; want = sys.argv[1:] or ['distance', 'seat', 'detail'] + list(Q.KINDS); pj = os.path.join(WORK, 'place.json'); cv2.setNumThreads(int(os.environ.get('THREADS', 2)))
    def put(k, v): J = json.load(open(pj)) if os.path.exists(pj) else {}; J['notes'] = dict(axes='page: metres, y up, he looks along +z at the start', panorama='seen from (0, 1.5, 0); u = 0 looks along -z, turning towards +x; v = 0 is up; no sun disc or bulb in it', ground='16 x 16 m round the origin as seen from the same point (0, 1.5, 0); row 0 = z -8, column 0 = x -8; key = the direct light of sun or lamp alone, sky = everything else, bounced sunlight and lamplight included', key='colour = irradiance on a surface facing it at (0, 1.2, 0), linear RGB (matt radiance = albedo / pi * colour * cos); the lamp falls off with the square of the distance from pos'); J['round about'] = dict(houses='wall plane x = -11 (kerb at x = -8.35, pavement .115 m high)', quay_edge='x = 9.55', water='y = -1.7', north_shed='z = -36.5', south_store='z = 58', nothing_stands='inside 16 x 16 m round the origin'); J[k] = v; json.dump(J, open(pj, 'w'), indent=1)
    if 'distance' in want: put('distance', distance())
    if 'seat' in want: put('seat', seat())
    if 'detail' in want: put('detail', small())
    for k in Q.KINDS:
        if k in want: put(k, light(k))
    w = os.path.join(Q.TEX, 'ground-wet.npy')
    if os.path.exists(w): a = np.load(w)[1024:3072, 1024:3072][::-1].astype(np.float32); np.save(os.path.join(WORK, 'ground-wet.npy'), a)
