"""What the men's lips do inside a word and in pauses: how far they stay open on r, n, d, t, l, k, s, z between two vowels, how fast they part after w and r.
usage: inner.py folder          the folder holds points.npz, agree.json, sounds/*.json, read/*.npz (see fit.py, sounds.py, agree.py)"""
import sys, os, json, glob, numpy as np, warnings; warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + '/../../human-1/build']; os.chdir(sys.argv[1]); import fit
at=np.load('points.npz')['at']; ag=json.load(open('agree.json')); VOW=set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split()); BIG={'AE','AA','AY','AW','EH','EY','AH','IH','IY'}
R={}; W={}; Z=[]
for f in sorted(glob.glob('sounds/*.json')):
    h=os.path.basename(f)[:-5]
    if h not in ag or not ag[h].get('ok') or not os.path.exists(f'read/{h}.npz'): continue
    z=np.load(f'read/{h}.npz'); Y,t,rot,err,ok=fit.upright(z['P'],z['ts'],at); m=fit.measures(Y); gap=m['gap']-np.percentile(m['gap'],8); lag=ag[h]['lag']; g=lambda s: np.interp(s+lag,t,gap)
    for l in json.load(open(f)):
        for i in range(1,len(l)-1):
            p,a,b=l[i][:3]; q,n=l[i-1],l[i+1]
            if q[0] in VOW and n[0] in VOW and p in ('R','N','D','T','L','K','S','Z') and b-a<.16 and q[2]-q[1]>.03:
                v0=g(np.arange(q[1],q[2],.005)).max(); v1=g(np.arange(n[1],n[2]+.001,.005)).max(); lo=g(np.arange(a-.01,b+.015,.005)).min(); R.setdefault((p,q[0] in('AE','AA','AY','AW','EH')),[]).append((v0,lo,v1,b-a,h))
            if p in ('W','R') and n[0] in ('AA','AE','AY','AH','EH','EY','IH','IY','AO') and n[2]-n[1]>.06:
                T=np.arange(b-.09,b+.16,.004); x=g(T); k0=int(np.argmin(x[:36])); k1=k0+int(np.argmax(x[k0:])); 
                if x[k1]-x[k0]>3.5:
                    y=(x-x[k0])/(x[k1]-x[k0]); a0=k0+np.argmax(y[k0:]>.1); a1=k0+np.argmax(y[k0:]>.9); word=q[0]=='SIL' or (len(l[i])>3 and l[i][3]!=q[3] if len(q)>3 else True); W.setdefault(p,[]).append(((a1-a0)*4,x[k0],x[k1],np.max(np.diff(x[k0:k1+1]))/.004,h))
for k in sorted(R): r=np.array([x[:4] for x in R[k]]); print(k,len(r),'vowel before %.1f, least on it %.1f (quarter %.1f, three quarters %.1f), vowel after %.1f, long %.0f ms; least as share of the smaller vowel %.2f'%(*np.median(r[:,:2],0),*np.percentile(r[:,1],[25,75]),np.median(r[:,2]),1000*np.median(r[:,3]),np.median(r[:,1]/np.minimum(r[:,0],r[:,2]).clip(.5))))
for k in W: r=np.array([x[:4] for x in W[k]]); print(k,len(r),'from tenth to nine tenths %.0f ms (quarter %.0f), least %.1f, most %.1f, steepest %.0f mm/s (tenth highest %.0f)'%(np.median(r[:,0]),np.percentile(r[:,0],25),np.median(r[:,1]),np.median(r[:,2]),np.median(r[:,3]),np.percentile(r[:,3],90)))
