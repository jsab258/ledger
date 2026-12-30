# usage: joins.py live_say as_prepared_say way: is the mouth less smooth where a live piece comes in?  The same moments of the same line made beforehand (no pieces, no joins) are the control.
import sys,json,numpy as np
import os; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE + '/../../human-1/build']; import ruler
M=ruler.Mouth(); way=sys.argv[3]; A={'live':[[],[]],'prepared':[[],[]]}
for k in ('morning','rather','darren'):
    J=json.load(open(f'{sys.argv[1]}/{k}.json'))['joins']; o=[]
    for n,f in (('live',sys.argv[1]),('prepared',sys.argv[2])):
        d=json.load(open(f'{f}/{k}.json')); Q=[dict(b['w']) for b in d['body']]
        for q,m in zip(Q,d['ways'][way]):
            for a,v in m.items(): q[a]=q.get(a,0)+v
        g=M.track(Q)['gap']; a=np.abs(np.diff(g,2)); j=[i for i in J if 2<i<len(g)-2]; at=np.zeros(len(a),bool)
        for i in j: at[i-2:i+1]=True
        lo,hi=min(j),max(j); el=np.zeros(len(a),bool); el[lo:hi]=True; el&=~at; o.append((a[at],a[el])); A[n][0].append(a[at]); A[n][1].append(a[el])
        print('%-8s %-9s at the joins %.2f elsewhere %.2f mm, worst %.2f / %.2f'%(k,n,a[at].mean(),a[el].mean(),a[at].max(),a[el].max()))
for n in A: x,y=np.concatenate(A[n][0]),np.concatenate(A[n][1]); print('all %-9s at the joins %.2f elsewhere %.2f, 95 of 100 under %.2f / %.2f'%(n,x.mean(),y.mean(),np.percentile(x,95),np.percentile(y,95)))
