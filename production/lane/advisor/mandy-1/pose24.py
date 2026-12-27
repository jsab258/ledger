import numpy as np, ik
def targets(T,D,K=1.0,hw=.155):
    """stands on the right leg in heels, left knee forward, left hand on the hip"""
    P=T('root'); out=[]
    n=lambda v:v/np.linalg.norm(v); a=np.array
    rb,lb,rf,lf=T('r_ball'),T('l_ball'),T('r_foot'),T('l_foot'); lift=.092
    out+=[4*(P[0]-rb[0]-.045), 4*(P[2]-(rb[2]+rf[2])/2-.005)]
    out+=[6*(lb-rb-a([.17,0,.10]))*a([1,2,1])]
    out+=[6*(rf[1]-rb[1]-.053-lift), 6*(lf[1]-lb[1]-.053-lift+.005)]
    out+=[1.0*(n((rb-rf)*a([1,0,1]))-n(a([-.14,0,1]))), 1.0*(n((lb-lf)*a([1,0,1]))-n(a([.30,0,1])))]
    for s,z in(('r',1),('l',1)): out+=[.5*(D(s+'_ball',ik.SOLE[s])-a([0,1,0]))]
    out+=[4*(T('r_upleg')[1]-T('l_upleg')[1]-.030), 3*(T('l_lowleg')[0]-P[0]-.075), 3*(T('l_lowleg')[2]-P[2]-.13)]
    out+=[4*(T('l_uparm')[1]-T('r_uparm')[1]-.022), 2*(T('l_uparm')[2]-T('r_uparm')[2]+.02)]
    hd=T('c_head'); out+=[4*(hd[0]-rb[0]-.03), 3*(hd[2]-P[2]-.035), .8*(D('c_head',[1,0,0])-n(a([.05,1,-.02]))), .8*(D('c_head',[0,1,0])-n(a([.10,-.02,1])))]
    out+=[2*(D('c_spine3',ik.CHEST)-n(a([0,.20,1])))[1:]*.7]
    # left hand on the hip
    w=T('l_wrist'); hp=T('l_upleg'); out+=[7*(w-P-a([hw+.05,.075,-.005])), 2.5*(T('l_lowarm')-T('l_uparm')-a([.17,-.21,-.08]))]
    out+=[1.2*(n(T('l_middle1')-w)-n(a([-.05,-.62,.78]))), .5*(n(T('l_index1')-T('l_pinky1'))-n(a([-.10,.78,.62])))*2]
    # right hand hangs beside the thigh
    w=T('r_wrist'); out+=[4*(w-T('r_uparm')-a([-.075,-.47,.045])), .5*(n(T('r_middle1')-w)-n(a([.06,-1,.12]))), .5*(n(T('r_index1')-T('r_pinky1'))-n(a([.25,.05,1])))]
    return out
def setup(ident,scale):
    q,T,Q,S=ik.B.joints(ik.make.person(ident,scale,0)[1]); inv=lambda n,v:ik.make.body.qrot(ik.make.body.qinv(Q[ik.J[n]])[None],np.array([v],float))[0]
    ik.SOLE={s:inv(s+'_ball',[0,1,0]) for s in 'rl'}; ik.CHEST=inv('c_spine3',[0,0,1])
def get(ident,scale,hw=.155):
    setup(ident,scale); r,s=ik.solve(ident,scale,lambda T,D:targets(T,D,hw=hw),{'l_elbow_bend':70,'l_knee_bend':15}); return r,s
if __name__=='__main__':
    r,s=get({0:-1.55,1:1.8,2:-.45},{'scale_uplegs':.2,'scale_lowlegs':.22}); print(s.cost,s.nfev); print({k:round(v) for k,v in r.items() if abs(v)>2})
