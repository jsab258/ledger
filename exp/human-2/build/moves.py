"""The movements: CMU recordings carried over to the docker's skeleton, feet held where they stand.
usage: moves.py  -> work/moves.npz  (every clip at 60 a second: the model's numbers per frame)"""
import numpy as np, os, sys, time
from scipy.spatial.transform import Rotation as Rot
from scipy.ndimage import gaussian_filter1d as gf
import body, bvh
from body import qmul, qrot, qinv, euler_q, WORK
CMU = os.environ.get('HUMAN_CMU', os.path.join(WORK, 'src', 'bvh'))
SOLE = .028                                               # the boots lift him by this much (metres)

def docker():
    """the build: broad, a little belly; 5 feet 9 barefoot"""
    i = np.zeros(45); i[0], i[1], i[2] = .55, -1.5, .60; return i
SCALE = {'scale_shoulder_width': .25, 'scale_uplegs': .10, 'scale_lowlegs': .10, 'scale_neck_length': .10}
FINGERS = dict(index=(.30, .42, .25), middle=(.38, .50, .30), ring=(.45, .55, .32), pinky=(.50, .55, .35))   # hanging, half closed

THUMB = (-.22, .05, -.10, .25)

class Rig:
    def __init__(s, B):
        s.B = B; r = np.load(os.path.join(body.SRC, 'mhr', 'rig.npz')); s.steps = np.split(r['fk_indices'], np.cumsum(r['fk_sizes'])[:-1], 1); s.PT = B.PT.toarray()[:, :204]
    def fk(s, th):
        """a stack of model numbers -> places (cm) and turns of all joints"""
        q = (th @ s.PT.T).reshape(len(th), -1, 7); t = q[..., :3] + s.B.off; r = qmul(np.broadcast_to(s.B.pre, q.shape[:2] + (4,)), euler_q(q[..., 3:6])); k = np.exp2(q[..., 6:])
        for st in s.steps:
            c, p = st; tp, rp, kp = t[:, p], r[:, p], k[:, p]; t2 = tp + kp * qrot(rp, t[:, c]); r2 = qmul(rp, r[:, c]); k2 = kp * k[:, c]; t, r, k = t.copy(), r.copy(), k.copy(); t[:, c], r[:, c], k[:, c] = t2, r2, k2
        return t, r / np.linalg.norm(r, axis=-1, keepdims=True)

def qlog(q):
    q = np.where(q[..., 3:] < 0, -q, q); n = np.linalg.norm(q[..., :3], axis=-1, keepdims=True); return q[..., :3] * np.where(n < 1e-8, 2., 2 * np.arctan2(n, q[..., 3:]) / np.maximum(n, 1e-12))

ACT = [f'root_{a}' for a in ('tx', 'ty', 'tz', 'rx', 'ry', 'rz')] + ['spine_twist0', 'spine_lean0', 'spine_bend0', 'spine_twist1', 'spine_lean1', 'spine_bend1', 'neck_twist', 'neck_lean', 'neck_bend', 'head_twist', 'head_lean', 'head_bend']
for d in 'lr': ACT += [f'{d}_{a}' for a in ('clavicle_rx', 'clavicle_ry', 'clavicle_rz', 'uparm_twist', 'uparm_ry', 'uparm_rz', 'elbow_bend', 'lowarm_twist', 'wrist_ry', 'wrist_rz', 'upleg_twist', 'upleg_ry', 'upleg_rz', 'knee_bend', 'lowleg_twist', 'foot_bend', 'foot_lean0', 'foot_lean1', 'ball_bend')]
# our joint, theirs, how much it counts
MAP = [('root', 'Hips', .8), ('c_spine3', 'Spine1', 1.), ('c_neck', 'Neck', .25), ('c_head', 'Head', .8)]
for d, D in (('l', 'Left'), ('r', 'Right')): MAP += [(f'{d}_clavicle', D + 'Shoulder', .35), (f'{d}_uparm', D + 'Arm', 1.), (f'{d}_lowarm', D + 'ForeArm', 1.), (f'{d}_wrist', D + 'Hand', .0), (f'{d}_upleg', D + 'UpLeg', .6), (f'{d}_lowleg', D + 'Leg', .6), (f'{d}_foot', D + 'Foot', 1.), (f'{d}_ball', D + 'ToeBase', .3)]

class Fit:
    def __init__(s):
        s.B = body.Body(); s.R = Rig(s.B); s.th0 = np.zeros(204)
        for k, a in SCALE.items(): s.th0[s.B.P[k]] = a
        for d in 'lr':
            for f, c in FINGERS.items():
                for j, a in enumerate(c): s.th0[s.B.P[f'{d}_{f}{j + 1}_rz']] = a
            s.th0[s.B.P[f'{d}_thumb0_ry']] = THUMB[0]; s.th0[s.B.P[f'{d}_thumb0_rz']] = THUMB[1]; s.th0[s.B.P[f'{d}_thumb1_ry']] = THUMB[2]; s.th0[s.B.P[f'{d}_thumb1_rz']] = THUMB[3]; s.th0[s.B.P[f'{d}_thumb2_rz']] = .25; s.th0[s.B.P[f'{d}_thumb3_rz']] = .3
        s.act = np.array([s.B.P[a] for a in ACT]); s.j = np.array([s.B.J[a] for a, _, _ in MAP]); s.w = np.array([w for *_, w in MAP]); s.lim = [(k, *s.B.lim[a]) for k, a in enumerate(ACT) if a in s.B.lim]
        t, q = s.R.fk(s.th0[None]); s.t0, s.q0 = t[0], q[0]; s.rest = s.B.rest(docker())
        v, T, Q, _ = s.B.pose(s.rest, s.th0); s.floor = v[:, 1].min(); s.v0 = v; s.T0 = T
        # heel and ball as points carried by the foot
        J = s.B.J; s.heel = {}; s.tip = {}
        for d in 'lr':
            f = J[f'{d}_foot']; b = J[f'{d}_ball']; m = np.abs(v[:, 0] - T[f, 0]) < .08; low = v[m & (v[:, 1] < s.floor + .03)]; h = np.array([T[f, 0], s.floor, low[:, 2].min() + .02]); s.heel[d] = qrot(qinv(Q[f]), h - T[f]) * 100; s.tip[d] = qrot(qinv(Q[f]), np.array([T[b, 0], s.floor, T[b, 2]]) - T[f]) * 100
    def solve(s, th, turn, points, it=4, reg=None, lam=1e-3, most=None):
        """turn: (turns wanted for MAP joints, weights); points: list of (joint, offset, place wanted cm, weight)"""
        x = th[s.act].copy(); n = len(x); e = 1e-4
        for _ in range(it):
            X = np.broadcast_to(x, (n + 1, n)).copy(); X[np.arange(n) + 1, np.arange(n)] += e; TH = np.broadcast_to(th, (n + 1, 204)).copy(); TH[:, s.act] = X; t, q = s.R.fk(TH); r = []
            if turn is not None: r.append((qlog(qmul(np.broadcast_to(qinv(turn[0]), (n + 1,) + turn[0].shape), q[:, s.j])) * turn[1][:, None]).reshape(n + 1, -1))
            for j, o, p, w in points: r.append((t[:, j] + qrot(q[:, j], np.broadcast_to(o, (n + 1, 3))) - p) * w / 10)
            r = np.concatenate(r, 1); Jm = (r[1:] - r[0]).T / e; A = Jm.T @ Jm; g = Jm.T @ r[0]; D = np.full(n, lam); D[:3] = 1e-6
            if reg is not None: A = A + np.diag(reg[1]); g = g + reg[1] * (x - reg[0])
            for k, a, b in s.lim:
                if x[k] < a: A[k, k] += .5; g[k] += .5 * (x[k] - a)
                if x[k] > b: A[k, k] += .5; g[k] += .5 * (x[k] - b)
            dx = np.linalg.solve(A + np.diag(D), g)
            if most: dx *= min(1, most / max(np.abs(dx[3:]).max(), 1e-9))                  # never far at once: an almost straight knee has no way to be longer
            x = x - dx
        th = th.copy(); th[s.act] = x; return th
    def tpose(s, c):
        """our skeleton stood like the recording's own first shape (arms level)"""
        J, C = s.B.J, c.J; pts = []; P = s.t0
        for d, D in (('l', 'Left'), ('r', 'Right')):
            a, e, w = J[f'{d}_uparm'], J[f'{d}_lowarm'], J[f'{d}_wrist']; u = lambda x: x / np.linalg.norm(x)
            d1 = u(c.rest[C[D + 'ForeArm']] - c.rest[C[D + 'Arm']]); d2 = u(c.rest[C[D + 'Hand']] - c.rest[C[D + 'ForeArm']]); E = P[a] + d1 * np.linalg.norm(P[e] - P[a]); pts += [(e, np.zeros(3), E, 1.), (w, np.zeros(3), E + d2 * np.linalg.norm(P[w] - P[e]), 1.)]
            h, k, f = J[f'{d}_upleg'], J[f'{d}_lowleg'], J[f'{d}_foot']; d1 = u(c.rest[C[D + 'Leg']] - c.rest[C[D + 'UpLeg']]); d2 = u(c.rest[C[D + 'Foot']] - c.rest[C[D + 'Leg']]); K = P[h] + d1 * np.linalg.norm(P[k] - P[h]); pts += [(k, np.zeros(3), K, 1.), (f, np.zeros(3), K + d2 * np.linalg.norm(P[f] - P[k]), 1.)]
        turn = (s.q0[s.j], np.array([.6 if a in ('root', 'c_spine3', 'c_neck', 'c_head') else .6 if 'foot' in a or 'ball' in a else .25 if 'clav' in a else .02 for a, *_ in MAP])); return s.solve(s.th0, turn, pts, it=14)
    def clip(s, name, a, b, palm=None, log=print):
        """seconds a..b of a recording"""
        c = bvh.Clip(os.path.join(CMU, name + '.bvh')); f0, f1 = int(a * 60), min(int(b * 60), c.n - 1); X, R = c.X[f0:f1 + 1], c.R[f0:f1 + 1]; n = len(X); C = c.J; J = s.B.J; T = s.tpose(c); _, qT = s.R.fk(T[None]); qT = qT[0][s.j]
        want = np.stack([qmul(Rot.from_matrix(R[:, C[t]]).as_quat(), np.broadcast_to(qT[k], (n, 4))) for k, (_, t, _) in enumerate(MAP)], 1)
        leg = lambda P, h, k, f: np.linalg.norm(P[h] - P[k]) + np.linalg.norm(P[k] - P[f]); sc = leg(s.t0, J['l_upleg'], J['l_lowleg'], J['l_foot']) / 100 / leg(c.rest, C['LeftUpLeg'], C['LeftLeg'], C['LeftFoot']); X = X * sc
        base = s.floor * 100; th = T
        # first pass: turns only, with the hips where the recording has them, to learn where heel and ball travel on our own foot
        W = s.w.copy(); h0 = np.median(np.minimum(X[:, C['LeftFoot'], 1], X[:, C['RightFoot'], 1])); drop = s.T0[J['l_foot'], 1] * 100 - h0 * 100
        P = {}
        for d, D in (('l', 'Left'), ('r', 'Right')):
            k = [i for i, m in enumerate(MAP) if m[0] == f'{d}_foot'][0]; A = X[:, C[D + 'Foot']] * 100 + [0, drop, 0]; P[d] = (A + qrot(want[:, k], np.broadcast_to(s.heel[d], (n, 3))), A + qrot(want[:, k], np.broadcast_to(s.tip[d], (n, 3))), k)
        lock = {}
        for d in 'lr':
            for q, who in ((0, 'heel'), (1, 'tip')):
                p = gf(P[d][q], 1.0, axis=0); v = np.linalg.norm(np.gradient(p[:, [0, 2]], axis=0), axis=1) * 60; y = p[:, 1] - base; low = np.percentile(y, 8); on = (v < 32) & (y < low + (3.2 if who == 'tip' else 2.6)); on = np.convolve(on, np.ones(3), 'same') >= 2; w = np.zeros(n); q2 = p.copy(); i = 0
                while i < n:
                    if on[i]:
                        j = i
                        while j < n and on[j]: j += 1
                        if j - i >= 5: m = p[i:j].mean(0); m[1] = base + 0; q2[i:j] = m; w[i:j] = 1
                        i = j
                    else: i += 1
                w = gf(w, 1.6); q2 = np.where((w > .02)[:, None], q2, p); lock[d, who] = (q2, w, p, low)
        # everything is solved looking along his own heading; heading and place on the ground are kept beside it
        fw = R[:, C['Hips'], :, 2]; hd = gf(np.unwrap(np.arctan2(fw[:, 0], fw[:, 2])), 6.); hip = gf((X[:, C['LeftUpLeg']] + X[:, C['RightUpLeg']]) / 2, 1., axis=0) * 100 + [0, drop, 0]; go = np.stack([gf(hip[:, 0], 6.), 0 * hd, gf(hip[:, 2], 6.)], 1); qh = np.stack([0 * hd, np.sin(-hd / 2), 0 * hd, np.cos(-hd / 2)], 1); loc = lambda p: qrot(qh, p - go)
        want = qmul(np.repeat(qh[:, None], want.shape[1], 1), want)
        if getattr(s, 'calm', False):                                             # the man recorded throws himself forward to sit (68 degrees); ours is 58 and heavy: less than half of what is over 18
            v = qrot(qh, X[:, C['Neck']] - X[:, C['Hips']]); off = gf(np.maximum(np.degrees(np.arctan2(v[:, 2], v[:, 1])) - 18, 0) * .58, 5.); less = lambda k: np.stack([-np.sin(np.radians(off * k) / 2), 0 * off, 0 * off, np.cos(np.radians(off * k) / 2)], 1)
            for k, (j, *_) in enumerate(MAP):
                w_ = 1. if j in ('root', 'c_spine3') or 'clav' in j else .8 if j == 'c_neck' else .5 if j == 'c_head' else .4 if any(q in j for q in ('uparm', 'lowarm', 'wrist')) else 0
                if w_: want[:, k] = qmul(less(w_), want[:, k])
            names = [m[0] for m in MAP]; kh, kn = names.index('c_head'), names.index('c_neck'); jh = J['c_head']; fw_ = qrot(qmul(want[:, kh], np.broadcast_to(qinv(s.q0[jh]), (n, 4))), np.broadcast_to(np.array([0, 0, 1.]), (n, 3))); off = gf(np.maximum(np.degrees(np.arcsin(np.clip(-fw_[:, 1], -1, 1))) - 14, 0) * .65, 5.)      # and he looks where he goes, not at his boots
            want[:, kh] = qmul(less(1.), want[:, kh]); want[:, kn] = qmul(less(.5), want[:, kn])
        hip = loc(hip); rise = s.t0[J['root'], 1] - (s.t0[J['l_upleg'], 1] + s.t0[J['r_upleg'], 1]) / 2
        for k in lock: q2, w, p, low = lock[k]; lock[k] = (loc(q2), w, loc(p), low)
        flat = {d: np.minimum(lock[d, 'heel'][1], lock[d, 'tip'][1]) for d in 'lr'}; out = np.zeros((n, 204)); prev = None; th = s.th0.copy()
        for f in range(n):
            pts = []; w = W.copy(); tw = want[f].copy()
            for d in 'lr':
                j = J[f'{d}_foot']; k = P[d][2]
                if flat[d][f] > .02:                              # flat on the ground: only the heading is kept
                    fd = qrot(tw[k], qrot(qinv(s.q0[j]), np.array([0, 0, 1.]))); yaw = np.arctan2(fd[0], fd[2]); qf = qmul(np.array([0, np.sin(yaw / 2), 0, np.cos(yaw / 2)]), s.q0[j]); e = qlog(qmul(qf, qinv(tw[k]))) * min(flat[d][f], 1); m = max(np.linalg.norm(e), 1e-9); tw[k] = qmul(np.r_[np.sin(m / 2) * e / m, np.cos(m / 2)], tw[k])
                for who, o in (('heel', s.heel[d]), ('tip', s.tip[d])):
                    q2, wl, p, low = lock[d, who]; free = np.array([p[f, 0], max(p[f, 1] - low, base), p[f, 2]]); pts.append((j, o, q2[f] * min(wl[f], 1) + free * (1 - min(wl[f], 1)), .8 + 5 * wl[f]))
            pts.append((J['root'], np.zeros(3), hip[f] + [0, rise, 0], .25)); reg = None if prev is None else (prev, np.r_[np.zeros(3), np.full(len(s.act) - 3, 2e-3)]); th = s.solve(th, (tw, w), pts, it=25 if prev is None else 3, reg=reg); prev = th[s.act]; out[f] = th
        out[:, s.act] = gf(out[:, s.act], 1.0, axis=0); t, q = s.R.fk(out); sl = []
        for d in 'lr':
            for who, o in (('heel', s.heel[d]), ('tip', s.tip[d])):
                p = t[:, J[f'{d}_foot']] + qrot(q[:, J[f'{d}_foot']], np.broadcast_to(o, (n, 3))); on = lock[d, who][1] > .9; pw = qrot(qinv(qh), p) + go; v = np.linalg.norm(np.gradient(pw[:, [0, 2]], axis=0), axis=1) * 60; sl.append((v[on].mean() if on.any() else 0, (p[on, 1] - base).min() if on.any() else 0, (p[:, 1] - base).min()))
        out = s.hang(s.clear(out), palm)
        log(f'{name} {a}-{b}s: {n} frames, size {sc:.3f}; slip of held heel/ball in cm a second', np.round([x[0] for x in sl], 1), 'lowest cm', np.round([x[2] for x in sl], 1)); return out, np.c_[hd, go[:, 0] / 100, go[:, 2] / 100]

    def ground(s, th, go, log=print, name=''):
        """boots on the ground: where heel or ball stands still it stays on one spot, and nothing goes below; the closed round is one piece, so all of it runs on past its end"""
        J = s.B.J; n = len(th); base = s.floor * 100; act = s.act; legs = [i for i, a in enumerate(ACT) if any(q in a for q in ('upleg', 'knee', 'lowleg', 'foot', 'ball'))]; hd = go[:, 0]; G = np.c_[go[:, 1], 0 * hd, go[:, 2]] * 100
        qh = np.stack([0 * hd, np.sin(hd / 2), 0 * hd, np.cos(hd / 2)], 1); W = lambda p: qrot(qh, p) + G; L = lambda p: qrot(qinv(qh), p - G); wrap = lambda a, k: gf(a, k, axis=0, mode='wrap'); tm = th.copy()
        for turn in range(2):
            t, q = s.R.fk(tm); T0, Q0 = s.R.fk(th); goal = {}; note = []
            for d in 'lr':
                f = J[f'{d}_foot']
                for who, o in (('heel', s.heel[d]), ('tip', s.tip[d])):
                    p = W(T0[:, f] + qrot(Q0[:, f], np.broadcast_to(o, (n, 3)))); sp = wrap(p, 1.); v = np.linalg.norm((np.roll(sp, -1, 0) - np.roll(sp, 1, 0))[:, [0, 2]], axis=1) * 30; y = p[:, 1] - np.percentile(p[:, 1], 10 if name == 'walk' else 40); on = (v < 38) & (y < 3.4); on = np.convolve(np.r_[on[-1:], on, on[:1]], np.ones(3), 'valid') >= 2; w = on.astype(float); q2 = p.copy(); q2[:, 1] = np.maximum(q2[:, 1], base)
                    if on.any() and not on.all():
                        i0 = int(np.where(on & ~np.roll(on, 1))[0][0]); r = np.roll(np.arange(n), -i0); i = 0
                        while i < n:
                            if on[r[i]]:
                                j = i
                                while j < n and on[r[j]]: j += 1
                                m = p[r[i:j]].mean(0); m[1] = base; q2[r[i:j]] = m
                                if j - i < 5: w[r[i:j]] = 0
                                i = j
                            else: i += 1
                    elif on.all(): q2[:] = p.mean(0); q2[:, 1] = base
                    ws = np.clip(wrap(w, 1.8), 0, 1)[:, None]; near = q2.copy()
                    for _ in range(6): near = np.where(w[:, None] > 0, q2, (np.roll(near, 1, 0) + np.roll(near, -1, 0)) / 2)
                    free = p.copy(); free[:, 1] = np.maximum(p[:, 1], base + .2); goal[d, who] = (L(near * ws + free * (1 - ws)), ws[:, 0], o, f)
            x0 = tm[:, act].copy(); reg = np.full(len(act), 1e4); reg[legs] = [.6 if 'twist' in ACT[i] or 'lean' in ACT[i] else .06 for i in legs]; reg[1] = .02; reg[[0, 2]] = .4
            for i in range(n): tm[i] = s.solve(tm[i], None, [(f, o, g[i], 1.2 + 5 * w[i]) for (g, w, o, f) in goal.values()], it=4, reg=(th[i, act] * 1., reg), lam=.05, most=.10)
            tm[:, act] = wrap(tm[:, act], .7)
        t, q = s.R.fk(tm)
        for k, (g, w, o, f) in goal.items(): p = W(t[:, f] + qrot(q[:, f], np.broadcast_to(o, (n, 3)))); v = np.linalg.norm((np.roll(p, -1, 0) - np.roll(p, 1, 0))[:, [0, 2]], axis=1) * 30; on = w > .95; note.append((k[0] + ' ' + k[1], 'held %d%%' % (100 * on.mean()), 'slip %.1f' % (v[on].mean() if on.any() else 0), 'height %.1f..%.1f' % ((p[on, 1] - base).min() if on.any() else 0, (p[on, 1] - base).max() if on.any() else 0), 'lowest %.1f' % (p[:, 1] - base).min()))
        log(name, *note, 'legs changed at most', np.degrees(np.abs(tm[:, act][:, legs] - th[:, act][:, legs]).max()).round(1), 'deg', flush=True); return tm

    ROOM = (.292, .235)                                    # a hand stays outside this oval round the hips (half width, half depth, metres): the jacket needs the room
    def clear(s, th, it=2):
        """hands and elbows pushed outward where the recording (a slimmer man in a thin suit) lets them run through the jacket"""
        J = s.B.J; k = {d: [J[f'{d}_{q}'] for q in ('lowarm', 'wrist', 'middle1', 'thumb2')] for d in 'lr'}; n = len(th); arm = {d: [i for i, a in enumerate(ACT) if a.startswith(d + '_') and any(q in a for q in ('uparm', 'elbow', 'lowarm', 'wrist', 'clavicle'))] for d in 'lr'}; act = s.act
        for _ in range(it):
            t, q = s.R.fk(th); c = (t[:, J['l_upleg']] + t[:, J['r_upleg']]) / 200; mv = {}
            for d, sg in (('l', 1), ('r', -1)):
                need = np.zeros(n)
                for j, y0 in ((k[d][1], 0.), (k[d][2], .010), (k[d][3], .012), (k[d][0], -.035)):
                    p = t[:, j] / 100 - c; h = np.clip((.34 - np.abs(p[:, 1] + .02)) / .10, 0, 1); a, b = s.ROOM[0] + y0, s.ROOM[1] + y0; x = a * np.sqrt(np.clip(1 - (p[:, 2] / b) ** 2, 0, 1)); need = np.maximum(need, h * (x - sg * p[:, 0]))
                need = np.maximum(gf(np.maximum(need, 0), 5.), 0); mv[d] = need * sg
            if max(np.abs(mv['l']).max(), np.abs(mv['r']).max()) < .004: break
            for f in range(n):
                for d in 'lr':
                    if abs(mv[d][f]) < .002: continue
                    x0 = th[f][act]; reg = np.full(len(act), 1e4); reg[arm[d]] = 3e-3; w = k[d][1]; e = k[d][0]; th[f] = s.solve(th[f], None, [(w, np.zeros(3), t[f, w] + [mv[d][f] * 100, 0, 0], 1.), (k[d][2], np.zeros(3), t[f, k[d][2]] + [mv[d][f] * 105, 0, 0], .8), (e, np.zeros(3), t[f, e] + [mv[d][f] * 55, 0, 0], .15)], it=3, reg=(x0, reg))
            th[:, act] = gf(th[:, act], .8, axis=0)
        return th

    def room(s, th, want=.016, it=3):
        """a thick jacket keeps the arms off the body: wherever forearm or elbow comes nearer to trunk or thigh than that, the arm is moved out along the way the body faces there"""
        import garment, body; from scipy.spatial import cKDTree
        W = garment.Wearer(s); J = s.B.J; x0 = s.v0; tr = np.where((W.arm < .3) & (W.head < .3) & (W.foot < .3) & (x0[:, 1] > .55) & (x0[:, 1] < 1.38))[0]; act = s.act; th = th.copy(); n = len(th)
        low = {d: np.where((W.arm > .5) & (x0[:, 0] * sg > 0) & (W.hand < .5) & ((W.fore > .5) | (np.linalg.norm(x0 - s.T0[J[f'{d}_lowarm']], axis=1) < .11)))[0] for d, sg in (('l', 1), ('r', -1))}; arm = {d: [i for i, a in enumerate(ACT) if a.startswith(d + '_') and any(q in a for q in ('uparm', 'elbow', 'lowarm', 'wrist', 'clavicle'))] for d in 'lr'}
        for _ in range(it):
            t, _q = s.R.fk(th); push = {d: np.zeros((n, 2, 3)) for d in 'lr'}; worst = 9
            for f in range(n):
                v = s.B.pose(s.rest, th[f])[0]; N = body.normals(v, s.B.tri); T = cKDTree(v[tr])
                for d in 'lr':
                    a = low[d]; q, i = T.query(v[a], distance_upper_bound=.12); ok = np.isfinite(q); i = tr[np.where(ok, i, 0)]; g = np.where(ok, ((v[a] - v[i]) * N[i]).sum(1), 9.); need = np.clip(want - g, 0, .06); worst = min(worst, g.min())
                    if need.max() < .001: continue
                    e, w = t[f, J[f'{d}_lowarm']] / 100, t[f, J[f'{d}_wrist']] / 100; u = np.clip(((v[a] - e) @ (w - e)) / ((w - e) @ (w - e)), 0, 1)
                    for k, near in enumerate((1 - u, u)): m = need * near; j = np.argsort(-m)[:40]; dr = (N[i[j]] * m[j][:, None]).sum(0); push[d][f, k] = dr / max(np.linalg.norm(dr), 1e-9) * m[j[:8]].mean()
            print('room', round(worst * 1000), 'mm', flush=True)
            if worst > want - .006: break
            for d in 'lr': push[d] = gf(push[d], 4., axis=0) * 1.15
            for f in range(n):
                for d in 'lr':
                    pe, pw = push[d][f]
                    if np.abs(push[d][f]).max() < .001: continue
                    x1 = th[f][act]; reg = np.full(len(act), 1e4); reg[arm[d]] = 3e-3; e, w, m1 = J[f'{d}_lowarm'], J[f'{d}_wrist'], J[f'{d}_middle1']; th[f] = s.solve(th[f], None, [(e, np.zeros(3), t[f, e] + pe * 100, 1.), (w, np.zeros(3), t[f, w] + (pw + .35 * pe) * 100, 1.), (m1, np.zeros(3), t[f, m1] + (pw + .35 * pe) * 100, .5)], it=3, reg=(x1, reg))
            th[:, act] = gf(th[:, act], 1., axis=0)
        return th

    def lap(s, th, along=(.56, .60)):
        """a man who has sat down lays his hands on his thighs: from the moment he is nearly down, wrist and knuckles are led to the top of the thigh, palm down"""
        J = s.B.J; act = s.act; th = th.copy(); n = len(th); t, _ = s.R.fk(th); hip = (t[:, J['l_upleg'], 1] + t[:, J['r_upleg'], 1]) / 2; k = np.clip((hip.max() - hip) / (hip.max() - hip.min()), 0, 1); w = np.clip((k - .80) / .20, 0, 1); w = gf(w * w * (3 - 2 * w), 9.); w = np.maximum(w - .002, 0) / max(w.max() - .002, 1e-6)
        x0 = s.v0; thigh = {d: np.where((x0[:, 0] * sg > .02) & (x0[:, 1] > .52) & (x0[:, 1] < .86) & (np.abs(x0[:, 0]) < .30))[0] for d, sg in (('l', 1), ('r', -1))}; out = th.copy(); last_ = {}; size = np.linalg.norm(s.T0[J['l_middle1']] - s.T0[J['l_wrist']])
        for f in range(n):
            if w[f] < .003: continue
            v = s.B.pose(s.rest, th[f])[0]
            for (d, sg), al in zip((('l', 1), ('r', -1)), along):
                H, K = t[f, J[f'{d}_upleg']] / 100, t[f, J[f'{d}_lowleg']] / 100; L = np.linalg.norm(K - H); a = (K - H) / L; u = np.array([0, 1., 0]) - a * a[1]; u /= np.linalg.norm(u); l = np.cross(a, u); l *= np.sign(l @ (t[f, J[f'{d}_upleg']] - t[f, J['l_upleg' if d == 'r' else 'r_upleg']])); q = v[thigh[d]] - H; sa = q @ a; sl = q @ l; su = q @ u
                top = lambda x, y: np.max(su[(np.abs(sa - x) < .025) & (np.abs(sl - y) < .02)], initial=.05) + .012                 # the trousers over the skin
                at = lambda x, y, h: (H + a * x + l * y + u * (top(x, y) + h)) * 100; x = al * L; arm = [i for i, q_ in enumerate(ACT) if q_.startswith(d + '_') and any(c in q_ for c in ('uparm', 'elbow', 'lowarm', 'wrist', 'clavicle'))]; reg = np.full(len(act), 1e4); reg[arm] = 2e-3; c = [i for i in arm if 'clavicle' in ACT[i]]; reg[c] = .3
                h = th[f].copy(); h[act[arm]] = last_[d] if d in last_ else h[act[arm]]
                r = s.solve(h, None, [(J[f'{d}_wrist'], np.zeros(3), at(x, .004, .030), 1.), (J[f'{d}_index1'], np.zeros(3), at(x + size * .98, -.020, .017), .9), (J[f'{d}_pinky1'], np.zeros(3), at(x + size * .80, .036, .013), .9)], it=10 if d not in last_ else 3, reg=(th[f][act], reg), most=.25); last_[d] = r[act[arm]]; out[f][act[arm]] = th[f][act[arm]] * (1 - w[f]) + r[act[arm]] * w[f]
                if f % 60 == 0: t2, _ = s.R.fk(r[None]); print('lap', f, d, 'off by mm', [round(float(np.linalg.norm(t2[0, J[f'{d}_{b}']] - p_)) * 10, 1) for b, p_ in (('wrist', at(x, .004, .030)), ('index1', at(x + size * .98, -.020, .017)), ('pinky1', at(x + size * .80, .036, .013)))], flush=True)
        for i in act: out[:, i] = gf(out[:, i], 1.5) if w.max() > 0 else out[:, i]
        return out

    def hang(s, th, palm=None):
        """the recording's wrists are not to be trusted: the hand goes on from the forearm, the palm towards the thigh and a little back. palm: other directions wanted, {side: (n, 3)}"""
        J = s.B.J; P = s.B.P; th = th.copy()
        for d, sg in (('l', 1), ('r', -1)):
            th[:, P[f'{d}_wrist_ry']] = 0; th[:, P[f'{d}_wrist_rz']] = 0; tw = P[f'{d}_lowarm_twist']
            def ang(x):
                h = th.copy(); h[:, tw] = x; t, _ = s.R.fk(h); w, i, p, e = (t[:, J[f'{d}_{k}']] for k in ('wrist', 'index1', 'pinky1', 'lowarm')); ax = w - e; ax /= np.linalg.norm(ax, axis=1, keepdims=True); n = np.cross(i - w, p - w) * -sg; n -= ax * (n * ax).sum(1, keepdims=True); n /= np.linalg.norm(n, axis=1, keepdims=True)
                want = np.broadcast_to(np.array([-sg * .86, 0, -.5]), n.shape) if palm is None else palm[d]; want = want - ax * (want * ax).sum(1, keepdims=True); want /= np.maximum(np.linalg.norm(want, axis=1, keepdims=True), 1e-9); return np.arctan2((np.cross(n, want) * ax).sum(1), (n * want).sum(1))
            x = np.full(len(th), th[:, tw].mean()); a0 = ang(x); a1 = ang(x + .2); k = np.median(np.arctan2(np.sin(a1 - a0), np.cos(a1 - a0))) / .2; x = x - np.arctan2(np.sin(a0), np.cos(a0)) / k
            for _ in range(3): a = ang(x); x = x - a / k
            lo, hi = s.B.lim.get(f'{d}_lowarm_twist', (-1.6, 1.6)); th[:, tw] = np.clip(gf(np.unwrap(x), 3.), lo - .3, hi + .3)
            s.palmlog = getattr(s, 'palmlog', {}); s.palmlog[d] = (k, np.degrees(np.abs(ang(th[:, tw]))).mean(), lo, hi)
        return th

    def level(s, th, pitch=4.):
        """he looks ahead, not at his feet: the mean nod is taken out of neck and head"""
        P = s.B.P; t, q = s.R.fk(th); h = s.B.J['c_head']; f = qrot(q[:, h], np.broadcast_to(qrot(qinv(s.q0[h]), np.array([0, 0, 1.])), (len(th), 3))); now = np.degrees(np.arctan2(-f[:, 1], np.hypot(f[:, 0], f[:, 2]))).mean(); e = 1e-2; k = {}
        for a in ('neck_bend', 'head_bend'):
            x = th.copy(); x[:, P[a]] += e; _, q2 = s.R.fk(x); f2 = qrot(q2[:, h], np.broadcast_to(qrot(qinv(s.q0[h]), np.array([0, 0, 1.])), (len(th), 3))); k[a] = (np.degrees(np.arctan2(-f2[:, 1], np.hypot(f2[:, 0], f2[:, 2]))).mean() - now) / e
        th = th.copy(); d = pitch - now; th[:, P['neck_bend']] += d * .45 / k['neck_bend']; th[:, P['head_bend']] += d * .55 / k['head_bend']; return th

# the fish crate he sits on: how high above the ground, half sizes, where its middle is (his own ground, metres), its turn, how round the edges are
SEAT = dict(top=.41, hx=.319, hz=.234, x=.17, z=-.30, turn=-.07, round=.012)
def crate(): g = -.048; s = SEAT; return (s['x'], g + s['top'] / 2, s['z'], s['hx'], s['top'] / 2, s['hz'], s['turn'], s['round'])
# what he does: recording, from, to (seconds), length of the blend that closes the circle
CLIPS = dict(walk=('69_07', 17.05, 24.95, .5), stand=('77_02', .60, 7.55, .5), reach=('13_10', 8.9, 15.8, .4), sit=('14_31', 1.07, 7.93, .5), wait=('40_10', 18.9, 24.3, .5))      # wait: he waits for a bus: shifts his weight, looks at his watch, leans out, looks the other way
def circle(th, go, k, w, fps=60):
    """frames -k..n+k around the wanted piece -> a piece that ends where it begins"""
    n = len(th) - 2 * k - 1; a, b = k, k + n; tau = 2 * np.pi; dh = go[b, 0] - go[a, 0]; dh -= tau * np.round(dh / tau); d = np.array([dh, go[b, 1] - go[a, 1], go[b, 2] - go[a, 2]]); go = go - (np.arange(len(go)) - a)[:, None] / n * d; w = int(w * fps); w = min(w, k); T, G = th[a:b].copy(), go[a:b].copy()
    for i in range(w): u = (i + 1) / (w + 1); u = u * u * (3 - 2 * u); j = b - w + i; T[j - a] = (1 - u) * th[j] + u * th[j - n]; g = go[j - n].copy(); g[0] += tau * np.round((go[j, 0] - g[0]) / tau); G[j - a] = (1 - u) * go[j] + u * g
    return T, G, d
def worn_in(F, M, n=270, low=.35, high=1.72):
    """years of lifting in a few seconds: the arms of the sitting man on the standing man, elbows bent and stretched twice; used only to set creases"""
    st, si = M['stand_th'], M['sit_th']; base = np.repeat(st[:1], n, 0); mid = int(np.argmax(si[:, 46] + si[:, 36])); arms = [i for i in range(30, 50) if i not in (47, 48, 49, 37, 38, 39)]; t = np.arange(n) / n; w = np.clip(np.minimum(t, 1 - t) / .14, 0, 1); w = w * w * (3 - 2 * w); k = np.clip(mid + ((t - .5) * 160).astype(int), 0, len(si) - 1); base[:, arms] = base[:, arms] * (1 - w[:, None]) + si[k][:, arms] * w[:, None]
    for i, ph in ((46, 0.), (36, .5)): bend = low + (high - low) * (.5 - .5 * np.cos(2 * np.pi * 2.5 * t + ph)); base[:, i] = st[0, i] * (1 - w) + bend * w
    return F.clear(base), np.repeat(M['stand_go'][:1], n, 0)
def reach_up(F, M, fps=60):
    """he stands with his arms hanging, then one hand goes up as to a high shelf and the other only follows a little: the recorded man lowering his hands (2.36 to 1.42 s, on flat feet), run backwards and calmer; before that his arms come out of the standing man's. Not a round: the page plays it there and back"""
    r, g, st = M['reach_th'] if 'reach_all' not in M else M['reach_all'], M['reach_go'] if 'reach_all_go' not in M else M['reach_all_go'], M['stand_th'][60]; e = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); s = np.arange(int(3.05 * fps)) / fps
    at = np.interp(s, [0, .35, 1.10, 1.55, 2.05, 2.45, 3.05], [2.42, 2.38, 2.20, 1.90, 1.60, 1.44, 1.42]); at = gf(at, 5., mode='nearest'); k = at * fps; i = np.floor(k).astype(int); u = (k - i)[:, None]; th = r[i] * (1 - u) + r[i + 1] * u; go = g[i] * (1 - u) + g[i + 1] * u
    for d, a, b, most in (('l', .60, 1.60, .17), ('r', .35, 1.30, 1.)):
        arm = [q for q, n in enumerate(ACT) if n.startswith(d + '_') and any(c in n for c in ('uparm', 'elbow', 'lowarm', 'wrist', 'clavicle'))]; c = F.act[arm]; w = most * e((s - a) / (b - a))[:, None]; th[:, c] = gf(st[c] * (1 - w) + th[:, c] * w, 3., axis=0, mode='nearest')
    return th, go
def waiting(F, M, fps=60):
    """the man at the bus stop, his arms hanging as they do when he just stands; only the right one goes its own way while he shades his eyes"""
    th, st = M['wait_all'].copy(), M['stand_th'][60]; s = np.arange(len(th)) / fps; e = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1)); up = e((s - .30) / .50) * (1 - e((s - 2.30) / .60))
    for d, w in (('l', np.full(len(s), .22)), ('r', .22 + .78 * up)): c = F.act[[q for q, n in enumerate(ACT) if n.startswith(d + '_') and any(k in n for k in ('uparm', 'elbow', 'lowarm', 'wrist', 'clavicle'))]]; th[:, c] = gf(st[c] * (1 - w[:, None]) + th[:, c] * w[:, None], 4., axis=0, mode='nearest')
    return F.clear(th)
def again(name):
    """only the last step, on what the recording gave"""
    r = np.load(os.path.join(WORK, f'raw-{name}.npz')); return name, last(Fit(), r['T'], r['G'], name), r['G']
def last(F, T, G, name):
    """feet on the ground; and for the sitting man, whose arms lie close, room for the jacket"""
    T = F.ground(T, G, name=name); return F.room(np.concatenate([T[-20:], T, T[:20]]) if name != 'sit' else np.concatenate([(L := F.lap(T))[-20:], L, L[:20]]))[20:-20] if name == 'sit' else T
def make(name):
    f, a, b, w = CLIPS[name]; F = Fit(); F.calm = name == 'sit'; k = int(w * 60); a0 = max(a - w, 0); th, go = F.clip(f, a0, b + w + .05); lead = int(round((a - a0) * 60)); n = int(round((b - a) * 60)); th, go = th[lead - k if lead >= k else 0:], go[lead - k if lead >= k else 0:]; th, go = th[:n + 2 * k + 1], go[:n + 2 * k + 1]
    if name in ('walk', 'stand', 'wait'): th = F.level(th)
    if name == 'wait': T = last(F, th[k:k + n].copy(), go[k:k + n].copy(), name); print(name, len(T), 'frames, no round', flush=True); return name, T, go[k:k + n]
    T, G, d = circle(th, go, k, w); np.savez(os.path.join(WORK, f'raw-{name}.npz'), T=T, G=G); T = last(F, T, G, name); print(name, len(T), 'frames; closes with', np.degrees(d[0]).round(1), 'deg', (d[1:] * 100).round(1), 'cm', flush=True); return name, T, G
if __name__ == '__main__':
    if sys.argv[1:] == ['list']: print(*sorted({v[0] + '.bvh' for v in CLIPS.values()})); sys.exit()       # the recordings needed
    from multiprocessing import Pool
    want = sys.argv[1:] or list(CLIPS); p = os.path.join(WORK, 'moves.npz'); out = dict(np.load(p)) if os.path.exists(p) else {}
    with Pool(min(4, len(want))) as pool:
        for n, T, G in pool.imap_unordered(again if os.environ.get('AGAIN') else make, want): out[n + '_th'], out[n + '_go'] = T, G
    if 'wait' in want and 'stand_th' in out: out['wait_all'] = out['wait_th']; out['wait_th'] = waiting(Fit(), out)
    np.savez(p, **out)
