"""The shut lid. The face model leaves the skin above the eye as a slanting shelf when it shuts; here that skin is laid over the ball,
from one smooth shutting line up into the hollow below the brow. Everything in mm; P are the points of the resting head."""
import numpy as np, scipy.sparse as sp, scipy.sparse.csgraph as cg
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
SAG, TOP = 1.5, 10.0                                       # how far the shutting line hangs below the corners; how much lid is seen above it
def web(P, quads, skin):
    q = quads[skin[quads].all(1)]; e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 3]], q[:, [3, 0]]]); a = sp.coo_matrix((np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1), (e[:, 0], e[:, 1])), (len(P),) * 2).tocsr(); return a.maximum(a.T)
class Lid:
    def __init__(l, P, c, U, D, A):
        l.P, l.c, l.A = P, c, A; s = np.sign(c[0]); ax = P[:, 0] * s; l.U, l.D = U[np.argsort(ax[U])], D[np.argsort(ax[D])]; a0, a1 = ax[l.U].min(), max(ax[l.U].max(), ax[l.D].max()); l.t = np.clip((ax - a0) / (a1 - a0), 0, 1); l.inside = (ax > a0 - 3) & (ax < a1 + 4)
        yi, yo = .5 * (P[l.U[0], 1] + P[l.D[0], 1]), .5 * (P[l.U[-1], 1] + P[l.D[-1], 1]); l.line = lambda t: yi + (yo - yi) * t - SAG * np.sin(np.pi * np.clip(t, 0, 1) ** .92)
        l.R = np.linalg.norm(P - c, axis=1); l.dU = cg.dijkstra(A, indices=U, min_only=True); l.dD = cg.dijkstra(A, indices=D, min_only=True)
    def margins(l):
        """where the two edges go: shifts for the upper and the lower one"""
        out = []
        for idx, o in ((l.U, -.20), (l.D, .10)):
            p = l.P[idx] - l.c; q = p.copy(); q[:, 1] = l.line(l.t[idx]) + o - l.c[1]; r = np.linalg.norm(p, axis=1); q[:, 2] = np.sqrt(np.maximum(r ** 2 - q[:, 0] ** 2 - q[:, 1] ** 2, 1)); out.append(q - p)
        return out
    def lay(l, model):
        """model: how the face model moves every point. returns the shift of every point with the upper lid laid over the ball, and how bare each point then lies (0..1)"""
        P, c, t = l.P, l.c, l.t; rm = np.interp(t, l.t[l.U], l.R[l.U]); up = (l.dU < l.dD) & (l.dU < 19) & l.inside; behind = up & (l.R < rm - .12) & (l.dU > 0) & (P[:, 2] < np.interp(t, l.t[l.U], P[l.U, 2])); front = up & ~behind
        s = np.maximum(l.dU - 1.35, 0); lip = np.clip(l.dU / 1.35, 0, 1); f = np.minimum(s / 6.2, 3); h = TOP * np.sin(np.pi * np.clip(t, .02, .98)) ** .60; ys = l.line(t) - .20; f = np.where(f < 1, f ** .92, f); y = ys + h * f; r = np.maximum(np.where(t > .25, 15.75, np.maximum(rm, 15.75)), 15.75) + 1.45 * lip
        q = np.zeros_like(P); q[:, 0] = P[:, 0]; q[:, 1] = np.minimum(y, c[1] + 15); q[:, 2] = c[2] + np.sqrt(np.maximum(r ** 2 - (q[:, 0] - c[0]) ** 2 - (q[:, 1] - c[1]) ** 2, 9.0)); far = step(4.6, 12.5, s); shut = q * (1 - far)[:, None] + (P + model * .6) * far[:, None]
        w = step(0, .17, t) * step(1.0, .90, t) * step(19, 14, l.dU); out = model.copy(); out[front] += ((shut - P - model) * w[:, None])[front]
        # what lies behind the edge follows the edge
        k = np.where(behind)[0]
        if len(k): j = l.U[np.abs(P[k][:, None, 0] - P[l.U][None, :, 0]).argmin(1)]; out[k] = out[j] * np.exp(-(l.dU[k] / 9) ** 2)[:, None] + model[k] * (1 - np.exp(-(l.dU[k] / 9) ** 2))[:, None]
        # iron the shift itself, not the edge
        z = np.where(front & (l.dU > .1) & (w > .02))[0]; A = (l.A > 0).astype(float); M = sp.diags(1 / np.maximum(np.asarray(A.sum(1)).ravel(), 1)) @ A
        for _ in range(3): o2 = M @ out; out[z] = .5 * out[z] + .5 * o2[z]
        l.rim = np.where((behind & (l.dU < 5)) | ((l.dD <= l.dU) & (l.dD < 5) & (l.dD > 0) & l.inside & (l.R < np.interp(t, l.t[l.D], l.R[l.D]) - .12) & (P[:, 2] < np.interp(t, l.t[l.D], P[l.D, 2]))), 1., 0.)          # the wet inner side of both edges
        bare = np.where(front, (1 - .80 * step(3.8, 7.2, s)) * (1 - step(8, 13, s)) * w, 0); return out, bare
