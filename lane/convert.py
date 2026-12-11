from PIL import Image
import os
J = '/home/claude/jobs/J05'
src_o6 = os.path.join(J, 'build/artifacts/keyframes/C5')
src_s2s = os.path.join(J, 'build/artifacts/ax11/C5')
out = os.path.join(J, 'lane/frames')
kinds = ['start', 'checkpoint', 'checkpoint', 'checkpoint', 'checkpoint', 'end']
for seed in ('1990', '20261207'):
    d = os.path.join(src_o6, 'C5-' + seed)
    for i, k in enumerate(kinds, 1):
        p = os.path.join(d, '%02d-%s.png' % (i, k))
        im = Image.open(p).convert('RGB')
        w = 1600
        h = round(im.height * w / im.width)
        im = im.resize((w, h), Image.LANCZOS)
        im.save(os.path.join(out, 'o6-%s-%02d.jpg' % (seed, i)), 'JPEG', quality=86, optimize=True)
    for k in ('02', '03'):
        p = os.path.join(src_s2s, '%s-%s-normal.png' % (seed, k))
        im = Image.open(p).convert('RGB')
        w = 1600
        h = round(im.height * w / im.width)
        im = im.resize((w, h), Image.LANCZOS)
        im.save(os.path.join(out, 'street-to-shop-%s-%s.jpg' % (seed, k)), 'JPEG', quality=86, optimize=True)
print('done')
