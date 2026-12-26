"""The three lights, squeezed for the page: nine numbers for matt light, blurred copies for shine, the picture round about, the ground near him.
usage: lights.py [low-sun grey-shade street-lamp] ; reads what place.py left in the work folder ; writes dist/<light>.bin, <light>-far.webp, <light>-ground.webp, <light>-key.webp, detail.webp"""
import numpy as np, cv2, os, sys, json
from PIL import Image
import env, pack
from scipy.ndimage import minimum_filter
from body import WORK, ROOT
OUT = os.environ.get('HUMAN_OUT', os.path.join(ROOT, 'dist')); os.makedirs(OUT, exist_ok=True); G = 2.4
def webp(name, im, gain, q=88): Image.fromarray(np.round(np.clip(im / gain, 0, 1) ** (1 / G) * 255).astype(np.uint8)).save(os.path.join(OUT, name), quality=q, method=5); return round(os.path.getsize(os.path.join(OUT, name)) / 1e6, 2)
if __name__ == '__main__':
    d = np.load(os.path.join(WORK, 'distance.npy')); d = minimum_filter(np.clip(d, 2, 25), 3, mode='wrap'); near = 1 / d; k = near.shape[1] // 90; near = np.concatenate([near[:, -4 * k:], near, near[:, :4 * k]], 1).astype(np.float32); near = cv2.GaussianBlur(near, (0, 0), k * .75)[:, 4 * k:-4 * k]; cv2.imwrite(os.path.join(OUT, 'distance.png'), np.round((near - .04) / .46 * 255).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_PNG_COMPRESSION, 9])   # sky and far houses all at 25 m: no torn skyline
    s = np.load(os.path.join(WORK, 'seat.npz')); b = pack.Box(); [b.add(k, s[k], 'u16' if k == 'T' else 'f32') for k in 'PTN']; b.add('UV', s['UV'], 'f32'); b.save(os.path.join(OUT, 'seat.bin')); Image.open(os.path.join(WORK, 'seat-albedo.png')).convert('RGB').save(os.path.join(OUT, 'seat.webp'), quality=88, method=5)
    P = json.load(open(os.path.join(WORK, 'place.json'))); d = np.load(os.path.join(WORK, 'ground-detail.npy')); Image.fromarray(np.round(np.clip(d / 2, 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, 'detail.webp'), quality=88, method=5)
    for k in sys.argv[1:] or ('low-sun', 'grey-shade', 'street-lamp'):
        im = np.load(os.path.join(WORK, k + '.npy')).astype(np.float32); cap = dict([('low-sun', 6.), ('grey-shade', 2.), ('street-lamp', 9.)])[k]; im = np.minimum(im, cap); b = pack.Box(); b.add('pre', pack.rgbe(env.prefilter(im)), 'u8'); b.add('sh', env.sh(im), 'f32'); gs = np.load(os.path.join(WORK, k + '-ground-sky.npy')); g0 = float(np.quantile(gs, .9995)); kp = os.path.join(WORK, k + '-ground-key.npy'); gk = np.load(kp) if os.path.exists(kp) else None; g1 = float(np.quantile(gk, .9995)) if gk is not None else 0
        q = P[k]['key'] if P[k].get('key') else None; key = None
        if q: key = dict(kind='sun' if q['far'] else 'lamp', pos=q['direction'] if q['far'] else q['pos'], colour=q['colour'], width=q['angle'] * 2 if q['far'] and q['angle'] else (q['radius'] * 2 if q['radius'] else .02), at=q['distance'])
        far = {'street-lamp': 1.1}.get(k, float(im.max())); b.meta = dict(name=k, far=far, sky=g0, keyg=g1, gamma=G, metres=16., key=key); b.save(os.path.join(OUT, k + '.bin')); print(k, 'key', key, 'sizes MB', webp(k + '-far.webp', im, far, 90 if k != 'street-lamp' else 96), webp(k + '-ground.webp', gs, g0), webp(k + '-key.webp', gk, g1) if gk is not None else '-', 'sky number', env.sh(im)[0].round(2), flush=True)
