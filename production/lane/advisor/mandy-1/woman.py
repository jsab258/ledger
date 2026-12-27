import numpy as np, json, sys, mh
from mh import *
MS=['bust-circ','underbust-circ','waist-circ','hips-circ','thigh-circ','upperarm-circ','shoulder-dist','calf-circ','knee-circ','ankle-circ','wrist-circ','neck-circ','neck-height']
def shape(mac,ms,extra={}):
    r=macro(**mac)
    for k,x in ms.items():
        if x: r=r+two('measure/measure-'+k,x)
    for k,x in extra.items():
        if x<0 or x>0:
            p,m=k.split('|') if '|' in k else (k+'-incr',k+'-decr'); r=r+abs(x)*tgt(p if x>0 else m)
    return r
def girth(v,m,y,t=.10):
    q=v[m&(np.abs(v[:,1]-y)<t)]; return ConvexHull(q[:,[0,2]]).area
TOR=(ARM[:]<.35)
def measure(r,h):
    """centimetres on a woman h centimetres tall"""
    v=r[:NB]; H=heads(r); lo,hi=v[:,1].min(),v[:,1].max(); k=h/(hi-lo); m=TOR; ya=H[BI['upperarm01.L']][1]; yp=H[BI['upperleg01.L']][1]; t=.012*(hi-lo)
    L=ya-yp; g=lambda a,b:[girth(v,m,y,t/1.6) for y in np.linspace(a,b,9)]
    G=dict(bust=max(g(ya-.36*L,ya-.12*L)),waist=min(g(yp+.28*L,yp+.62*L)),hips=max(g(yp-.22*L,yp+.12*L)))
    l=(LEG>.6)&(v[:,0]>0); G['thigh']=girth(v,l,yp-.34*L,t); kn=H[BI['lowerleg01.L']][1]; an=H[BI['foot.L']][1]; G['calf']=max(girth(v,l,y,t) for y in np.linspace(kn-.4*(kn-an),kn-.2*(kn-an),4))
    # upper arm: slice across the bone
    a,b=H[BI['upperarm01.L']],H[BI['lowerarm01.L']]; d=(b-a)/np.linalg.norm(b-a); s=(v-a)@d/np.linalg.norm(b-a); q=v[(np.abs(s-.55)<.05)&(ARM>.6)&(v[:,0]>0)]; e1=np.cross(d,[0,0,1]); e1/=np.linalg.norm(e1); e2=np.cross(d,e1); G['arm']=ConvexHull(np.c_[q@e1,q@e2]).area
    sh=v[(np.abs(v[:,1]-(ya))<t)]; G['shoulders']=2*(abs(H[BI['upperarm01.L']][0]))
    G={a:b*k for a,b in G.items()}; G['leg']=(yp-lo)/(hi-lo)*100; G['heads']=(hi-lo)/(hi-v[(HEAD>.5)&(v[:,2]>.6),1].min() if False else hi-H[BI['neck01']][1]); return G
def fit(mac,goal,h,extra={},fixed={}):
    ks=['bust-circ','waist-circ','hips-circ','thigh-circ','upperarm-circ','calf-circ','shoulder-dist']; gk=['bust','waist','hips','thigh','arm','calf','shoulders']
    use=[(k,g) for k,g in zip(ks,gk) if g in goal]
    def f(x):
        m=measure(shape(mac,{**fixed,**{k:a for (k,_),a in zip(use,x)}},extra),h); return np.r_[[(m[g]-goal[g])/goal[g]*20 for _,g in use],x*.15]
    s=least_squares(f,np.zeros(len(use)),bounds=(-1.6,1.6),diff_step=.08,x_scale=.5,max_nfev=14); ms={**fixed,**{k:float(a) for (k,_),a in zip(use,s.x)}}; r=shape(mac,ms,extra); return r,ms,measure(r,h)
if __name__=='__main__':
    for w in(.2,.35,.5):
        mac=dict(muscle=.5,weight=w,height=.3,ideal=1,cup=.6,firm=.8); r=macro(**mac); print(w,{k:round(x,1) for k,x in measure(r,168).items()})
