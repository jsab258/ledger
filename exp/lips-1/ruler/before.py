"""The same two things on him as films/before.py measures on the filmed men: what his mouth does in the half second before a sentence, and how he makes f and v.
usage: before.py said_folder way          needs HUMAN_WORK"""
import sys, os, json, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + '/../../human-1/build']; import ruler
M=ruler.Mouth(); say,way=sys.argv[1:3]; F={'F':[],'V':[]}; T=np.arange(-.70,.101,.05)
for k in ('threat','joke','letter','morning','rather','darren'):
    d=json.load(open(f'{say}/{k}.json')); Q=[dict(q['w']) for q in d['body']]
    for q,m in zip(Q,d['ways'][way]):
        for a,v in m.items(): q[a]=q.get(a,0)+v
    m=M.track(Q); g=np.maximum(m['gap'],0); t=np.arange(len(g))/60-d['lead']; tr=d['true']; snd=[q for q in tr if q[0]!='SIL']
    for i,q in enumerate(snd):
        prev=snd[i-1][2] if i else -9
        if q[1]-prev>.40:
            x=np.interp(np.arange(q[1]-.5,q[1]-.05,1/30),t,g); w=np.interp(np.arange(q[1]-.5,q[1]-.05,1/30),t,m['width']); print('%-8s %5.2f %-2s pause %.2f | moves %3.0f mm/s, spread %.1f | '%(k,q[1],q[0],min(q[1]-prev,9),np.abs(np.diff(x)).mean()*30,x.std()),' '.join('%4.1f'%v for v in np.interp(q[1]+T,t,g)))
    for i,q in enumerate(tr[1:-1],1):
        if q[0] in F:
            x=np.arange(q[1]-.12,q[2]+.121,1/60); y=np.interp(x,t,g); n=int(np.argmin(np.where((x>q[1]-.05)&(x<q[2]+.05),y,99))); base=.5*(y[:4].max()+y[-4:].max()); half=y[n]+.35*(base-y[n]); i0=i1=n
            while i0>0 and y[i0]<half: i0-=1
            while i1<len(y)-1 and y[i1]<half: i1+=1
            F[q[0]].append((y[n],(i1-i0)/60*1000,-np.diff(y[:n+1]).min() if n else 0,np.diff(y[n:]).max(),(q[2]-q[1])*1000,base)); print('   %s %.2f %s'%(k,q[1],q[0]),'least %.1f low for %.0f ms shuts %.1f opens %.1f a picture, sound %.0f ms, about it %.1f'%F[q[0]][-1])
