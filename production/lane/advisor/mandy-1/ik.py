import numpy as np, make
from scipy.optimize import least_squares
B=make.B; J=B.J
V=['root_rx','root_ry','root_rz','spine_lean0','spine_bend0','spine_twist0','spine_lean1','spine_bend1','spine_twist1','neck_lean','neck_bend','neck_twist','head_lean','head_bend','head_twist']
for s in 'rl': V+=[s+'_'+k for k in('clavicle_rz','clavicle_ry','uparm_twist','uparm_ry','uparm_rz','elbow_bend','lowarm_twist','wrist_ry','wrist_rz','upleg_twist','upleg_ry','upleg_rz','knee_bend','foot_bend','ball_bend')]
IX=np.array([B.P[k] for k in V]); STIFF=np.array([3. if 'clav' in k else 2.5 if any(a in k for a in('spine','neck','head','wrist','root')) else 1. for k in V])
def solve(ident,scale,targets,rest={}):
    _,th0=make.person(ident,scale,0); x0=np.array([rest.get(k,0.) for k in V])
    def f(x):
        th=th0.copy(); th[IX]=np.radians(x); q,T,Q,S=B.joints(th); T=T/100; r=[]
        for t in targets(lambda n:T[J[n]],lambda n,v:make.body.qrot(Q[J[n]][None],np.array([v],float))[0]): r.append(np.atleast_1d(t).ravel())
        return np.concatenate(r+[(x-x0)*STIFF*.00035])
    s=least_squares(f,x0,x_scale=10.,max_nfev=200); return dict(zip(V,s.x)),s
if __name__=='__main__':
    print([n for n in J if 'proc' not in n])
    q,T,Q,S=B.joints(make.person({},{},0)[1])
    for n in('l_foot','l_ball','l_wrist','l_middle1','c_head','l_uparm','root','l_lowarm'):
        if n in J: print(n,np.round(T[J[n]]/100,3),[np.round(make.body.qrot(Q[J[n]][None],np.eye(3)[k][None])[0],2).tolist() for k in range(3)])
