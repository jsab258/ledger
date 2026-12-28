"""set-how.py how.json : writes tuned constants (rounded) back into HOW of src/walker.js"""
import sys, re, json; f = __file__.replace('tools/set-how.py', 'src/walker.js'); s = open(f).read(); a = s.index('export const HOW = {'); b = s.index('\n};', a); h = s[a:b]
for k, v in json.load(open(sys.argv[1])).items():
    n = re.sub(r'(?<![\w.])' + k + r': -?[\d.]+', f'{k}: {float(f"{v:.3g}"):g}', h); print('' if n != h else 'same/missing', k, v) if n == h else None; h = n
open(f, 'w').write(s[:a] + h + s[b:])
