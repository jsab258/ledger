"""Recordings -> one file the machine and the page read (data/clips.bin + clips.json), 23 joints, 60 a second.
What is repaired on the way, for every recording alike:
 - the conversion lost the bone between lower arm and hand (its joint has length 0): put back, 0.354 of the lower arm. Hands that shook in the room now meet.
 - the bend of the wrist lies in 'FingerBase' and carries a constant slant per person (how the markers sat): taken out per person.
 - standing shoes lay tilted 10 to 20 degrees on their outer edge (the leg's slant in the resting pose of the conversion): laid flat per person; the ball of the foot stays where it was.
 - the floor: each recording is set down so that standing feet stand on it.
 - ten groups run at double speed: marked, and stretched when read.
"""
import sys, os, json, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, '..'); sys.path.insert(0, os.path.join(R, 'ref'))
import read
J = ['Hips','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase','LowerBack','Spine','Spine1','Neck','Neck1','Head',
     'LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand']
PAR = [-1,0,1,2,3,0,5,6,7,0,9,10,11,12,13,11,15,16,17,11,19,20,21]
LOST = 0.354
# these groups were filmed at 60 a second and labelled 120: they run at double speed in ref/. Shown by the law that the ground pushes only where a foot stands (tools/tempo.mjs). Put right when read (machine/clips.js).
DOUBLE = {'33','62','75','77','79','80','115','139','141','143'}
def qmul(a,b):
    ax,ay,az,aw=np.moveaxis(a,-1,0); bx,by,bz,bw=np.moveaxis(b,-1,0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz],-1)
def qinv(q): return q*np.array([-1,-1,-1,1.])
def mean_q(q):
    q=q.reshape(-1,4); M=q.T@q; w,v=np.linalg.eigh(M); m=v[:,-1]; return m*np.sign(m[3] or 1)
def rotz(a): return np.array([0,0,np.sin(a/2),np.cos(a/2)])
L=json.load(open(os.path.join(R,'ref','LIST.json')))
items=[(r['pair'],s,r['what'],read._read(os.path.join(R,'ref','pairs',r['pair']+s+'.npz'))) for r in L['pairs'] for s in 'ab']+[(r['clip'],'',r['what'],read.single(r['clip'])) for r in L['singles']]
bias={}
for c,s,w,x in items:
    key=c.split('_')[0]+s
    for side in ('Left','Right'):
        q=x['quat'][:,x['names'].index(side+'FingerBase')]
        bias.setdefault((key,side),[]).append(q[::4]*np.sign(q[::4,3:]+1e-9))
bias={k:mean_q(np.concatenate(v)) for k,v in bias.items()}
def planted(x,side):
    n=x['names'].index; P=x['pos']; a=P[:,n(side+'Foot')]; b=P[:,n(side+'ToeBase')]; T=len(a); ok=np.zeros(T,bool)
    va=np.linalg.norm(a[5:]-a[:-5],axis=-1)*12; vb=np.linalg.norm(b[5:]-b[:-5],axis=-1)*12; ok[2:T-3]=(va<.1)&(vb<.1); return ok
def yaw_only(R):
    y=np.arctan2(R[:,0,2],R[:,2,2]); return np.stack([0*y,np.sin(y/2),0*y,np.cos(y/2)],-1)
def quat_of(R):
    from scipy.spatial.transform import Rotation as Ro
    return Ro.from_matrix(R).as_quat()
tilt={}; toe0={}
for c,s,w,x in items:
    key=c.split('_')[0]+s
    for side in ('Left','Right'):
        ok=planted(x,side); n=x['names'].index; G=x['turn'][:,n(side+'Foot')]; up=G[:,1,1]; ok&=(up>.8)&(x['pos'][:,n(side+'Foot'),1]<.16)
        if ok.sum()>3:
            q=qmul(qinv(yaw_only(G[ok])),quat_of(G[ok])); tilt.setdefault((key,side),[]).append(q*np.sign(q[:,3:]+1e-9))
        t=x['quat'][:,n(side+'ToeBase')]; toe0.setdefault((key,side),[]).append((t[ok] if ok.sum()>3 else t)*np.sign((t[ok] if ok.sum()>3 else t)[:,3:]+1e-9))
def median_q(L):
    q=np.concatenate(L); m=mean_q(q)
    for _ in range(4):
        d=np.abs((q*m).sum(-1)); k=d>=np.quantile(d,.4); m=mean_q(q[k])
    return m
tilt={k:median_q(v) for k,v in tilt.items()}; toe0={k:median_q(v) for k,v in toe0.items()}
out=[]; blobs=[]; at=0
for c,s,w,x in items:
    n=[str(k) for k in x['names']]; q=x['quat'].astype(np.float64); T=len(q); key=c.split('_')[0]+s
    Q=np.zeros((T,len(J),4)); O=np.zeros((len(J),3))
    for k,name in enumerate(J):
        i=n.index(name); Q[:,k]=q[:,i]; O[k]=x['offset'][i]
    for side,sg in (('Left',1),('Right',-1)):
        k=J.index(side+'Hand'); O[k]=O[k]*(1+LOST)
        b=q[:,n.index(side+'FingerBase')]; rest=rotz(-sg*np.radians(8))
        Q[:,k]=qmul(Q[:,k], qmul(rest, qmul(qinv(bias[(key,side)])[None], b)))
        f=J.index(side+'Foot'); tb=J.index(side+'ToeBase')
        if (key,side) in tilt:
            ci=tilt[(key,side)]; c_=qinv(ci); Q[:,f]=qmul(Q[:,f],c_[None]); O[tb]=read.mat(ci[None])[0]@O[tb]
        Q[:,tb]=qmul(qinv(toe0[(key,side)])[None],Q[:,tb])
    # one sign through time
    for k in range(len(J)):
        d=(Q[1:,k]*Q[:-1,k]).sum(-1); f=np.cumprod(np.where(d<0,-1,1)); Q[1:,k]*=f[:,None]
    P=x['pos']; hs=np.concatenate([P[planted(x,sd)&(P[:,n.index(sd+'Foot'),1]<.2),n.index(sd+'ToeBase'),1] for sd in ('Left','Right')]); toes=[n.index(t) for t in ('LeftToeBase','RightToeBase','LeftToeBase_End','RightToeBase_End')]
    low=P[:,toes,1].min(1); shift=0.015-np.percentile(low,12)
    if abs(shift)>0.09: shift=0.015-np.percentile(low,1)
    out.append(dict(id=c,s=s,what=w,T=T,**({'slow':2} if c.split('_')[0] in DOUBLE else {}),off=[[round(float(v),5) for v in o] for o in O],at=at,shift=round(float(shift),4),pair=bool(s)))
    if len(hs)>10: shift=0.02-np.percentile(hs,30)
    root=x['root'].astype(np.float32)+np.array([0,shift,0],np.float32)
    b=root.astype('<f4').tobytes()+np.round(Q*32767).astype('<i2').tobytes(); blobs.append(b); at+=len(b)
os.makedirs(os.path.join(R,'data'),exist_ok=True)
open(os.path.join(R,'data','clips.bin'),'wb').write(b''.join(blobs)); json.dump(dict(names=J,parent=PAR,fps=60,clips=out),open(os.path.join(R,'data','clips.json'),'w'))
print(len(out),'bodies',at/1e6,'MB'); print(sorted(set((o['shift'])for o in out))[:5],sorted(set((o['shift'])for o in out))[-5:])
