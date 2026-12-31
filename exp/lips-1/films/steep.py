"""How fast the men's lips part from a consonant into an open vowel, and shut again from the vowel to the next consonant: the steepest step in one picture (1/60 s), in mm.
usage: steep.py folder          the folder holds points.npz, agree.json, sounds/*.json, read/*.npz (see fit.py, sounds.py, agree.py)"""
import sys, os, json, glob, numpy as np, warnings; warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + '/../../human-1/build']; os.chdir(sys.argv[1]); import fit
at=np.load('points.npz')['at']; ag=json.load(open('agree.json')); OPEN={'AE','AA','AY','AW','EH','AH','EY'}; R={}; C={}
for f in sorted(glob.glob('sounds/*.json')):
    h=os.path.basename(f)[:-5]
    if h not in ag or not ag[h].get('ok') or not os.path.exists(f'read/{h}.npz'): continue
    z=np.load(f'read/{h}.npz'); Y,t,rot,err,ok=fit.upright(z['P'],z['ts'],at); m=fit.measures(Y); gap=m['gap']-np.percentile(m['gap'],8); lag=ag[h]['lag']; fps=1/np.median(np.diff(t))
    for l in json.load(open(f)):
        for i in range(1,len(l)-1):
            p,a,b=l[i][:3]; q,n=l[i-1],l[i+1]
            if n[0] in OPEN and p in ('N','D','DH','TH','T','L','S','K','G','HH','B','M','P','F','V','W','R'):
                T=np.arange(b-.05,b+.12,1/60); x=np.interp(T+lag,t,gap); 
                if x.max()-x[:4].min()>4: R.setdefault(p,[]).append((np.diff(x).max(),x.max()-x[:4].min(),fps))
            if q[0] in OPEN and p in ('N','D','DH','TH','T','L','S','K','G','B','M','P','F','V','W','R'):
                T=np.arange(a-.10,a+.08,1/60); x=np.interp(T+lag,t,gap)
                if x.max()-x[-5:].min()>4: C.setdefault(p,[]).append((-np.diff(x).min(),x.max()-x[-5:].min(),fps))
for n,D in (('opening',R),('closing',C)):
    al=np.concatenate([np.array(v) for v in D.values()]); print(n,'all',len(al),'steepest mm a picture: median %.1f, 75 %.1f, 90 %.1f, 97 %.1f; way %.1f; films %.0f pictures a second'%(*np.percentile(al[:,0],[50,75,90,97]),np.median(al[:,1]),np.median(al[:,2])))
    for k in sorted(D,key=lambda k:-len(D[k])): 
        v=np.array(D[k]); 
        if len(v)>7: print('   %-2s %3d  median %.1f, 90 of 100 under %.1f, way %.1f'%(k,len(v),np.median(v[:,0]),np.percentile(v[:,0],90),np.median(v[:,1])))
