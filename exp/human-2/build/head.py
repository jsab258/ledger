"""Takes over the head that the other session built (branch exp/human-1, its dist folder) and makes it ready for this body: our own three.js, light from our own sun, and of its jumper only what a neck opening shows.
usage: head.py <dist of human-1> ; writes dist/head"""
import numpy as np, json, os, struct, sys, shutil
import pack
from cook import DIST
SRC = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('HUMAN_HEAD', '/home/user/w/hd'); OUT = os.path.join(DIST, 'head'); os.makedirs(OUT, exist_ok=True)
EYES = (1.635, .108)                                       # his eyes on our skeleton as he stands: height, forward
CODE = ['man.js', 'glsl.js', 'lib.js', 'life.js', 'hair.js', 'jumper.js', 'eye.js']; DATA = ['man.bin', 'hair.bin', 'iris.webp', 'white.webp', 'knit.webp', 'skin-colour.webp', 'skin-relief.webp', 'skin-shine.webp']

def lifted(v, up, fore, rise=.022, slim=.95, out=.005):
    """the round neck sits where a jumper's neck sits under a jacket: a little higher and closer than the other session wears it"""
    v = v.copy(); c = np.array([0, 0, .022 - fore]); near = np.clip((v[:, 1] + up - 1.36) / .06, 0, 1)[:, None]; v = c + (v - c) * np.concatenate([1 - (1 - slim) * near, np.ones_like(near), 1 - (1 - slim) * .4 * near], 1); v[:, 1] += rise; v[:, 2] += out * near[:, 0]; return v.astype(np.float32)
def read(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + n]); a = {}
    for k, i in h['arrays'].items(): a[k] = (np.frombuffer(b, i['t'], i['n'], 8 + n + i['o']).reshape(i['s']), {q: v for q, v in i.items() if q not in 'onts'})
    return h['meta'], a
if __name__ == '__main__':
    for f in CODE + DATA: shutil.copy(os.path.join(SRC, f), OUT)
    open(os.path.join(OUT, 'three.module.min.js'), 'w').write("export * from '../three.module.min.js';\n")
    p = os.path.join(OUT, 'glsl.js'); s = open(p).read(); a = 'vec3 toKey(vec3 P){return normalize(uKeyP-P);}'; assert s.count(a) == 1; open(p, 'w').write(s.replace(a, 'vec3 toKey(vec3 P){return uKeyC.w<1.5?-uKeyD:normalize(uKeyP-P);}'))
    # forty years on the quay: wind and sun have browned the skin, unevenly, with spots on the bald crown
    s = open(p).read(); a = "vec4 mt=texture(tMat,vU); float rough=mt.r,cav=pow("; assert s.count(a) == 1; s = s.replace(a, "{ float k1=v8(vU*34.)*.6+v8(vU*71.+5.)*.4,k2=v8(vU*150.+9.)*.55+v8(vU*310.+3.)*.45; alb*=mix(vec3(.90,.80,.74),vec3(.74,.60,.52),smoothstep(.25,.75,k1))*(.90+.20*k2)*mix(vec3(1.),vec3(.72,.58,.50),smoothstep(.66,.76,v8(vU*105.+21.))*smoothstep(.45,.6,v8(vU*19.+2.))); } " + a.replace('rough=mt.r,', 'rough=min(mt.r*1.12+.07,.95),'))
    a = "export const SKIN_F = SKIN_COMMON + `"; assert s.count(a) == 1; s = s.replace(a, a + "float v8(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=fract(sin(vec4(dot(i,vec2(12.99,78.23)),dot(i+vec2(1.,0.),vec2(12.99,78.23)),dot(i+vec2(0.,1.),vec2(12.99,78.23)),dot(i+1.,vec2(12.99,78.23))))*43758.55);return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);}\n"); open(p, 'w').write(s)
    # from a few metres a hair is far thinner than a dot of the picture: then it takes the colour and gloss of the hairs about it, or the head sparkles like sand
    p = os.path.join(OUT, 'hair.js'); s = open(p).read()
    for a, b in (("uniform vec4 uHk,uDbg; layout", "uniform vec4 uHk,uDbg; uniform vec3 uMean; layout"), ("vec3 C=vC*mix(.86,1.04,vX.z); float rg=uHk.x;", "float fa=smoothstep(.40,.07,vX.y); vec3 C=mix(vC,uMean,fa*.9)*mix(.86,1.04,vX.z); float rg=mix(uHk.x,.55,fa*.7);"), ("float a=hairDepth(vP,rnd);", "float a=hairDepth(vP,rnd); a=mix(a,.35+.45*min(a,2.),fa*.75);"),
                 ("vec3 fn=normalize(V-T*dot(V,T));", "vec3 fn=V-T*dot(V,T); fn=normalize(fn+F*1e-3);"), ("c=uDbg.x<2.5?vC:vec3(vis); o=vec4(c*cov,cov);", "c=uDbg.x<2.5?vC:vec3(vis); if(any(isnan(c))||any(isinf(c))) c=vC*LH[0]*.15; o=vec4(clamp(c,vec3(0.),vec3(40.))*cov,cov);"),
                 # locks: seen from a few metres short hair is not one felt but dark gaps between lighter tufts
                 ("uniform vec3 uMean; layout", "uniform vec3 uMean; uniform mat4 uHI; layout"),
                 ("float ga(float b,float x)", "float v9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=fract(sin(vec4(dot(i,vec2(12.99,78.23)),dot(i+vec2(1.,0.),vec2(12.99,78.23)),dot(i+vec2(0.,1.),vec2(12.99,78.23)),dot(i+1.,vec2(12.99,78.23))))*43758.55);return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);} float ga(float b,float x)"),
                 ("float rg=mix(uHk.x,.55,fa*.7); vec3 c=vec3(0.);", "float rg=mix(uHk.x,.55,fa*.7); vec3 c=vec3(0.);\n#ifndef BODY\n { vec3 h9=(uHI*vec4(vP,1.)).xyz; vec2 w9=vec2(atan(h9.x,.03-h9.z)*.085,h9.y); w9.x+=.004*sin(w9.y*90.+w9.x*40.); float l9=v9(w9*vec2(125.,30.)+3.7)*.55+v9(w9*vec2(300.,75.)+11.)*.45; C*=mix(1.,mix(.34,1.45,smoothstep(.24,.74,l9)),.12+.30*fa); }\n#endif\n"),
                 ("h.renderOrder = 2; m.hairs.push(h);", "h.renderOrder = 2; h.near = h.material; h.far = few ? h.material : m.mat(HAIR_V, '#define SOFT\\n' + HAIR_F, G, SOFT); m.hairs.push(h);"),
                 ("uHk: m.uHk }; const few", "uHk: m.uHk, uMean: u(new THREE.Vector3(...[0, 1, 2].map(c => { let q = 0; for (let i = 0; i < g.n; i++) q += (b.raw.col[(g.first + i) * 3 + c] / 255) ** 2; return q / Math.max(g.n, 1); }))) }; const few")):
        if a.startswith(("vec3 fn=", "c=uDbg")) and s.count(a) == 0 and "isnan" in s: continue        # the head session cures broken numbers itself by now
        assert s.count(a) == 1, a; s = s.replace(a, b)
    open(p, 'w').write(s)
    p = os.path.join(OUT, 'jumper.js'); s = open(p).read(); a = 'm.meta.triangles += M.triangles;'; assert s.count(a) == 1; open(p, 'w').write(s.replace(a, a + ' m.meta.jumperTriangles = M.triangles;'))      # our page counts it with the clothes
    m, _ = read(os.path.join(SRC, 'man.bin')); e = np.mean(m['eye']['centres'], 0); up, fore = EYES[0] - e[1], EYES[1] - e[2]
    # the jumper: a round of it about the neck, the rest is under our jacket and would only come through
    J, A = read(os.path.join(SRC, 'jumper.bin')); P = A['pos'][0] + [0, up, fore]; ok = (P[:, 0] / .122) ** 2 + ((P[:, 2] - .022) / .128) ** 2 < 1; ok &= P[:, 1] > 1.30; T = A['idx'][0]; T = T[ok[T].all(1)]; u, inv = np.unique(T, return_inverse=True); fa = A['fa'][0].astype(int); s = np.where(ok[fa] & np.isin(fa, u))[0]; at = np.full(len(P), -1); at[u] = np.arange(len(u)); b = pack.Box(); K = J['K']; J.update(n=len(s), triangles=len(T)); b.meta = J
    for k, (v, info) in A.items():
        if k == 'idx': v = inv.reshape(-1, 3).astype(np.uint32)
        elif k == 'fz': v = v.reshape(-1, K, 3)[s].reshape(-1, 3)
        elif k == 'fa': v = at[fa[s]].astype(np.uint32)
        elif k in ('fc', 'fr'): v = v[s]
        else: v = v[u]
        if k == 'pos': v = lifted(v, up, fore)
        b.a[k] = (np.ascontiguousarray(v), info)
    print('jumper', len(T), 'triangles', len(s), 'loose hairs', b.save(os.path.join(OUT, 'jumper.bin')) // 1000, 'kB; all', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1000, 'kB')
