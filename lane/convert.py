from PIL import Image
import os
J = '/home/claude/jobs/L01'
src_o6 = os.path.join(J, 'build/artifacts/keyframes/C5')
src_s2s = os.path.join(J, 'build/artifacts/ax11/C5')
out = os.path.join(J, 'lane/frames')
os.makedirs(out, exist_ok=True)
for f in os.listdir(out):
    if f.endswith('.jpg'):
        os.remove(os.path.join(out, f))
# the six frames this brief asks for: O6 by day 01 to 05, and the walk's third street frame
kinds = ['start', 'checkpoint', 'checkpoint', 'checkpoint', 'checkpoint', 'end']
d = os.path.join(src_o6, 'C5-1990')
for i, k in enumerate(kinds[:5], 1):
    p = os.path.join(d, '%02d-%s.png' % (i, k))
    im = Image.open(p).convert('RGB')
    w = 1600
    h = round(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    im.save(os.path.join(out, 'o6-1990-%02d.jpg' % i), 'JPEG', quality=86, optimize=True)
p = os.path.join(src_s2s, '1990-03-normal.png')
im = Image.open(p).convert('RGB')
w = 1600
h = round(im.height * w / im.width)
im = im.resize((w, h), Image.LANCZOS)
im.save(os.path.join(out, 'street-to-shop-1990-03.jpg'), 'JPEG', quality=86, optimize=True)
for f in sorted(os.listdir(out)):
    print(f, os.path.getsize(os.path.join(out, f)))
