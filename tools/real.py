"""real.py - puts a recording of a real person onto the grey figure's joints, so that code and recording can be measured and filmed alike.
   canon(clip) -> dict(off (25,3), P (T,25,3), Q (T,25,4), fps, clip). The ruler and the other half of the blind test; never part of the result."""
import sys, os, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', 'ref'))
from read import read
NAMES = 'pelvis spine loin chest neck head crown clavL armL foreL handL fingL clavR armR foreR handR fingR thighL shinL footL toeL thighR shinR footR toeR'.split()
J = {n: i for i, n in enumerate(NAMES)}
PARENT = [-1, 0, 1, 2, 3, 4, 5, 3, 7, 8, 9, 10, 3, 12, 13, 14, 15, 0, 17, 18, 19, 0, 21, 22, 23]
def Rx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def Ry(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def Rz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def quat(R):
    m = R.reshape(-1, 3, 3); q = np.empty((len(m), 4)); t = m[:, 0, 0] + m[:, 1, 1] + m[:, 2, 2]
    K = np.stack([1 + m[:, 0, 0] - m[:, 1, 1] - m[:, 2, 2], 1 - m[:, 0, 0] + m[:, 1, 1] - m[:, 2, 2], 1 - m[:, 0, 0] - m[:, 1, 1] + m[:, 2, 2], 1 + t], 1); k = K.argmax(1)
    for c in range(4):
        i = np.where(k == c)[0]; n = m[i]; s = np.sqrt(np.maximum(K[i, c], 1e-12)) * 2
        if c == 3: q[i] = np.stack([(n[:, 2, 1] - n[:, 1, 2]) / s, (n[:, 0, 2] - n[:, 2, 0]) / s, (n[:, 1, 0] - n[:, 0, 1]) / s, s / 4], 1)
        if c == 0: q[i] = np.stack([s / 4, (n[:, 0, 1] + n[:, 1, 0]) / s, (n[:, 0, 2] + n[:, 2, 0]) / s, (n[:, 2, 1] - n[:, 1, 2]) / s], 1)
        if c == 1: q[i] = np.stack([(n[:, 0, 1] + n[:, 1, 0]) / s, s / 4, (n[:, 1, 2] + n[:, 2, 1]) / s, (n[:, 0, 2] - n[:, 2, 0]) / s], 1)
        if c == 2: q[i] = np.stack([(n[:, 0, 2] + n[:, 2, 0]) / s, (n[:, 1, 2] + n[:, 2, 1]) / s, s / 4, (n[:, 1, 0] - n[:, 0, 1]) / s], 1)
    q /= np.linalg.norm(q, axis=1, keepdims=True); q = q.reshape(R.shape[:-2] + (4,))
    d = np.sign((q[1:] * q[:-1]).sum(-1)); d[d == 0] = 1; q[1:] *= np.cumprod(d, 0)[..., None]; return q
def mat(q):
    x, y, z, w = np.moveaxis(q, -1, 0)
    return np.stack([1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w), 2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w), 2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)], -1).reshape(q.shape[:-1] + (3, 3))
def clean(x, lim, scale):
    """single pictures the measuring got wrong (a marker lost for a sixtieth of a second): put back on the curve through their neighbours"""
    x = x.copy(); n = 0; T = len(x); f = lambda i: (-x[i - 2] + 4 * x[i - 1] + 4 * x[i + 1] - x[i + 2]) / 6
    if T < 6: return x, 0
    for _ in range(T // 6):
        d = np.zeros(T); d[2:-2] = np.linalg.norm(x[2:-2] - (-x[:-4] + 4 * x[1:-3] + 4 * x[3:-1] - x[4:]) / 6, axis=1) * scale; i = int(d.argmax())
        if d[i] < lim: break
        x[i] = f(i); n += 1
    for i in (1, 0):                                                                                             # the first and last picture have no neighbours on one side
        for a, b, c, e in ((i, i + 1, i + 2, i + 3), (T - 1 - i, T - 2 - i, T - 3 - i, T - 4 - i)):
            g = 3 * x[b] - 3 * x[c] + x[e]
            if np.linalg.norm(x[a] - g) * scale > 3.5 * lim: x[a] = g; n += 1
    return x, n
def soft(x, s=0.8):
    """the light smoothing every motion studio gives its recordings: nothing below 5 beats a second is touched, what is faster than 10 is trembling of the markers"""
    if len(x) < 9: return x
    k = np.exp(-0.5 * (np.arange(-4, 5) / s) ** 2); k /= k.sum(); y = np.concatenate([2 * x[:1] - x[4:0:-1], x, 2 * x[-1:] - x[-2:-6:-1]]); return sum(w * y[i:len(y) - 8 + i] for i, w in enumerate(k))
def calm(x, lim):
    """where a limb would turn its movement by more than lim degrees from one picture to the next (no muscle does that: it is the measuring), the curve is drawn softer for a tenth of a second"""
    T = len(x)
    if T < 20: return x
    m = x.reshape(-1, 3, 3)
    for i0, i1, d in ((0, 8, 1), (T - 1, T - 9, -1)):                                                            # the first and last two pictures follow from the next six
        i = np.arange(i0 + 2 * d, i1, d); t = np.abs(i - i0); q = np.polyfit(t, x[i], 2); g = [q[2], q[0] + q[1] + q[2]]
        if max(np.linalg.norm(x[i0 + k * d] - g[k]) for k in (0, 1)) * 40.5 > 1.5 * lim: x = x.copy(); x[i0], x[i0 + d] = g
    d = np.einsum('tij,tik->tjk', m[:-1], m[1:]); w = np.stack([d[:, 2, 1] - d[:, 1, 2], d[:, 0, 2] - d[:, 2, 0], d[:, 1, 0] - d[:, 0, 1]], 1) / 2 * 57.3
    a = np.zeros(T); a[1:-1] = np.linalg.norm(np.diff(w, axis=0), axis=1); a[0], a[-1] = a[1], a[-2]; u = np.clip((a - lim * 0.6) / (lim * 0.8), 0, 1)
    u = np.max([np.roll(np.pad(u, 4), j)[4:-4] for j in range(-4, 5)], axis=0); u = np.convolve(np.pad(u, 3, mode='edge'), np.ones(7) / 7, 'valid')[:, None]
    k = np.exp(-0.5 * (np.arange(-7, 8) / 2.6) ** 2); k /= k.sum(); y = np.concatenate([2 * x[:1] - x[7:0:-1], x, 2 * x[-1:] - x[-2:-9:-1]]); return x + u * (sum(w0 * y[i:len(y) - 14 + i] for i, w0 in enumerate(k)) - x)
CALM = {**{n: 1.1 for n in ('Hips', 'LowerBack', 'Spine', 'Spine1', 'LeftShoulder', 'RightShoulder')}, 'Neck': 1.3, 'Neck1': 1.3, 'Head': 1.3, 'LeftArm': 1.8, 'RightArm': 1.8, 'LeftForeArm': 2.2, 'RightForeArm': 2.2, 'LeftHand': 2.4, 'RightHand': 2.4, 'LeftFingerBase': 2.4, 'RightFingerBase': 2.4}
CUT = {'16_34': 8}                                                                                                   # the suit had not yet found itself: trunk 16 degrees askew, upright a tenth of a second later
LK = eval(os.environ.get('LK', '(0.25, 0.10, 0.06, 0.6, 0.006, 1)'))
def plant(P, Q, off, ank, hb):
    """the suit lets a standing foot drift (about 5 cm a second). Studios lock it, and so is it done here: while heel or ball carries, that point stays where it is; hip, knee plane, foot angle and everything above stay as recorded"""
    T = len(P); sm = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
    for s in 'LR':
        f, t, sh, th = J['foot' + s], J['toe' + s], J['shin' + s], J['thigh' + s]; pts = [P[:, f] + Q[:, f] @ np.array([0, -ank, -hb]), P[:, t] + Q[:, t] @ np.array([0, -0.022, 0.0])]; V = []; W = []
        for q in pts:
            v = np.gradient(q, axis=0) * 60; v[:, 1] = 0; sp = np.linalg.norm(v, axis=1); fast = np.linalg.norm(np.gradient(P[:, 0], axis=0)[:, [0, 2]], axis=1) * 60; lim = np.maximum(LK[0], LK[1] * fast)
            V.append(v); W.append((1 - sm(q[:, 1], 0.022, 0.05)) * (1 - sm(sp, 0.55 * lim, lim)) * np.exp(-sp / LK[2]) + 1e-9)
        w = np.minimum(1, (W[0] + W[1]) / 0.25); slip = (V[0] * W[0][:, None] + V[1] * W[1][:, None]) / (W[0] + W[1])[:, None]
        # the smoothest shift d(t) of the foot that takes the drift out while it carries: least squares over the whole recording
        D1 = (np.eye(T, k=1) - np.eye(T, k=-1)) * 30; D1[0] = D1[-1] = 0; D2 = (np.eye(T, k=1) - 2 * np.eye(T) + np.eye(T, k=-1)) * 3600; D2[0] = D2[-1] = 0; a = w / 0.01 ** 2; N = (D1.T * a) @ D1 + D2.T @ D2 / LK[3] ** 2 + np.eye(T) / LK[4] ** 2; d = np.linalg.solve(N, -(D1.T * a) @ slip)
        # and the same for the height: a shoe that stands flat stands on the floor, not one or two centimetres above or in it (the suit's legs are not equally long)
        pit = np.degrees(np.arcsin(np.clip(-Q[:, f][:, 1, 2], -1, 1))); va = np.linalg.norm(np.gradient(P[:, f], axis=0), axis=1) * 60; wf = np.exp(-(pit / 4) ** 2) * (1 - sm(va, 0.10, 0.25)) * (1 - sm(P[:, t, 1], 0.045, 0.065)); e = wf / 0.002 ** 2; d[:, 1] = np.linalg.solve(np.diag(e) + D1.T @ D1 / 0.03 ** 2 + D2.T @ D2 / 1.2 ** 2 + np.eye(T) / 0.03 ** 2, e * (0.026 - P[:, t, 1]))
        l = np.linalg.norm(d, axis=1, keepdims=True); d *= np.minimum(1, 0.045 / np.maximum(l, 1e-9)); a, b = np.linalg.norm(off[sh]), np.linalg.norm(off[f]); H, K, A = P[:, th], P[:, sh], P[:, f] + d
        g = A - H; r = np.linalg.norm(g, axis=1); s0 = 0.75 * np.maximum(a + b - np.linalg.norm(P[:, f] - H, axis=1), 0); s1 = a + b - r; m = a + b - ((s1 + s0) / 2 + np.sqrt(((s1 - s0) / 2) ** 2 + 0.00012 ** 2) - 0.00012 * np.exp(-s0 / 0.0004)); m = np.minimum(m, (a + b) * 0.99999); g *= (m / r)[:, None]; r = m; A = H + g; g /= r[:, None]                 # a leg cannot get longer, and a knee that bends goes on bending as it was recorded
        # a leg that is nearly straight has no plane of its own: it bends where the thigh looks
        n = K - H; n -= (n * g).sum(1, keepdims=True) * g; zf = Q[:, th][:, :, 2] + Q[:, sh][:, :, 2]; zf = zf - (zf * g).sum(1, keepdims=True) * g; zf /= np.maximum(np.linalg.norm(zf, axis=1, keepdims=True), 1e-6); b0 = np.maximum((n * zf).sum(1, keepdims=True), 0)
        n = n + 0.05 * np.exp(-(b0 / 0.035) ** 2) * zf; nl = np.linalg.norm(n, axis=1, keepdims=True); x = (a * a - b * b + r * r) / (2 * r); y = np.sqrt(np.maximum(a * a - x * x, 0)); K2 = H + g * x[:, None] + n / np.maximum(nl, 1e-6) * y[:, None]
        def turn(u, v, R):                                                                                       # the smallest turn that brings the bone to its new direction
            u = u / np.linalg.norm(u, axis=1, keepdims=True); v = v / np.linalg.norm(v, axis=1, keepdims=True); c = np.cross(u, v); q = np.concatenate([c, 1 + (u * v).sum(1, keepdims=True)], 1); q /= np.linalg.norm(q, axis=1, keepdims=True); return mat(q) @ R
        Q[:, th] = turn(K - H, K2 - H, Q[:, th]); Q[:, sh] = turn(P[:, f] - K, A - K2, Q[:, sh]); P[:, t] += A - P[:, f]; P[:, sh] = K2; P[:, f] = A
def slope(P, Q):
    """the measured room was not level everywhere: some people climb 7 cm in 4 m of flat floor. A plane through the places where a foot stood flat and still; None where he climbs steps, stands on one spot or never stands flat"""
    pts = []
    for s in 'LR':
        F = Q[:, J['foot' + s]]; pit = np.degrees(np.arcsin(np.clip(-F[:, 1, 2], -1, 1))); f = P[:, J['foot' + s]]; v = np.linalg.norm(np.gradient(f, axis=0), axis=1) * 60; on = (v < 0.25) & (np.abs(pit) < 6); i = 0
        while i < len(on):
            if on[i]:
                j = i
                while j < len(on) and on[j]: j += 1
                if j - i >= 3: t = P[i:j, J['toe' + s]].mean(0); pts.append((t[0], t[2], t[1] - 0.026, min(j - i, 20)))
                i = j
            i += 1
    if len(pts) < 3: return None
    X = np.array(pts); w = np.sqrt(X[:, 3]); far = np.ptp(X[:, :2], axis=0).max()
    if far < 1.0: return None
    A = np.stack([np.ones(len(X)), X[:, 0], X[:, 1]], 1); m = A[:, 1:].mean(0); B = A.copy(); B[:, 1:] -= m; k = np.ones(len(X))
    for _ in range(12):
        W = w * k; N = (B.T * W) @ B + np.diag([0.01, 1.0, 1.0]); c = np.linalg.solve(N, (B.T * W) @ X[:, 2]); r = X[:, 2] - B @ c; k = 1 / np.maximum(1, np.abs(r) / 0.006)
    if np.median(np.abs(r)) > 0.012 or np.hypot(c[1], c[2]) > 0.05: return None
    return np.array([c[0] - c[1] * m[0] - c[2] * m[1], c[1], c[2], np.median(np.abs(r))])
SLOPE = {}
HAND = Rx(np.radians(3.0)) @ Rz(np.radians(0.0))                                                                  # a hand that hangs: in line with the forearm, hardly bent
CLEANED = {}
def canon(clip):
    d = read(clip); q = d['pos'][:, 0]; c = max([i + 1 for i in range(min(6, len(q) - 1)) if np.linalg.norm(q[i + 1] - q[i]) > 0.2] or [0])      # a first picture out of place
    if c: d = {**d, 'pos': d['pos'][c:], 'turn': d['turn'][c:]}
    c = CUT.get(clip, 0); d = {**d, 'pos': d['pos'][c:], 'turn': d['turn'][c:]}
    N = {n: i for i, n in enumerate(d['names'])}; G = d['turn'].copy(); P0 = d['pos'].copy(); r, m = clean(P0[:, 0], 0.005, 1.0); P0 = P0 + (soft(r) - P0[:, 0])[:, None]
    for n, i in N.items():
        x, q = clean(G[:, i].reshape(len(G), 9), 2.2 if n in ('Hips', 'LowerBack', 'Spine', 'Spine1', 'Neck', 'Neck1', 'Head', 'LeftShoulder', 'RightShoulder') else 5.0, 57.3 / 2 ** .5)
        x = soft(x)
        if n in CALM and os.environ.get('SLIP') is None: x = calm(x, CALM[n])
        U, _, V = np.linalg.svd(x.reshape(-1, 3, 3)); G[:, i] = U @ V; m += q
    CLEANED[clip] = m
    o = d['offset']; T = len(P0); L = lambda n: np.linalg.norm(o[N[n]])
    leg = (L('LeftLeg') + L('RightLeg') + L('LeftFoot') + L('RightFoot')) / 2; Ht = leg / 0.487           # his height, from his legs
    k = Ht / 1.80; off = np.zeros((25, 3)); Q = np.zeros((T, 25, 3, 3)); ank = 0.040 * Ht + 0.012
    mid = (o[N['LeftUpLeg']] + o[N['RightUpLeg']]) / 2                                                          # the root sits in the middle of the hip joints
    # legs, hips
    for s, S, z in (('L', 'Left', 1), ('R', 'Right', -1)):
        A = Rz(np.radians(20 * z)); off[J['thigh' + s]] = o[N[S + 'UpLeg']] - mid; off[J['shin' + s]] = [0, -L(S + 'Leg'), 0]; off[J['foot' + s]] = [0, -L(S + 'Foot'), 0]; off[J['toe' + s]] = [0, -(ank - 0.022), 0.072 * Ht]
        Q[:, J['thigh' + s]] = G[:, N[S + 'UpLeg']] @ A; Q[:, J['shin' + s]] = G[:, N[S + 'Leg']] @ A
        F = G[:, N[S + 'Foot']] @ A; pit = np.degrees(np.arcsin(np.clip(-F[:, 1, 2], -1, 1)))                      # + = toes down
        an = P0[:, N[S + 'Foot']]; v = np.linalg.norm(np.gradient(an, axis=0), axis=1) * 60; still = v < max(0.25, np.percentile(v, 18)); p0 = np.median(pit[still])
        Q[:, J['foot' + s]] = F @ Rx(np.radians(-p0))
        # arms
        e = np.array([0, 0.87, -0.5]) * z; e /= np.linalg.norm(e); y = np.array([-1.0 * z, 0, 0]); B = np.stack([e, y, np.cross(e, y)], 1)
        Q[:, J['arm' + s]] = G[:, N[S + 'Arm']] @ B; Q[:, J['fore' + s]] = G[:, N[S + 'ForeArm']] @ B
        C = Rz(np.radians(90 * z)); Hn = G[:, N[S + 'FingerBase']] @ C
        # the suit guesses the hands: they stand off by 16 degrees and the left bends otherwise than the right by up to 45. The twist and the movement are kept, the crooked middle position is put straight
        rel = np.swapaxes(Q[:, J['fore' + s]], 1, 2) @ Hn; U, _, V = np.linalg.svd(rel.mean(0)); M = U @ V; tw = np.arctan2(M[0, 2] - M[2, 0], M[0, 0] + M[2, 2]); Hn = Q[:, J['fore' + s]] @ Ry(tw) @ HAND @ M.T @ rel
        Q[:, J['hand' + s]] = Hn; Q[:, J['fing' + s]] = Q[:, J['hand' + s]] @ Rz(np.radians(-38.0 * z)) @ Rx(-0.1)
        off[J['arm' + s]] = o[N[S + 'Arm']]; off[J['fore' + s]] = [0, -L(S + 'ForeArm'), 0]; off[J['hand' + s]] = [0, -max(L(S + 'Hand') + 0.030 * Ht, 0.138 * Ht), 0]; off[J['fing' + s]] = [0, -0.056 * Ht, 0]
        Q[:, J['clav' + s]] = G[:, N[S + 'Shoulder']]
    th = 0.085 * Ht                                                                                              # the piece of the chest that got lost when these files were made
    off[J['spine']] = -mid; off[J['loin']] = o[N['Spine']]; off[J['chest']] = o[N['Spine1']]; nk = o[N['Neck1']]; hd = o[N['Head']]; off[J['neck']] = np.array([0, th, 0]) + nk * 0.45; off[J['clavL']] = [0, th, 0]; off[J['clavR']] = [0, th, 0]
    off[J['head']] = nk * 0.55 + hd * 0.95; off[J['crown']] = [0, 0.19 * k, 0.01]
    for a, b in (('pelvis', 'Hips'), ('spine', 'LowerBack'), ('loin', 'Spine'), ('chest', 'Spine1'), ('neck', 'Neck'), ('head', 'Head'), ('crown', 'Head')): Q[:, J[a]] = G[:, N[b]]
    # toes: flat on the ground while the ball is down and the heel is up
    P = np.zeros((T, 25, 3)); P[:, 0] = P0[:, 0] + G[:, 0] @ mid
    def fk(js):
        for j in js: P[:, j] = P[:, PARENT[j]] + Q[:, PARENT[j]] @ off[j]
    for s in 'LR': Q[:, J['toe' + s]] = Q[:, J['foot' + s]]
    fk(range(1, 25)); low = np.minimum(P[:, J['toeL'], 1], P[:, J['toeR'], 1]); lift = 0.022 - np.percentile(low, 12); st = []
    # the files know no floor. It lies where the sole is while the foot stands flat and still (the ball of our shoe 2.6 cm above it); who never stands flat is set down by his lowest ball
    for s in 'LR':
        F = Q[:, J['foot' + s]]; pit = np.degrees(np.arcsin(np.clip(-F[:, 1, 2], -1, 1))); f = P[:, J['foot' + s]]; v = np.linalg.norm(np.gradient(f, axis=0), axis=1) * 60; st += list(P[(v < 0.15) & (np.abs(pit) < 5) & (P[:, J['toe' + s], 1] < np.percentile(low, 12) + 0.035), J['toe' + s], 1])
    if len(st) >= 8: lift = 0.026 - np.median(st)
    P[:, 0, 1] += lift; fk(range(1, 25)); SLOPE[clip] = sl = slope(P, Q) if os.environ.get('SLIP') is None else None
    if sl is not None: P[:, 0, 1] -= sl[0] + sl[1] * P[:, 0, 0] + sl[2] * P[:, 0, 2]; fk(range(1, 25))
    for s in 'LR':
        F = Q[:, J['foot' + s]]; pit = np.arcsin(np.clip(-F[:, 1, 2], -1, 1)); h = P[:, J['toe' + s], 1]; near = np.clip((0.065 - h) / 0.035, 0, 1); near = near * near * (3 - 2 * near)
        t = np.clip(pit, 0, np.radians(42)) * near; Q[:, J['toe' + s]] = np.stack([f @ Rx(-a) for f, a in zip(F, t)])
    if os.environ.get('SLIP') is None:
        for _ in range(LK[5]): plant(P, Q, off, ank, 0.034 * Ht)
    return dict(clip=clip, off=off, P=P, R=Q, Q=quat(Q), fps=60, height=Ht, leg=leg, ankle=ank, heelBack=0.034 * Ht, toeLen=0.040 * Ht)
if __name__ == '__main__':
    import json, base64
    os.makedirs(sys.argv[1], exist_ok=True)
    for c in sys.argv[2:] or [x['clip'] for x in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ref', 'LIST.json')))]:          # no names: all of them
        d = canon(c); np.concatenate([d['P'].reshape(len(d['P']), -1), d['Q'].reshape(len(d['P']), -1)], 1).astype('f4').tofile(os.path.join(sys.argv[1], c + '.bin'))
        json.dump(dict(clip=c, off=d['off'].ravel().tolist(), **{k: float(d[k]) for k in ('height', 'ankle', 'heelBack', 'toeLen')}, frames=len(d['P'])), open(os.path.join(sys.argv[1], c + '.json'), 'w'))
        print(c, 'height', round(d['height'], 2), 'frames', len(d['P']))
