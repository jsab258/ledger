import json,random,collections
c=json.load(open('cand.json'));
seen=collections.Counter(); k=[]
for x in c:
    seen[x['day']]+=1
    if seen[x['day']]<=26: k.append(x)
c=k
D=[1,2,3,4,5,6]; random.seed(3)
def rule(day,used,seenkind):
    L=[]
    for x in c:
        if x['day']!=day or x['n'] in used: continue
        s=2.0*x['own']+1.2*(x['how'] in('saw','found'))+1.0*(x['tie']>=.5)+.8*(x['actor']=='frank')+.6*x['rang']+abs(x['regard']-.5)+.5*max(x['temper']['greed'],x['temper']['grudge'],x['temper']['law'])-.3*(x['how']=='told')
        s-=1.5*sum(1 for u in seenkind if u[0]==(x['how'],x['own']))/3; s-=1.0*sum(1 for u in seenkind if u[1]==x['id']); s-=.5*sum(1 for u in seenkind if u[2]==x['d'] and u[3]==day)
        L.append((s,x))
    return max(L,key=lambda q:q[0])[1] if L else None
out={'lot':{},'rule':{}}; used=set(); sk=[]
for d in D:
    L=[x['n'] for x in c if x['day']==d]; out['lot'][d]=sorted(random.sample(L,min(4,len(L)))); r=[]
    for _ in range(4):
        x=rule(d,used,sk)
        if not x: break
        used.add(x['n']); sk.append(((x['how'],x['own']),x['id'],x['d'],d)); r.append(x['n'])
    out['rule'][d]=r
json.dump(out,open('picks.json','w')); print(out)
