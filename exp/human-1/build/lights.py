"""The three lights: what surrounds him, squeezed for the page."""
import numpy as np, cv2, os, sys, man, env, pack
from PIL import Image
OUT = os.environ.get('HUMAN_OUT', os.path.join(man.ROOT, 'dist')); os.makedirs(OUT, exist_ok=True)
def write(name, im, cut, gain, gamma=2.6, size=2048, knee=1e9):
    rest = im; b = pack.Box(); b.add('pre', pack.rgbe(env.prefilter(rest)), 'u8'); b.add('sh', env.sh(rest), 'f32'); b.save(os.path.join(OUT, name + '.bin'))
    s = cv2.resize(im, (size, size // 2), interpolation=cv2.INTER_AREA if im.shape[1] >= size else cv2.INTER_CUBIC); lum = s.max(2, keepdims=True); s = s * np.where(lum > knee, (knee + (lum - knee) * .40) / np.maximum(lum, 1e-6), 1); s = np.clip(s / gain, 0, 1) ** (1 / gamma); Image.fromarray((s * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, name + '.webp'), quality=88, method=5)
    print(name, 'sky', env.sh(rest)[0].round(2))
if __name__ == '__main__':
    for k, cap, gain in (('low-sun', 9, 5.5), ('grey-shade', 9, 1.7), ('street-lamp', 160, 9)): write(k, np.minimum(np.load(os.path.join(man.WORK, k + '.npy')), cap), 1e9, gain, knee=.30 if k == 'street-lamp' else 1e9)
