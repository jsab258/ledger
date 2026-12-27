"""Everything the page needs, squeezed into one folder. usage: web.py out-folder
Numbers: bytes of a kind laid side by side, then deflate, then written as text (some servers hand out no other kind of number file). Sheets of slopes: one grey picture. Tiles and sheets of cloth: webp."""
import numpy as np, json, struct, os, sys, zlib, shutil, io, base64
from PIL import Image
from body import ROOT
DIST = os.environ.get('HUMAN_OUT', os.path.join(ROOT, 'dist')); PAGE = os.path.join(ROOT, 'page'); FULL = 16
def load(p):
    b = open(p, 'rb').read(); h = struct.unpack('<I', b[4:8])[0]; j = json.loads(b[8:8 + h]); base = 8 + h; a = {}
    for n, i in j['arrays'].items(): t = np.dtype(i['t']); a[n] = np.frombuffer(b, t, i['n'], base + i['o']).reshape(i['s'])
    return j, a
def save(p, meta, arrays, info):
    """MANZ, head, then one deflate stream; every array split into its low and high bytes, which squeezes far better"""
    off = 0; idx = {}; out = []
    for n, a in arrays.items():
        k = a.dtype.itemsize; b = np.frombuffer(a.tobytes(), np.uint8).reshape(-1, k).T.tobytes() if k > 1 else a.tobytes(); pad = -len(b) % 8; keep = {q: v for q, v in info.get(n, {}).items() if q in ('lo', 'hi', 'k')}; idx[n] = dict(o=off, n=int(a.size), t=a.dtype.name, s=list(a.shape), **keep); out.append(b + b'\0' * pad); off += len(b) + pad
    h = json.dumps(dict(meta=meta, arrays=idx), separators=(',', ':')).encode(); h += b' ' * (-(len(h) + 8) % 8); z = zlib.compressobj(9, zlib.DEFLATED, -15); body = z.compress(b''.join(out)) + z.flush()
    with open(p, 'wb') as f: f.write(b'MANZ' + struct.pack('<I', len(h)) + h + body)
    return os.path.getsize(p)
def garment(p, out, name, q=94):
    j, a = load(p); a = dict(a); m = j['meta']; S = m['sheet']; sh = a.pop('sheets'); L = len(sh); t = np.moveaxis(sh, 3, 1).reshape(2 * L, S, S); cols = 10; rows = -(-len(t) // cols); im = np.full((rows * S, cols * S), 128, np.uint8)
    for i, x in enumerate(t): r, c = divmod(i, cols); im[r * S:r * S + S, c * S:c * S + S] = x
    Image.fromarray(im).convert('RGB').save(os.path.join(out, name + '-folds.webp'), quality=q, method=6); m['folds'] = [name + '-folds.webp', cols]
    U = a.pop('shapes').astype(np.float32); k = np.abs(U).reshape(len(U), -1).max(1); a['shapes'] = U[:FULL].astype(np.float16); a['shapes8'] = np.round(U[FULL:] / k[FULL:].reshape(-1, *[1] * (U.ndim - 1)) * 127).astype(np.int8); m['small'] = [float(x) for x in k[FULL:]]
    return save(os.path.join(out, name + '.bin'), m, a, j['arrays'])
def text(out):
    """every box of numbers as text, and the page told to read it so"""
    for d, _, fs in os.walk(out):
        for f in fs:
            p = os.path.join(d, f)
            if f.endswith('.bin'):
                with open(p, 'rb') as i, open(p[:-3] + 'json', 'w') as o: json.dump(dict(box=base64.b64encode(i.read()).decode()), o)
                os.remove(p)
            elif f == 'lib.js':
                t = open(p).read(); a = 'const r = await fetch(url); const buf = await unz(await grab(r, tick));'
                if a in t: open(p, 'w').write(t.replace(a, 'const buf = await unz(await unbox(url, tick));').replace('import { unz }', 'import { unz, unbox }'))
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(os.path.join(out, 'head'), exist_ok=True); fresh = lambda f, *src: os.path.exists(os.path.join(out, f)) and all(os.path.getmtime(os.path.join(out, f)) > os.path.getmtime(q) for q in (*src, __file__) if os.path.exists(q))
    for f in ('index.html', 'page.js', 'man.js', 'cloth.js', 'glsl.js', 'lib.js', 'limbs.js', 'place.js', 'pics.js', 'stage.js', 'head.js'):
        shutil.copy(os.path.join(PAGE, f), out)
        if f.endswith('.js'): q = os.path.join(out, f); t = open(q).read().replace(".png'", ".webp'").replace("distance.webp", "distance.png"); open(q, 'w').write(t)
    shutil.copy(os.path.join(DIST, 'three.module.min.js'), out)
    for w in ('jacket', 'trousers'):
        for c in ('walk', 'wait', 'reach', 'sit'):
            p = os.path.join(DIST, f'{w}-{c}.bin')
            if os.path.exists(p) and not fresh(f'{w}-{c}.json', p): print(w, c, garment(p, out, f'{w}-{c}') // 1000, 'kB', os.path.getsize(os.path.join(out, f'{w}-{c}-folds.webp')) // 1000, 'kB', flush=True)
        for s in 'cs':
            if not fresh(f'{w}-{s}.webp', os.path.join(DIST, f'{w}-{s}.png')): Image.open(os.path.join(DIST, f'{w}-{s}.png')).save(os.path.join(out, f'{w}-{s}.webp'), quality=90, method=6, exact=True)
    for n in ('wool', 'yoke', 'drill', 'knit'):
        if not fresh(n + '.webp', os.path.join(DIST, n + '.png')): Image.open(os.path.join(DIST, n + '.png')).save(os.path.join(out, n + '.webp'), quality=90, method=6, exact=True)
    for n in ('limbs.bin', 'seat.bin', 'low-sun.bin', 'grey-shade.bin', 'street-lamp.bin'):
        if os.path.exists(os.path.join(DIST, n)): j, a = load(os.path.join(DIST, n)); save(os.path.join(out, n), j['meta'], a, j['arrays'])
    for n in os.listdir(DIST):
        if n.startswith(('boot-', 'detail', 'seat.webp', 'distance.png')) or (n.startswith(('low-sun', 'grey-shade', 'street-lamp')) and n.endswith('.webp')): shutil.copy(os.path.join(DIST, n), out)
    for n in os.listdir(os.path.join(DIST, 'head')):
        p = os.path.join(DIST, 'head', n); q = os.path.join(out, 'head', n)
        if n.endswith('.bin'): j, a = load(p); save(q, j['meta'], a, j['arrays'])
        elif n == 'three.module.min.js': open(q, 'w').write("export * from '../three.module.min.js';\n")
        elif n == 'lib.js': t = open(p).read(); assert 'const buf = await grab(r, tick);' in t; open(q, 'w').write(t.replace('const buf = await grab(r, tick);', 'const buf = await unz(await grab(r, tick));').replace("import * as THREE", "import { unz } from '../lib.js'; import * as THREE", 1))
        elif n not in ('app.js', 'lights.js'): shutil.copy(p, q)
    text(out)
    sizes = {os.path.relpath(os.path.join(d, f), out): os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(out) for f in fs}; json.dump({k: v for k, v in sizes.items() if not k.endswith(('.js', '.html')) and k != 'sizes.json'}, open(os.path.join(out, 'sizes.json'), 'w')); print(len(sizes), 'files', round(sum(sizes.values()) / 1e6, 1), 'MB; largest', sorted(((round(v / 1e6, 1), k) for k, v in sizes.items()), reverse=True)[:8])
