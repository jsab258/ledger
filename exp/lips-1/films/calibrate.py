"""Sets zero and size of the learned mouth: what it does on the average of every sound is laid on what the men do on that sound (the net alone is too tame, and every man's own resting mouth hides the common one).
usage: calibrate.py fit_dir sounds_dir said_dir agree.json learned.npz A.npz"""
import sys, os, numpy as np, torch
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import learn
def nets_of(z):
    K = z['L'].shape[0]; out = []
    for j in range(int(z['n'])):
        n = learn.Net(K, len(z['men'])); sd = n.state_dict()
        for k in sd:
            q = '%s%d' % (k.replace('.', '_'), j)
            if q in z.files: sd[k] = torch.from_numpy(z[q])
        n.load_state_dict(sd); out.append(n.eval())
    return out
def pairs(z, men, A):
    """for every sound said: the men's own movements and the net's, in units"""
    lag = dict(zip(map(str, z['men']), z['lag'])); Lm = (z['L'] @ A).astype(float); P = A @ Lm.T @ np.linalg.inv(Lm @ Lm.T); nets = nets_of(z); out = {}
    for m in men:
        if m['h'] not in lag: continue
        m['lag'] = float(lag[m['h']])
        for l, T in m['parts']:
            C = learn.at(m, T) @ P
            with torch.no_grad(): Q = np.mean([n(torch.from_numpy(learn.inputs(l, m['e'], m['lev'], T))).numpy() for n in nets], 0)
            for p, a, b, *_ in l:
                w = (T >= a + .3 * (b - a)) & (T < a + .7 * (b - a) + .011)
                if w.any(): out.setdefault(p, []).append((C[w].mean(0), Q[w].mean(0)))
    return out
def main(fit, snd, said, agree, f, Af):
    z = np.load(f); A = np.load(Af)['A'].astype(np.float32); R = pairs(z, learn.gather(fit, snd, said, agree), A); R = {p: v for p, v in R.items() if len(v) >= 8}; n = np.array([np.sqrt(len(v)) for v in R.values()]); Y = np.array([np.mean([r[0] for r in v], 0) for v in R.values()]); X = np.array([np.mean([r[1] for r in v], 0) for v in R.values()])
    K = X.shape[1]; gain, base, mid = np.ones(K), np.zeros(K), np.average(X, 0, n)
    for k in range(K): x = X[:, k] - mid[k]; y = Y[:, k] - np.average(Y[:, k], 0, n); r = (n * x * y).sum() / np.sqrt((n * x * x).sum() * (n * y * y).sum()); gain[k] = np.clip((n * x * y).sum() / (n * x * x).sum(), .8, 1.8) if r > .5 else 1.; base[k] = np.average(Y[:, k], 0, n); print('movement', k, 'sounds agree %.2f' % r, 'size x %.2f' % gain[k], 'zero %.2f' % base[k])
    o = {k: z[k] for k in z.files}; o.update(gain=gain, mid=mid, base=base); np.savez(f, **o)
if __name__ == '__main__': main(*sys.argv[1:7])
