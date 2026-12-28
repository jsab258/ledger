"""measure.py [out.md] : the whole MEASURE list in one table. The code against the recorded people (71 recordings) and the people of the laboratory."""
import sys, os, json, subprocess, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from compare import lab
JOINTS = dict(hip='thigh', kne='knee', ank='ankle', fpi='sole', arm='upper arm', elb='elbow', pel_yaw='pelvis turns', pel_pit='pelvis nods', pel_rol='pelvis tilts', che_yaw='chest turns', che_rol='chest tilts', trk_pit='trunk leans', hea_pit='head nods', up='up and down', side='side to side')
def code(v, sec=40, seeds=(3, 5, 8)):
    st = []
    for s in seeds:
        subprocess.run(['node', '-e', f"import('{H}/walk-out.mjs').then(m=>require('fs').writeFileSync('/tmp/ms.bin',Buffer.from(m.straight({v},{sec},{{seed:{s}}}).buffer)))"], check=True); P, R = load('/tmp/ms.bin'); st += [average(strides(signals(P, R), vmin=0.3, hs=None if v > 2.4 else {S: contacts(P, R, S) for S in 'LR'}))]
    return st
def band(kind, labr):
    C = list(people(kind).values()); L, nl = lab(*labr) if labr else ({}, 0); return C, L, nl
def curves(out):
    rows = []; tot = {}
    for name, v, kind, labr in (('slow', 0.9, (0.6, 1.05), (0.7, 1.05)), ('ordinary', 1.28, (1.05, 1.45), (1.12, 1.42)), ('fast', 1.6, (1.38, 2.1), (1.4, 1.9)), ('run', 3.6, 'run', None)):
        C, L, nl = band(kind, labr); mine = code(v); a = average(mine); tot[name] = [len(C), nl]; r = {}
        for k in JOINTS:
            M = np.array([np.roll(q[k][:100], 0 if kind == 'run' else -6) for q in C]); x = a[k][:100]; free = k in ('pel_pit', 'trk_pit', 'hea_pit', 'kne', 'ank', 'fpi')
            lo, hi = M.min(0), M.max(0); 
            if k in L and len(L[k]): lo = np.minimum(lo, np.percentile(L[k][:, :100], 2, axis=0)); hi = np.maximum(hi, np.percentile(L[k][:, :100], 98, axis=0))
            r[k] = (np.mean((x >= lo - 1e-9) & (x <= hi + 1e-9)) * 100, float(np.maximum(np.maximum(lo - x, x - hi), 0).max()))
        rows.append((name, v, r))
    out.append('### Each joint over a stride: share of the stride that lies between the lowest and the highest real person (and how far outside at worst)\n'); out.append('| | ' + ' | '.join(f'{n} {v} m/s ({tot[n][0]}+{tot[n][1]} people)' for n, v, _ in rows) + ' |'); out.append('|---|' + '---|' * len(rows))
    for k, t in JOINTS.items(): out.append(f'| {t} | ' + ' | '.join(f"{r[k][0]:.0f} %" + (f" ({r[k][1]:.1f}{' cm' if k in ('up', 'side') else '°'})" if r[k][0] < 99.5 else '') for _, _, r in rows) + ' |')
    out.append(f"\nAll joints together: " + ', '.join(f"{n} {np.mean([x[0] for x in r.values()]):.0f} %" for n, _, r in rows) + '.')
def slide(out):
    """how far the part of the sole that carries him moves while it carries him"""
    res = []
    for n, m in (('slow', 'slow'), ('walk', 'walk'), ('fast', 'brisk'), ('run', 'run'), ('turn', 'turnL'), ('turn back', 'turnBack'), ('turn on the spot', 'spotBack'), ('start', 'start'), ('stop', 'stop'), ('standing', 'stand')):
        worst = 0; allw = []
        for s in (3, 5, 8):
            subprocess.run(['node', H + '/moves.mjs', '/tmp/ms.bin', m, str(s)], check=True); P, R = load('/tmp/ms.bin')
            for S in 'LR':
                ankle, heel, ballh, toe = 0.084, 0.0612, 0.022, 0.072; F, Rf, T, Rt = P[:, J['foot' + S]], R[:, J['foot' + S]], P[:, J['toe' + S]], R[:, J['toe' + S]]
                pts = [F + Rf @ np.array([0, -ankle, -heel]), T + Rt @ np.array([0, -ballh, 0.0]), T + Rt @ np.array([0, -ballh, toe])]
                for q in pts:
                    d = q[:, 1] < 0.004; i = 0
                    while i < len(d):
                        if d[i]:
                            k = i
                            while k < len(d) and d[k]: k += 1
                            if k - i >= 4: g = q[i:k][:, [0, 2]]; w = np.linalg.norm(g - np.median(g, 0), axis=1).max() * 100; allw.append(w); worst = max(worst, w)
                            i = k
                        else: i += 1
        res.append((n, np.median(allw), np.percentile(allw, 95), worst))
    out.append('\n### Slide of a planted foot (heel, ball, toe while they touch), centimetres\n'); out.append('| | middle | 95 of 100 below | worst |\n|---|---|---|---|'); out.extend(f'| {n} | {a:.2f} | {b:.2f} | {c:.2f} |' for n, a, b, c in res)
def times(out):
    from moves import times as T
    def v_of(P): x = smooth(P[:, 0, 0], 5); z = smooth(P[:, 0, 2], 5); return np.hypot(np.gradient(x), np.gradient(z)) * 60
    def yaw(R, j=0): return np.unwrap(np.arctan2(R[:, j, 0, 2], R[:, j, 2, 2])) * D
    def start(P):
        v = smooth(v_of(P), 6); top = np.median(v[-30:]) if len(v) > 60 else v.max(); a = np.where(v > .15 * top)[0]; 
        a = a[a > 0][0]; b = np.where(v[a:] > .85 * top)[0][0] + a; return (b - a) / 60
    def stop(P): v = smooth(v_of(P), 6); top = np.median(v[:40]); b = np.where(v > .15 * top)[0][-1]; a = np.where(v[:b] > .85 * top)[0][-1]; return (b - a) / 60
    def turn(P, R):
        y = smooth(yaw(R), 5); w = np.gradient(y) * 60; k = np.abs(w).argmax(); a = b = k
        while a > 0 and abs(w[a - 1]) > 25: a -= 1
        while b < len(w) - 1 and abs(w[b + 1]) > 25: b += 1
        return (b - a) / 60, abs(y[b] - y[a])
    rec = {'start': ['82_08'], 'stop': ['16_33', '16_34', '16_57', '82_14'], 'quarter turn walking': ['16_17', '16_19', '69_20', '69_24', '69_28', '69_31', '83_36'], 'half turn walking': ['36_02', '39_11', '47_01', '38_04', '69_06']}
    mine = {'start': ['start', 'startFast'], 'stop': ['stop', 'stopFast', 'stopSlow'], 'quarter turn walking': ['turnL', 'turnR'], 'half turn walking': ['turnBack']}
    out.append('\n### How long it takes, seconds\n'); out.append('| | real people | the code |\n|---|---|---|')
    for k in rec:
        r = []; m = []
        for c in rec[k]: d = canon(c); r.append(start(d['P']) if k == 'start' else stop(d['P']) if k == 'stop' else turn(d['P'], d['R'])[0])
        for n in mine[k]:
            for s in (3, 5, 8, 11): subprocess.run(['node', H + '/moves.mjs', '/tmp/ms.bin', n, str(s)], check=True); P, R = load('/tmp/ms.bin'); m.append(start(P[60:]) if k == 'start' else stop(P) if k == 'stop' else turn(P, R)[0])
        out.append(f'| {k} | {min(r):.2f} to {max(r):.2f} | {min(m):.2f} to {max(m):.2f} |')
def pad(out):
    q = json.loads(subprocess.run(['node', H + '/latency.mjs'], capture_output=True, check=True).stdout); out.append('\n### Pad to body, thousandths of a second (until any part of him has moved 1 cm or turned 2 degrees from what he would have done)\n'); out.append('| | mean | worst of 12 | what moves first |\n|---|---|---|---|'); out.extend(f"| {k} | {x['ms']} | {x['worst']} | {x['first']} |" for k, x in q['delay'].items()); out.append('\n### Cost of a person, thousandths of a second a picture\n'); out.append(', '.join(f'{k} {x}' for k, x in q['cost'].items()))
if __name__ == '__main__':
    out = []; which = os.environ.get('ONLY', 'curves slide times pad').split()
    for f in which: globals()[f](out)
    t = '\n'.join(out) + '\n'; print(t)
    if len(sys.argv) > 1: open(sys.argv[1], 'w').write(t)
