"""Does the face belong to the voice, and are picture and sound apart? Told by the lips: on M, B, P (and F, V) they must be nearly shut.
For every film: how low the opening ranks on those sounds, for shifts of the picture up to 0.3 s. usage: agree.py fit_dir sounds_dir said_dir out.json"""
import sys, json, glob, os, numpy as np
def rank(g): o = np.argsort(np.argsort(g)); return o / max(1, len(g) - 1)
def one(t, g, L, D=np.arange(-.30, .301, .02)):
    T = np.concatenate([np.arange(l[0][1] + .05, l[-1][2] - .05, .0167) for l in L]) if L else np.zeros(0)
    if len(T) < 300: return None
    r = rank(np.interp(T, t, g)); s = np.sort(np.interp(T, t, g)); R = lambda x: np.searchsorted(s, x) / len(s); ev = [(a, b) for l in L for p, a, b, i in l if p in ('M', 'B', 'P', 'F', 'V') and .025 < b - a < .2]; c = []
    if len(ev) < 5: return None
    for d in D: c.append(np.mean([R(np.interp(np.linspace(a, b, 5) + d, t, g).min()) for a, b in ev]))
    # against the same measure at places taken by chance
    rng = np.random.default_rng(1); ch = np.mean([R(np.interp(np.linspace(a, b, 5) + u, t, g).min()) for a, b in ev for u in rng.uniform(-1.2, 1.2, 12)]); i = int(np.argmin(c)); return dict(low=round(float(c[i]), 2), chance=round(float(ch), 2), lag=round(float(D[i]), 2), at0=round(float(c[len(D) // 2]), 2), n=len(ev), talk=round(len(T) * .0167))
if __name__ == '__main__':
    out, seen = {}, {}
    for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.npz'))):
        h = os.path.basename(f)[:-4]; j = os.path.join(sys.argv[2], h + '.json')
        if not os.path.exists(j): continue
        w = ' '.join(q[0] for q in json.load(open(os.path.join(sys.argv[3], h + '.json')))['W'][:25]); z = np.load(f); r = one(z['t'], z['m_gap'], json.load(open(j)))
        if r is None: out[h] = dict(ok=False, why='too little'); continue
        r['twin'] = w in seen; seen[w] = 1; r['ok'] = bool(r['chance'] - r['low'] > .12 and r['low'] < .30 and not r['twin']); out[h] = r; print(h[:6], r)
    json.dump(out, open(sys.argv[4], 'w')); print(sum(1 for r in out.values() if r['ok']), 'films stay, talk min', round(sum(r['talk'] for r in out.values() if r['ok']) / 60, 1))
