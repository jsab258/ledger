import sys; sys.path.insert(0,'tools'); from body import *; from PIL import Image,ImageDraw
@nb.njit(cache=True)
def rast(V,I,N,W,H,col):
    Z=np.full((H,W),1e9); C=np.zeros((H,W,3))+.93
    for t in range(len(I)):
        a,b,c=V[I[t,0]],V[I[t,1]],V[I[t,2]]
        d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(d)<1e-9: continue
        x0=max(int(min(a[0],b[0],c[0])),0);x1=min(int(max(a[0],b[0],c[0]))+1,W-1);y0=max(int(min(a[1],b[1],c[1])),0);y1=min(int(max(a[1],b[1],c[1]))+1,H-1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                u=((b[0]-x)*(c[1]-y)-(b[1]-y)*(c[0]-x))/d; v=((c[0]-x)*(a[1]-y)-(c[1]-y)*(a[0]-x))/d; w=1-u-v
                if u<0 or v<0 or w<0: continue
                z=u*a[2]+v*b[2]+w*c[2]
                if z<Z[y,x]:
                    Z[y,x]=z; s=.35+.65*max(0,min(1,N[t])); C[y,x,0]=col[t,0]*s;C[y,x,1]=col[t,1]*s;C[y,x,2]=col[t,2]*s
    return C
def view(Vs,Is,cs,ctr,fwd,up,span=.16,S=420):
    f=unit(np.array(fwd,float)); r=unit(np.cross(f,up)); u=np.cross(r,f); out=[];II=[];CC=[];o=0
    for V,I,c in zip(Vs,Is,cs): out.append(V);II.append(I+o);CC.append(np.broadcast_to(np.array(c,float),(len(I),3)));o+=len(V)
    V=np.concatenate(out).astype(float);I=np.concatenate(II);C=np.concatenate(CC).copy(); q=V-ctr; keep=(np.linalg.norm(q,axis=1)<span*1.2)[I].all(1); I=I[keep];C=C[keep]
    n=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]]); n=unit(n); L=unit(-f*.7+u*.6+r*.3); N=abs(n@L)
    P=np.stack([(q@r)/span*S/2+S/2,S/2-(q@u)/span*S/2,q@f],1); return (rast(P,I,N,S,S,C)*255).clip(0,255).astype(np.uint8)
def people(n,frames):
    j=json.load(open(f'data/{n}.json')); z=np.load(f'data/{n}.npz'); o=[]
    for i,w in enumerate(j['people']):
        p=person(w); q=z[f'q{i}'][frames].astype(float); h=z[f'h{i}'][frames].astype(float); R,X=p.fk(q,h); o.append((p,p.skin(q,h),R,X))
    return o
if __name__=='__main__':
    fr=[int(t*60) for t in (19.5,21.3,22.0,22.8,23.3)]; o=people('talk',fr); p,sk,R,X=o[0]; print([a['name'] for a,_ in sk]); hid=p.id['hand_r']; print([x for x in p.names if x.endswith('_r') and any(k in x for k in FING)])
    rows=[]
    for k in range(len(fr)):
        mk=p.id['middle_01_r']; c=(X[k,hid]+X[k,mk])/2; d=unit(X[k,mk]-X[k,hid]); ix,pk=X[k,p.id['index_01_r']],X[k,p.id['pinky_01_r']]; side=unit(ix-pk); nrm=unit(np.cross(d,side)); ims=[]
        V=[np.asarray(v[k]) for _,v in sk]; I=[a['I'] for a,_ in sk]; cs=[(.85,.62,.5) if any(s in a['name'].lower() for s in('skin','body','hand','head','face')) else (.8,.4,.45) for a,_ in sk]
        for f in (nrm,-nrm,side,-side,-d+.3*nrm): ims.append(view(V,I,cs,c,f,d if abs(f@d)<.5 else nrm))
        rows.append(np.concatenate(ims,1))
    im=Image.fromarray(np.concatenate(rows,0)); im.save('/tmp/eye/hand.jpg',quality=90); print(im.size)
