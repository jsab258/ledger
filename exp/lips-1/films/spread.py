"""A net that learns from many men says the middle of what they would do, so it moves too little. This measures, on the same sentences, how much more the men move than the net, and gives that back (at most 1.4 times, and only where net and men agree).
usage: spread.py fit_dir sounds_dir said_dir agree.json learned.npz A.npz      (after calibrate.py)"""
import sys, os, numpy as np, torch
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import learn, calibrate
def main(fit, snd, said, agree, f, Af):
    z = np.load(f); A = np.load(Af)['A'].astype(np.float32); Lm = (z['L'] @ A).astype(float); P = A @ Lm.T @ np.linalg.inv(Lm @ Lm.T); nets = calibrate.nets_of(z); lag = dict(zip(map(str, z['men']), z['lag'])); g = z['gain']; R, r = [], []
    for m in learn.gather(fit, snd, said, agree):
        if m['h'] not in lag: continue
        m['lag'] = float(lag[m['h']])
        for l, T in m['parts']:
            c = learn.at(m, T) @ P
            with torch.no_grad(): q = np.mean([n(torch.from_numpy(learn.inputs(l, m['e'], m['lev'], T))).numpy() for n in nets], 0) * g
            R.append(c.std(0) / q.std(0)); r.append([np.corrcoef(c[:, k], q[:, k])[0, 1] for k in range(c.shape[1])])
    R, r = np.median(R, 0), np.median(r, 0); s = np.where(r > .4, np.clip(R, 1, 1.4), 1); print('the men move more than the net:', R.round(2), 'they agree', r.round(2), 'given back', s.round(2)); o = {k: z[k] for k in z.files}; o['spread'] = s; np.savez(f, **o)
if __name__ == '__main__': main(*sys.argv[1:7])
