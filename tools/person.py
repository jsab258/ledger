"""person.py : who are they? For the walking recordings a dozen and a half numbers about each person: how the knees, the trunk, the head, the arms are held, how far things swing, how wide and how often they step.
   Then persons drawn by chance out of that spread, and for each the sheet with which the code becomes such a person: crowd.json (person.py 60).
   So the blind test can give the code another person in every pair, as the recordings are other persons. None of it is about the one recording in the pair."""
import sys, os, json, subprocess, numpy as np; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from ruler import *; from tell import hands; from posture import local
def det(x): t = np.arange(len(x)); return x - smooth(x, 40) if len(x) > 200 else x - np.polyval(np.polyfit(t, x, 2), t)
def who(P, R, cad):
    q = local(R); o = signals(P, R); o.update(hands(P, R, o['h'])); v = o['v']; w = v > 0.5
    if w.sum() < 60: w = v > -1
    m = lambda k: (o[k + 'L'][w].mean() + o[k + 'R'][w].mean()) / 2; sw = lambda k: np.log((det(o[k + 'L'])[w].std() + det(o[k + 'R'])[w].std()) / 2); s1 = lambda k: np.log(det(o[k])[w].std()); s, c = np.sin(o['h']), np.cos(o['h']); d = P[:, J['footL']] - P[:, J['footR']]
    st = np.mean([1 / np.mean(np.diff(strikes(o, S)) / 60) * 2 for S in 'LR' if len(strikes(o, S)) > 1]); palm = lambda S: np.median((o['palmyaw' + S][w] + 180) % 360 - 180)
    cv = lambda k: np.mean([np.interp(np.linspace(0, 1, 101), np.linspace(0, 1, b - a + 1), o[k + S][a:b + 1]) for S in 'LR' for a, b in zip(strikes(o, S)[:-1], strikes(o, S)[1:]) if 38 < b - a < 130] or [np.full(101, np.nan)], 0); kn, fp = cv('kne'), cv('fpi')
    return dict(kneeD=kn[8:24].max(), flat=kn[22:35].mean(), kneeDip=kn[32:62].min(), landD=max(fp[88:].max(), fp[:4].max()), tilt=o['pel_pit'][w].mean(), chestD=o['che_pit'][w].mean(), headDown=o['hea_pit'][w].mean(), list=o['trk_rol'][w].mean(), armD=m('arm'), elbowD=m('elb'), armOutD=m('aab'), palmD=(palm('L') + palm('R')) / 2, toeD=m('fya'),
                width=np.median((d[:, 0] * c - d[:, 2] * s)[w]) * 100, armSwing=sw('arm'), elbowSwing=sw('elb'), pYaw=s1('pel_yaw'), pRol=s1('pel_rol'), pPit=s1('pel_pit'), cYaw=s1('che_yaw'), cRol=s1('che_rol'), cPit=s1('che_pit'), hPit=s1('hea_pit'), hYaw=s1('hea_yaw'), stride=np.log(st / cad(v[w].mean())),
                neckD=q['neck'][w, 0].mean(), neckT=q['neck'][w, 2].mean(), headT=o['hea_rol'][w].mean(), armTwD=(q['armL'][w, 1].mean() - q['armR'][w, 1].mean()) / 2)
def cad(v): L = .876; f = v / (L * (.45 + .807 * v / np.sqrt(9.81 * L))); return f
BEATS = ['pYaw', 'pRol', 'pPit', 'cYaw', 'cRol', 'cPit', 'hPit', 'hYaw']; LOG = BEATS + ['armSwing', 'elbowSwing', 'stride']
def sheet(d): s = {k: float(np.exp(x)) if k in LOG else float(x) for k, x in d.items() if k not in BEATS}; s['beat'] = {k: float(np.exp(d.get(k, 0))) for k in BEATS}; s['width'] = 1 + float(d.get('width', 0)); return s
def code(d, v=1.2, seed=3):
    sh = {**sheet(d), 'own': 0, 'even': 1}; js = f"import('{H}/walk-out.mjs').then(m=>require('fs').writeFileSync('/tmp/pn.bin',Buffer.from(m.straight({v},30,{{seed:{seed},sheet:{json.dumps(sh)}}}).buffer)))"
    subprocess.run(['node', '-e', js], check=True); return who(*load('/tmp/pn.bin'), cad)
if __name__ == '__main__':
    clips = [x for x in WALKS if x not in ('38_04 69_06 69_13 39_11 47_01 82_08 15_01'.split())]; by = {}; L = {x['clip']: x for x in json.load(open(H + '/../ref/LIST.json'))}
    for c in clips: d = canon(c); by.setdefault(L[c]['person'], []).append(who(d['P'], d['R'], cad))
    K = list(next(iter(by.values()))[0]); X = np.array([[np.nanmean([q[k] for q in v]) for k in K] for v in by.values()]); X = np.where(np.isfinite(X), X, np.nanmedian(X, 0)); m = np.median(X, 0); sd = np.minimum(X.std(0), (np.percentile(X, 84, 0) - np.percentile(X, 16, 0)) / 2 * 1.15)
    lo, hi = np.percentile(X, 6, 0), np.percentile(X, 94, 0); C = np.corrcoef(X.T) * .5; np.fill_diagonal(C, 1); w, U = np.linalg.eigh(C); C = U @ np.diag(np.maximum(w, .05)) @ U.T; Lc = np.linalg.cholesky(C)
    base = {**{k: 0. for k in K}, 'kneeD': 11., 'flat': 8., 'kneeDip': 6., 'landD': 6.}; x0 = code(base); G = {k: (code({**base, k: base[k] + (e := .25 if k in LOG else .3 if k == 'width' else 5.)})[k] - x0[k]) / e for k in K if k != 'list'}; G['list'] = 1.
    limit = lambda k: (-8, 18) if k in ('flat', 'kneeDip') else (-9, 16) if k == 'landD' else (-1.1, 1.1) if k in LOG else (-.45, .6) if k == 'width' else (-45, 45)
    print(f'{len(by)} people'); [print(f'{k:11s} people {m[i]:7.2f} +- {sd[i]:5.2f} ({lo[i]:.2f}..{hi[i]:.2f})   code {x0[k]:7.2f}   answers {G[k]:.2f}') for i, k in enumerate(K)]
    def solve(want, n=5):
        z = dict(base); g = x0
        for _ in range(n):
            for k in K:
                if abs(G[k]) > .3: z[k] = float(np.clip(z[k] + .75 * (want[k] - g[k]) / G[k], *limit(k)))
            g = code(z)
        return z, g
    z, g = solve(dict(zip(K, m))); print('middle person: sheet', {k: round(z[k], 2) for k in K}); print('   got ', ' '.join(f'{k} {g[k]:.2f}/{m[i]:.2f}' for i, k in enumerate(K)))
    N = int(sys.argv[1]) if len(sys.argv) > 1 else 0; rng = np.random.default_rng(1990); out = [sheet(z)]
    for n in range(N):
        u = 1 / (1 + np.exp(-1.7 * (Lc @ rng.standard_normal(len(K))))); x = np.array([np.interp(q * (len(X) - 1), np.arange(len(X)), np.sort(X[:, i])) for i, q in enumerate(u)]); x = np.clip(x, lo, hi);        # as uneven as people are: some walk with straight knees, most do not
        z, g = solve(dict(zip(K, x))); out.append({**sheet(z), 'wristD': round(7.3 + 1.2 * rng.standard_normal(), 1), 'wristSideD': round(4.1 + 1.2 * rng.standard_normal(), 1)}); err = [(abs(g[k] - x[i]) / sd[i], k) for i, k in enumerate(K)]; print(n + 1, 'farthest off:', ' '.join(f'{k} {e:.1f}' for e, k in sorted(err)[-3:]), flush=True)
    if N: json.dump([{k: (round(v, 3) if not isinstance(v, dict) else {a: round(b, 3) for a, b in v.items()}) for k, v in p.items()} for p in out], open(H + '/crowd.json', 'w'))
