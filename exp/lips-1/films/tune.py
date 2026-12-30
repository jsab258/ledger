"""The listener that lays the sounds puts the end of a W, R, Y or L in the middle of the glide. For the lips that is 30 to 90 ms too late: they part while the voice opens up.
Here the step from such a sound into its vowel is moved to the steepest rise of the loudness (page/speak.js, tune(), does the same for him).
usage: tune.py sounds said out"""
import sys, os, json, glob, numpy as np
VOWEL = set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split()); GLIDE = set('W R Y L'.split()); STEP = .005
def top(x, sr=16000):
    n = int(sr * STEP); m = len(x) // n; return np.log((x[:m * n].reshape(m, n) ** 2).mean(1) + 1e-9)
def tune(line, t):
    L = [list(q) for q in line]; e = np.exp(t); s = np.log(np.convolve(np.r_[e[:1], e, e[-1:]], np.ones(3) / 3, 'valid') + 1e-12); moved = []
    for a, b in zip(L, L[1:]):
        if a[0] not in GLIDE or b[0] not in VOWEL: continue
        lo, hi = max(a[1] + .3 * (a[2] - a[1]), b[1] - .10), min(b[1] + .5 * (b[2] - b[1]), b[1] + .04); best, at = 1.2, None
        for k in range(max(2, int(np.ceil(lo / STEP - .5))), min(len(s) - 3, int(hi / STEP - .5)) + 1):
            v = s[k + 2] - s[k - 2]
            if v > best: best, at = v, (k + .5) * STEP
        if at is not None: moved.append(at - b[1]); a[2] = b[1] = round(float(at), 4)
    return L, moved
if __name__ == '__main__':
    src, said, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); M = []; n = 0
    for f in sorted(glob.glob(src + '/*.json')):
        h = os.path.basename(f)[:-5]; x = np.fromfile(f'{said}/{h}.raw', np.int16) / 32768.; t = top(x); o = []
        for l in json.load(open(f)): q, m = tune(l, t); o.append(q); M += m; n += sum(a[0] in GLIDE and b[0] in VOWEL for a, b in zip(l, l[1:]))
        json.dump(o, open(f'{out}/{h}.json', 'w'))
    print('moved %d of %d steps, by ms (10, 25, 50, 75, 90 of a hundred):' % (len(M), n), np.percentile(1000 * np.array(M), [10, 25, 50, 75, 90]).round())
