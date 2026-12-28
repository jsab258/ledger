"""compare.py out.png speed [frames.bin]: the code's joint curves laid over the spread of real people."""
import sys, os, json, signal, numpy as np, subprocess
signal.signal(signal.SIGPIPE, signal.SIG_DFL)
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
LAB = {'hip': ('HipAngles', 0, 1, None), 'kne': ('KneeAngles', 0, 1, 0), 'ank': ('AnkleAngles', 0, 1, 4), 'pel_pit': ('PelvisAngles', 0, 1, None), 'pel_rol': ('PelvisAngles', 1, 1, 0), 'pel_yaw': ('PelvisAngles', 2, -1, 0), 'che_pit': ('ThoraxAngles', 0, 1, None), 'che_rol': ('ThoraxAngles', 1, 1, 0), 'che_yaw': ('ThoraxAngles', 2, -1, 0), 'tws_yaw': ('SpineAngles', 2, 1, 0), 'hea_pit': ('HeadAngles', 0, 1, None), 'hea_yaw': ('HeadAngles', 2, -1, 0), 'arm': ('ShoulderAngles', 0, 1, None), 'aab': ('ShoulderAngles', 1, 1, None), 'elb': ('ElbowAngles', 0, 1, None), 'hab': ('HipAngles', 1, -1, None)}
def lab(lo, hi):
    A = json.load(open(H + '/../ref/people/AGES.json')); P = np.load(H + '/../ref/people/people.npz'); v = np.array([p['speed'] for p in A['people']]); i = np.where((v >= lo) & (v < hi))[0]; n = list(P['angles']); c = P['curves']; o = {}
    for k, (a, pl, sg, _) in LAB.items(): o[k] = c[i, n.index(a), pl] * sg
    fp = -c[i, n.index('FootProgressAngles'), 0]; o['fpi'] = fp - fp[:, 18:26].mean(1, keepdims=True)                     # sole against the ground, flat = 0
    o['hip'] = c[i, n.index('HipAngles'), 0] - c[i, n.index('PelvisAngles'), 0]                       # thigh against the plumb line, as the ruler measures it
    o['arm'] = c[i, n.index('ShoulderAngles'), 0] + 0 * c[i, n.index('ThoraxAngles'), 0]; o['up'] = P['sacrum_up'][i] * 100; o['side'] = -P['sacrum_side'][i] * 100
    return {k: q[~np.isnan(q).any(1)] for k, q in o.items()}, len(i)
KEYS = 'hip kne ank fpi hab fya pel_yaw pel_pit pel_rol che_yaw che_pit che_rol tws_yaw trk_pit trk_rol hea_yaw hea_pit hea_rol arm aab elb for up side fwdv hup'.split()
def ranges(v): return ((0.7, 1.05), (0.75, 1.04)) if v < 1.06 else ((1.05, 1.45), (1.12, 1.4)) if v < 1.45 else ((1.38, 2.2), (1.42, 1.8)) if v < 2.4 else ('run', None)
def draw(png, v, mine, title=''):
    a, b = ranges(v); R = people(a); L, nl = lab(*b) if b else ({}, 0); x = np.arange(101); fig, ax = plt.subplots(5, 6, figsize=(24, 17)); ax = ax.ravel()
    for i, k in enumerate(KEYS):
        q = ax[i]; M = np.array([r[k] for r in R.values()]); m = M.mean(0); s = M.std(0); q.fill_between(x, m - 2 * s, m + 2 * s, color='#9ecae1', alpha=.45); q.plot(x, m, color='#3182bd', lw=1.2)
        if k in L: l = L[k]; m = l.mean(0); s = l.std(0); q.fill_between(x, m - 2 * s, m + 2 * s, color='#fdae6b', alpha=.38); q.plot(x, m, color='#e6550d', lw=1.2)
        for t in mine[:14]: q.plot(x, t[k], color='k', lw=.4, alpha=.35)
        q.plot(x, np.mean([t[k] for t in mine], 0), 'k', lw=2); q.set_title(k, fontsize=11); q.grid(alpha=.3)
    fig.suptitle(f'{title} v={v}  blue: {len(R)} recorded people, orange: {nl} in the laboratory, black: the code'); fig.tight_layout(); fig.savefig(png, dpi=60); plt.close(fig)
if __name__ == '__main__':
    png, v = sys.argv[1], float(sys.argv[2]); f = sys.argv[3] if len(sys.argv) > 3 else '/tmp/w.bin'
    if len(sys.argv) <= 3: subprocess.run(['node', H + '/walk-out.mjs', f, str(v), '40'], check=True)
    P, R = load(f); o = signals(P, R); st = strides(o, vmin=0.3); a = average(st); print('strides', len(st), 'v', round(float(a['v']), 2), 'T', round(float(a['T']), 3)); draw(png, v, st)
    for k in KEYS: print(f'{k:8s}', ' '.join(f'{x:6.1f}' for x in a[k][::10]))
