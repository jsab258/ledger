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
def cut(x, s, W):
    """the stretch alone: up to the words before and after it, soft edges, a little quiet on both sides -> samples, time of the first"""
    i0 = next(i for i, w in enumerate(W) if abs(w[1] - s[0][1]) < 1e-6); i1 = i0 + len(s) - 1; a = max(0, s[0][1] - .16, W[i0 - 1][2] + .01 if i0 else 0); b = min(len(x) / 16000, s[-1][2] + .18, W[i1 + 1][1] - .02 if i1 + 1 < len(W) else 1e9); y = x[int(a * 16000):int(b * 16000)].astype(np.float64); n = min(320, len(y) // 4); r = np.linspace(0, 1, n); y[:n] *= r; y[-n:] *= r[::-1]; g = np.random.default_rng(1).normal(size=3200) * max(4., np.percentile(np.abs(y), 5)); return np.concatenate([g, y, g]).clip(-32768, 32767).astype(np.int16), a - .2
def fit(x, s, W, deep=0):
    y, a = cut(x, s, W)
    try: r = lay(y, [w[0] for w in s])
    except Exception: r = None
    if r is not None:
        o, at = r; off = [abs((at[i][0] + at[i][1]) / 2 + a - (w[1] + w[2]) / 2) for i, w in enumerate(s) if i in at]
        if len(off) == len(s) and np.median(off) < .09 and np.mean(np.array(off) > .2) < .15: return [[[p, round(q + a, 3), round(e + a, 3), i] for p, q, e, i in o]]
    if len(s) < 6 or deep > 1: return []
    k = max(range(2, len(s) - 2), key=lambda i: s[i][1] - s[i - 1][2]); return fit(x, s[:k], W, deep + 1) + fit(x, s[k:], W, deep + 1)                 # no way through: in two halves, at the longest pause
def one(f, said):
    x = np.fromfile(said[:-5] + '.raw', np.int16); W = json.load(open(said))['W']; st = stretches(W); return [q for s in st for q in fit(x, s, W)], len(st)
if __name__ == '__main__':
    os.makedirs(sys.argv[3], exist_ok=True); tot = 0
    for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.npz'))):
        h = os.path.basename(f)[:-4]; s = os.path.join(sys.argv[2], h + '.json'); o = os.path.join(sys.argv[3], h + '.json')
        if os.path.exists(o) or not os.path.exists(s): continue
        L, n = one(f, s); json.dump(L, open(o, 'w')); t = sum(l[-1][2] - l[0][1] for l in L); tot += t; print(h[:8], 'kept', len(L), 'of', n, 'stretches, %.0f s' % t, 'all %.1f min' % (tot / 60), flush=True)
