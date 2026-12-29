"""measure.py [out.md] : the whole MEASURE list in one table. The code against the recorded people (71 recordings) and the people of the laboratory."""
import sys, os, json, subprocess, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from compare import lab
JOINTS = dict(hip='thigh', kne='knee', ank='ankle', fpi='sole', arm='upper arm', elb='elbow', pel_yaw='pelvis turns', pel_pit='pelvis nods', pel_rol='pelvis tilts', che_yaw='chest turns', che_rol='chest tilts', trk_pit='trunk leans', hea_pit='head nods', up='up and down', side='side to side')
def code(v, sec=40, seeds=(3, 5, 8, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53)):          # fifteen walks of forty seconds: with three, chance alone moves a curve by half a degree
    st = []
    for s in seeds:
        subprocess.run(['node', '-e', f"import('{H}/walk-out.mjs').then(m=>require('fs').writeFileSync('/tmp/ms.bin',Buffer.from(m.straight({v},{sec},{{seed:{s}}}).buffer)))"], check=True); P, R = load('/tmp/ms.bin'); st += [average(strides(signals(P, R), vmin=0.3))]
    return st
def band(kind, labr):
    C = list(people(kind).values()); L, nl = lab(*labr) if labr else ({}, 0); return C, L, nl
def curves(out):
    rows = []; tot = {}
    for name, v, kind, labr in (('slow', 0.9, (0.6, 1.05), (0.7, 1.05)), ('ordinary', 1.28, (1.05, 1.45), (1.12, 1.42)), ('fast', 1.6, (1.38, 2.1), (1.4, 1.9)), ('run', 3.6, 'run', None)):
        C, L, nl = band(kind, labr); mine = code(v); a = average(mine); tot[name] = [len(C), nl]; r = {}
        for k in JOINTS:
            M = np.array([np.roll(q[k][:100], 0 if kind == 'run' else -6) for q in C]); x = np.roll(a[k][:100], 0 if kind == 'run' else -6); free = k in ('pel_pit', 'trk_pit', 'hea_pit', 'kne', 'ank', 'fpi')
            if kind == 'run': M = np.concatenate([M, [np.roll(q[k + '2'][:100], 50) if k + '2' in q else (-1 if k in ('pel_yaw', 'pel_rol', 'che_yaw', 'che_rol', 'side') else 1) * np.roll(q[k][:100], 50) for q in C]])      # only three runners: both legs of each count, the trunk mirrored
            lo, hi = M.min(0), M.max(0); 
            if k in L and len(L[k]): lo = np.minimum(lo, np.percentile(L[k][:, :100], 2, axis=0)); hi = np.maximum(hi, np.percentile(L[k][:, :100], 98, axis=0))
            r[k] = (np.mean((x >= lo - 1e-9) & (x <= hi + 1e-9)) * 100, float(np.maximum(np.maximum(lo - x, x - hi), 0).max()))
        rows.append((name, v, r))
    out.append('### Each joint over a stride: share of the stride that lies between the lowest and the highest real person (and how far outside at worst). Walking: one leg a person. Running: only three people were recorded, so both legs of each count\n'); out.append('| | ' + ' | '.join(f'{n} {v} m/s ({tot[n][0]}+{tot[n][1]} people)' for n, v, _ in rows) + ' |'); out.append('|---|' + '---|' * len(rows))
    for k, t in JOINTS.items(): out.append(f'| {t} | ' + ' | '.join(f"{r[k][0]:.0f} %" + (f" ({r[k][1]:.1f}{' cm' if k in ('up', 'side') else '°'})" if r[k][0] < 99.5 else '') for _, _, r in rows) + ' |')
    out.append(f"\nAll joints together: " + ', '.join(f"{n} {np.mean([x[0] for x in r.values()]):.0f} %" for n, _, r in rows) + '.')
def slide(out):
    """how far heel, ball and toe move while they touch the ground"""
    who = [('anybody', ''), ('Frank', 'frank'), ('Ron', 'ron'), ('Rita', 'rita')]; R = {n: json.loads(subprocess.run(['node', H + '/slide.mjs', k], capture_output=True, check=True).stdout) for n, k in who}; T = dict(slow='slow', walk='walk', brisk='fast', jog='jog', run='run', start='start', startRun='start into a run', stop='stop', stopRun='stop out of a run', turnL='quarter turn', turnBack='half turn', spotL='quarter turn on the spot', spotBack='half turn on the spot', stand='standing')
    out.append('\n### Slide of a planted foot (heel, ball, toe, from touching to leaving), centimetres: 95 of 100 below / worst; and the least height of the foot in the air\n'); out.append('| | ' + ' | '.join(n for n, _ in who) + ' | in the air, at least |'); out.append('|---|' + '---|' * (len(who) + 1))
    for m, t in T.items(): out.append(f'| {t} | ' + ' | '.join(f'{R[n][m][1]:.2f} / {R[n][m][2]:.2f}' for n, _ in who) + ' | ' + (f"{min(R[n][m][3] for n, _ in who if R[n][m][3] is not None):.1f}" if any(R[n][m][3] is not None for n, _ in who) else '-') + ' |')
def times(out):
    from moves import times as T
    def v_of(P): x = smooth(P[:, 0, 0], 5); z = smooth(P[:, 0, 2], 5); return np.hypot(np.gradient(x), np.gradient(z)) * 60
    def yaw(R, j=0): return np.unwrap(np.arctan2(R[:, j, 0, 2], R[:, j, 2, 2])) * D
    # from standing: from 15 to 85 of 100 parts of the speed he then walks at (its middle from 1 to 2.5 s later); coming to rest: the same backwards
    def start(P):
        v = smooth(v_of(P), 6); n = len(v)
        for i in range(3, n - 70):
            if v[i] > .3 and v[max(0, i - 40):i - 1].min() < .1 and v[i + 25:i + 70].mean() > .5:
                top = np.median(v[i + 60:min(n, i + 150)]); a = i
                while a > 0 and v[a] > .15 * top: a -= 1
                return (a + 1 + np.where(v[a + 1:] > .85 * top)[0][0] - a) / 60
    def stop(P): v = smooth(v_of(P), 6)[::-1]; return start_rev(v)
    def start_rev(v):
        n = len(v)
        for i in range(3, n - 50):
            if v[i] > .3 and v[max(0, i - 40):i - 1].min() < .12 and v[i + 25:i + 50].mean() > .5:
                top = np.median(v[i + 40:min(n, i + 100)]); a = i
                while a > 0 and v[a] > .15 * top: a -= 1
                return (a + 1 + np.where(v[a + 1:] > .85 * top)[0][0] - a) / 60
    def turn(P, R):
        y = smooth(yaw(R), 5); w = np.gradient(y) * 60; k = np.abs(w).argmax(); a = b = k
        while a > 0 and abs(w[a - 1]) > 25: a -= 1
        while b < len(w) - 1 and abs(w[b + 1]) > 25: b += 1
        return (b - a) / 60, abs(y[b] - y[a])
    rec = {'start': '10_04 14_21 16_32 29_01 32_01 55_04 69_01 69_06 82_08 82_11 83_36 91_04 91_10 91_17'.split(), 'stop': '16_08 16_33 16_34 16_57 26_01 82_14 83_36 91_04 91_17'.split(), 'quarter turn walking': ['16_17', '16_19', '69_20', '69_24', '69_28', '69_31', '83_36'], 'half turn walking': ['36_02', '39_11', '47_01', '38_04', '69_06']}
    mine = {'start': ['start', 'startFast'], 'stop': ['stop', 'stopFast', 'stopSlow'], 'quarter turn walking': ['turnL', 'turnR'], 'half turn walking': ['turnBack']}
    out.append('\n### How long it takes, seconds\n'); out.append('| | real people | the code |\n|---|---|---|')
    for k in rec:
        r = []; m = []
        for c in rec[k]: d = canon(c); r.append(start(d['P']) if k == 'start' else stop(d['P']) if k == 'stop' else turn(d['P'], d['R'])[0])
        for n in mine[k]:
            for s in (3, 5, 8, 11): subprocess.run(['node', H + '/moves.mjs', '/tmp/ms.bin', n, str(s)], check=True); P, R = load('/tmp/ms.bin'); m.append(start(P[60:]) if k == 'start' else stop(P) if k == 'stop' else turn(P, R)[0])
        r = sorted(x for x in r if x); m = sorted(x for x in m if x); print(k, 'people', np.round(r, 2), 'code', np.round(m, 2)); out.append(f'| {k} | {r[0]:.2f} to {r[-1]:.2f}, middle {np.median(r):.2f} | {m[0]:.2f} to {m[-1]:.2f}, middle {np.median(m):.2f} |')
def pad(out):
    q = json.loads(subprocess.run(['node', H + '/latency.mjs'], capture_output=True, check=True).stdout); out.append('\n### Pad to body, thousandths of a second (until any part of him has moved 1 cm or turned 2 degrees from what he would have done)\n'); out.append('| | mean | worst of 12 | what moves first |\n|---|---|---|---|'); out.extend(f"| {k} | {x['ms']} | {x['worst']} | {x['first']} |" for k, x in q['delay'].items()); out.append('\n### Cost of a person, thousandths of a second a picture\n'); out.append(', '.join(f'{k} {x}' for k, x in q['cost'].items()))
    q = json.loads(subprocess.run(['node', H + '/cost.mjs', 'json'], capture_output=True, check=True).stdout); out.append('\nOn the page\'s whole round, with door, gate, kerbs, twelve steps, run and turns (4440 steps, each the middle of nine times; `tools/cost.mjs`):\n'); out.append('| | mean | 99 of 100 steps below | the dearest step | steps over 0.3 |\n|---|---|---|---|---|'); out.extend(f"| {k} | {x['mean']} | {x['p99']} | {x['dearest']} | {x['over']} |" for k, x in q.items()); out.append(f"\nBy the clock, with the browser's own clearing up in between, {min(x['clock'] for x in q.values())} to {max(x['clock'] for x in q.values())} of the 4440 steps come out over 0.3.")
if __name__ == '__main__':
    out = []; which = os.environ.get('ONLY', 'curves slide times pad').split()
    for f in which: globals()[f](out)
    t = '\n'.join(out) + '\n'; print(t)
    if len(sys.argv) > 1: open(sys.argv[1], 'w').write(t)
