"""The ruler. Reads what say.mjs wrote (what his face does 60 times a second), moves the real points of his lips and teeth with it, and measures against the sound itself:
lips shut on every M B P, teeth on the lip for F V, how late or early, shut within 0.2 s of silence, no trembling, no jump where live pieces join.
The moments of the sound are taken from the sound (where its brightness falls and comes back), near the place the listener gives; the mouth never saw these.
usage: ruler.py states_dir lines_dir [way,way]        needs HUMAN_WORK (moves.npz) """
import sys, os, json, glob, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../../human-1/build'))
import man, teeth
FPS = 60; SR = 16000
class Mouth:
    def __init__(s, other=os.environ.get('HEAD2')):
        if other: return s.another(np.load(other))
        g = man.load(); I = man.identity(g); G = {k: np.where(v > .5)[0] for k, v in g.groups.items()}; bare = g.bind(I); s.P = bare * 1000; drawn = teeth.make(g, bare.copy(), log=lambda *a: None)[0] * 1000; [s.P.__setitem__(G[k], drawn[G[k]]) for k in ('upper_teeth', 'lower_teeth')]          # his teeth as they are drawn (worn, the upper row 3 mm higher), not as the model has them
        z = np.load(os.path.join(man.WORK, 'moves.npz')); s.names = [str(n) for n in z['names']]; D = z['D'] * 1000.; P = s.P
        iu, il, ut, lt = G['inner_upper_lip'], G['inner_lower_lip'], G['upper_teeth'], G['lower_teeth']; mid = lambda i, w: i[np.abs(P[i, 0]) < w]; s.iu, s.il = iu[np.argsort(P[iu, 0])], il[np.argsort(P[il, 0])]; lr = np.concatenate([G['inner_lower_lip'], G['lower_lip_region']]); lr = np.unique(lr[(np.abs(P[lr, 0]) < 9) & (P[lr, 2] > 112)]); tu = mid(ut, 9); s.edge = tu[P[tu, 1] < P[tu, 1].min() + 1.0]; s.lr = lr; s.lt = mid(lt, 9); s.use = {k: (P[v], D[:, v]) for k, v in dict(iu=s.iu, il=s.il, edge=s.edge, lr=s.lr, lt=s.lt).items()}
    def another(s, z):
        """a head of another make, as carry.py wrote it"""
        P = s.P = z['V'].astype(float); D = z['D'].astype(float); s.names = [str(n) for n in z['names']]; sd = z['side']; skin = (z['part'] == 1); up, low = z['up'], z['low']; x0 = np.abs(P[up, 0]).max(); near = lambda c, sg: np.array([v for v in np.where(skin & (np.abs(P[:, 0]) < x0) & (sd * sg > 0))[0] if np.linalg.norm(P[c] - P[v], axis=1).min() < 3.2]); U, L = near(up, -1), near(low, 1)
        def line(ids, sg): o = [ids[(np.abs(P[ids, 0] - x) < 1.3)] for x in np.linspace(-x0 + 1.5, x0 - 1.5, 25)]; o = [i[np.argmin(sg * P[i, 1])] for i in o if len(i)]; o = np.array(list(dict.fromkeys(o))); return o[np.argsort(P[o, 0])]
        s.iu, s.il = line(U, 1), line(L, -1); ends = z['up'][[0, -1]]; ends = ends[np.argsort(P[ends, 0])]; s.iu = np.r_[ends[0], s.iu, ends[1]]; ut, lt = z['upper_teeth'], z['lower_teeth']; m = ut[np.abs(P[ut, 0]) < 7]; s.edge = m[P[m, 1] < P[m, 1].min() + .6]; s.edge = s.edge[P[s.edge, 2] > np.median(P[s.edge, 2]) - .5]; s.lt = lt[np.abs(P[lt, 0]) < 7]; s.lr = np.where(skin & (np.abs(P[:, 0]) < 7) & (sd > .3) & (P[:, 1] > P[z['named'][57], 1] - 1) & (P[:, 1] < -20) & (P[:, 2] > P[s.edge, 2].mean() - 2))[0]
        s.use = {k: (P[i], D[:, i]) for k, i in dict(iu=s.iu, il=s.il, lt=s.lt, edge=s.edge, lr=s.lr).items()}
    def track(s, W):
        """W: list of dicts of weights -> measures over time (mm)"""
        A = np.zeros((len(W), len(s.names))); ix = {n: i for i, n in enumerate(s.names)}
        for t, w in enumerate(W):
            for n, v in w.items():
                if n in ix: A[t, ix[n]] = v
        at = {k: p[None] + np.tensordot(A, d, 1) for k, (p, d) in s.use.items()}; iu, il = at['iu'], at['il']; x = s.P[s.iu, 0]; c = np.abs(x) < 8; w = np.abs(x) < 14; xl = s.P[s.il, 0]
        lo = np.stack([np.interp(x, xl, il[t, :, 1]) for t in range(len(W))]); gap = iu[:, :, 1] - lo; edge = at['edge'][:, :, 1].min(1); top = at['lr'][:, :, 1].max(1); zlip = at['lr'][np.arange(len(W)), at['lr'][:, :, 1].argmax(1), 2]
        return dict(gap=gap[:, c].mean(1), widest=gap[:, w].max(1), width=iu[:, -1, 0] - iu[:, 0, 0], jaw=-(at['lt'][:, :, 1].max(1) - s.P[s.lt, 1].max()), touch=top - edge, forward=zlip - at['edge'][:, :, 2].mean(1))
def bright(x):
    """loudness between 700 and 5000 Hz in 2.5 ms steps, natural log: it falls when the lips shut and jumps back when they part"""
    n = 40; w = np.hanning(200); X = np.concatenate([np.zeros(100), x, np.zeros(200)]); k = len(x) // n; f = np.fft.rfftfreq(512, 1 / SR); b = (f > 700) & (f < 5000); return np.array([np.log((np.abs(np.fft.rfft(X[i * n:i * n + 200] * w, 512))[b] ** 2).mean() + 1e-7) for i in range(k)])
def edge(B, t, sign, reach=.045):
    """the steepest fall (sign -1) or rise (+1) of brightness near t"""
    d = np.convolve(B, [1, 1, 1, 0, -1, -1, -1], 'same') / 3 * sign; i0 = max(0, int((t - reach) / .0025)); i1 = min(len(B) - 1, int((t + reach) / .0025) + 1); i = i0 + int(np.argmax(d[i0:i1 + 1] - .012 * np.abs(np.arange(i0, i1 + 1) - t / .0025))); return i * .0025, d[i]
RELEASE = {'M': 1.0, 'B': .66, 'P': .60}
def events(line, x):
    """[kind, sound, moment it begins, moment it ends] out of the sound, near where the whole line was laid"""
    B = bright(x); L = [q for q in line]; out = []
    for i, (p, a, b, k) in enumerate(L):
        if p in RELEASE:
            prev, nxt = L[i - 1] if i else ['SIL'], L[i + 1] if i + 1 < len(L) else ['SIL']; t0 = a; t1 = a + (b - a) * RELEASE[p]
            if prev[0] in RELEASE or prev[0] in 'FV': t0 = a
            elif prev[0] != 'SIL': t0, _ = edge(B, a, -1)
            if nxt[0] in RELEASE: continue
            t1, _ = edge(B, t1, +1); j = i
            while j and L[j - 1][0] in RELEASE: j -= 1; t0 = L[j][1] if L[j - 1][0] == 'SIL' or not j else edge(B, L[j][1], -1)[0]
            out.append(['shut', p, t0, max(t1, t0 + .02), prev[0] == 'SIL'])
        elif p in 'FV' and p != 'SIL': out.append(['bite', p, a, b, False])
    return out
def spans(line):
    """stretches of speech, and the silences after them"""
    S = [q for q in line if q[0] != 'SIL']; out = [[S[0][1], S[0][2]]]
    for q in S[1:]:
        if q[1] - out[-1][1] > .24: out.append([q[1], q[2]])
        else: out[-1][1] = q[2]
    return out
def measure(M, d, w, x):
    W = [{**{k: v for k, v in b['w'].items()}, **{}} for b in d['body']]; Q = [dict(b) for b in W]
    for q, m in zip(Q, d['ways'][w]):
        for n, v in m.items(): q[n] = q.get(n, 0) + v
    # the breath before a sentence is measured by itself: the times of the sounds are taken without it, the silence with it
    air = d.get('air') if w in ('words', 'films', 'together') else None; air = air.get(w) if isinstance(air, dict) else air; full = None
    if air and any(air):
        full = M.track(Q)['gap']; Q = [{n: v - a.get(n, 0) for n, v in q.items()} for q, a in zip(Q, air)]
    m = M.track(Q); t = np.arange(len(Q)) / FPS - d['lead']; g = m['gap']; r = dict(late=[], miss=[], notes=[]); line = d['true']; f = lambda s: int(np.clip(round((s + d['lead']) * FPS), 0, len(g) - 1)); gi = lambda s: np.interp(s, t, g)
    for kind, p, a, b, first in events(line, x):
        i0, i1 = f(a - .12), f(b + .12); fine = np.arange(a - .12, b + .12, .002)
        if kind == 'shut':
            on = gi(fine) < .45; on2 = np.interp(fine, t, m['widest']) < 1.0; ok = on & on2 & (fine > a - .07) & (fine < b + .07)
            if not ok.any(): r['miss'].append((p, round(a, 2), 'gap %.1f mm' % gi(fine[(fine > a - .02) & (fine < b + .02)]).min())); continue
            k = np.flatnonzero(ok); mid = k[np.argmin(np.abs(fine[k] - (a + b) / 2))]; lo = mid
            while lo > 0 and on[lo - 1]: lo -= 1
            hi = mid
            while hi < len(on) - 1 and on[hi + 1]: hi += 1
            if not first: r['late'].append(('shuts ' + p, round(a, 2), 1000 * (fine[lo] - a)))
            r['late'].append(('parts ' + p, round(b, 2), 1000 * (fine[hi] - b)))
        else:
            c = (fine > a + .2 * (b - a)) & (fine < b - .1 * (b - a)); tt = np.interp(fine, t, m['touch']); vis = gi(fine); fw = np.interp(fine, t, m['forward']); ok = (tt > .8) & (vis > .5) & (vis < 4.6) & (fw < 3.7)          # the lip stands up over the edge of the upper teeth, drawn back under them, and the lips do not meet
            if not (ok & c).any(): r['miss'].append((p, round(a, 2), 'lip %.1f mm up the teeth, %.1f before them, gap %.1f' % (tt[c].mean(), fw[c].mean(), vis[c].mean()))); continue
            k = np.flatnonzero(ok & c); lo = k[0]
            while lo > 0 and ok[lo - 1]: lo -= 1
            r['late'].append(('bites ' + p, round(a, 2), 1000 * max(fine[lo] - a - .02, min(0, fine[lo] - a + .06))))
    sp = spans(line); shut = []
    for i, (a, b) in enumerate(sp):
        k = f(b + .2); end = f(sp[i + 1][0] - .17) if i + 1 < len(sp) else len(g) - 1; shut.append(float(g[k]));
        if end > k: shut.append(float(g[k:end + 1].max()))
        if full is not None:
            shut.append(float(full[k])); r.setdefault('breath', []).append(float(full[k:f(sp[i + 1][0]) + 1].max(initial=0)) if i + 1 < len(sp) else 0)
        # he begins to open when the sound begins, no sooner than a breath before
        first = next(q for q in line if q[1] >= a - .01 and q[0] != 'SIL')
        if first[0] not in RELEASE and first[0] not in 'FV':
            fine = np.arange(a - .3, a + .3, .002); wi = np.interp(fine, t, m['width']); on = (gi(fine) > .8) | (wi < wi[0] - 2);          # on W and OO a mouth begins by narrowing, not by opening
            k = int(np.searchsorted(fine, a + .06))
            if on[k]:
                while k > 0 and on[k - 1]: k -= 1
            else: k = k + int(np.argmax(on[k:])) if on[k:].any() else len(fine) - 1
            r['late'].append(('opens', round(a, 2), 1000 * (fine[k] - a)))
    r['shut'] = max(shut) if shut else 0
    if full is not None: k0 = f(sp[0][0]); r['breath'] = [float(full[:k0].max())] + r.get('breath', [])
    # trembling: small back-and-forth quicker than a mouth can speak (.2 mm is less than one point of the picture at twice the page's size)
    h = np.convolve(g, [.25, .5, .25], 'same'); v = np.diff(h); turn = np.flatnonzero((v[1:] * v[:-1] < 0)) + 1; n = 0
    for a, b, c in zip(turn[:-2], turn[1:-1], turn[2:]):
        if c - a <= 6 and .2 < abs(h[b] - h[a]) < 1.2 and .2 < abs(h[c] - h[b]) < 1.2: n += 1
    r['tremble'] = n / (len(g) / FPS); quiet = np.array([all(not (a - .2 < s < b + .22) for a, b in sp) for s in t]); r['still'] = float(np.abs(np.diff(g))[quiet[1:]].max()) if quiet.any() else 0
    J = [j for j in d.get('joins', []) if 2 < j < len(g) - 2]; acc = np.abs(np.diff(g, 2)); r['jump'] = None
    if J: a_ = np.array([acc[j - 2:j + 1].max() for j in J]); rest = np.array([acc[j - 2:j + 1].max() for j in range(3, len(g) - 3) if min(abs(j - q) for q in J) >= 2]); r['jump'] = (float(np.percentile(a_, 95)), float(np.percentile(rest, 95)), float(a_.max()), float(rest.max()))
    r['open'] = float(np.percentile(g[~quiet], 90)); r['wide'] = float(np.ptp(m['width'][~quiet])); r['jaw'] = float(np.percentile(m['jaw'][~quiet], 95)); r['track'] = m; r['t'] = t; return r
def report(sd, ld, ways=None, show=True):
    M = Mouth(); out = {}
    for f in sorted(glob.glob(os.path.join(sd, '*.json'))):
        d = json.load(open(f)); x = np.fromfile(os.path.join(ld, d['line'] + '.raw'), np.int16) / 32768.
        for w in ways or d['ways']:
            if w in d['ways']: out[(d['line'], d['kind'], w)] = measure(M, d, w, x)
    if show:
        ws = list(dict.fromkeys(k[2] for k in out))
        for w in ws:
            print('==', w); al = []
            for (l, kd, w_), r in out.items():
                if w_ != w: continue
                L = [q[2] for q in r['late']]; al += L; bad = [(a, b, round(c)) for a, b, c in r['late'] if c > 60 or c < -40]; j = r['jump']
                print(f"  {l:8s}{kd:9s} missed {len(r['miss'])} {r['miss'] if r['miss'] else ''}  late {max(L) if L else 0:4.0f} early {min(L) if L else 0:4.0f} ms {bad if bad else ''}  open after silence {r['shut']:.1f} mm  tremble {r['tremble']:.2f}/s  still {r['still']:.2f}  opens {r['open']:.1f} mm, jaw {r['jaw']:.1f}, width {r['wide']:.1f}" + (f"  breath {'/'.join('%.1f' % b for b in r['breath'])} mm" if r.get('breath') else '') + (f"  joins {j[0]:.2f} against {j[1]:.2f} (worst {j[2]:.2f}, {j[3]:.2f})" if j else ''))
    return out
if __name__ == '__main__': report(sys.argv[1], sys.argv[2], sys.argv[3].split(',') if len(sys.argv) > 3 else None)
