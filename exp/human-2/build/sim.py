"""The cloth worked out beforehand: every movement, twice round, the second round kept.
usage: sim.py jacket|trousers walk [stand reach sit] ; env: NET (cell size, m), SUB (small steps a frame), WORN (kept creases), OUT (name)"""
import numpy as np, os, sys, time
import moves, garment, body
from body import WORK
NET = float(os.environ.get('NET', .008)); SUB = int(os.environ.get('SUB', 20)); K = 30; OPEN = ('reach', 'wait', 'sit')                # K: frames of the closing blend ; movements that are no round

def motion(F, W, name, laps=2, key='body'):
    """his skin for the lead-in and the laps, with the room under the arms; kept on disk"""
    M = np.load(os.path.join(WORK, 'moves.npz')); th, go = M[name + '_th'], M[name + '_go']; n = len(th); turn = go[-1, 0] + (go[-1, 0] - go[-2, 0]) - go[0, 0]; full = 2 * np.pi * np.round(turn / 2 / np.pi); T = np.concatenate([th] * laps); G = np.concatenate([go + [full * k, 0, 0] for k in range(laps)]); pt, pg = W.prelude(th, go); key = os.path.join(WORK, f'{key}-{name}.npz'); sig = float(np.abs(th).sum() + np.abs(go).sum() + n + getattr(W, 'sign', 0))
    if os.path.exists(key):
        d = np.load(key)
        if d['sig'] == sig: return d['bx'], d['ex'], len(pt), n, go
    bx = W.frames(np.concatenate([pt, th]), np.concatenate([pg, go])); ex = W.squeeze(bx); ex = np.zeros(0) if ex is None else ex; np.savez(key, bx=bx, ex=ex, sig=sig); return bx, ex, len(pt), n, go
def laps(a, p, n, k, open_=False): return np.concatenate([a[:p]] + [a[p:p + n]] * k + [np.repeat(a[p + n - 1:p + n], K, 0) if open_ else a[p:p + K]])
def close(Y, n, k=K):
    """Y: one lap and the first k frames of the next -> the lap, its beginning grown out of its own end"""
    Z = Y[:n].copy(); u = (np.arange(1, k + 1) / (k + 1))[:, None, None]; u = u * u * (3 - 2 * u); Z[:k] = Y[n:n + k] * (1 - u) + Y[:k] * u; return Z
if __name__ == '__main__':
    what, names = sys.argv[1], sys.argv[2:]; F = moves.Fit(); t0 = time.time(); legs = what == 'trousers'
    if legs: import trousers; W = trousers.Legs(F); g = trousers.Trousers(NET); v0 = np.concatenate([F.v0, W.bP])
    else: W = garment.Wearer(F); g = garment.Jacket(NET)
    X0 = g.lay(F); more = dict(held=g.hold(X0, W, v0), cloth=trousers.DRILL, buttons=(), swing=0, mu=.45) if legs else {}; worn = os.environ.get('WORN'); th0 = np.load(worn) if worn else None; creep = float(os.environ.get('CREEP', 0))
    for nm in names:
        bx, ex, p, n, go = motion(F, W, nm, key='legs' if legs else 'body'); print(nm, 'body', bx.shape, round(time.time() - t0), 's', flush=True); k = int(os.environ.get('LAPS', 2)); n = min(n, int(os.environ.get('UNTIL', n))); go = go[:n]; B, X_ = laps(bx, p, n, k, nm in OPEN), (None if legs else laps(ex, p, n, k, nm in OPEN)); first = p + n * (k - 1); J = os.path.join(WORK, f'{what}-{nm}.job')
        garment.job(J, g, garment.world(X0, go[0]), W, B, first, sub=SUB, warm=20, extra=X_, th0=th0, creep=creep, box=moves.crate() if nm == 'sit' else (), **(more if legs or nm == 'wear' else dict(held=garment.neck(g)))); del B, X_; Y, cr = garment.run(J, J[:-3] + 'out', g.n); os.remove(J); os.remove(J[:-3] + 'out')
        c = np.stack([go[:, 1], np.full(n, 1.), go[:, 2]], 1)[:, None]; far = np.abs(Y[:n] - c).max((1, 2)); print('farthest from him', far.max().round(2), 'm', flush=True)
        if not np.isfinite(far).all() or far.max() > 1.35: sys.exit(f'BLOWN: {what} {nm} left him at frame {int(np.argmax(~(far <= 1.35)))}')      # nothing may be built on a run like that
        Y = Y[:n] if nm in OPEN else close(np.concatenate([Y, Y[-1:]])[:n + K], n); out = os.path.join(WORK, f'{what}-{nm}{os.environ.get("OUT", "")}.npz'); np.savez(out, Y=Y.astype(np.float32), go=go, net=NET); print(out, Y.shape, round(time.time() - t0), 's', flush=True)
        if nm == 'wear' and not legs: garment.rest_neck(g, W, Y[0], bx[p])          # where the collar lies on a standing man, for all the other movements
        if creep > 0: np.save(os.path.join(WORK, f'{what}-worn-{nm}.npy'), cr)
