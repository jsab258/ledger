"""The three lights: what surrounds him, squeezed for the page."""
import numpy as np, cv2, os, sys, man, env, pack
from PIL import Image
OUT = os.environ.get('HUMAN_OUT', os.path.join(man.ROOT, 'dist')); os.makedirs(OUT, exist_ok=True)
def write(name, im, cut, gain, gamma=2.6, size=2048):
    rest, D, E = env.key_out(im, cut); b = pack.Box(); b.add('pre', pack.rgbe(env.prefilter(rest)), 'u8'); b.add('sh', env.sh(rest), 'f32'); b.save(os.path.join(OUT, name + '.bin'))
    s = cv2.resize(im, (size, size // 2), interpolation=cv2.INTER_AREA if im.shape[1] >= size else cv2.INTER_CUBIC); s = np.clip(s / gain, 0, 1) ** (1 / gamma); Image.fromarray((s * 255 + .5).astype(np.uint8)).save(os.path.join(OUT, name + '.webp'), quality=88, method=5)
    print(name, 'key from', D.round(3), 'strength', E.round(2), 'sky', env.sh(rest)[0].round(2))
if __name__ == '__main__':
    src = '/home/user/mrdoob/three.js/examples/textures/equirectangular/'
    write('low-sun', env.read(src + 'venice_sunset_1k.hdr'), 12, 24)
