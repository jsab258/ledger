"""person.py : who are they? For the walking recordings a dozen and a half numbers about each person: how the knees, the trunk, the head, the arms are held, how far things swing, how wide and how often they step.
   Then persons drawn by chance out of that spread, and for each the sheet with which the code becomes such a person: crowd.json (person.py 60).
   So the blind test can give the code another person in every pair, as the recordings are other persons. None of it is about the one recording in the pair."""
import sys, os, json, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from tell import hands; from posture import local; from leg import recorded, fit, runs, SC
def det(x): t = np.arange(len(x)); return x - smooth(x, 40) if len(x) > 200 else x - np.polyval(np.polyfit(t, x, 2), t)
def who(P, R, cad):
    q = local(R); o = signals(P, R); o.update(hands(P, R, o['h'])); v = o['v']; w = v > 0.5
    if w.sum() < 60: w = v > -1
    m = lambda k: (o[k + 'L'][w].mean() + o[k + 'R'][w].mean()) / 2; sw = lambda k: np.log((det(o[k + 'L'])[w].std() + det(o[k + 'R'])[w].std()) / 2); s1 = lambda k: np.log(det(o[k])[w].std()); s, c = np.sin(o['h']), np.cos(o['h']); d = P[:, J['footL']] - P[:, J['footR']]
    st = np.mean([1 / np.mean(np.diff(strikes(o, S)) / 60) * 2 for S in 'LR' if len(strikes(o, S)) > 1]); palm = lambda S: np.median((o['palmyaw' + S][w] + 180) % 360 - 180)
    # (the legs are drawn as whole curves, see legs)
    cv = lambda k: np.mean([np.interp(np.linspace(0, 1, 101), np.linspace(0, 1, b - a + 1), o[k + S][a:b + 1]) for S in 'LR' for a, b in zip(strikes(o, S)[:-1], strikes(o, S)[1:]) if 38 < b - a < 130] or [np.full(101, np.nan)], 0); kn, fp = cv('kne'), cv('fpi')
    return dict(tilt=o['pel_pit'][w].mean(), chestD=o['che_pit'][w].mean(), headDown=o['hea_pit'][w].mean(), list=o['trk_rol'][w].mean(), armD=m('arm'), elbowD=m('elb'), armOutD=m('aab'), palmD=(palm('L') + palm('R')) / 2, toeD=m('fya'),
                width=np.median((d[:, 0] * c - d[:, 2] * s)[w]) * 100, armSwing=sw('arm'), elbowSwing=sw('elb'), pYaw=s1('pel_yaw'), pRol=s1('pel_rol'), pPit=s1('pel_pit'), cYaw=s1('che_yaw'), cRol=s1('che_rol'), cPit=s1('che_pit'), hPit=s1('hea_pit'), hYaw=s1('hea_yaw'), stride=np.log(st / cad(v[w].mean())),
                neckD=q['neck'][w, 0].mean(), neckT=q['neck'][w, 2].mean(), headT=o['hea_rol'][w].mean(), armTwD=(q['armL'][w, 1].mean() - q['armR'][w, 1].mean()) / 2)
def cad(v): L = .876; f = v / (L * (.45 + .807 * v / np.sqrt(9.81 * L))); return f
BEATS = ['pYaw', 'pRol', 'pPit', 'cYaw', 'cRol', 'cPit', 'hPit', 'hYaw']; LOG = BEATS + ['armSwing', 'elbowSwing', 'stride']
def sheet(d): s = {k: x if isinstance(x, dict) else float(np.exp(x)) if k in LOG else float(x) for k, x in d.items() if k not in BEATS}; s['beat'] = {k: float(np.exp(d.get(k, 0))) for k in BEATS}; s['width'] = 1 + float(d.get('width', 0)); return s
LEG = dict(kLand=4., kLoad=14.4, flat=17.2, kneeDip=-1.6, kLowP=.07, kHold=.10, kSwing=5.2, kEnd=7.1, landD=4., bob=.95, bob4=.3, bobP=0.); LH = 'betaA hipAhead foldAt kneeOffP dorsiD copFront'.split()
def job(d, v=1.2, seed=3): return dict(v=v, sec=20, seed=seed, sheet={**sheet(d), 'own': 0, 'even': 1})
def legs(N, rng, HOW, pens=None):
    """each chance person gets leg curves of his own: the middle of the recorded people and a throw of the dice along the ways in which they differ from one another; the sheet that walks like that is then sought.
       pens = a crowd whose trunks and arms are written already: the legs are sought once more under them, for a hip that tilts and sways asks another knee"""
    A = recorded(); X = np.concatenate([A[k] / SC[k] for k in SC], 1); m = np.median(X, 0); U, sv, Vt = np.linalg.svd(X - X.mean(0), full_matrices=False); sd = sv / np.sqrt(len(X) - 1); print('ways to differ', (sd ** 2 / (sd ** 2).sum()).round(2)[:8]); out = []
    for n in range(N + 1):
        g = np.clip(rng.standard_normal(6), -1.5, 1.5) * (n > 0); y = m + (g * sd[:6]) @ Vt[:6]; T = {k: y[i * 101:(i + 1) * 101] * SC[k] for i, k in enumerate(SC)}; T['hes'] = np.clip(T['hes'], 0, 160); T['heh'] = np.maximum(T['heh'], 0); x = {**LEG, **{k: HOW[k] for k in LH}}; top = {}; st = 1.06 * float(np.exp(.07 * np.clip(rng.standard_normal(), -1.8, 1.8) * (n > 0)))
        if pens: o = pens[n]; x = {**{k: o[k] for k in LEG}, **{k: o['how'][k] for k in LH}}; top = {k: o[k] for k in 'pen tilt chestD headDown list headT width toeD'.split() if k in o}
        mk = lambda q, v: dict(v=v, sheet={'own': 0, 'even': 1, 'calm': 1, **top, 'stride': st, **{k: q[k] for k in LEG}, 'how': {k: q[k] for k in LH}}, seed=3)      # recorded people take steps 6 % longer than those of the laboratory
        z, c = fit(x, [T], [1.18], mk, rounds=4 if pens else 10, prior=.2, quiet=True); out.append({**{k: round(z[k], 3) for k in LEG}, 'stride': round(st, 3), 'how': {k: round(z[k], 4) for k in LH}}); print('legs', n, 'left over', round(c, 2), flush=True)
    return out
if __name__ == '__main__':
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 0; rng = np.random.default_rng(1990); HOW = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import('{H}/../src/walker.js').then(m=>console.log(JSON.stringify(m.HOW)))"])); keep = os.environ.get('LEGS'); Lg = [{**{k: q[k] for k in LEG}, 'stride': q['stride'], 'how': q['how']} for q in json.load(open(keep))[:N + 1]] if keep else legs(N, rng, HOW, json.load(open(os.environ['PENS'])) if os.environ.get('PENS') else None)        # LEGS=crowd.json: the legs as they were drawn before
    clips = [x for x in WALKS if x not in ('38_04 69_06 69_13 39_11 47_01 82_08 15_01'.split())]; by = {}; L = {x['clip']: x for x in json.load(open(H + '/../ref/LIST.json'))}
    for c in clips: d = canon(c); by.setdefault(L[c]['person'], []).append(who(d['P'], d['R'], cad))
    K = list(next(iter(by.values()))[0]); X = np.array([[np.nanmean([q[k] for q in v]) for k in K] for v in by.values()]); X = np.where(np.isfinite(X), X, np.nanmedian(X, 0)); m = np.median(X, 0); sd = np.minimum(X.std(0), (np.percentile(X, 84, 0) - np.percentile(X, 16, 0)) / 2 * 1.15)
    lo, hi = np.percentile(X, 6, 0), np.percentile(X, 94, 0); C = np.corrcoef(X.T) * .5; np.fill_diagonal(C, 1); w, U = np.linalg.eigh(C); C = U @ np.diag(np.maximum(w, .05)) @ U.T; Lc = np.linalg.cholesky(C)
    walk = lambda D: [who(P, R, cad) for P, R in runs([job(d) for d in D])]
    for l in Lg: l['stride'] = float(np.log(l['stride']))
    base = {k: 0. for k in K}; b0 = {**base, **Lg[0]}; q = walk([b0] + [{**b0, k: (.25 if k in LOG else .3 if k == 'width' else 5.)} for k in K]); x0 = q[0]; G = {k: (q[1 + i][k] - x0[k]) / (.25 if k in LOG else .3 if k == 'width' else 5.) for i, k in enumerate(K)}; G['list'] = 1.
    limit = lambda k: (-1.1, 1.1) if k in LOG else (-.45, .6) if k == 'width' else (-45, 45)
    print(f'{len(by)} people'); [print(f'{k:11s} people {m[i]:7.2f} +- {sd[i]:5.2f} ({lo[i]:.2f}..{hi[i]:.2f})   code {x0[k]:7.2f}   answers {G[k]:.2f}') for i, k in enumerate(K)]
    want = [m] + [np.clip(np.array([np.interp(q * (len(X) - 1), np.arange(len(X)), np.sort(X[:, i])) for i, q in enumerate(1 / (1 + np.exp(-1.7 * (Lc @ rng.standard_normal(len(K))))))]), lo, hi) for n in range(N)]      # as uneven as people are
    Z = [{**base, **l} for l in Lg]
    for it in range(8):
        g = walk(Z); e = np.array([[(q[k] - x[i]) / sd[i] for i, k in enumerate(K)] for q, x in zip(g, want)]); print('round', it, 'middle miss', np.abs(e).mean().round(3), ' farthest', ' '.join(f'{K[i]} {v:.1f}' for i, v in sorted(enumerate(np.abs(e).mean(0)), key=lambda t: -t[1])[:6]), flush=True)
        if it == 7: break
        for z, q, x in zip(Z, g, want):
            for i, k in enumerate(K):
                if k != 'stride' and abs(G[k]) > .25: z[k] = float(np.clip(z[k] + .7 * (x[i] - q[k]) / G[k], *limit(k)))
    out = [{**sheet(z), 'wristD': round(7.3 + 1.2 * rng.standard_normal(), 1), 'wristSideD': round(4.1 + 1.2 * rng.standard_normal(), 1)} for z in Z]
    if N: json.dump([{k: (round(v, 3) if not isinstance(v, dict) else {a: round(b, 4) for a, b in v.items()}) for k, v in p.items()} for p in out], open(H + '/crowd.json', 'w'))
