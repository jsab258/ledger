from hand import *
import sys
n=sys.argv[1]; who=int(sys.argv[2]); t0,t1,N=float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]); out=sys.argv[6]
fr=[int(t*60) for t in np.linspace(t0,t1,N)]; o=people(n,fr); p,sk,R,X=o[who]; rows=[]
for e in('_l','_r'):
    for cam in(0,1):
        ims=[]
        for k in range(N):
            fb=p.id['foot'+e]; pel=X[k,p.id['pelvis']]; c=X[k,fb]+[0,.06,0]; F=p.footinfo[0 if e=='_l' else 1]; hp=qrot(R[k,p.id['pelvis']][None],np.array([[0,0,1.]]))[0]
            d=unit(qrot(R[k,fb][None],np.array([np.array(F['ball'])-np.array(F['heel'])]))[0]*[1,0,1]); s=np.array([d[2],0,-d[0]])
            V=[np.asarray(v[k]) for _,v in sk]; I=[a['I'] for a,_ in sk]; cs=[(.45,.32,.24) if 'boot' in a['name'] or 'shoe' in a['name'] else (.55,.45,.7) for a,_ in sk]
            f=(-d*.9+[0,-.35,0]) if cam==0 else (s*.9+[0,-.15,0])
            im=Image.fromarray(view(V,I,cs,c,f,np.array([0,1.,0]),span=.24,S=230)); dr=ImageDraw.Draw(im); dr.text((4,4),f'{e} {fr[k]/60:.2f}',fill=(0,0,0)); ims.append(np.array(im))
        rows.append(np.concatenate(ims,1))
Image.fromarray(np.concatenate(rows,0)).save(out,quality=88)
