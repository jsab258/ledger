"""A head of another make: the generic head of ICT-FaceKit (MIT licence, github.com/ICT-VGL/ICT-FaceKit), nobody in particular. Only its resting shape is taken, none of its own movements.
What has to be told about a new head, once: which points are the named ones, which parts are teeth, eyes and tongue. -> a dict that carry.py reads"""
import json, os, numpy as np
def load(folder, identity=()):
    V, F, M, cur = [], [], [], None
    for l in open(os.path.join(folder, 'generic_neutral_mesh.obj')):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('usemtl'): cur = l.split()[1]
        elif l.startswith('f '): F.append([int(p.split('/')[0]) - 1 for p in l.split()[1:]]); M.append(cur)
    V = np.array(V) * 10; J = json.load(open(os.path.join(folder, 'vertex_indices.json'))); tri = []; part = np.zeros(len(V), int)
    kind = dict(M_Face=1, M_BackHead=1, M_GumsTongue=3, M_Teeth=2, M_ScleraLeft=4, M_IrisLeft=5, M_ScleraRight=6, M_IrisRight=7, M_EyeLashes=8)
    for q, m in zip(F, M):
        if m not in kind: continue
        for v in q: part[v] = max(part[v], kind[m])
        tri.append(q[:3]); len(q) == 4 and tri.append([q[0], q[2], q[3]])
    named = np.array(J['idx_to_landmark_verts']); use = [4, 6, 8, 10, 12] + list(range(17, 68))                                    # 56 of the 68: brows, nose, lids, lips, and five along the jaw
    gum = part == 3; x, y, z = V.T; upper = gum & np.where(z < 92, y > -24, y > -31); tongue = np.where(gum & ~upper, np.clip((y + 47) / 6, 0, 1) * np.clip((99.5 - z) / 2.5, 0, 1), 0)
    lower_teeth = np.zeros(len(V), bool); lower_teeth[19247:21451] = True; upper_teeth = np.zeros(len(V), bool); upper_teeth[17039:19247] = True
    return dict(V=V, tri=np.array(tri), part=part, named=named, use=np.array(use), upper_fixed=upper | upper_teeth, lower_jaw=(gum & ~upper) | lower_teeth, tongue=tongue, upper_teeth=upper_teeth, lower_teeth=lower_teeth, contour=named[60:68], deep=int(np.argmin(np.linalg.norm(V[:14062] - [0, -30, 30], axis=1) + 1e3 * (part[:14062] != 1))))
