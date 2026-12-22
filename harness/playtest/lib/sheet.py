#!/usr/bin/env python3
# One sheet of a stretch's frames in order, each with its time: sheet.py OUT.jpg "t|file" ...
import sys
from PIL import Image, ImageDraw
out, items = sys.argv[1], [a.split('|', 1) for a in sys.argv[2:]]
cols = 3 if len(items) > 4 else 2
w, h = 640, 360
W = Image.new('RGB', (cols * w, -(-len(items) // cols) * h))
for i, (t, f) in enumerate(items):
    im = Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS)
    d = ImageDraw.Draw(im); d.rectangle((0, 0, 130, 16), fill=(0, 0, 0)); d.text((4, 3), t + ' s  ' + f.split('/')[-1].split('.')[0], fill=(255, 255, 255))
    W.paste(im, ((i % cols) * w, (i // cols) * h))
W.save(out, quality=84)
