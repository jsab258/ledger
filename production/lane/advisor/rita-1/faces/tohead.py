"""bend the buildable head until it has the bones of the painted picture: 106 points of the face, front (and three quarters), solved in the head model's own 253 numbers"""
import sys, numpy as np, os
import align; from align import *
from heads import B as IB, G, sk, lm
from draw5 import cam, normals, rotn
U='/mnt/user-data/uploads/output/ledger-'
def proj(v,yaw): p,_=cam(v,yaw,384+(18 if yaw else 0),2720,1344*.42); return p[:,:2]
def pts(im,v): return lmk(np.asarray(im.convert('RGB')),(384 if v=='qf' else 360,575),430)[0]
def solve(n,i,tag,views=('qf',),lam=.02,rounds=4):
    v0=np.load(n+'.npz')['v'][i-1].astype(np.float64); face=sk&(np.maximum(G['left_ear'],G['right_ear'])<.05); A=[];Y=[];info={}
    for vw in views:
        yaw=0.0 if vw=='qf' else -.62; qb=pts(Image.open(f'{vw}-{n}-{i}.png'),vw); qp=pts(Image.open(U+f'{tag}-{vw}-{n}-{i}_00001_.png'),vw)
        M,_=cv2.estimateAffinePartial2D(qp.astype(np.float32),qb.astype(np.float32),method=cv2.LMEDS); q=qp@M[:,:2].T+M[:,2]; info[vw]=(qb,q)
        P=proj(v0,yaw); nr=rotn(normals(v0),yaw); ok=np.where(face&(nr[:,2]>.05))[0]; c,s=np.cos(yaw),np.sin(yaw)
        for k in range(106):
            d=np.hypot(*(P[ok]-qb[k]).T); j=ok[np.argsort(d)[:3]]; 
            if d.min()>9: continue
            w=(.5 if k<33 else 1.0)*(1.0 if vw=='qf' else .6); bx=(c*IB[:,j,0]+s*IB[:,j,2]).mean(1)*1000; by=IB[:,j,1].mean(1)*1000; e=(q[k]-qb[k])/2.72; A+= [w*bx,w*by]; Y+=[w*e[0],-w*e[1]]
    A,Y=np.array(A),np.array(Y); c=np.linalg.solve(A.T@A+lam*len(Y)*np.eye(253)*np.trace(A.T@A)/253/len(Y)*10,A.T@Y); r=Y-A@c; return v0+np.tensordot(c.astype(np.float32),IB,1), c, np.abs(Y).mean(), np.abs(r).mean()
if __name__=='__main__':
    n,tag=sys.argv[1:3]; o=[]
    for i in range(1,7):
        v,c,a,b=solve(n,i,tag,tuple(sys.argv[3].split(','))); o.append(v); d=np.linalg.norm(v-np.load(n+'.npz')['v'][i-1],axis=1)[sk]*1000; print(n,i,'to bend mm',a.round(2),'left mm',b.round(2),'skin moved mean/max',d.mean().round(1),d.max().round(1),'numbers rms',np.sqrt((c**2).mean()).round(2),{k:round(float(x),1) for k,x in lm(v).items() if k in('wid','jaw','chin','eyeo','liph','nosew')})
    np.savez_compressed(n+'-b.npz',v=np.array(o,np.float32))
