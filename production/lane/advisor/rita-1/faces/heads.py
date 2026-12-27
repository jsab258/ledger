import numpy as np
O='/mnt/user-data/outputs/fresh-human/head.npz'
d={k:v for k,v in np.load(O,allow_pickle=False).items()}
T0=d['template_vertex_positions'].astype(np.float64); B=d['vertex_identity_basis'].astype(np.float32); EB=d['expression_basis'].astype(np.float32)
G=dict(zip([str(x) for x in d['vertex_group_names']],d['vertex_groups'].astype(np.float32))); Q=d['quads']; sk=G['skin']>0
EAR=np.maximum(G['left_ear'],G['right_ear'])
def dec(n,z,c):
    x=np.concatenate([z,c],-1).astype(np.float32)
    for i,a in enumerate(d[n+'_decoder/activations']):
        x=x@d[f'{n}_decoder/kernel_{i}']+d[f'{n}_decoder/bias_{i}']
        if str(a)=='relu': x=np.maximum(x,0)
    return x
def women(seed,n):
    r=np.random.default_rng(seed); z=r.normal(size=(n,64)); c=np.zeros((n,6)); c[:,0]=1; c[:,4]=1; return dec('identity',z,c)
def bind(I): return T0+np.tensordot(np.asarray(I,np.float32),B,1)
def lm(v):
    """landmarks in mm"""
    m=v*1000; eye=m[(G['left_upper_eyelid']>.5)|(G['right_upper_eyelid']>.5)][:,1].mean()
    f=sk&(abs(m[:,0])<4)&(m[:,2]>m[sk][:,2].max()-60); lip=m[G['inner_upper_lip']>.5]; li2=m[G['inner_lower_lip']>.5]; stom=(lip[:,1].min()+li2[:,1].max())/2
    ch=m[(G['chin_region']>.3)&(abs(m[:,0])<6)]; chin=ch[ch[:,2]>np.percentile(ch[:,2],20)][:,1].min()
    w=lambda dy:(lambda q:q[:,0].max()-q[:,0].min())(m[sk&(EAR<.05)&(abs(m[:,1]-eye-dy)<4)&(m[:,2]>0)])
    ul=m[G['outer_upper_lip']>.4]; ll=m[G['outer_lower_lip']>.4]; L=m[G['left_upper_eyelid']>.5]; Lo=m[G['left_lower_eyelid']>.5]
    nose=m[(G['nose_region']>.5)]; low=nose[nose[:,1]<nose[:,1].min()+14]
    return dict(eye=eye,wid=w(0),jaw=w(-70),stom=eye-stom,chin=eye-chin,lipw=np.ptp(m[G['full_lips']>.5][:,0]) if (G['full_lips']>.5).any() else 0,liph=ul[:,1].max()-ll[:,1].min(),eyel=np.ptp(L[:,0]),eyeo=np.median(L[:,1])-np.median(Lo[:,1]),nosew=np.ptp(low[:,0]),nz=nose[:,2].max())
if __name__=='__main__':
    I=women(5,200); R=[lm(bind(i)) for i in I]
    for k in R[0]: a=np.array([r[k] for r in R]); print(k,a.mean().round(1),a.std().round(1),a.min().round(1),a.max().round(1))
    m=T0*1000; print(m.min(0),m.max(0),'iris',m[G['iris']>.5].mean(0),(G['iris']>.5).sum(),(G['pupil']>.5).sum())
