"""MakeHuman's CC0 body (base.obj, targets, rig) as numbers: shape by sliders fitted to measurements, pose by joints."""
import numpy as np, json, os
from scipy.spatial import ConvexHull
from scipy.optimize import least_squares
D='/home/claude/gh-read/mh/makehuman/data/'
V=[];F=[];XF={};g=None
for l in open(D+'3dobjs/base.obj'):
    if l[:2]=='v ': V.append([float(x) for x in l.split()[1:4]])
    elif l[:2]=='g ': g=l[2:].strip()
    elif l[:2]=='f ' and (g[-3:]=='eye' or 'eyelash' in g): XF.setdefault('lash' if 'lash' in g else 'eye',[]).append([int(x.split('/')[0])-1 for x in l.split()[1:5]])
    elif l[:2]=='f ' and g=='body': F.append([int(x.split('/')[0])-1 for x in l.split()[1:5]])
V=np.array(V); F=np.array([f if len(f)==4 else f+[f[2]] for f in F]); NB=F.max()+1
_c={}
def tgt(n):
    if n not in _c:
        d=np.zeros_like(V); a=np.array([[float(x) for x in l.split()] for l in open(D+'targets/'+n+'.target') if l[0]!='#' and l.strip()]).reshape(-1,4); d[a[:,0].astype(int)]=a[:,1:]; _c[n]=d
    return _c[n]
OLD=.10   # a grown woman's face
def mix(lo,mid,hi,x):  # x 0..1, .5 is the middle one
    return {hi:2*x-1,mid:2-2*x} if x>.5 else {lo:1-2*x,mid:2*x}
def macro(muscle,weight,height,ideal,cup,firm):
    r=V+(1-OLD)*tgt('macrodetails/caucasian-female-young')+OLD*tgt('macrodetails/caucasian-female-old')
    for m,a in mix('minmuscle','averagemuscle','maxmuscle',muscle).items():
        for w,b in mix('minweight','averageweight','maxweight',weight).items():
            if a*b<1e-6: continue
            k='female-young-%s-%s'%(m,w); r=r+a*b*tgt('macrodetails/universal-'+k)
            if height: r=r+a*b*abs(height)*tgt('macrodetails/height/'+k+('-maxheight' if height>0 else '-minheight'))
            if ideal: r=r+a*b*ideal*tgt('macrodetails/proportions/'+k+'-idealproportions')
            for c,p in mix('mincup','averagecup','maxcup',cup).items():
                for f,q in mix('minfirmness','averagefirmness','maxfirmness',firm).items():
                    if p*q>1e-6 and (c,f)!=('averagecup','averagefirmness'): r=r+a*b*p*q*tgt('breast/%s-%s-%s'%(k,c,f))
    return r
def two(n,x): return abs(x)*tgt(n+('-incr' if x>0 else '-decr'))
S=json.load(open(D+'rigs/default.mhskel')); WJ=json.load(open(D+'rigs/default_weights.mhw'))['weights']
BN=[]; 
def add(b):
    p=S['bones'][b]['parent']
    if p and p not in BN: add(p)
    if b not in BN: BN.append(b)
for b in S['bones']: add(b)
BI={b:i for i,b in enumerate(BN)}; PAR=[BI.get(S['bones'][b]['parent'],-1) for b in BN]
W=np.zeros((len(V),len(BN)))
for b,l in WJ.items():
    for i,w in l: W[int(i),BI[b]]+=w
WA=W/np.maximum(W.sum(1,keepdims=True),1e-9); W=WA[:NB]
def heads(v,end='head'): return np.array([v[S['joints'][S['bones'][b][end]]].mean(0) for b in BN])
def rot(e):
    x,y,z=np.radians(e); c,s=np.cos,np.sin
    X=np.array([[1,0,0],[0,c(x),-s(x)],[0,s(x),c(x)]]);Y=np.array([[c(y),0,s(y)],[0,1,0],[-s(y),0,c(y)]]);Z=np.array([[c(z),-s(z),0],[s(z),c(z),0],[0,0,1]]); return Z@Y@X
def fk(H,pose):
    R=np.zeros((len(BN),3,3)); T=np.zeros((len(BN),3))
    for i,b in enumerate(BN):
        r=rot(pose[b]) if b in pose else np.eye(3); p=PAR[i]
        if p<0: R[i]=r; T[i]=H[i]
        else: R[i]=R[p]@r; T[i]=T[p]+R[p]@(H[i]-H[p])
    return R,T
def skin(v,H,R,T,W=None):
    W=globals()['W'] if W is None else W
    A=T-np.einsum('bij,bj->bi',R,H); M=np.tensordot(W,R,1); return np.einsum('nij,nj->ni',M,v[:len(W)])+W@A
def nrm(v,f):
    t=np.r_[f[:,[0,1,2]],f[:,[0,2,3]]] if f.shape[1]==4 else f; c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); n=np.stack([np.bincount(t.ravel(),np.repeat(c[:,k],3),len(v)) for k in range(3)],1); return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-20)
def grp(*ks): return W[:,[i for i,b in enumerate(BN) if any(k in b for k in ks)]].sum(1)
ARM=grp('arm','shoulder01','wrist','finger','metacarpal'); LEG=grp('upperleg','lowerleg','foot','toe'); FOOT=grp('foot','toe'); HEAD=grp('neck','head','jaw','oris','levator','orbic','ocul','eye','risor','temp','special','tongue'); CLAV=grp('clavicle','shoulder01')
if __name__=='__main__':
    print(NB,F.shape,V.min(0),V.max(0)); H=heads(V)
    for b in('root','upperleg01.L','upperleg02.L','lowerleg01.L','foot.L','toe2-1.L','clavicle.L','shoulder01.L','upperarm01.L','lowerarm01.L','wrist.L','head','spine05','spine01'): print(b,S['bones'][b]['parent'],np.round(H[BI[b]],2))
    v=macro(.5,.4,0,1,.6,.8)[:NB]; print(v[:,1].max()-v[:,1].min())
