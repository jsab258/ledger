"""Mandy: pose (inverse kinematics on MakeHuman's joints), clothes, hair; writes w.json for w.html"""
import numpy as np, json, sys, mh, woman
from mh import *
n1=lambda v:v/np.linalg.norm(v); a_=np.array
def axis(u,d):
    u=n1(u); x,y,z=u; c,s=np.cos(d),np.sin(d); K=a_([[0,-z,y],[z,0,-x],[-y,x,0]]); return np.eye(3)+s*K+(1-c)*K@K
PV=['root.x','root.y','root.z','spine05.x','spine05.y','spine05.z','spine03.x','spine03.y','spine03.z','spine01.x','spine01.y','spine01.z','neck01.x','neck01.y','neck01.z','head.x','head.y','head.z']
for s in 'LR': PV+=[f'{b}.{s}{e}' for b,e in(('clavicle','.y'),('clavicle','.z'),('upperarm01','.x'),('upperarm01','.y'),('upperarm01','.z'),('upperarm02','.t'),('lowerarm01','.b'),('lowerarm02','.t'),('wrist','.x'),('wrist','.y'),('wrist','.z'),('upperleg01','.x'),('upperleg01','.y'),('upperleg01','.z'),('lowerleg01','.b'),('foot','.x'),('foot','.y'),('foot','.z'),('toes','.x'))]
STF=a_([2.6 if 'clav' in k else 2.2 if any(q in k for q in('spine','neck','head','wrist','root')) else 3. if k[:4]=='foot' and k[-1] in 'yz' else 1. for k in PV])
CH=[[] for _ in BN]
def rots(H,x):
    R={}
    def mul(b,M): R[b]=R[b]@M if b in R else M
    e={}
    for k,v in zip(PV,x):
        b,c=k.rsplit('.',1)
        if c in 'xyz' and not b.startswith('toes'): e.setdefault(b,[0,0,0])['xyz'.index(c)]=v
        elif c=='t':
            s=b[-1]; j={'upperarm02':('upperarm01','lowerarm01'),'lowerarm02':('lowerarm01','wrist')}[b[:-2]]; mul(b,axis(H[BI[j[1]+'.'+s]]-H[BI[j[0]+'.'+s]],np.radians(v)))
        elif c=='b':
            s=b[-1]
            if 'arm' in b: u=H[BI['lowerarm01.'+s]]-H[BI['upperarm01.'+s]]; l=H[BI['wrist.'+s]]-H[BI['lowerarm01.'+s]]; mul(b,axis(np.cross(u,l),np.radians(v)))
            else: mul(b,axis([1,0,0],np.radians(v)))
        else:
            for t in range(1,6): mul(f'toe{t}-1.{b[-1]}',axis([1,0,0],np.radians(v)))
    for b,v in e.items(): mul(b,rot(v))
    return R
def fkR(H,Rl):
    R=np.zeros((len(BN),3,3)); T=np.zeros((len(BN),3))
    for i,b in enumerate(BN):
        p=PAR[i]; r=Rl.get(b)
        if p<0: R[i]=np.eye(3) if r is None else r; T[i]=H[i]
        else: R[i]=R[p] if r is None else R[p]@r; T[i]=T[p]+R[p]@(H[i]-H[p])
    return R,T
def targets(H,R,T,o):
    P=lambda n:T[BI[n]]; D=lambda n,v:R[BI[n]]@a_(v,float); out=[]; ball=lambda s:(P('toe2-1.'+s)+P('toe1-1.'+s))/2; leg=np.linalg.norm(H[BI['upperleg01.L']]-H[BI['foot.L']])
    root=(P('upperleg01.L')+P('upperleg01.R'))/2; rb,lb,rf,lf=ball('R'),ball('L'),P('foot.R'),P('foot.L'); u=leg/8.; rise0=H[BI['foot.L']][1]-(H[BI['toe2-1.L']][1]+H[BI['toe1-1.L']][1])/2
    out+=[.4*(root[0]-rb[0]-.55*u),.4*(root[2]-(rb[2]+rf[2])/2-.05)]                       # hips over the standing foot
    out+=[.7*(lb-rb-a_([1.75,0,1.35])*u)*a_([1,2,1])]
    out+=[.8*(rf[1]-rb[1]-rise0-o['heel']),.8*(lf[1]-lb[1]-rise0-o['heel'])]
    out+=[n1((rb-rf)*a_([1,0,1]))-n1(a_([-.18,0,1])),n1((lb-lf)*a_([1,0,1]))-n1(a_([.34,0,1]))]
    out+=[.7*(D('toe2-1.'+s,[0,1,0])-a_([0,1,0])) for s in 'LR']
    out+=[.6*(P('upperleg01.R')[1]-P('upperleg01.L')[1]-o['tilt']),.3*(P('lowerleg01.L')[0]-root[0]-.55*u),.3*(P('lowerleg01.L')[2]-root[2]-1.6*u),.3*(P('lowerleg01.R')[2]-(P('upperleg01.R')[2]+rf[2])/2-.15)]
    out+=[.5*(P('upperarm01.L')[1]-P('upperarm01.R')[1]-.30),.3*(P('upperarm01.L')[2]-P('upperarm01.R')[2]-.25)]
    h=P('head'); out+=[.4*(h[0]-rb[0]-.25),.4*(h[2]-root[2]-.05),.9*(D('head',[0,1,0])-n1(a_([.07,1,-.03]))),.9*(D('head',[0,0,1])-n1(a_([.16,.0,1]))),.8*(D('spine01',[0,0,1])-n1(a_([-.05,.16,1])))]
    w=P('wrist.L'); hp=P('upperleg01.L'); hand=n1(P('finger3-1.L')-w); pl=P('finger2-1.L')-P('finger5-1.L')
    out+=[.7*(w-hp-a_([o['hipw'],o['hipy'],-.05])),.35*(P('lowerarm01.L')[2]-P('upperarm01.L')[2]+.75),.8*(hand-n1(a_([-.15,-.60,.75]))),.8*(n1(pl)-n1(a_([-.05,.75,.60])))]
    w=P('wrist.R'); hand=n1(P('finger3-1.R')-w); pl=P('finger2-1.R')-P('finger5-1.R'); L=np.linalg.norm(H[BI['wrist.R']]-H[BI['lowerarm01.R']])+np.linalg.norm(H[BI['lowerarm01.R']]-H[BI['upperarm01.R']])
    out+=[.5*(w-P('upperarm01.R')-a_([-.62,-.965*L,.35])),.7*(hand-n1(a_([.02,-1,.16]))),.7*(n1(pl)-n1(a_([.25,.05,1])))]
    return np.concatenate([np.atleast_1d(t).ravel() for t in out])
def solve(H,o):
    x0=np.zeros(len(PV)); x0[PV.index('lowerarm01.L.b')]=50; x0[PV.index('lowerleg01.L.b')]=15
    f=lambda x:np.r_[targets(H,*fkR(H,rots(H,x)),o),(x)*STF*.0011]
    s=least_squares(f,x0,x_scale=10.,max_nfev=60); return s.x,s.cost
FING={}
for s,q in(('L',1),('R',-1)):
    for f,(x,y,z) in {2:(8,14,8),3:(12,18,10),4:(16,22,12),5:(20,24,14)}.items(): FING[(f,s)]=(x,y,z)
def fingers(H,R):
    for (f,s),an in FING.items():
        k=1 if s=='L' else -1; ax=n1(H[BI[f'finger2-1.{s}']]-H[BI[f'finger5-1.{s}']])*k
        d=n1(H[BI[f'finger{f}-2.{s}']]-H[BI[f'finger{f}-1.{s}']]); 
        for j,v in enumerate(an): R[f'finger{f}-{j+1}.{s}']=axis(ax,np.radians(v*CURL))
CURL=1
def cc(v,q,attr):
    """one round of Catmull-Clark on quads; attr is carried along linearly"""
    n=len(v); fc=v[q].mean(1); fa=attr[q].mean(1); e=np.sort(np.stack([q,np.roll(q,-1,1)],2).reshape(-1,2),1); u,inv,cnt=np.unique(e,axis=0,return_inverse=True,return_counts=True); inv=inv.ravel(); m=len(u); fi=np.repeat(np.arange(len(q)),4)
    s=np.zeros((m,3)); np.add.at(s,inv,fc[fi]); mid=v[u].mean(1); ep=np.where((cnt==2)[:,None],(v[u].sum(1)+s)/4,mid); ea=attr[u].mean(1)
    val=np.bincount(q.ravel(),minlength=n); Fq=np.zeros((n,3)); np.add.at(Fq,q.ravel(),fc[np.repeat(np.arange(len(q)),4)]); Fq/=np.maximum(val,1)[:,None]
    ev=np.bincount(u.ravel(),minlength=n); Em=np.zeros((n,3)); np.add.at(Em,u[:,0],mid); np.add.at(Em,u[:,1],mid); Em/=np.maximum(ev,1)[:,None]; nn=np.maximum(ev,1)[:,None]; vp=(Fq+2*Em+(nn-3)*v)/nn
    bd=np.zeros(n,bool); be=u[cnt==1]; bd[be.ravel()]=True; bs=np.zeros((n,3)); np.add.at(bs,be[:,0],mid[cnt==1]); np.add.at(bs,be[:,1],mid[cnt==1]); vp[bd]=(bs[bd]+v[bd]*0+2*v[bd])/4*1. if bd.any() else 0
    vp[bd]=.5*v[bd]+.25*bs[bd]
    vp[val==0]=v[val==0]
    E=inv.reshape(-1,4)+n; C=np.arange(len(q))+n+m; Q=np.stack([np.stack([q[:,k],E[:,k],C,E[:,(k+3)%4]],1) for k in range(4)],1).reshape(-1,4); return np.r_[vp,ep,fc],Q,np.r_[attr,ea,fa]
def lap(v,f,m,it,amt=.5):
    e=np.unique(np.sort(np.stack([f,np.roll(f,-1,1)],2).reshape(-1,2),1),axis=0); d=np.bincount(e.ravel(),minlength=len(v)); v=v.copy()
    for _ in range(it):
        s=np.zeros_like(v); np.add.at(s,e[:,0],v[e[:,1]]); np.add.at(s,e[:,1],v[e[:,0]]); v+=(s/np.maximum(d,1)[:,None]-v)*(amt*m)[:,None]
    return v
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def dress(r,v,WT):
    """signed fields on the resting body v (finer than r), in decimetres: more than nought = covered. WT = arm, foot, lips, brows"""
    H=heads(r); arm,foot,lip,brow=WT.T; x,y,z=np.abs(v[:,0]),v[:,1],v[:,2]; ya=H[BI['upperarm01.L']][1]; yp=H[BI['upperleg01.L']][1]; L=ya-yp; xa=H[BI['upperarm01.L']][0]; lo=y.min()
    fr=sm(H[BI['spine01']][2]-.1,H[BI['spine01']][2]+.7,z); yn=ya+.05*L-(.10+.155*fr)*L+5.2*np.maximum(0,x/xa-.20)**2*xa
    xo=.76*xa+2.2*sm(ya-.02*L,ya-.26*L,y)
    top=np.minimum.reduce([yn-y,xo-x,np.where(y>ya-.05*L,9,(.50-arm)*3),y-(yp+.02*L)])
    tig=np.minimum((yp+.16*L)-y,(.5-arm)*3); an=H[BI['foot.L']]; bz=H[BI['toe2-1.L']][2]
    lim=np.interp(z,[an[2]-.55,an[2]-.1,an[2]+.45,bz-.42,bz-.12,bz+.1],[.62,.50,.26,.20,.36,1.2]); shoe=np.minimum((lo+lim)-y,(foot-.3)*2)
    return np.stack([top,tig,shoe,lip,brow],1)
def weights():
    md=np.zeros(NB)
    for t in('upperlip-volume-incr','lowerlip-volume-incr','upperlip-height-incr','lowerlip-height-incr'): md=np.maximum(md,np.linalg.norm(tgt('mouth/mouth-'+t)[:NB],axis=1)/np.linalg.norm(tgt('mouth/mouth-'+t),axis=1).max())
    br=np.linalg.norm(tgt('eyebrows/eyebrows-trans-up')[:NB],axis=1); return np.stack([ARM,FOOT,md,br/br.max()],1)
def skirt(v,r,k0,k1,N=120,rows=30):
    """hull of hips and thighs, layer by layer, in the plane the hips lie in"""
    yr=r[:NB,1]; H=heads(r); ya=H[BI['upperarm01.L']][1]; yp=H[BI['upperleg01.L']][1]; L=ya-yp; m=(ARM<.2); R=[]; ang=np.linspace(0,2*np.pi,N,endpoint=False); d=np.stack([np.cos(ang),np.sin(ang)],1); t=np.stack([-np.sin(ang),np.cos(ang)],1)
    C0=None
    for a in np.linspace(yp+k0*L,yp-k1*L,rows):
        q=v[m&(np.abs(yr-a)<.13)]; c=np.linalg.lstsq(np.c_[q[:,0],q[:,2],np.ones(len(q))],q[:,1],rcond=None)[0]; c[:2]=C0 if C0 is not None else c[:2]; c[2]=np.median(q[:,1]-q[:,0]*c[0]-q[:,2]*c[1]); C0=c[:2]; q=v[m&(np.abs(yr-a)<1.3)&(np.abs(v[:,1]-v[:,0]*c[0]-v[:,2]*c[1]-c[2])<.11)]; p=q[:,[0,2]]; hu=p[ConvexHull(p).vertices]; ce=(hu.min(0)+hu.max(0))/2; h=((hu-ce)@d.T).max(0)
        for _ in range(3): h=(np.roll(h,1)+2*h+np.roll(h,-1))/4
        g=(np.roll(h,-1)-np.roll(h,1))/(4*np.pi/N); P=ce+d*h[:,None]+t*g[:,None]; o=.06+.05*(yp+k0*L-a)/((k0+k1)*L); P=P+d*o; R.append(np.c_[P[:,0],c[0]*P[:,0]+c[1]*P[:,1]+c[2],P[:,1]])
    R=np.array(R)
    for _ in range(16): R[1:-1]=(R[:-2]+2*R[1:-1]+R[2:])/4
    f=[]
    for j in range(rows-1):
        for i in range(N): b=(i+1)%N; f+=[[j*N+i,j*N+b,(j+1)*N+b,(j+1)*N+i]]
    v=R.reshape(-1,3); f=a_(f); n=nrm(v,f)
    if ((v-v.mean(0))*n).sum()<0: f=f[:,::-1]; n=-n
    return v,n,f
def hair(r,H,seed=3,locks=290,per=26,long=3.15):
    """permed curls: locks of strands that share one spiral; they leave the scalp, fall and lie on shoulders and back"""
    g=np.random.default_rng(seed); v=r[:NB]; eye=r[np.unique(XF['eye'])].mean(0); x,y,z=v.T; s=(HEAD>.9)&(((y>eye[1]+.62)&(z<eye[2]+.0))|((z<eye[2]-1.0)&(y>eye[1]-.55)))
    idx=np.where(s)[0]; c=a_([0,eye[1]+.22,eye[2]-1.02]); E=a_([.80,1.10,1.10]); pick=[g.choice(idx)]
    while len(pick)<locks:                                      # evenly over the scalp
        q=g.choice(idx,24); d=np.linalg.norm(v[q][:,None]-v[pick][None],axis=2).min(1); pick.append(q[d.argmax()])
    out=[];col=[];K=64
    for n_,i in enumerate(pick):
        p=v[i]; o=n1(p-c); front=max(0,o[2]); side=np.sign(p[0]+.10+g.normal(0,.10)) or 1; L=long*g.uniform(.72,1.1)*(1-.30*sm(.35,.9,front)); st=L/(K-1); vel=n1(o*a_([.9,.8,.9])+a_([side*(.25+.9*front),.35*front,-.75*front])); q=p.copy(); path=[q.copy()]; lay=g.uniform(.97,1.10); fr=front>.42 and abs(p[0])<.55 and g.random()<.5
        if fr: L=g.uniform(1.0,1.5); st=L/(K-1); vel=n1(a_([p[0]*.9+side*.55,.30,.85])); lay=g.uniform(.98,1.06)
        for k in range(1,K):
            vel=n1(vel+a_([0,-.115,-.01])); q=q+vel*st; e=(q-c)/E; l=np.linalg.norm(e)
            if l<lay and q[1]>c[1]-.9: q=c+e/l*lay*E
            if l>lay+.13 and q[1]>c[1]-.1: q=c+e/l*(lay+.13)*E
            fx=.80+.10*lay
            if fr and q[1]<eye[1]+.30: q[1]=eye[1]+.30+.3*(q[1]-eye[1]-.30); q[0]+=side*.02
            if (not fr) and q[1]<eye[1]+.35 and q[2]>eye[2]-.85 and abs(q[0])<fx: q=a_([side*fx,q[1],min(q[2],eye[2]-.45)])
            path.append(q.copy())
        path=a_(path); path[1:-1]=(path[:-2]+path[1:-1]+path[2:])/3; t=np.linspace(0,1,K); d=np.gradient(path,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); a=np.cross(d,[.3,.2,1]); a/=np.linalg.norm(a,axis=1,keepdims=True); b=np.cross(d,a)
        wave=g.uniform(.62,.95); ph=g.uniform(0,6.28)+t*L*6.28/wave*g.choice([-1,1]); rad=g.uniform(.10,.16)*sm(.02,.30,t); tone=g.uniform()
        for _ in range(per):
            o1,o2=g.normal(0,.055,2); h=ph+g.normal(0,.16); ra=rad*g.uniform(.86,1.14); sp=1+1.0*sm(.75,1,t); w=path+(a*(np.cos(h)*ra+o1*sp*sm(-.05,.15,t))[:,None]+b*(np.sin(h)*ra+o2*sp*sm(-.05,.15,t))[:,None]); out.append(w); col.append(np.clip(tone*.6+g.uniform()*.4,0,1))
    return a_(out),a_(col)
def bust_tips(r,H):
    v=r[:NB]; ya=H[BI['upperarm01.L']][1]; yp=H[BI['upperleg01.L']][1]; L=ya-yp; w=np.zeros(NB)
    for s in(1,-1):
        c=np.where((v[:,0]*s>.3)&(v[:,1]<ya-.08*L)&(v[:,1]>ya-.45*L)&(ARM<.3))[0]; p=v[c[v[c,2].argmax()]]; w=np.maximum(w,1-sm(.26,.56,np.linalg.norm(v-p,axis=1)))
    return w
def toecap(v,r,H,T,sd):
    """pointed court shoe: outlines across the forefoot, drawn together beyond the toes"""
    s=1 if sd=='L' else -1; m=(FOOT>.6)&(np.sign(r[:NB,0])==s)&(r[:NB,2]>H[BI['toe2-1.'+sd]][2]-.62); q=v[m]; heel=v[(FOOT>.6)&(np.sign(r[:NB,0])==s)]; b0=(T[BI['toe2-1.'+sd]]+T[BI['toe1-1.'+sd]])/2
    f=b0-T[BI['foot.'+sd]]; f=n1(f*a_([1,0,1])); up=a_([0,1.,0]); rt=np.cross(up,f); u=(q-b0)@f; e=u.max(); lo=q[:,1].min(); N=40; ang=np.linspace(0,2*np.pi,N,endpoint=False); d=np.stack([np.cos(ang),np.sin(ang)],1); R=[]
    S=np.linspace(-.12,e+.40,26); wid=None
    for k,x in enumerate(S):
        w=q[(np.abs(u-min(x,e-.45))<.13)&(r[:NB][m][:,1]<r[:NB,1].min()+.36)]; p=np.c_[(w-b0)@rt,w[:,1]]; hu=p[ConvexHull(p).vertices]; ce=(hu.min(0)+hu.max(0))/2; h=((hu-ce)@d.T).max(0)+.03; h=(np.roll(h,1)+2*h+np.roll(h,-1))/4; P=ce+d*h[:,None]
        z=np.clip((x-(e-.45))/(.87),0,1); tap=np.sqrt(max(1-z**2.0,0)); cx=ce[0]*(1-.0*z); P=np.c_[cx+(P[:,0]-cx)*tap,lo-.02+.10*z**3+(P[:,1]-lo+.02)*(tap**.7)]; R.append(b0*a_([1,0,1])+f*x+rt*P[:,:1]+up*P[:,1:])
    R=a_(R); R[1:-1]=(R[:-2]+2*R[1:-1]+R[2:])/4; f_=[]
    for j in range(len(R)-1):
        for i in range(N): k=(i+1)%N; f_+=[[j*N+i,j*N+k,(j+1)*N+k,(j+1)*N+i]]
    P=R.reshape(-1,3); f_=a_(f_); n=nrm(P,f_)
    if ((P-P.mean(0))*n).sum()<0: f_=f_[:,::-1]; n=-n
    return P,n,f_
def make(name,mac,goal,h,extra,o,sx):
    r,ms,m=woman.fit(mac,goal,h,extra); print(name,{k:round(float(x),1) for k,x in m.items()},{k:round(x,2) for k,x in ms.items()})
    H=heads(r); hgt=r[:NB,1].max()-r[:NB,1].min(); k=h/100/hgt; WT=weights(); A=dress(r,r[:NB],WT); rf,_,WF=cc(r[:NB],F,WT); AF=dress(r,rf,WF)
    # cloth lies over the skin: smoothed and a little out
    cov=np.clip(A[:,0]/.08+.5,0,1); rb=r.copy(); tip=bust_tips(r,H); s=lap(r[:NB],F,tip,90,.7); s=lap(s,F,cov,5,.6); no=nrm(s,F); L=H[BI['upperarm01.L']][1]-H[BI['upperleg01.L']][1]
    bustm=G_(r,H); s=s+(no*(.02*cov)[:,None]); rb[:NB]=r[:NB]*(1-cov[:,None])+s*cov[:,None]
    x,c=solve(H,o); print('   pose left over',round(c,4)); Rl=rots(H,x); fingers(H,Rl); R,T=fkR(H,Rl); v=skin(rb,H,R,T,WA); vb=v[:NB]
    lo=vb[:,1].min(); sh=a_([0,lo,0]); vv,Q,_=cc(vb,F,A); AA=AF; sv,sn,sf=skirt(vb,r,.165,.265); sm_=lambda q:((q-sh)*k)
    he=[]
    for sd in 'LR':
        z=vb[(FOOT>.7)&(np.sign(r[:NB,0])==(1 if sd=='L' else -1))]; hz=z[z[:,2]<z[:,2].min()+.35]; he.append((sm_(a_([hz[:,0].mean(),hz[:,1].min(),hz[:,2].mean()]))+a_([0,.012,.004])).tolist())
    tc=[toecap(vb,r,H,T,sd) for sd in 'LR']; cp=np.r_[tc[0][0],tc[1][0]]; cn=np.r_[tc[0][1],tc[1][1]]; cf=np.r_[tc[0][2],tc[1][2]+len(tc[0][0])]
    hr,hc=hair(r,H); i=BI['head']; hw=((hr-H[i])@R[i].T)+T[i]
    # curls lie on shoulders, chest and back instead of in them
    from scipy.spatial import cKDTree
    b=(HEAD<.6); tr=cKDTree(vb[b]); nb=nrm(vb,F)[b]; P=hw.reshape(-1,3)
    for _ in range(3):
        d,j=tr.query(P,k=1); dp=((P-vb[b][j])*nb[j]).sum(1); near=(d<.9)&(dp<.10); P[near]+=nb[j[near]]*(.10-dp[near])[:,None]
    hw=P.reshape(hw.shape)
    Fl=lambda q,d=4:np.round(q,d).ravel().tolist(); tri=lambda q:np.c_[q[:,[0,1,2]],q[:,[0,2,3]]].reshape(-1).tolist()
    ey=np.unique(XF['eye']); em={j:n for n,j in enumerate(ey)}; la=np.unique(XF['lash']); lm={j:n for n,j in enumerate(la)}
    ec=[v[[j for j in ey if s_*r[j,0]>0]].mean(0) for s_ in(1,-1)]; gz=R[i]@a_([0,0,1])
    return dict(name=name,p=Fl(sm_(vv)),n=Fl(nrm(vv,Q),3),a=Fl(AA,3),t=tri(Q),sp=Fl(sm_(sv)),sn=Fl(sn,3),st=tri(sf),heels=he,cp=Fl(sm_(cp)),cn=Fl(cn,3),ct=tri(cf),ep=Fl(sm_(v[ey]),5),et=tri(a_([[em[j] for j in f] for f in XF['eye']])),lp=Fl(sm_(v[la]),5),lt=tri(a_([[lm[j] for j in (f if len(f)==4 else f+[f[2]])] for f in XF['lash']])),ec=[sm_(e).tolist() for e in ec],gz=gz.tolist(),hair=Fl(sm_(hw.reshape(-1,3))),hk=hw.shape[1],hc=Fl(hc,2)),v,r
def G_(r,H): return None
if __name__=='__main__':
    O=dict(heel=.95,tilt=.42,hipw=1.05,hipy=.95)
    base=dict(muscle=.55,weight=.35,height=.3,ideal=1,cup=.80,firm=.75)
    ex={'head/head-scale-vert':-.35,'head/head-scale-horiz':-.35,'head/head-scale-depth':-.35,'head/head-fat':-.35,'mouth/mouth-upperlip-volume':.5,'mouth/mouth-lowerlip-volume':.4}
    P=[make('A',base,dict(bust=93,waist=62,hips=90,thigh=50.5,arm=24,calf=33.5),170,ex,O,0)[0]]
    if len(sys.argv)>1: P.append(make('B',{**base,'cup':.95,'weight':.45},dict(bust=99,waist=64,hips=97,thigh=54.5,arm=25,calf=34.5),170,{**ex,'buttocks/buttocks-volume':.45},{**O,'hipw':1.12},0)[0])
    json.dump(P,open('w.json','w'))
