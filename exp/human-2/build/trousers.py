"""Heavy work trousers: four pieces, sewn, laid round his legs and boots, held at the waistband."""
import os, numpy as np
import pattern as pt, garment, body
from body import WORK
from garment import unit, sm
from scipy.spatial import cKDTree
DRILL = dict(mass=.46, stretch=2600., shear=120., bend=float(os.environ.get('BEND', 2.3e-5)))

class Trousers:
    VC, TOP, WF, WB, EF, EB = .772, .250, .268, .292, .048, .098          # crotch level above the hem, waistband above that, half widths of front and back at the hip, crotch points
    KNEE, KF, KB, HF, HB = .392, .121, .137, .112, .127                   # knee height, half widths at the knee and hem, front and back
    TURNED = ('frontR', 'backL')                                          # pieces cut the other way round ; the folds of years: hip, knee, hollow of the knee, ankle (see garment.FOLDS)
    FOLDS = dict(front=[(-.030, .772, .140, .850, .007, .011, .008, 0), (-.030, .760, .155, .792, .006, .010, -.006, 0), (-.025, .745, .135, .722, .007, .011, .006, 0), (-.015, .715, .105, .655, .005, .011, -.006, 0), (.232, .800, .100, .500, .007, .018, .012, 0), (.110, .480, .110, .320, .009, .036, 0, 0),
                        (.000, .335, .205, .292, .006, .011, .007, 0), (.212, .262, .025, .212, .006, .011, -.007, 0), (.005, .190, .205, .150, .007, .011, .006, 0), (.000, .118, .218, .100, .009, .010, .005, 0), (.215, .070, .005, .054, .009, .009, -.005, 0)],
                 back=[(-.030, .428, .222, .396, .009, .011, .007, 0), (.225, .448, .000, .474, .007, .012, -.006, 0), (-.030, .382, .215, .345, .009, .011, -.007, 0), (.222, .320, -.010, .294, .007, .011, .006, 0), (-.020, .524, .160, .496, .005, .012, .006, 0), (-.080, .766, .145, .700, .008, .012, .010, 0), (-.070, .735, .105, .652, .007, .012, -.008, 0),
                       (-.080, .800, .165, .776, .006, .012, .008, 0), (-.030, .690, .205, .716, .007, .014, -.010, 0), (.225, .970, .060, .860, .005, .015, .008, 0), (.180, .640, .150, .470, .006, .018, .006, 0), (.212, .252, .000, .210, .007, .012, -.007, 0), (-.010, .172, .205, .134, .007, .011, .006, 0), (.222, .090, -.020, .075, .010, .010, .005, 0), (-.010, .046, .205, .034, .008, .009, -.004, 0)])
    BUTTONS = []; ROWS = [('frontL', 'backL', 'backR', 'frontR')]
    def __init__(s, h=.008):
        s.h = h; N = lambda c: max(int(round(pt.length(c) / h)), 2); seg = lambda *p: np.array(p, float); mir = lambda c: (np.asarray(c) * [-1, 1])[::-1]; V, T = s.VC, s.VC + s.TOP
        def curve(*k):   # a smooth line through a few points
            k = np.array(k, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(k, axis=0), axis=1))]; from scipy.interpolate import PchipInterpolator as Pc; q = np.linspace(0, t[-1], 200); return np.stack([Pc(t, k[:, 0])(q), Pc(t, k[:, 1])(q)], 1)
        cf = (s.WF - s.EF) / 2; cb = (s.WB - s.EB) / 2; s.cf, s.cb = cf, cb
        fo = curve((cf + s.HF, 0), (cf + s.KF, s.KNEE), (s.WF - .004, V - .05), (s.WF, V + .07), (s.WF - .010, T)); fi = curve((cf - s.HF, 0), (cf - s.KF, s.KNEE), (-s.EF + .012, V - .12), (-s.EF, V)); fc = np.concatenate([seg((0, T - .004)), pt.bez([(0, V + .085), (0, V + .030), (-.012, V + .004), (-s.EF, V)])])
        bo = curve((cb + s.HB, 0), (cb + s.KB, s.KNEE), (s.WB - .004, V - .05), (s.WB, V + .07), (s.WB - .012, T)); bi = curve((cb - s.HB, 0), (cb - s.KB, s.KNEE), (-s.EB + .026, V - .12), (-s.EB, V - .006)); bc = np.concatenate([seg((.030, T + .030)), pt.bez([(.004, V + .105), (-.004, V + .035), (-.030, V + .002), (-s.EB, V - .006)])])
        nO, nI, nC, nH, nW = N(fo), N(fi), N(bc), N(seg((-s.HB, 0), (s.HB, 0))), N(seg((0, 0), (s.WB, 0))); g = pt.Sewn(); s.g = g; e = pt.even
        fl = [('hem', e(seg(fi[0], fo[0]), nH)), ('out', e(fo, nO)), ('waist', e(seg(fo[-1], fc[0]), nW)), ('crotch', e(fc, nC)), ('in', e(fi[::-1], nI))]
        bl = [('hem', e(seg(bi[0], bo[0]), nH)), ('out', e(bo, nO)), ('waist', e(seg(bo[-1], bc[0]), nW)), ('crotch', e(bc, nC)), ('in', e(bi[::-1], nI))]      # drawn as a right-hand piece, then turned over
        M = lambda sd: [(n, mir(p)) for n, p in sd[::-1]]
        g.add('frontL', fl, h, 1); g.add('frontR', M(fl), h, 2); g.add('backL', M(bl), h, 3); g.add('backR', bl, h, 4)
        for d in 'LR': g.sew(('front' + d, 'out'), ('back' + d, 'out'), True); g.sew(('front' + d, 'in'), ('back' + d, 'in'), True)
        g.sew(('frontL', 'crotch'), ('frontR', 'crotch'), True); g.sew(('backL', 'crotch'), ('backR', 'crotch'), True)
        m = g.close(); s.flat, s.tri, s.piece, s.w, s.n, s.vp = (m[k] for k in ('flat', 'tri', 'piece', 'w', 'n', 'vp')); s.names = g.names; s.T = s.w[s.tri]; ok = (s.T[:, 0] != s.T[:, 1]) & (s.T[:, 1] != s.T[:, 2]) & (s.T[:, 0] != s.T[:, 2]); s.tri, s.piece, s.T = s.tri[ok], s.piece[ok], s.T[ok]; s.mould = np.zeros((len(s.flat), 3)); s.curves = dict(fo=fo, fi=fi, fc=fc, bo=bo, bi=bi, bc=bc)
    UP, OUT = float(os.environ.get('UP', .045)), .06                         # legs taken up below the knee, metres ; let out at the hem
    def cut(s):
        """the flat pieces as they are sewn up: shorter below the knee and a little wider at the hem, so that they break once on the boot and do not pile up over it"""
        u, v = s.flat.T; nm = np.array(s.names)[s.vp]; k = np.clip(1 - v / s.KNEE, 0, 1); c = np.where(np.char.startswith(nm, 'front'), s.cf, s.cb) * np.where(np.isin(nm, s.TURNED), -1, 1); return np.stack([c + (u - c) * (1 + s.OUT * k), v + s.UP * k], 1)
    def zones(s):
        u, v = s.flat.T; nm = np.array(s.names)[s.vp]; no = np.zeros(len(u), bool); return dict(yoke=no, hem=v < .030, cuff=no, facing=v > s.VC + s.TOP - .045, collar=no, pocket=no, name=nm)
    def layers(s): return np.zeros((0, 2), int), np.zeros(len(s.T), int)
    def lay(s, F):
        """round legs and hips as he stands with the legs apart"""
        v3 = F.v0; u, v = s.flat.T; nm = np.array(s.names)[s.vp]; P = np.zeros((len(u), 3)); C = s.curves; arm = garment.Wearer(F).arm < .3; yc = .762
        ys = np.array([-.02, .12, .2, .3, .4, .5, .6, .70, .76, .80, .86, .90, .95, 1.0, 1.03]); leg = np.array([[.180, -.060], [.180, -.060], [.176, -.068], [.165, -.070], [.155, -.062], [.135, -.037], [.121, -.018], [.112, 0], [.105, .008]]); pel = []
        for y in ys: m = arm & (np.abs(v3[:, 1] - max(y, .78)) < .008); q = v3[m]; pel.append((q[:, 2].min(), q[:, 2].max(), np.abs(q[:, 0]).max()))
        pel = np.array(pel)
        for n in s.names:
            m = nm == n; front = n.startswith('front'); sg = 1 if n.endswith('L') else -1; x = u[m] * (sg if front else -sg); z = 1 if front else -1; o, i, c = (C['fo'], C['fi'], C['fc']) if front else (C['bo'], C['bi'], C['bc']); cr = c[::-1]; inner = np.concatenate([i, cr[1:]]); Uo = np.interp(v[m], o[:, 1], o[:, 0]); Ui = np.interp(v[m], inner[:, 1], inner[:, 0]); t = np.clip((Uo - x) / (Uo - Ui), 0, 1); y = np.where(v[m] < s.VC, v[m] * (yc + .012) / s.VC - .012, yc + v[m] - s.VC); Cx, Cz = np.interp(y, ys[:9], leg[:, 0]), np.interp(y, ys[:9], leg[:, 1]); half = Uo - Ui; other = (C['bo'], np.concatenate([C['bi'], C['bc'][::-1][1:]])) if front else (C['fo'], np.concatenate([C['fi'], C['fc'][::-1][1:]])); half2 = np.interp(v[m], other[0][:, 1], other[0][:, 0]) - np.interp(v[m], other[1][:, 1], other[1][:, 0]); r = np.clip((half + half2) / (2 * np.pi), .066, .118); a = np.pi * t; L = np.stack([Cx + r * np.cos(a), y, Cz + z * r * np.sin(a)], 1)
            z0, z1, xm = (np.interp(y, ys, pel[:, k]) for k in range(3)); cz, bz = (z0 + z1) / 2, (z1 - z0) / 2 + .014; ax = xm + .014; H = np.stack([ax * np.cos(a / 2), y, cz + z * bz * np.sin(a / 2)], 1); k = sm((v[m] - s.VC + .015) / .15)[:, None]; q = L * (1 - k) + H * k; q[:, 0] = np.maximum(q[:, 0], 0) * sg; P[m] = q
        X = np.zeros((s.n, 3)); k = np.bincount(s.w, minlength=s.n)
        for a in range(3): X[:, a] = np.bincount(s.w, P[:, a], s.n) / k
        w = np.unique(np.concatenate([s.w[s.g.bound[n, 'waist']] for n in s.names])); s.waist = w; return X
    def hold(s, X, wear, v0):
        """the waistband, held to his waist: point, triangle, weights, distance, softness"""
        w = s.waist; t = wear.tri; bodyt = np.where((wear.bit & 1) > 0)[0]; bodyt = bodyt[bodyt < wear.nskin]; c = v0[t[bodyt]].mean(1); _, k = cKDTree(c).query(X[w]); tr = bodyt[k]; A, B, C = (v0[t[tr][:, q]] for q in range(3)); n = np.cross(B - A, C - A); n = unit(n); off = np.full(len(w), .012); return np.stack([w, tr], 1), np.concatenate([np.full((len(w), 3), 1 / 3), off[:, None], np.full((len(w), 1), 1e-7)], 1)

class Legs(garment.Wearer):
    """his skin without the feet, and the boots on them"""
    def __init__(s, F):
        super().__init__(F); import cook; b = np.load(os.path.join(WORK, 'boots.npz')); s.fr = cook.Frame(F); s.bP, s.bT, s.bW = b['P'].astype(float), b['T'], b['W']; s.bside = b['side']; keep = (s.foot[s.tri].mean(1) < .5); s.tri, s.bit = s.tri[keep], s.bit[keep]; s.nskin = len(s.tri); n = F.B.n; s.nv = n
        near = np.linalg.norm(s.bP, axis=1) < 9; s.tri = np.concatenate([s.tri, s.bT + n]); s.bit = np.concatenate([s.bit, np.full(len(s.bT), 1)]); s.under = np.concatenate([np.where(s.leg > .5, .003, .004), np.full(len(s.bP), .001)]); s.hand = np.concatenate([s.hand, np.zeros(len(s.bP))]); s.k = np.array([[cook.BONES.index(f'{d}_{q}') for q in ('lowleg', 'foot', 'ball')] for d in 'lr'])[(s.bside < 0).astype(int) if s.bside.min() < 0 else s.bside.astype(int)]
    def boots(s, th):
        import cook; Q, T = s.fr.bones(th); M = cook.mats(Q, T); A = np.einsum('nk,fnkij->fnij', s.bW, M[:, s.k]); return np.einsum('fnij,nj->fni', A[..., :3], s.bP) + A[..., 3]
    def frames(s, th, go):
        a = super().frames(th, go); b = np.stack([garment.world(x, g) for x, g in zip(s.boots(th), go)]).astype(np.float32); return np.concatenate([a, b], 1)
    def squeeze(s, bx): return None
    @property
    def sign(s): return float(np.abs(s.bP).sum() + s.bW.sum())
