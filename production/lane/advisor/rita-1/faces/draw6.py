import numpy as np, sys
from numba import njit
from PIL import Image, ImageDraw, ImageFilter
from scipy.spatial import cKDTree
from heads import *
W,H=768,1344; SS=2
tri=np.concatenate([Q[:,[0,1,2]],Q[:,[0,2,3]]]).astype(np.int64)
def normals(v):
    f=np.cross(v[tri[:,1]]-v[tri[:,0]],v[tri[:,2]]-v[tri[:,0]]); n=np.zeros_like(v)
    for k in range(3): np.add.at(n,tri[:,k],f)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
@njit(cache=True)
def rast(P,C,T,zb,im):
    h,w=zb.shape
    for t in range(len(T)):
        a,b,c=P[T[t,0]],P[T[t,1]],P[T[t,2]]; d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if d>=-1e-9: continue
        x0=max(int(min(a[0],b[0],c[0])),0); x1=min(int(max(a[0],b[0],c[0]))+1,w-1); y0=max(int(min(a[1],b[1],c[1])),0); y1=min(int(max(a[1],b[1],c[1]))+1,h-1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                px,py=x+.5,y+.5; u=((b[0]-px)*(c[1]-py)-(b[1]-py)*(c[0]-px))/d; v=((c[0]-px)*(a[1]-py)-(c[1]-py)*(a[0]-px))/d; q=1-u-v
                if u<-1e-6 or v<-1e-6 or q<-1e-6: continue
                z=u*a[2]+v*b[2]+q*c[2]
                if z<zb[y,x]:
                    zb[y,x]=z
                    for k in range(3): im[y,x,k]=u*C[T[t,0],k]+v*C[T[t,1],k]+q*C[T[t,2],k]
@njit(cache=True)
def lines(P,C,zb,im,wd,al):
    h,w=zb.shape
    for s in range(P.shape[0]):
        for i in range(P.shape[1]-1):
            a,b=P[s,i],P[s,i+1]; n=int(max(abs(b[0]-a[0]),abs(b[1]-a[1])))+1
            for j in range(n):
                t=j/n; x=a[0]+(b[0]-a[0])*t; y=a[1]+(b[1]-a[1])*t; z=a[2]+(b[2]-a[2])*t
                for k in range(-wd,wd+1):
                    X=int(x)+k; Y=int(y)
                    if 0<=X<w and 0<=Y<h and z<zb[Y,X]+.0:
                        if z<zb[Y,X]-.004: zb[Y,X]=z
                        for c in range(3): im[Y,X,c]=im[Y,X,c]*(1-al)+al*(C[s,i,c]*(1-t)+C[s,i+1,c]*t)
def cam(P,yaw,cx,scale,yc):
    c,s=np.cos(yaw),np.sin(yaw); p=P-np.array([0,.27,.02]); x=c*p[...,0]+s*p[...,2]; z=-s*p[...,0]+c*p[...,2]; D=1.5; w=D-z; f=scale*D
    return np.stack([cx+f*x/w,yc-f*p[...,1]/w,w],-1), np.stack([x,p[...,1],z],-1)
def rotn(n,yaw): c,s=np.cos(yaw),np.sin(yaw); return np.stack([c*n[...,0]+s*n[...,2],n[...,1],-s*n[...,0]+c*n[...,2]],-1)
KEY=np.array([-.55,.55,.63]); KEY/=np.linalg.norm(KEY)
def light(n): d=n@KEY; return .30+.16*np.clip(n[...,1]*.5+.5,0,1)+.62*np.clip((d+.25)/1.25,0,1)**1.2
def scalp(v,n,e,style):
    x,y,z=v[:,0]*1000,v[:,1]*1000-e,v[:,2]*1000; hl=np.where(z>95,62,np.where(z>62,62-(95-z)*.8,np.where(z>12,36-(62-z)*.55,8-(12-z)*1.15))); hl=np.maximum(hl,-78)
    return sk&(EAR<.02)&(y>hl)&(z<128)
def hair(v,n,e,style,rng):
    m=v*1000; m[:,1]-=e; S=scalp(v,n,e,style); ids=np.where(S)[0]; tree=cKDTree(m[sk]); mn=n[sk]; ms=m[sk]; N=11000 if style=='rita' else 15000
    a=rng.choice(ids,N); r=m[a]+rng.normal(0,2.2,(N,3)); nn=n[a]; part=22.
    side=np.sign(r[:,0]-part+rng.normal(0,2,N)); fringe=(r[:,1]>42)&(r[:,2]>86)&(rng.random(N)<(.80 if style=='mandy' else .35));  st=6.0; steps=int((rng.choice([1],1)[0])*(30 if style=='rita' else 62)); L=(rng.uniform(105,165,N) if style=='rita' else rng.uniform(135,205,N)); off=rng.uniform(4,20,N) if style=='rita' else rng.uniform(5,30,N)
    top=np.clip((r[:,1]-55)/50,0,1)
    dirn=np.stack([side*(.9*top+.25),.25*top-.5*(1-top),-.55*np.ones(N) if style=='rita' else -.35+0*top],1); dirn=np.where(fringe[:,None],np.stack([side*(.35 if style=='mandy' else 1.1),-.35+0*top,.55+0*top],1),dirn); P=np.zeros((N,steps+1,3)); P[:,0]=r; p=r.copy(); d=dirn/np.linalg.norm(dirn,axis=1,keepdims=True)
    for k in range(steps):
        go=(k*st<L)[:,None]; g=np.array([0,-1,0])*(.20 if style=='rita' else .16); d=d+g; d/=np.linalg.norm(d,axis=1,keepdims=True); p2=p+d*st*go; q,i=tree.query(p2,k=4); nv=mn[i].mean(1); nv/=np.linalg.norm(nv,axis=1,keepdims=True); h=((p2-ms[i].mean(1))*nv).sum(1); tgt=np.minimum(off,3+k*3.2); near=q[:,0]<60
        L=np.where(fringe,(rng.uniform(46,62,N) if style=='mandy' else rng.uniform(30,46,N)),L) if k==0 else L
        lift=np.where(near,np.clip(tgt-h,0,8),0)[:,None]; p2=p2+nv*lift*go; pull=np.where(near&(h>tgt+7),-.35*(h-tgt-7),0)[:,None]; p2=p2+nv*np.clip(pull,-4,0)*go*(p2[:,1:2]>-85); d=np.where(go,(p2-p),d); d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-6); p=p2
        # keep the face free
        fr=(p[:,2]>70)&(abs(p[:,0])<58)&(p[:,1]<64)&~fringe; p[:,0]+=np.where(fr,np.sign(p[:,0]+1e-3)*4,0); P[:,k+1]=p
    if style=='mandy':
        t=np.arange(steps+1)*st; lead=rng.choice(N,300,replace=False); lock=cKDTree(r[lead]).query(r)[1]; G=P[lead][lock]; w0=np.clip((t-12)/45,0,.90)[None,:,None]; loc=(P[:,:1]-G[:,:1])*.30+rng.normal(0,1.0,(N,1,3)); P=P*(1-w0)+(G+loc)*w0
        ph=(lock*2.399+rng.normal(0,.22,N))[:,None]; pit=(44+12*np.sin(lock*1.7))[:,None]; w=2*np.pi*t[None]/pit*np.where(lock%2==0,1,-1)[:,None]; amp=np.clip((t-18)/45,0,1)[None]*(9.0+2.0*np.sin(lock*2.3))[:,None]; P=P+np.stack([np.cos(w+ph)*amp,.25*np.sin(w+ph)*amp,np.sin(w+ph)*amp],-1)
    else: 
        lock=cKDTree(r[rng.choice(N,300,replace=False)]).query(r)[1]; t=np.linspace(0,1,steps+1); P[:,:,0]+=4*np.sin(lock*1.3)[:,None]*t[None]**2
    if style=='mandy':
        lim=-128-14*np.sin(lock*3.1)[:,None]; bad=(P[:,:,1]<lim)|(np.abs(P[:,:,0])>112); bad=np.maximum.accumulate(bad,1); idx=np.where(bad,0,np.arange(P.shape[1])[None]); idx=np.maximum.accumulate(idx,1); P=np.take_along_axis(P,idx[...,None],1)
    else:
        lim=-104-10*np.sin(lock*3.1)[:,None]; bad=(P[:,:,1]<lim); bad=np.maximum.accumulate(bad,1); idx=np.where(bad,0,np.arange(P.shape[1])[None]); idx=np.maximum.accumulate(idx,1); P=np.take_along_axis(P,idx[...,None],1)
    inface=((np.abs(P[:,:,0])<(54 if style=='rita' else 50))&(P[:,:,1]<(34 if style=='rita' else 24))&(P[:,:,2]>66)).any(1); P=P[~inface]; lock=lock[~inface]
    P[:,:,1]+=e; return P/1000,lock
def person(v,style,rng,size=2):
    n=normals(v); L=lm(v); e=L['eye']; m=v*1000; y=m[:,1]-e
    skin=np.array([222,180,158.]) if style=='rita' else np.array([236,192,168.]); C=np.tile(skin,(len(v),1))
    lipw=np.clip(G['full_lips']*1.4,0,1)[:,None]; lc=np.array([172,98,94.]) if style=='rita' else np.array([188,58,66.]); C=C*(1-lipw)+lc*lipw
    fold=0*y
    if style=='rita':
        for s_ in(-1,1):
            t_=np.clip((-y-38)/34,0,1); fx=s_*(18+16*t_**.8); fold=fold+np.exp(-((m[:,0]-fx)/2.6)**2)*np.clip((-y-36)/6,0,1)*np.clip((78+y)/8,0,1)*(m[:,2]>70)*.30; ex=s_*32; fold=fold+np.exp(-((m[:,0]-ex)/13)**2-((y+13-.004*(m[:,0]-ex)**2)/2.6)**2)*(m[:,2]>60)*.26; fold=fold+np.exp(-((m[:,0]-s_*27)/2.4)**2)*np.clip((-y-72)/5,0,1)*np.clip((96+y)/10,0,1)*(m[:,2]>60)*.20
        for h_ in(38,46,54): fold=fold+np.exp(-((y-h_-1.5*np.cos(m[:,0]/16))/1.1)**2)*np.exp(-(m[:,0]/34)**4)*(m[:,2]>85)*.13
    C=C*(1-fold[:,None]*np.array([.8,1,1.]))
    ck=np.exp(-((abs(m[:,0])-42)/16)**2-((y+34)/16)**2)*(m[:,2]>40); C+=(np.array([14,-16,-14])*ck[:,None])*(.7 if style=='mandy' else .35)
    for s in(-1,1):   # brows
        t=np.clip((s*m[:,0]-13)/42,0,1); by=17.5+ (6.5*np.sin(np.pi*np.clip(t*.86,0,1))-1.0 if style=='mandy' else 4.6*np.sin(np.pi*np.clip(t*.9,0,1))-1.0); w=np.exp(-((y-by)/(2.1-.9*t))**2)*(s*m[:,0]>11)*(s*m[:,0]<56)*sk*(m[:,2]>60); C=C*(1-.75*w[:,None])+np.array([96,78,66.] if style=='rita' else [122,86,52.])*.75*w[:,None]
    eb=~sk; C[G['sclera']>.3]=[232,226,220]; C[(G['left_eye']>.5)|(G['right_eye']>.5)]=[232,226,220]; E2=np.zeros((len(v),3))
    for g_ in('left_eye','right_eye'):
        q_=G[g_]>.5; ic=m[q_&(G['iris']>.5)].mean(0); E2[q_,0]=1; E2[q_,1]=m[q_,0]-ic[0]-(0); E2[q_,2]=m[q_,1]-ic[1]
    ei=(G['left_eye']>.5)|(G['right_eye']>.5)
    ins=(G['mouth_sock']>.5)|(G['teeth']>.5)|(G['tongue']>.5)|(G['gums']>.5); C[ins]=[70,30,30]
    lash=np.maximum(G['left_upper_eyelid'],G['right_upper_eyelid']); 
    P,lock=hair(v,n,e,style,rng); im=np.zeros((H*SS,W*SS,3)); bg=np.linspace(1,.86,H*SS)[:,None,None]*np.array([176,172,166.]); im[:]=bg; zb=np.full((H*SS,W*SS),9.)
    for cx,yaw in((W*.5+(18 if YAW else 0),YAW),):
        sc=2720*SS; cxs=cx*SS; yc=H*.42*SS
        # shoulders
        pil=Image.fromarray(im.astype(np.uint8)); dr=ImageDraw.Draw(pil); k=SS; sh=np.cos(yaw)*.25+.75; X=lambda a:cxs+a*sc/1000*1.0*sh; Yy=lambda b:yc-(b-270)*sc/1000
        col=(44,52,74) if style=='rita' else (30,28,30); dr.polygon([(X(-250),H*SS),(X(-225),Yy(118)),(X(-150),Yy(150)),(X(-62),Yy(176)),(X(62),Yy(176)),(X(150),Yy(150)),(X(225),Yy(118)),(X(250),H*SS)],fill=col)
        inn=(226,220,208) if style=='rita' else (206,162,140); dr.polygon([(X(-58),Yy(178)),(X(58),Yy(178)),(X(6),Yy(96 if style=='rita' else 70))],fill=inn); im=np.asarray(pil).astype(float).copy()
        p,_=cam(v,yaw,cxs,sc,yc); nr=rotn(n,yaw); li=light(nr)
        c=C*li[:,None]; zc=zb.copy(); rast(p,c,tri,zb,im); e2=np.zeros_like(im); rast(p,E2,tri,zc,e2); rad=np.hypot(e2[...,1],e2[...,2]); on=e2[...,0]>.98; sm=lambda a,b:np.clip((b-rad)/(b-a),0,1)*on; irc=np.array([104,116,100.] if style=='rita' else [86,128,158.]); w1=sm(5.5,6.3)[...,None]; ring=(.55+.45*np.clip((6.2-rad)/2.2,0,1))[...,None]; im=im*(1-w1)+irc*ring*w1; w2=sm(1.9,2.4)[...,None]; im=im*(1-w2)+14*w2; gl=np.clip(1-np.hypot(e2[...,1]+1.7,e2[...,2]-1.9)/1.1,0,1)*on; im=im*(1-gl[...,None])+250*gl[...,None]; zb[:]=zc
        hp,_=cam(P,yaw,cxs,sc,yc); tang=np.gradient(P,axis=1); tang/=np.maximum(np.linalg.norm(tang,axis=-1,keepdims=True),1e-9); tr=rotn(tang,yaw); cz=(P[...,2]-np.median(P[...,2],1,keepdims=True)); hv=KEY+np.array([0,0,1]); hv/=np.linalg.norm(hv); sp=np.sqrt(np.clip(1-(tr@hv)**2,0,1))**24; df=np.sqrt(np.clip(1-(tr@KEY)**2,0,1))
        rr=np.random.default_rng(3); 
        if style=='rita': g=rr.random(len(P))<.45; base=np.where(g[:,None],np.array([176,170,164.]),np.array([104,86,74.]))
        else: base=np.array([216,178,118.])*(rr.normal(1,.07,len(P))[:,None])*(.80+.34*((lock*7919%17)/17))[:,None]
        depth=np.clip((P[:,:,1]*1000-e+90)/160,0,1); hc=base[:,None]*(.34+.46*df[...,None])*(.72+.28*depth[...,None])+np.array([255,244,225.])*sp[...,None]*(.16 if style=='rita' else .26)
        o=np.argsort(-hp[:,8,2]); lines(hp[o],np.clip(hc[o],0,255),zb,im,2,.60)
    a=Image.fromarray(np.clip(im,0,255).astype(np.uint8)).resize((W,H),Image.LANCZOS); rg=np.random.default_rng(5); x=np.asarray(a.filter(ImageFilter.GaussianBlur(.6))).astype(float); g=lambda sd,sc:np.asarray(Image.fromarray(rg.normal(0,1,(H//sc+1,W//sc+1)).astype(np.float32)).resize((W,H),Image.BICUBIC))*sd; lum=g(9,1)+g(7,3)+g(4,9)+g(5,60); x=x+lum[...,None]+np.stack([g(3,4),g(2,4),g(3,4)],-1); a=Image.fromarray(np.clip(x,0,255).astype(np.uint8)); return a
if __name__=='__main__':
    n=sys.argv[1]; z=np.load(n+'.npz'); ids=[int(x) for x in sys.argv[2].split(',')]; YAW=float(sys.argv[3]); tag='f' if YAW==0 else 's'
    for i in ids: person(z['v'][i].astype(np.float64),n,np.random.default_rng(100+i)).save(f'q{tag}-{n}-{i+1}.png'); print(n,i+1)
