import numpy as np, sys
from heads import *
def fit(v,wid,chin,eyeo,liph,slim=0.0):
    """real woman's measures on a chance head: width, eye to chin, eyes open, lips; smooth, the ears and skull go along"""
    m=v*1000; L=lm(v); e=L['eye']; y=m[:,1]-e
    sx=wid/L['wid']; jaw=np.interp(y,[-120,-70,-30,20],[1-slim,1-slim,1-.3*slim,1]); m=m.copy(); m[:,0]*=sx*jaw; m[:,2]=(m[:,2]-20)*(1+(sx-1)*.75)+20
    k=chin/L['chin']; yy=np.where(y<0,np.where(y>-L['chin'],y*k,-chin+(y+L['chin'])),y*(1+(k-1)*.35)); m[:,1]=e+yy
    # eyes: upper lid up, lower a little down, falling off round the lid
    for s in('left','right'):
        U=G[s+'_upper_eyelid']; D=G[s+'_lower_eyelid']; c=m[(U>.5)|(D>.5)].mean(0); q=m-c; r=np.exp(-(q[:,0]/17)**4)*np.exp(-(q[:,2]/22)**4)*sk
        op=m[U>.5][:,1]; o=np.median(m[U>.5][:,1])-np.median(m[D>.5][:,1]); need=max(eyeo-o,0); up=np.where(q[:,1]>0,np.exp(-np.maximum(q[:,1]-3,0)/7),0)*np.clip(q[:,1]/2,0,1); dn=np.where(q[:,1]<=0,np.exp(-np.maximum(-q[:,1]-3,0)/7),0)*np.clip(-q[:,1]/2,0,1)
        m[:,1]+=r*need*(.75*up-.25*dn)
    lp=np.maximum(G['full_lips'],0); c=m[lp>.5].mean(0); h=lm(m/1000)['liph']; f=liph/h; w=np.exp(-((m[:,1]-c[1])/16)**2)*np.exp(-((m[:,0])/34)**4)*(m[:,2]>c[2]-25); m[:,1]=c[1]+(m[:,1]-c[1])*(1+(f-1)*w); m[:,2]+=w*(f-1)*4.0
    return m/1000
def neck(v,k):
    m=v.copy(); L=lm(v); y=v[:,1]*1000-(L['eye']-L['chin']); w=np.clip((-y+4)/22,0,1)*np.clip((y+110)/60,0,1)*(1-np.clip((v[:,2]*1000-70)/25,0,1)); m[:,0]*=1-k*w; return m
def spread(X,n,r):
    F=X[:,sk][:,::9].reshape(len(X),-1); F=F-F.mean(0); idx=[int(np.argmin((F**2).sum(1)))]; D=((F-F[idx[0]])**2).sum(1)
    while len(idx)<n: i=int(np.argmax(D)); idx.append(i); D=np.minimum(D,((F-F[i])**2).sum(1))
    return idx
def rita(n=6,seed=56):
    I=women(seed,60)*1.12; r=np.random.default_rng(seed+1); X=np.array([neck(fit(bind(a),143+r.normal()*3.5,109+r.normal()*3.2,6.6,12.8+r.normal()*1.6,r.uniform(0,.05)),.10) for a in I]); k=spread(X,n,r); return [(X[i],I[i]) for i in k]
def mandy(n=6,seed=24):
    I=women(seed,2500); r=np.random.default_rng(seed+1); R=[lm(bind(i)) for i in I[:900]]
    sc=np.array([-(q['jaw']/q['wid'])*26-q['nosew']*.22+q['liph']*.30+q['eyel']*.6-q['chin']/q['wid']*8 for q in R]); top=np.argsort(-sc)[:120]; J=np.array([I[r.choice(top,2,replace=False)].sum(0)*.66 for _ in range(60)]); X=np.array([neck(fit(bind(a),139+r.normal()*2.2,103+r.normal()*2.0,8.8,16.5+r.normal()*1.6,r.uniform(.0,.05)),.12) for a in J]); k=spread(X,n,r); return [(X[i],J[i]) for i in k]
if __name__=='__main__':
    for n,f in(('rita',rita),('mandy',mandy)):
        o=f(); np.savez_compressed(n+'.npz',v=np.array([x[0] for x in o],np.float32),id=np.array([x[1] for x in o],np.float32))
        for v,_ in o: print(n,{k:round(float(q),1) for k,q in lm(v).items()})
