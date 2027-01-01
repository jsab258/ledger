import sys; sys.path.insert(0,'tools'); from body import *
def scan(n,a=None,b=None):
    j=json.load(open(f'data/{n}.json')); z=np.load(f'data/{n}.npz'); a=a or 0; b=b or j['n']
    for i,w in enumerate(j['people']):
        p=person(w); q=z[f'q{i}'][a:b].astype(float); h=z[f'h{i}'][a:b].astype(float); R,X=p.fk(q,h); qb0=p.X0
        for e,F in zip(('_l','_r'),p.footinfo):
            fb=p.id['foot'+e]; kn=p.id['calf'+e]; th=p.id['thigh'+e]; P={k:X[:,fb]+qrot(R[:,fb],np.broadcast_to(np.array(F[k]),(len(X),3))) for k in('heel','ball')}
            base=np.percentile(np.minimum(P['heel'][:,1],P['ball'][:,1]),3); H,B=P['heel'][:,1]-base,P['ball'][:,1]-base; lo=np.minimum(H,B)
            sp=lambda x:np.r_[0,np.linalg.norm(np.diff(x[:,[0,2]],axis=0),axis=1)*60]; v=np.minimum(sp(P['heel']),sp(P['ball'])); v=np.convolve(v,np.ones(3)/3,'same')
            # glide: both ends of the sole under 1 cm and moving faster than 15 cm/s
            g=(H<.01)&(B<.01)&(v>.15); ev=[]
            def runs(m,l=3):
                d=np.diff(np.r_[0,m.astype(int),0]); return [(s,t) for s,t in zip(np.flatnonzero(d==1),np.flatnonzero(d==-1)) if t-s>=l]
            for s,t in runs(g): ev.append((s,f'GLIDES {100*np.linalg.norm(P["ball"][t-1,[0,2]]-P["ball"][s,[0,2]]):.1f} cm, sole {100*lo[s:t].mean():.1f} cm up, {100*v[s:t].max():.0f} cm/s, {(t-s)/60:.2f} s'))
            # steps: both off or moving
            for s,t in runs((v>.12),6):
                up=100*H[s:t].max(); d=100*np.linalg.norm(P['ball'][t-1,[0,2]]-P['ball'][s,[0,2]]); tw=0
                if up<5: ev.append((s,f'TAP: step of {d:.0f} cm in {(t-s)/60:.2f} s, heel never over {up:.1f} cm'))
            # ankle against shin
            sh=unit(X[:,kn]-X[:,fb]); f=unit(P['ball']-P['heel']); flex=np.degrees(np.arcsin((sh*f).sum(-1).clip(-1,1))); f0=p.X0; 
            # toe direction against knee plane
            hk=X[:,kn]-X[:,th]; ka=X[:,fb]-X[:,kn]; nrm=np.cross(hk,ka); ang=np.degrees(np.arccos((unit(hk)*unit(ka)).sum(-1).clip(-1,1))); fw=unit(np.cross(nrm,ka)); yaw=np.degrees(np.arccos((unit(fw*[1,0,1])*unit(f*[1,0,1])).sum(-1).clip(-1,1)))
            for s,t in runs((ang>15)&(yaw>50)&(yaw<130),6): ev.append((s,f'TWISTED: foot points {yaw[s:t].max():.0f} degrees off the knee, {(t-s)/60:.1f} s'))
            for s,t in runs(flex>25,6): ev.append((s,f'ANKLE bent up {flex[s:t].max():.0f} degrees'))
            for s,t in runs(flex<-50,6): ev.append((s,f'ANKLE pointed {flex[s:t].min():.0f} degrees'))
            ev.sort(); print(f'{n} {w}{e}: {len(ev)}'); 
            for s,x in ev[:40]: print('   %.2f s  %s'%((a+s)/60,x))
if __name__=='__main__':
    scan('up',2640,3111)
    print('---- the loops'); scan('talk')
