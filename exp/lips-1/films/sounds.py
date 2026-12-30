"""When each sound falls in the films: the words a recogniser was sure of are laid over the sound (pocketsphinx, BSD), stretch by stretch.
A stretch is kept only if both agree when the words are said. usage: sounds.py read_dir said_dir out_dir"""
import sys, os, glob, json, tempfile, re, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../speech'))
import cmudict, pocketsphinx
from pocketsphinx import Decoder
D = cmudict.dict(); MODEL = pocketsphinx.get_model_path(); BR = {}
def stretches(W):
    """words he surely said, on end; an unsure word breaks the stretch"""
    out, cur = [], []
    for w, a, b, c in W:
        ok = c > .62 and w.lower() in D and (len(w) > 1 or w in 'AI') and b - a < 1.6
        if ok and cur and a - cur[-1][2] > .7: out.append(cur); cur = []
        if ok: cur.append((w.lower(), a, b, c))
        elif cur: out.append(cur); cur = []
        if len(cur) >= 14: out.append(cur); cur = []
    if cur: out.append(cur)
    return [s for s in out if len(s) >= 3 and np.mean([w[3] for w in s]) > .80]
def lay(pcm, words):
    d = os.path.join(tempfile.mkdtemp(), 'd.dict'); names = []
    with open(d, 'w') as f:
        for i, w in enumerate(words):
            for j, p in enumerate(D[w][:4]): f.write('w%d%s%s %s\n' % (i, re.sub('[^a-z]', '', w), '(%d)' % (j + 1) if j else '', ' '.join(re.sub(r'\d', '', q) for q in p)))
            names.append('w%d%s' % (i, re.sub('[^a-z]', '', w)))
    dec = Decoder(hmm=os.path.join(MODEL, 'en-us/en-us'), dict=d, lm=None, loglevel='FATAL', beam=1e-80, wbeam=1e-60, pbeam=1e-80, dither=False); dec.set_align_text(' '.join(names)); dec.start_utt(); dec.process_raw(pcm.tobytes(), full_utt=True); dec.end_utt()
    if dec.hyp() is None: return None
    dec.set_alignment(); dec.start_utt(); dec.process_raw(pcm.tobytes(), full_utt=True); dec.end_utt(); out = []; at = {}
    for w in dec.get_alignment():
        m = re.match(r'w(\d+)', w.name); 
        for p in w:
            if m: at.setdefault(int(m[1]), [p.start * .01, 0])[1] = (p.start + p.duration) * .01
            out.append([p.name if m else 'SIL', p.start * .01, (p.start + p.duration) * .01, int(m[1]) if m else -1])
    return out, at
def one(f, said):
    x = np.load(f)['x']; L = []; tried = 0
    for s in stretches(json.load(open(said))):
        a, b = max(0, s[0][1] - .22), min(len(x) / 16000, s[-1][2] + .25); tried += 1
        try: r = lay(x[int(a * 16000):int(b * 16000)], [w[0] for w in s])
        except Exception: r = None
        if r is None: continue
        o, at = r; off = [abs((at[i][0] + at[i][1]) / 2 + a - (w[1] + w[2]) / 2) for i, w in enumerate(s) if i in at]
        if len(off) < len(s) or np.median(off) > .09 or np.mean(np.array(off) > .2) > .15: continue
        L.append([[p, round(q + a, 3), round(e + a, 3), i] for p, q, e, i in o])
    return L, tried
if __name__ == '__main__':
    os.makedirs(sys.argv[3], exist_ok=True); tot = 0
    for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.npz'))):
        h = os.path.basename(f)[:-4]; s = os.path.join(sys.argv[2], h + '.json'); o = os.path.join(sys.argv[3], h + '.json')
        if os.path.exists(o) or not os.path.exists(s): continue
        L, n = one(f, s); json.dump(L, open(o, 'w')); t = sum(l[-1][2] - l[0][1] for l in L); tot += t; print(h[:8], 'kept', len(L), 'of', n, 'stretches, %.0f s' % t, 'all %.1f min' % (tot / 60), flush=True)
