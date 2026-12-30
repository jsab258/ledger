"""Learns how the face goes with the sounds, from films of men talking: a small net from the sounds round a moment (and how loud they are) to about ten movements of the face.
usage: learn.py fit_dir sounds_dir said_dir out_dir [minutes]      (runs in the environment with torch)
1. every man's 383 numbers -> ten movements they all share; 2. the net; each man keeps his own size and habit apart, so the shared part stays clean; 3. how far sound and picture are apart in each film is found and taken out."""
import sys, os, glob, json, numpy as np, torch, torch.nn as nn, time
SND = 'SIL AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH'.split(); IX = {p: i for i, p in enumerate(SND)}
STEP = .02; OFF = np.array([-.28, -.20, -.14, -.10, -.06, -.03, 0, .03, .06, .10, .14, .20, .28]); LOFF = np.array([-.12, -.06, 0, .06, .12]); K = 10
def loud(x):
    """how loud, every 5 ms, against this man's own loud moments: 0..1 as in the page"""
    n = 80; k = len(x) // n; e = np.log((x[:k * n].reshape(k, n) ** 2).mean(1) + 1e-9); top = np.sort(e)[::-1]; lev = top[:max(1, k // 5)].mean(); return e, lev
def loudat(e, lev, t, w=.030):
    v = np.clip((e - lev + 5.2) / 5.2, 0, 1); g = np.exp(-.5 * (np.arange(-15, 16) * .005 / w) ** 2); g /= g.sum(); s = np.convolve(v, g, 'same'); return np.interp(t, np.arange(len(e)) * .005 + .0025, s)
def presence(line, t, soft=.012):
    """how much each sound is there at each moment, edges a little soft [T,40]"""
    from math import sqrt
    o = np.zeros((len(t), len(SND)), np.float32); f = lambda z: 1 / (1 + np.exp(-np.clip(z / soft * 1.7, -30, 30)))
    for p, a, b, *_ in line: o[:, IX.get(p, 0)] += f(t - a) - f(t - b)
    o[:, 0] += np.clip(1 - o.sum(1), 0, 1); return o
def inputs(line, e, lev, t, off=OFF):
    return np.concatenate([presence(line, t + d) for d in off] + [loudat(e, lev, t + d)[:, None].astype(np.float32) for d in LOFF], 1)
def movements(Es, A, k=K):
    """what the faces have in common: k movements, measured where it shows (lips and jaw, mm)"""
    Z = np.concatenate([E @ A for E in Es]); U, S, V = np.linalg.svd(Z.T @ Z / len(Z)); V = U[:, :k]; print('share of all movement, mm rms left:', [(j + 1, round(float(S[:j + 1].sum() / S.sum()), 3)) for j in range(k)]); return V
class Net(nn.Module):
    def __init__(s, n, k, men, hid=56):
        super().__init__(); s.a = nn.Linear(n, hid); s.b = nn.Linear(hid, hid); s.c = nn.Linear(hid, k); s.size = nn.Parameter(torch.zeros(men, k)); s.rest = nn.Parameter(torch.zeros(men, k))
    def forward(s, x, m=None):
        y = s.c(torch.tanh(s.b(torch.tanh(s.a(x))))); return y if m is None else y * torch.exp(s.size[m]) + s.rest[m]
def gather(fit, snd, said, A, minutes=1e9):
    men = []
    for f in sorted(glob.glob(os.path.join(fit, '*.npz'))):
        h = os.path.basename(f)[:-4]; j = os.path.join(snd, h + '.json')
        if not os.path.exists(j): continue
        L = json.load(open(j))
        if not L: continue
        z = np.load(f); t, E, err, off = z['t'], z['E'], z['err'], z['fit']; x = np.fromfile(os.path.join(said, h + '.raw'), np.int16) / 32768.; e, lev = loud(x); good = (err < max(2.2, np.percentile(err, 60) * 1.6)) & (off < 3.2); parts = []
        for line in L:
            a, b = line[0][1] + .08, line[-1][2] - .08; T = np.arange(a, b, STEP); i = np.searchsorted(t, T); i = np.clip(i, 1, len(t) - 1); hole = (t[i] - t[i - 1]) > .09; bad = hole | ~good[i] | ~good[i - 1]
            if len(T) < 40 or bad.mean() > .1: continue
            parts.append((line, T))
        if sum(len(T) for _, T in parts) * STEP < 5: continue
        men.append(dict(h=h, t=t, E=E, e=e, lev=lev, parts=parts, lag=0., k=float(z['k'])))
    tot = sum(len(T) for m in men for _, T in m['parts']) * STEP / 60; print(len(men), 'men,', round(tot, 1), 'minutes of talk with sounds'); return men
def at(m, T): return np.stack([np.interp(T + m['lag'], m['t'], m['E'][:, i]) for i in range(m['E'].shape[1])], 1).astype(np.float32)
def main(fit, snd, said, out, A):
    os.makedirs(out, exist_ok=True); torch.manual_seed(3); rng = np.random.default_rng(3); torch.set_num_threads(3); men = gather(fit, snd, said, A)
    for m in men: m['X'] = [inputs(l, m['e'], m['lev'], T) for l, T in m['parts']]; m['Es'] = [at(m, T) for _, T in m['parts']]
    keep = []
    for m in men:                                                                                                        # films where the face hardly follows, or trembles, teach nothing
        Z = np.concatenate([E @ A for E in m['Es']]); m['std'] = Z.std(0); r = np.sqrt((Z.std(0) ** 2).sum()); v = np.concatenate([np.diff(E @ A, axis=0) for E in m['Es']]); m['lively'] = float(r); m['shake'] = float(np.sqrt((v ** 2).sum(1).mean()) / r); keep.append(m['shake'] < .55)
    print('lively', np.percentile([m['lively'] for m in men], [10, 50, 90]).round(1), 'shake', np.percentile([m['shake'] for m in men], [10, 50, 90]).round(2)); men = [m for m, k in zip(men, keep) if k]
    med = np.median([m['lively'] for m in men]); V = movements([(E - E.mean(0)) * (med / m['lively']) for m in men for E in m['Es']], A); P = A @ V                                 # 383 -> k
    for m in men: m['Y'] = [E @ P for E in m['Es']]
    s = np.sqrt(np.mean([np.concatenate(m['Y']).var(0) for m in men], 0)); print('size of each movement, mm:', s.round(1)); test = set(rng.permutation(len(men))[:max(1, len(men) // 7)].tolist()); n = men[0]['X'][0].shape[1]; lossw = torch.tensor(np.maximum(s, .05 * s[0]) / s[0], dtype=torch.float32); W = 32
    def windows(ids): return [(i, p, a) for i in ids for p in range(len(men[i]['X'])) for a in range(0, len(men[i]['X'][p]) - W, W // 2)]
    def batch(w): return (torch.from_numpy(np.stack([men[i]['X'][p][a:a + W] for i, p, a in w])), torch.from_numpy(np.stack([(men[i]['Y'][p][a:a + W] / s).astype(np.float32) for i, p, a in w])), torch.tensor([i for i, _, _ in w])[:, None])
    def train(ids, steps, net=None):
        net = net or Net(n, K, len(men)); w = windows(ids); o = torch.optim.AdamW([dict(params=[q for k, q in net.named_parameters() if k not in ('size', 'rest')], weight_decay=2e-2), dict(params=[net.size, net.rest], weight_decay=0, lr=1e-2)], lr=2.5e-3); sch = torch.optim.lr_scheduler.CosineAnnealingLR(o, steps); net.train(); acc = 0
        for i in range(steps):
            x, y, m = batch([w[k] for k in rng.integers(0, len(w), 48)]); drop = (torch.rand(x.shape[0], 1, x.shape[2]) > .06).float(); q = net(x * drop, m); d = (q - y) * lossw; v = (torch.diff(q, dim=1) - torch.diff(y, dim=1)) * lossw; l = (d ** 2).mean() + 3.0 * (v ** 2).mean() + 2e-3 * (net.size ** 2).mean() + 2e-3 * (net.rest ** 2).mean(); o.zero_grad(); l.backward(); nn.utils.clip_grad_norm_(net.parameters(), 1.); o.step(); sch.step(); acc += float(l)
            if (i + 1) % 1000 == 0: print('  step', i + 1, 'loss', round(acc / 1000, 4), flush=True); acc = 0
        return net.eval()
    def corr(a, b): a = a - a.mean(0); b = b - b.mean(0); return (a * b).sum(0) / np.sqrt((a ** 2).sum(0) * (b ** 2).sum(0) + 1e-9)
    def look(net, ids):
        o = []
        for i in ids:
            with torch.no_grad(): q = np.concatenate([net(torch.from_numpy(x)).numpy() for x in men[i]['X']])
            o.append(corr(q, np.concatenate(men[i]['Y']) / s))
        return np.array(o)
    allm = [i for i in range(len(men)) if i not in test]; net = train(allm, 2500)
    for r in range(2):                                                                                                   # sound and picture apart? shift each film to where it fits best
        for i, m in enumerate(men):
            with torch.no_grad(): q = [net(torch.from_numpy(x)).numpy() for x in m['X']]
            best = max(((lambda L_: (np.mean([np.nan_to_num(corr(a[:, :4], (lambda mm: at(mm, T))(dict(m, lag=L_)) @ P[:, :4])).mean() * len(a) for a, (_, T) in zip(q, m['parts'])]), L_))(L0) for L0 in np.arange(-.20, .201, .02)), key=lambda z: z[0]); m['lag'] = float(best[1]); m['Es'] = [at(m, T) for _, T in m['parts']]; m['Y'] = [E @ P for E in m['Es']]
        print('apart (ms): middle', round(1000 * np.median([m['lag'] for m in men])), 'spread', np.percentile([1000 * m['lag'] for m in men], [10, 25, 75, 90]).round(), 'agreement on men it never saw', look(net, sorted(test)).mean(0).round(2)); net = train(allm, 3000)
    c = look(net, sorted(test)); print('men it never saw:', c.mean(0).round(2), 'best man', c.mean(1).max().round(2)); c = look(net, allm); print('men it learned from:', c.mean(0).round(2)); final = train(list(range(len(men))), 6000)
    # how much livelier real faces are than the average of them
    q = [np.concatenate([final(torch.from_numpy(x)).detach().numpy() for x in m['X']]) for m in men]; real = np.sqrt(np.mean([(np.concatenate(m['Y']) / s).var(0) for m in men], 0)); made = np.sqrt(np.mean([a.var(0) for a in q], 0)); gain = np.clip(real / made, 1, 1.8); print('gain', gain.round(2))
    E = np.concatenate([e for m in men for e in m['Es']]); C = np.concatenate([y for m in men for y in m['Y']]) / s; E0 = E - E.mean(0); C0 = C - C.mean(0); L_ = np.linalg.solve(C0.T @ C0 + 1e-3 * np.eye(K) * len(C), C0.T @ E0)                                                                          # what one unit of each movement is in the 383 numbers
    # silence is his resting face: the mouth starts and ends there
    sil = np.concatenate([(np.concatenate(m['Y']) / s)[np.concatenate(m['X'])[:, 6 * len(SND)] > .9] for m in men if (np.concatenate(m['X'])[:, 6 * len(SND)] > .9).any()]); rest = np.median(sil, 0) if len(sil) else np.zeros(K); st = {k: v.detach().numpy() for k, v in final.state_dict().items()}
    np.savez(os.path.join(out, 'learned.npz'), L=L_.astype(np.float32), s=s, gain=gain, rest=rest, size=st['size'], habit=st['rest'], off=OFF, loff=LOFF, snd=np.array(SND), lively=[m['lively'] for m in men], men=[m['h'] for m in men], lag=[m['lag'] for m in men], **{k.replace('.', '_'): v for k, v in st.items() if k[0] in 'abc'}); print('kept in', out)
if __name__ == '__main__': main(*sys.argv[1:5], np.load(sys.argv[5])['A'].astype(np.float32))
