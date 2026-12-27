import numpy as np, json, sys, make, body, pose24
from scipy.spatial import ConvexHull
B=make.B; v0=B.base; nm=B.names
tor=np.array([any(k in d for k in('spine','upleg')) or d in('root','body_world') for d in nm]); cla=np.array(['clav' in d for d in nm]); arm=np.array([any(k in d for k in('uparm','lowarm','wrist','index','middle','ring','pinky','thumb')) for d in nm])
wt=(B.sw*(tor|cla)[B.si]).sum(1); wa=(B.sw*arm[B.si]).sum(1); foot=np.array([any(k in d for k in('foot','talo','subtal','transv','ball')) for d in nm]); wf=(B.sw*foot[B.si]).sum(1)
G=lambda y,c,s:np.exp(-((y-c)/s)**2)
def sculpt(r,waist,hip,bust,seat):
    """centimetres, on the resting body: a formula on top of the sliders"""
    x,y,z=r.T; k=(1-np.clip(wa*1.6,0,1)); R=np.hypot(x,z)+1e-6; o=r.copy()
    a=-waist*G(y,108,9)*k; h=hip*G(y,88,9)*k*np.clip(np.abs(x)/14,0,1)
    o[:,0]+=x/R*a+np.sign(x)*h; o[:,2]+=z/R*a
    for s in(-1,1):
        b=bust*np.exp(-(((x-s*8.6)/6.6)**2+((y-124)/6.4)**2))*k*(z>0)*np.clip(z/6,0,1); o[:,2]+=b
        u=seat*np.exp(-(((x-s*8)/8)**2+((y-89)/8)**2))*k*(z<0)*np.clip(-z/6,0,1); o[:,2]-=u; o[:,1]+=u*.35
    return o
def meas(ident,scale,sc,h):
    i,th=make.person(ident,scale,0); st,_,_,_=B.pose(sculpt(B.rest(i),**sc),th); y=st[:,1]; k=h/(y.max()-y.min()); st=(st-[0,y.min(),0])*k; yr=v0[:,1]/v0[:,1].max(); m=wa<.12
    def g(a):
        q=st[m&(np.abs(yr-a)<.004)]; return ConvexHull(q[:,[0,2]]).area*100
    return np.array([max(g(a) for a in np.arange(.69,.745,.008)),min(g(a) for a in np.arange(.60,.68,.008)),max(g(a) for a in np.arange(.47,.54,.008))])
def fit(ident,scale,h,goal,seat):
    from scipy.optimize import least_squares
    def un(x): return {**ident,0:x[0]},dict(waist=x[1],hip=x[2],bust=x[3],seat=seat)
    f=lambda x:np.r_[meas(un(x)[0],scale,un(x)[1],h)-goal,(x-np.array([-1.3,.2,-.4,2.6]))*.12]
    s=least_squares(f,[-1.3,.8,.4,1.6],bounds=([-2.2,-.8,-2.2,0],[-.4,3.2,1.6,6.5]),diff_step=.05); i,sc=un(s.x); print(np.round(s.x,2),np.round(meas(i,scale,sc,h),1),goal); return i,sc
def person(name,ident,scale,pose,h,sc):
    i,th=make.person(ident,scale,0)
    for k,a in pose.items(): th[B.P[k]]=np.radians(a)
    v,T,Q,S=B.pose(sculpt(B.rest(i),**sc),th); v=np.asarray(v); lo=v[:,1].min(); v=v-[0,lo,0]
    st,_,_,_=B.pose(sculpt(B.rest(i),**sc),make.person(ident,scale,0)[1]); k=h/(st[:,1].max()-st[:,1].min()); v=v*k; T=(T-[0,lo,0])*k
    n=body.normals(v,B.tri); yr=v0[:,1]/v0[:,1].max(); c=np.stack([wt,yr,v0[:,0]/v0[:,1].max()],1)
    c=np.concatenate([c,wf[:,None]],1)
    # skirt: outline of hips and thighs, layer by layer
    rows=[]; N=96; top,bot=.592,.480; m=wa<.3
    hipc=T[B.J['root']]; ang=np.linspace(0,2*np.pi,N,endpoint=False)
    ys=np.linspace(top,bot,26)
    for a in ys:
        q=v[m&(np.abs(yr-a)<.008)]; p=q[:,[0,2]]; hu=p[ConvexHull(p).vertices]; ce=hu.mean(0); d=np.stack([np.cos(ang),np.sin(ang)],1)
        r_=((hu-ce)@d.T).max(0); r_=np.convolve(np.r_[r_[-3:],r_,r_[:3]],np.ones(7)/7,'valid')
        # support distance -> radius of the outline
        P=ce+d*r_[:,None]+np.stack([-np.sin(ang),np.cos(ang)],1)*np.gradient(np.r_[r_[-1],r_,r_[0]])[1:-1,None]/(2*np.pi/N)
        off=.004+.007*(top-a)/(top-bot); P=P+d*off; rows.append(np.c_[P[:,0],(lambda w_:w_[0]*P[:,0]+w_[1]*P[:,1]+w_[2])(np.linalg.lstsq(np.c_[q[:,0],q[:,2],np.ones(len(q))],q[:,1],rcond=None)[0]),P[:,1]])
    R=np.array(rows); R=np.array([R[max(0,j-1):j+2].mean(0) for j in range(len(R))]); sv=R.reshape(-1,3); f=[]
    for j in range(len(ys)-1):
        for a in range(N):
            b=(a+1)%N; f+= [[j*N+a,j*N+b,(j+1)*N+a],[j*N+b,(j+1)*N+b,(j+1)*N+a]]
    f=np.array(f); sn=body.normals(sv,f)
    if (sn*(sv-sv.mean(0))).sum()<0: f=f[:,::-1]; sn=-sn
    heels=[T[B.J[s+'_foot']].tolist() for s in('l','r')]; ank=[]
    for s in(-1,1):
        q=v[(wf>.8)&(np.sign(v0[:,0])==s)]; z0=q[:,2].min() if True else 0; hh=q[q[:,2]<z0+.03]; ank.append([hh[:,0].mean(),hh[:,1].min()+.012,hh[:,2].mean()+.008])
    F=lambda a:np.round(a,4).ravel().tolist()
    return dict(name=name,p=F(v),n=F(n),c=F(c),sp=F(sv),sn=F(sn),st=f.ravel().tolist(),heels=ank)
FIN={}
for s in 'rl':
    for f,(x,y,z) in dict(index=(.12,.22,.14),middle=(.18,.30,.18),ring=(.24,.36,.22),pinky=(.28,.38,.24)).items():
        for j,vv in zip((1,2,3),(x,y,z)): FIN['%s_%s%d_rz'%(s,f,j)]=np.degrees(vv)
if __name__=='__main__':
    P=[]
    for n,h,goal,seat,ul,ll in(('A',1.66,(86,61,92),1.8,.14,.16),('B',1.66,(98,63,103),3.6,.14,.16),('C',1.74,(90,62,95),2.3,.24,.28)):
        sc={'scale_uplegs':ul,'scale_lowlegs':ll,'scale_shoulder_width':-.05}; i,k=fit({1:1.8,2:-.25},sc,h,goal,seat); r,_=pose24.get(i,sc,hw=.165 if n!='B' else .175)
        P.append(person(n,i,sc,{**r,**FIN},h,k))
    json.dump(dict(tri=B.tri.ravel().tolist(),people=P),open('mandy.json','w'))
