import json,glob,re,collections,numpy as np,random
L={}
for f in sorted(glob.glob('/tmp/sc/ev/*.json')):
    k=f.split('/')[-1][:-5]; o=json.load(open(f)); a=[]
    def w(o,key=''):
        if isinstance(o,dict):
            for q,v in o.items(): w(v,q)
        elif isinstance(o,list):
            for v in o: w(v,key)
        elif isinstance(o,str) and ' ' in o and re.search(r'[.!?]$',o.strip()) and key not in('note','notes','what','why','about','README','source','src'): a.append(o.strip())
    w(o); L[k]=list(dict.fromkeys(a))
sent=lambda t:[len(s.split()) for s in re.split(r'(?<=[.!?])\s+',t) if s.strip()]
def rh(ls):
    a=[sent(t) for t in ls]; al=[x for s in a for x in s]; m=[s for s in a if len(s)>=2]
    return 'lines %d | words a sentence %.1f | a line %.1f sd %.1f | several sentences %d%% | of these last one 4 words or fewer %d%% | sentences over 15 words %d%%'%(len(ls),np.mean(al),np.mean([sum(s) for s in a]),np.std([sum(s) for s in a]),100*len(m)/len(ls),100*np.mean([s[-1]<=4 for s in m]) if m else 0,100*np.mean([x>15 for x in al]))
print('ALL',rh([t for v in L.values() for t in v]))
for k,v in L.items(): print(k,rh(v))
random.seed(3)
for k in ('ron','haigh','danny'): 
    if k in L: print(k, random.sample(L[k],7))
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_predict,StratifiedKFold
from sklearn.pipeline import make_pipeline
ks=[k for k in L if len(L[k])>=70 and k!='frank']; n=min(len(L[k]) for k in ks); print(ks,n)
for g in (1,5):
    X=[];y=[]
    for k in ks:
        v=L[k][:]; random.shuffle(v); v=v[:n]
        for i in range(0,len(v)-g+1,g): X.append(' '.join(v[i:i+g])); y.append(k)
    p=cross_val_predict(make_pipeline(TfidfVectorizer(analyzer='char_wb',ngram_range=(1,4),sublinear_tf=True),LogisticRegression(C=10,max_iter=2000)),X,y,cv=StratifiedKFold(5,shuffle=True,random_state=0)); y=np.array(y)
    print(g,'line(s): right',round((p==y).mean()*100),'chance',round(100/len(ks)),{k:round((p[y==k]==k).mean()*100) for k in ks})
