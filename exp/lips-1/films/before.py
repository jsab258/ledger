"""What the men's mouths do in the last half second before a sentence begins (how far they stand open, how much they move, when they are widest), and on f and v (how high the lower lip goes, how long it stays, how fast it comes and goes, in mm a picture of 1/60 s).
usage: before.py folder          the folder holds points.npz, agree.json, sounds/*.json, read/*.npz (see fit.py, sounds.py, agree.py)"""
import sys, os, json, glob, numpy as np, warnings; warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + '/../../human-1/build']; os.chdir(sys.argv[1]); import fit
at=np.load('points.npz')['at']; ag=json.load(open('agree.json')); T=np.arange(-.70,.101,.05); A=[];M=[];F={}
for f in sorted(glob.glob('sounds/*.json')):
    h=os.path.basename(f)[:-5]
    if h not in ag or not ag[h].get('ok') or not os.path.exists(f'read/{h}.npz'): continue
    z=np.load(f'read/{h}.npz'); Y,t,rot,err,ok=fit.upright(z['P'],z['ts'],at); m=fit.measures(Y); lo=np.percentile(m['gap'],8); gap=m['gap']-lo; lag=ag[h]['lag']; J=json.load(open(f)); flat=[q for l in J for q in l]
    for l in J:
        first=next((q for q in l if q[0]!='SIL'),None)
        if not first: continue
        prev=max([q[2] for q in flat if q[0]!='SIL' and q[2]<=first[1]+1e-6],default=0)
        if first[1]-prev<.45 or first[1]<.8: continue
        g=np.interp(first[1]+T+lag,t,gap); A.append(g); fine=np.interp(np.arange(first[1]-.5,first[1]-.05,1/30)+lag,t,gap); M.append((np.abs(np.diff(fine)).mean()*30,fine.std(),first[0],first[1]-prev))
    for i in range(1,len(flat)-1):
        p,a,b=flat[i][:3]
        if p in 'FV' and flat[i-1][0]!='SIL' and flat[i+1][0]!='SIL' and b-a<.16:
            x=np.arange(a-.12,b+.121,1/60); g=np.interp(x+lag,t,gap); k=int(np.argmin(np.where((x>a-.05)&(x<b+.05),g,99))); base=.5*(g[:4].max()+g[-4:].max())
            if base-g[k]>2: half=g[k]+.35*(base-g[k]); i0=k
            else: continue
            while i0>0 and g[i0]<half: i0-=1
            i1=k
            while i1<len(g)-1 and g[i1]<half: i1+=1
            F.setdefault(p,[]).append((g[k],(i1-i0)/60*1000,-np.diff(g[:k+1]).min() if k else 0,np.diff(g[k:]).max() if k<len(g)-1 else 0,(b-a)*1000,base))
A=np.array(A); print(len(A),'sentence beginnings after a pause'); print('time     ',' '.join('%5.2f'%x for x in T)); 
for n,q in (('quarter',25),('middle',50),('3 quart.',75)): print(n.ljust(9),' '.join('%5.1f'%x for x in np.percentile(A,q,0)))
mv=np.array([x[:2] for x in M]); print('while waiting (-.5 to -.05): moves %.0f mm a second at the middle (quarter %.0f, three quarters %.0f), spread %.1f mm'%(np.median(mv[:,0]),*np.percentile(mv[:,0],[25,75]),np.median(mv[:,1])))
pk=T[np.argmax(A[:,:15],1)]; print('widest at %.2f s before the sound (quarter %.2f, three quarters %.2f)'%(np.median(pk),*np.percentile(pk,[25,75])))
for p in F: v=np.array(F[p]); print(p,len(v),'least opening %.1f mm, low for %.0f ms, shuts %.1f and opens %.1f mm a picture at the steepest, sound %.0f ms, about it %.1f mm'%tuple(np.median(v,0)))
