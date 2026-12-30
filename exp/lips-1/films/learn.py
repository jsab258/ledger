"""Learns how the face goes with the sounds, from films of men talking: a small net from the sounds round a moment (and how loud they are) to about ten movements of the face.
usage: learn.py fit_dir sounds_dir said_dir agree.json out_dir A.npz      (runs in the environment with torch)
1. every man's 383 numbers -> ten movements they all share; 2. the net; each man keeps his own size and habit apart, so the shared part stays clean; 3. how far sound and picture are apart in each film is found and taken out."""
import sys, os, glob, json, numpy as np, torch, torch.nn as nn, time
SND = 'SIL AA AE AH AO AW AY B CH D DH EH ER EY F G HH IH IY JH K L M N NG OW OY P R S SH T TH UH UW V W Y Z ZH'.split(); IX = {p: i for i, p in enumerate(SND)}
STEP = .02; OFF = np.array([-.28, -.20, -.14, -.10, -.06, -.03, 0, .03, .06, .10, .14, .20, .28]); LOFF = np.array([-.12, -.06, 0, .06, .12]); K = 4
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
def movements(men, A, med, k=K):
    """what the faces have in common when they speak: the mean face of every sound (by what stands before it and after it) spans the movements; what a face does for itself stays out. Measured where it shows (lips and jaw, mm)"""
    kind = {p: i for i, g in enumerate(('SIL', 'AA AE AH AO AW AY EH ER EY HH IH IY', 'OW OY UH UW W R', 'M B P F V', 'D T N L S Z TH DH K G NG Y CH JH SH ZH')) for p in g.split()}; acc = {}
    for m in men:
        mean = np.concatenate(m['Es']).mean(0)
        for (line, T), E in zip(m['parts'], m['Es']):
            Z = ((E - mean) * (med / m['lively'])) @ A; ph = [q[0] for q in line]
            for i, (p, a, b, *_) in enumerate(line):
                w = (T >= a) & (T < b)
                if not w.any(): continue
                for key in ((p,), (p, 'after', kind.get(ph[i - 1], 0) if i else 0), (p, 'before', kind.get(ph[i + 1], 0) if i + 1 < len(ph) else 0)): s = acc.setdefault(key, [0, 0]); s[0] = s[0] + Z[w].sum(0); s[1] += int(w.sum())
    Q = np.array([s[0] / s[1] * np.sqrt(s[1]) * (s[1] / (s[1] + 40)) for s in acc.values()]); U, S, _ = np.linalg.svd(Q.T @ Q); V = U[:, :k]; allz = np.concatenate([((E - np.concatenate(m['Es']).mean(0)) * (med / m['lively'])) @ A for m in men for E in m['Es']]); tot = (allz ** 2).sum(); print('share of what the sounds do:', (np.cumsum(S[:k]) / S.sum()).round(3), 'of all that moves:', [round(float(((allz @ V[:, :j + 1]) ** 2).sum() / tot), 2) for j in range(k)]); return V
class Net(nn.Module):
    """every sound is eight numbers, the same at every distance; two small layers; about 7000 numbers in all"""
    def __init__(s, k, men, e=8, hid=44):
        super().__init__(); n = len(SND); s.e = nn.Parameter(torch.randn(n, e) * .3); s.a = nn.Linear(len(OFF) * e + len(LOFF), hid); s.b = nn.Linear(hid, hid); s.c = nn.Linear(hid, k); s.size = nn.Parameter(torch.zeros(men, k)); s.rest = nn.Parameter(torch.zeros(men, k)); s.drop = nn.Dropout(.12)
    def forward(s, x, m=None):
        n = len(SND); q = x[..., :len(OFF) * n].reshape(*x.shape[:-1], len(OFF), n) @ s.e; h = torch.cat([q.flatten(-2), x[..., len(OFF) * n:]], -1); y = s.c(s.drop(torch.tanh(s.b(s.drop(torch.tanh(s.a(h))))))); return y if m is None else y * torch.exp(s.size[m]) + s.rest[m]
def gather(fit, snd, said, agree):
    men = []; ok = json.load(open(agree))
    for f in sorted(glob.glob(os.path.join(fit, '*.npz'))):
        h = os.path.basename(f)[:-4]; j = os.path.join(snd, h + '.json')
        if not os.path.exists(j) or not ok.get(h, {}).get('ok'): continue
        L = json.load(open(j))
        if not L: continue
        z = np.load(f); t, E, err, off = z['t'], z['E'], z['err'], z['fit']; x = np.fromfile(os.path.join(said, h + '.raw'), np.int16) / 32768.; e, lev = loud(x); good = (err < max(2.2, np.percentile(err, 60) * 1.6)) & (off < 3.2); parts = []
        for line in L:
            a, b = line[0][1] + .08, line[-1][2] - .08; T = np.arange(a, b, STEP); i = np.searchsorted(t, T); i = np.clip(i, 1, len(t) - 1); hole = (t[i] - t[i - 1]) > .09; bad = hole | ~good[i] | ~good[i - 1]
            if len(T) < 40 or bad.mean() > .1: continue
            parts.append((line, T))
        if sum(len(T) for _, T in parts) * STEP < 5: continue
        men.append(dict(h=h, t=t, E=E, e=e, lev=lev, parts=parts, lag=ok[h]['lag'], k=float(z['k'])))
    tot = sum(len(T) for m in men for _, T in m['parts']) * STEP / 60; print(len(men), 'men,', round(tot, 1), 'minutes of talk with sounds'); return men
def at(m, T): return np.stack([np.interp(T + m['lag'], m['t'], m['E'][:, i]) for i in range(m['E'].shape[1])], 1).astype(np.float32)
def main(fit, snd, said, agree, out, A):
    os.makedirs(out, exist_ok=True); torch.manual_seed(3); rng = np.random.default_rng(3); torch.set_num_threads(3); men = gather(fit, snd, said, agree); t0 = time.time()
    for m in men: m['Es'] = [at(m, T) for _, T in m['parts']]
    for m in men: Z = np.concatenate([E @ A for E in m['Es']]); m['lively'] = float(np.sqrt((Z.std(0) ** 2).sum())); v = np.concatenate([np.diff(E @ A, axis=0) for E in m['Es']]); m['shake'] = float(np.sqrt((v ** 2).sum(1).mean()) / m['lively'])
    med = np.median([m['lively'] for m in men]); print('lively', np.percentile([m['lively'] for m in men], [10, 50, 90]).round(1), 'shake', np.percentile([m['shake'] for m in men], [10, 50, 90]).round(2)); P = A @ movements(men, A, med)
    def fill():
        for m in men: m['X'] = [inputs(l, m['e'], m['lev'], T) for l, T in m['parts']]; m['Es'] = [at(m, T) for _, T in m['parts']]; m['Y'] = [E @ P for E in m['Es']]
    fill(); s = np.sqrt(np.mean([np.concatenate(m['Y']).var(0) for m in men], 0)); print('size of each movement, mm:', s.round(1)); lossw = torch.tensor(np.maximum(s, .08 * s[0]) / s[0], dtype=torch.float32); W = 32
    def windows(ids): return [(i, p, a) for i in ids for p in range(len(men[i]['X'])) for a in range(0, len(men[i]['X'][p]) - W + 1, W // 4)]
    def train(ids, steps, seed=0):
        torch.manual_seed(seed); r = np.random.default_rng(seed); net = Net(K, len(men)); w = windows(ids); o = torch.optim.AdamW([dict(params=[q for k, q in net.named_parameters() if k not in ('size', 'rest')], weight_decay=3e-2), dict(params=[net.size, net.rest], weight_decay=0, lr=1e-2)], lr=3e-3); sch = torch.optim.lr_scheduler.CosineAnnealingLR(o, steps); net.train()
        cnt = np.bincount([i for i, _, _ in w], minlength=len(men)).astype(float); pr = np.array([1 / np.sqrt(cnt[i]) for i, _, _ in w]); pr /= pr.sum()                  # nobody drowns the others
        for i in range(steps):
            q = [w[k] for k in r.choice(len(w), 48, p=pr)]; x = torch.from_numpy(np.stack([men[i]['X'][p][a:a + W] for i, p, a in q])); y = torch.from_numpy(np.stack([(men[i]['Y'][p][a:a + W] / s).astype(np.float32) for i, p, a in q])); m = torch.tensor([i for i, _, _ in q])[:, None]
            x = x * (torch.rand(x.shape[0], 1, x.shape[2]) > .04).float(); g = net(x, m); d = (g - y) * lossw; v = (torch.diff(g, dim=1) - torch.diff(y, dim=1)) * lossw; l = (d ** 2).mean() + 2.5 * (v ** 2).mean() + 3e-3 * (net.size[m] ** 2).mean() + 3e-3 * (net.rest[m] ** 2).mean(); o.zero_grad(); l.backward(); nn.utils.clip_grad_norm_(net.parameters(), 1.); o.step(); sch.step()
        return net.eval()
    corr = lambda a, b: ((a - a.mean(0)) * (b - b.mean(0))).sum(0) / np.sqrt(((a - a.mean(0)) ** 2).sum(0) * ((b - b.mean(0)) ** 2).sum(0) + 1e-9)
    def run(net, i):
        with torch.no_grad(): return [net(torch.from_numpy(x)).numpy() for x in men[i]['X']]
    def folds(steps, n=5):
        o = rng.permutation(len(men)); res = np.zeros((len(men), K)); best = np.zeros(len(men))
        for f in range(n):
            te = [int(i) for i in o[f::n]]; net = train([i for i in range(len(men)) if i not in te], steps, f)
            for i in te:
                q = run(net, i); res[i] = corr(np.concatenate(q), np.concatenate(men[i]['Y']) / s); m = men[i]; c = []; D = np.arange(-.06, .061, .02)
                for d in D: c.append(np.mean(corr(np.concatenate(q), np.concatenate([at(dict(m, lag=m['lag'] + d), T) @ P for _, T in m['parts']]) / s)[:3]))
                best[i] = D[int(np.argmax(c))]
        return res, best
    n = np.array([sum(len(T) for _, T in m['parts']) for m in men]); 
    for it in range(2):
        res, best = folds(1500); print('men it never saw, agreement per movement:', np.average(res, 0, n).round(2), 'first two together', round(float(np.average(res[:, :2], 0, n).mean()), 3), ' shifts still found', np.unique(best.round(2), return_counts=True), round(time.time() - t0), 's', flush=True)
        for m, d in zip(men, best): m['lag'] += float(d)
        fill()
    own = res[:, 0] * .65 + res[:, 1] * .35; print('each film against the others:', np.sort(own).round(2)); good = own > max(.24, np.percentile(own, 22)); print('films that agree with the others:', int(good.sum()), 'of', len(men), 'minutes', round(float(n[good].sum()) * STEP / 60, 1)); keep = [i for i in range(len(men)) if good[i]]; nets = [train(keep, 4000, 10 + j) for j in range(3)]; q = [np.mean([np.concatenate(run(net, i)) for net in nets], 0) for i in keep]
    print('men it learned from:', np.mean([corr(a, np.concatenate(men[i]['Y']) / s) for a, i in zip(q, keep)], 0).round(2)); real = np.sqrt(np.mean([(np.concatenate(men[i]['Y']) / s).var(0) for i in keep], 0)); made = np.sqrt(np.mean([a.var(0) for a in q], 0)); mid = np.concatenate(q).mean(0); sure = np.array([np.average(res[good, k_], 0, n[good]) for k_ in range(K)]); gain = np.where(sure > .2, np.clip(real / made, 1, 2.0), 1.0); print('agreement of the kept', sure.round(2)); print('livelier than their mean by', gain.round(2))
    E = np.concatenate([e for i in keep for e in men[i]['Es']]); C = np.concatenate([y for i in keep for y in men[i]['Y']]) / s; L_ = np.linalg.solve(C.T @ C + 1e-3 * np.eye(K) * len(C), C.T @ E)                                                         # what one unit of each movement is in the 383 numbers
    print('left over when only these movements are kept, mm: %.2f of %.2f' % (np.sqrt((((E - C @ L_) @ A) ** 2).sum(1).mean()), np.sqrt(((E @ A) ** 2).sum(1).mean()))); st = [{k: v.detach().numpy() for k, v in net.state_dict().items()} for net in nets]
    np.savez(os.path.join(out, 'learned.npz'), L=L_.astype(np.float32), s=s, gain=gain, mid=mid, off=OFF, loff=LOFF, snd=np.array(SND), n=len(nets), men=[men[i]['h'] for i in keep], lag=[men[i]['lag'] for i in keep], agreement=np.average(res, 0, n), **{'%s%d' % (k.replace('.', '_'), j): v for j, q in enumerate(st) for k, v in q.items() if k[0] in 'abce'}); print('kept in', out, round(time.time() - t0), 's')
if __name__ == '__main__': main(*sys.argv[1:6], np.load(sys.argv[6])['A'].astype(np.float32))
