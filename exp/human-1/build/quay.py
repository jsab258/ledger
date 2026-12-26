"""The place he stands in: a small British quayside of our own, rendered all round (Blender, offline) in low sun, grey shade and by street lamps at night.
usage: quay.py [low-sun grey-shade street-lamp] ; writes work/<name>.npy (linear light, looking out from his eyes)"""
import bpy, numpy as np, os, sys, math, man
from mathutils import Vector
rng = np.random.default_rng(1990); SIZE = int(os.environ.get('QUAY', 2048)); SPP = int(os.environ.get('SPP', 160))
MAT = {}
def mat(name, col, rough=.8, metal=0, **k):
    if name in MAT: return MAT[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs[0]); src = None
    if k.get('brick'):
        c2, mo, sc = k['brick']; mp.inputs['Rotation'].default_value = k.get('turn', (math.pi / 2, 0, 0)); t = N.new('ShaderNodeTexBrick'); t.inputs['Color1'].default_value = (*col, 1); t.inputs['Color2'].default_value = (*c2, 1); t.inputs['Mortar'].default_value = (*mo, 1); t.inputs['Scale'].default_value = sc; t.inputs['Mortar Size'].default_value = .012; t.inputs['Bias'].default_value = -.1; t.inputs['Brick Width'].default_value = .46; t.inputs['Row Height'].default_value = .155; L.new(mp.outputs[0], t.inputs[0]); src = t.outputs[0]
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = k.get('ns', 1.1); n.inputs['Detail'].default_value = 9; n.inputs['Roughness'].default_value = .62; L.new(tc.outputs['Object'], n.inputs[0]); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7; r.inputs['To Min'].default_value = 1 - k.get('dirt', .45); r.inputs['To Max'].default_value = 1 + k.get('dirt', .45) * .5; L.new(n.outputs[0], r.inputs[0])
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; 
    if src: L.new(src, mx.inputs[6])
    else: mx.inputs[6].default_value = (*col, 1)
    L.new(r.outputs[0], mx.inputs[7]); L.new(mx.outputs[2], b.inputs['Base Color'])
    if k.get('wet'):
        w = N.new('ShaderNodeMapRange'); w.inputs['From Min'].default_value = .42; w.inputs['From Max'].default_value = .58; w.inputs['To Min'].default_value = k['wet']; w.inputs['To Max'].default_value = rough; n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = .55; n2.inputs['Detail'].default_value = 5; L.new(tc.outputs['Object'], n2.inputs[0]); L.new(n2.outputs[0], w.inputs[0]); L.new(w.outputs[0], b.inputs['Roughness'])
    if k.get('wave'):
        n3 = N.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value = 1.6; n3.inputs['Detail'].default_value = 6; L.new(tc.outputs['Object'], n3.inputs[0]); bm = N.new('ShaderNodeBump'); bm.inputs['Distance'].default_value = k['wave']; L.new(n3.outputs[0], bm.inputs['Height']); L.new(bm.outputs[0], b.inputs['Normal'])
    if k.get('glow'): b.inputs['Emission Color'].default_value = (*k['glow'][:3], 1); b.inputs['Emission Strength'].default_value = k['glow'][3]
    MAT[name] = m; return m
def box(x, y, z, sx, sy, sz, m, rz=0, par=None):
    """middle of the base, sizes"""
    v = [(a * sx / 2, b * sy / 2, c * sz) for c in (0, 1) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; f = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    me = bpy.data.meshes.new('b'); me.from_pydata(v, [], f); o = bpy.data.objects.new('b', me); o.location = (x, y, z); o.rotation_euler[2] = rz; me.materials.append(m); bpy.context.scene.collection.objects.link(o)
    if par: o.parent = par
    return o
def pipe(a, b, r, m, par=None, n=10):
    a, b = Vector(a), Vector(b); d = b - a; bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2, vertices=n); o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); o.data.materials.append(m)
    if par: o.parent = par
    return o
def roof(x, y, z, sx, sy, h, m, par=None, rz=0):
    v = [(-sx / 2, -sy / 2, 0), (sx / 2, -sy / 2, 0), (sx / 2, sy / 2, 0), (-sx / 2, sy / 2, 0), (-sx / 2, 0, h), (sx / 2, 0, h)]; f = [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)]; me = bpy.data.meshes.new('r'); me.from_pydata(v, [], f); o = bpy.data.objects.new('r', me); o.location = (x, y, z); o.rotation_euler[2] = rz; me.materials.append(m); bpy.context.scene.collection.objects.link(o)
    if par: o.parent = par
    return o
def house(x, y, rz, w, d, h, brick, night, doorcol, floors=2, bays=3, shop=False, roofh=2.0):
    """front faces -y before turning"""
    e = bpy.data.objects.new('h', None); e.location = (x, y, 0); e.rotation_euler[2] = rz; bpy.context.scene.collection.objects.link(e); white = mat('paint', (.72, .70, .64), .5, dirt=.35, ns=3); glass = mat('glass', (.035, .045, .05), .08, dirt=.1); stone = mat('stone', (.36, .33, .28), .85, dirt=.5, ns=1.6)
    box(0, d / 2, 0, w, d, h, brick, par=e); box(0, -.03, 0, w + .04, .1, .55, stone, par=e); roof(0, d / 2, h, w + .3, d + .5, roofh, mat('slate', (.10, .105, .12), .55, brick=((.13, .13, .15), (.05, .05, .055), 3.2), turn=(0, 0, 0)), par=e)
    for i in range(2): box((i - .5) * (w - 1.2), d / 2, h + roofh * .55, .75, .55, 1.6, brick, par=e); [pipe(((i - .5) * (w - 1.2) + k, d / 2, h + roofh * .55 + 1.6), ((i - .5) * (w - 1.2) + k, d / 2, h + roofh * .55 + 1.95), .11, mat('pot', (.42, .20, .12), .8), par=e) for k in (-.2, .2)]
    door = int(rng.integers(bays)); fh = h / floors; bw = w / bays
    for f in range(floors):
        for b in range(bays):
            cx = (b + .5) * bw - w / 2; z0 = f * fh
            if f == 0 and b == door:
                box(cx, -.05, .12, 1.24, .12, 2.32, white, par=e); box(cx, -.10, .15, .96, .08, 2.02, mat('door%d' % int(doorcol[1] * 1000 + doorcol[0] * 100), doorcol, .32, dirt=.25, ns=2), par=e); [box(cx + sx * .22, -.15, zz, .30, .02, hh, mat('doorp%d' % int(doorcol[1] * 1000), tuple(c * .8 for c in doorcol), .32), par=e) for sx in (-1, 1) for zz, hh in ((.35, .62), (1.15, .85))]; box(cx, -.30, 0, 1.4, .5, .14, stone, par=e); continue
            ww, hh = (bw * .72, 1.55) if shop and f == 0 else (.95, 1.42); zb = z0 + (.85 if f == 0 else .75); lit = night and rng.random() < .30
            box(cx, -.03, zb - .10, ww + .28, .16, .10, stone, par=e); box(cx, -.02, zb, ww + .14, .06, hh + .1, white, par=e); box(cx, -.045, zb + .06, ww, .05, hh - .02, mat('lit%d' % rng.integers(3), (.5, .36, .2), .5, glow=(1, .60 + .08 * rng.random(), .28, [.5, 1.0, 1.5, 1.2][min(len([k for k in MAT if k[:3] == 'lit']), 3)])) if lit else glass, par=e); box(cx, -.075, zb + hh / 2 + .02, ww, .02, .05, white, par=e); box(cx, -.075, zb + .06, .04, .02, hh - .04, white, par=e)
            if not lit and rng.random() < .8: box(cx - ww * .32, -.0705, zb + .06, ww * .24, .004, hh - .04, mat('net', (.60, .58, .52), .9), par=e); box(cx + ww * .32, -.0705, zb + .06, ww * .24, .004, hh - .04, mat('net', (.6, .58, .52), .9), par=e)
    pipe((w / 2 - .18, -.12, 0), (w / 2 - .18, -.12, h), .05, mat('iron', (.04, .045, .05), .5), par=e); return e
def lamp(x, y, on, h=5.6, arm=1.1, rz=0, col=(1, .56, .20), power=260):
    m = mat('post', (.12, .14, .13), .6, dirt=.3); pipe((x, y, 0), (x, y, h), .055, m); pipe((x, y, 0), (x, y, 1.1), .09, m); c, s = math.cos(rz), math.sin(rz); pipe((x, y, h), (x + arm * c, y + arm * s, h + .22), .035, m); box(x + (arm + .28) * c, y + (arm + .28) * s, h + .18, .62, .22, .13, m, rz)
    if on: box(x + (arm + .28) * c, y + (arm + .28) * s, h + .13, .5, .16, .05, mat('tube', (.9, .6, .3), .5, glow=(*col, power)), rz)
def trawler(x, y, rz, hull=(.05, .13, .26)):
    e = bpy.data.objects.new('t', None); e.location = (x, y, -1.9); e.rotation_euler[2] = rz; bpy.context.scene.collection.objects.link(e); n = 26; v, f = [], []
    for i in range(n):
        t = i / (n - 1); X = (t - .5) * 15; wd = 2.25 * (1 - max(0, (t - .62) / .38) ** 2.2) * (1 - .25 * max(0, .15 - t) / .15); sh = 2.1 + 1.7 * max(0, t - .45) ** 1.6 * 2 + .25 * max(0, .2 - t)
        for a, zz in ((.25, -.6), (.78, .3), (.95, 1.2), (1.0, sh)): v += [(X, -wd * a, zz), (X, wd * a, zz)]
    for i in range(n - 1):
        for j in range(3): a = i * 8 + j * 2; f += [(a, a + 2, a + 10, a + 8), (a + 1, a + 9, a + 11, a + 3)]
        a = i * 8 + 6; f.append((a, a + 1, a + 9, a + 8))
    me = bpy.data.meshes.new('hull'); me.from_pydata(v, [], f); o = bpy.data.objects.new('hull', me); me.materials.append(mat('hull%d' % int(hull[2] * 100), hull, .45, dirt=.5, ns=.9)); bpy.context.scene.collection.objects.link(o); o.parent = e
    w = mat('cabin', (.70, .70, .66), .45, dirt=.4, ns=1.2); r = mat('rust', (.30, .13, .06), .8, dirt=.6); box(-3.2, 0, 2.0, 3.6, 2.6, 2.3, w, par=e); box(-3.0, 0, 4.3, 2.2, 2.2, 1.9, w, par=e); box(-1.88, 0, 4.9, .08, 1.9, .8, mat('glass', (.03, .04, .05), .08), par=e); [box(xx, yy, zz, .75, .05, .55, mat('glass', (.03, .04, .05), .08), par=e) for xx in (-3.5, -2.5) for yy in (-1.12, 1.12) for zz in (5.1,)]; [box(xx, yy, 3.0, .45, .05, .45, mat('glass', (.03, .04, .05), .08), par=e) for xx in (-4.4, -3.2, -2.0) for yy in (-1.32, 1.32)]; box(-3.0, 0, 6.2, 2.5, 2.5, .10, mat('cabtop', (.35, .08, .05), .6), par=e); pipe((-4.2, 0, 4.2), (-4.2, 0, 9.6), .09, r, par=e); pipe((2.4, 0, 2), (2.4, 0, 10.5), .11, r, par=e); pipe((2.4, 0, 9.8), (-4.2, 0, 9.2), .015, r, par=e); pipe((2.4, 0, 10.2), (7.2, 0, 3.6), .015, r, par=e); pipe((2.4, 0, 6), (-1.0, 0, 7.8), .06, r, par=e); [box(float(a), float(b), 2.2, .7, .5, .45, mat('fish%d' % i, c, .6), float(i), par=e) for i, (a, b, c) in enumerate(((1, .6, (.75, .30, .04)), (1.4, -.7, (.05, .22, .45)), (4.2, .3, (.65, .1, .06))))]
def crane(x, y, rz, h=26):
    e = bpy.data.objects.new('c', None); e.location = (x, y, -1); e.rotation_euler[2] = rz; bpy.context.scene.collection.objects.link(e); m = mat('crane', (.16, .19, .22), .7, dirt=.4); [pipe((a, b, 0), (a * .55, b * .55, h * .6), .3, m, par=e) for a in (-3, 3) for b in (-3, 3)]; box(0, 0, h * .6, 5, 5, 3, m, par=e); pipe((0, 0, h * .7), (h * .75, 0, h * 1.35), .45, m, par=e); pipe((0, 0, h * .7), (-2, 0, h * 1.1), .3, m, par=e); pipe((-2, 0, h * 1.1), (h * .75, 0, h * 1.35), .08, m, par=e)
def car(x, y, rz, col):
    e = bpy.data.objects.new('car', None); e.location = (x, y, .22); e.rotation_euler[2] = rz; bpy.context.scene.collection.objects.link(e); p = mat('car%d' % int(col[0] * 1000), col, .25, dirt=.15); g = mat('glass', (.03, .04, .05), .08); box(0, 0, .1, 4.1, 1.62, .52, p, par=e); box(-.2, 0, .62, 2.3, 1.42, .50, g, par=e); box(-.2, 0, 1.10, 1.9, 1.38, .05, p, par=e); [pipe((a, b - .1, .08), (a, b + .1, .08), .30, mat('tyre', (.02, .02, .02), .9), par=e) for a in (-1.25, 1.3) for b in (-.75, .75)]
def scene(kind):
    MAT.clear(); global rng; rng = np.random.default_rng(1990); bpy.ops.wm.read_factory_settings(use_empty=True); night = kind == 'street-lamp'; s = bpy.context.scene
    red = mat('brick', (.27, .095, .055), .88, brick=((.19, .07, .045), (.30, .27, .23), 2.1), dirt=.55); dk = mat('brick2', (.20, .085, .06), .88, brick=((.13, .06, .045), (.23, .21, .19), 2.1), dirt=.6); buff = mat('buff', (.40, .30, .18), .88, brick=((.31, .23, .14), (.34, .31, .26), 2.1), dirt=.5); rend = mat('render', (.52, .49, .42), .9, dirt=.5, ns=.9)
    box(-20, 6, -.4, 60, 40, .4, mat('setts', (.115, .108, .10), .62, brick=((.085, .08, .078), (.045, .043, .04), 4.2), turn=(0, 0, 0), wet=.16, dirt=.5)); box(0, 0, -2.4, 400, 400, .4, mat('sea', (.018, .035, .038), .06, wave=.10)); box(10.1, 6, -2.4, .5, 40, 2.52, mat('stone', (.36, .33, .28), .85, dirt=.5)); box(-20, -14.1, -2.4, 60, .5, 2.52, mat('stone', (.36, .33, .28), .85))
    a = .16                                                                             # the row behind him, a little askew
    X = lambda u, v: (u * math.cos(a) - v * math.sin(a), 7.4 + u * math.sin(a) + v * math.cos(a)); G = (.018, .115, .06)
    for u, w, h, b, dc, fl, by, sh in ((-13.2, 8.2, 6.2, buff, (.16, .03, .025), 2, 3, False), (-4.6, 8.6, 7.6, red, G, 2, 4, True), (4.6, 9.4, 9.8, dk, (.03, .06, .15), 3, 4, False)): x, y = X(u, 0); house(x, y, a, w, 9, h, b, night, dc, fl, by, sh, 2.3)
    for i in range(3): house(-17.5, 1.5 - i * 5.3 + 3, math.pi / 2, 5.2, 8, 5.6 + .3 * (i % 2), [red, rend, dk, buff][i % 4], night, [(.02, .05, .12), (.20, .03, .02), G, (.25, .20, .05)][i % 4], 2, 2, False, 1.9)
    for i in range(26): x = -70 + i * 6.2; house(x, 52 + 10 * math.sin(i * 1.3) + abs(x) * .12, 0, 5.8, 8, 6.2 + 1.2 * math.sin(i * 2.1) + 3, [red, dk, rend, buff][i % 4], night, G, 2, 2, False, 2)
    hill = mat('hill', (.06, .075, .045), 1, dirt=.5, ns=.05); [box(x, y, -6, w, 40, h, hill, r) for x, y, w, h, r in ((-60, 120, 160, 24, .1), (90, 150, 200, 20, -.15), (-170, -90, 200, 26, 1.1), (160, -120, 220, 22, -.8), (10, -330, 380, 15, 0))]
    trawler(15.2, 9.5, math.pi / 2 + .05); trawler(16.4, -9, math.pi / 2 - .1, (.22, .05, .04)); trawler(-6, -19.5, .06, (.10, .16, .12)); crane(48, 26, 2.4); crane(62, 4, 2.0, 30); crane(38, -70, 1.2, 28); crane(-30, -120, .6, 30)
    for x, y in ((8.9, 1), (8.9, 7.5), (8.9, -6), (-3, -12.6), (3.6, -12.6)): pipe((x, y, 0), (x, y, .52), .17, mat('bollard', (.05, .05, .055), .55), n=16); pipe((x, y, .50), (x, y, .62), .24, mat('bollard', (.05, .05, .055), .55), n=16)
    lamp(4.3, 5.6, night, 4.9, .9, -2.2, col=(1, .60, .26), power=150); lamp(-9.5, 4.2, night, rz=-1.4); lamp(-12.2, -5.5, night, rz=0); lamp(7.8, 12.5, night, rz=2.6); lamp(7.8, -9.5, night, rz=2.2); [lamp(float(-40 + 11 * i), float(40 + 3 * math.sin(i)), night, rz=-1.5, power=420) for i in range(9)]; [lamp(float(-60 + 16 * i), -200., night, 9, rz=0, power=2600) for i in range(9)]
    car(-8.6, 1.6, 1.62, (.20, .025, .02)); car(-13.6, -3.4, 1.55, (.42, .42, .40)); [box(float(x), float(y), 0, .8, .6, .42, mat('crate%d' % i, c, .6, dirt=.4), float(r)) for i, (x, y, r, c) in enumerate(((5.8, 5.6, .3, (.05, .18, .36)), (5.9, 5.5, .1, (.55, .20, .04)), (6.7, 5.0, .6, (.30, .30, .28)), (6.4, 3.4, 1.0, (.05, .20, .12))))]; box(5.9, 5.5, .42, .8, .6, .42, mat('crate1', (.5, .2, .04), .6), .5)
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N.get('Background') or N.new('ShaderNodeBackground'); out = N.get('World Output') or N.new('ShaderNodeOutputWorld'); L.new(bg.outputs[0], out.inputs[0]); tc = N.new('ShaderNodeTexCoord')
    def clouds(lo, hi, sc=1.7, seed=0.):
        sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0]); ad = N.new('ShaderNodeMath'); ad.operation = 'ADD'; ad.inputs[1].default_value = .16; L.new(sp.outputs[2], ad.inputs[0]); mx = N.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; mx.inputs[1].default_value = .05; L.new(ad.outputs[0], mx.inputs[0]); dv = [N.new('ShaderNodeMath') for _ in range(2)]; cb = N.new('ShaderNodeCombineXYZ'); cb.inputs[2].default_value = seed
        for i in range(2): dv[i].operation = 'DIVIDE'; L.new(sp.outputs[i], dv[i].inputs[0]); L.new(mx.outputs[0], dv[i].inputs[1]); L.new(dv[i].outputs[0], cb.inputs[i])
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = 10; n.inputs['Roughness'].default_value = .55; n.inputs['Distortion'].default_value = .3; L.new(cb.outputs[0], n.inputs[0]); r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs['From Min'].default_value = lo; r.inputs['From Max'].default_value = hi; L.new(n.outputs[0], r.inputs[0]); return r.outputs[0], sp
    if kind == 'low-sun':
        d = Vector((-22, -18, 6.5)).normalized(); sky = N.new('ShaderNodeTexSky'); sky.sky_type = [x for x in ('MULTIPLE_SCATTERING', 'NISHITA') if x in sky.bl_rna.properties['sky_type'].enum_items.keys()][0]; sky.sun_disc = False; sky.sun_elevation = math.asin(d.z); sky.sun_rotation = math.atan2(d.x, d.y); c, sp = clouds(.50, .68, 1.15, 3.1); m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'; L.new(c, m.inputs[0]); L.new(sky.outputs[0], m.inputs[6]); g = N.new('ShaderNodeMix'); g.data_type = 'RGBA'; g.inputs[0].default_value = .55; L.new(sky.outputs[0], g.inputs[6]); g.inputs[7].default_value = (5.5, 4.3, 3.5, 1); L.new(g.outputs[2], m.inputs[7]); L.new(m.outputs[2], bg.inputs[0]); bg.inputs[1].default_value = .16
        l = bpy.data.lights.new('sun', 'SUN'); l.energy = 5.2; l.color = (1, .66, .37); l.angle = .012; o = bpy.data.objects.new('sun', l); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); s.collection.objects.link(o)
    elif kind == 'grey-shade':
        c, sp = clouds(.28, .74, 1.0, 8.); r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = -.05; r.inputs['From Max'].default_value = 1; r.inputs['To Min'].default_value = .75; r.inputs['To Max'].default_value = 1.7; L.new(sp.outputs[2], r.inputs[0]); m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.inputs[6].default_value = (.46, .51, .58, 1); m.inputs[7].default_value = (.98, 1.0, 1.02, 1); L.new(c, m.inputs[0]); L.new(m.outputs[2], bg.inputs[0]); L.new(r.outputs[0], bg.inputs[1])
    else:
        c, sp = clouds(.35, .75, 1.0, 5.); m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.inputs[6].default_value = (.010, .015, .030, 1); m.inputs[7].default_value = (.040, .030, .026, 1); L.new(c, m.inputs[0]); L.new(m.outputs[2], bg.inputs[0]); bg.inputs[1].default_value = 1.0; l = bpy.data.lights.new('key', 'POINT'); l.energy = 210; l.color = (1, .60, .26); l.shadow_soft_size = .12; o = bpy.data.objects.new('key', l); o.location = (-2.1, -2.4, 4.6); s.collection.objects.link(o); o.visible_camera = False
    ca = bpy.data.cameras.new('c'); ca.type = 'PANO'; ca.panorama_type = 'EQUIRECTANGULAR'; ca.clip_start = .05; ca.clip_end = 2000; o = bpy.data.objects.new('c', ca); o.location = (0, 0, 1.63); o.rotation_euler = (math.pi / 2, 0, 0); s.collection.objects.link(o); s.camera = o
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = SPP; s.cycles.use_denoising = True; s.cycles.sample_clamp_indirect = 8; s.cycles.max_bounces = 5; s.cycles.caustics_reflective = False; s.render.resolution_x = SIZE; s.render.resolution_y = SIZE // 2; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '32'; s.view_settings.view_transform = 'Raw' if 'Raw' in s.view_settings.bl_rna.properties['view_transform'].enum_items.keys() else 'Standard'
def shoot(kind):
    """the middle of the picture looks along +y (behind him), which is where our tables start too: u=0 is -z"""
    scene(kind); f = os.path.join(man.WORK, kind + '.exr'); bpy.context.scene.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); a = np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4)[::-1, :, :3]; a = np.roll(a, -a.shape[1] // 2, 1); np.save(os.path.join(man.WORK, kind + '.npy'), a); print(kind, a.shape, 'mean', a.mean((0, 1)).round(3), 'max', a.max())
if __name__ == '__main__': [shoot(k) for k in (sys.argv[1:] or ['low-sun', 'grey-shade', 'street-lamp'])]
