import json,re,random
d=json.load(open('b/OUT.json'))
M={ # the records of the six moments, as the town would hold them
'M1':('P1',dict(name='Gary',manner='cheerful and gossipy',nerve=.5,mouth=.4,greed=.4,law=.3,grudge=.8),dict(thing='the van',thing_plain='van',inside_mine="my father's mallet",owner='Gary',deed_past='taken',where='North Road',when='last night',hour_words='twenty to ten',work_place='the boatyard',starts='half seven')),
'M2':('P2',dict(name='Doreen',manner='brisk',nerve=.4,mouth=.8,greed=.2,law=.4,grudge=.5),dict(when='last night',spot='at the bus stop',hour_words='twenty to ten',where='North Road',owner='Gary',inside_his="his father's mallet",wears='that long dark coat')),
'M3':('P3',dict(name='Irene',manner='few words',nerve=.4,mouth=.8,greed=.3,law=.4,grudge=.4),dict(wears='a long dark coat',when='Tuesday night',work_place='the laundry',spot='across the road',owner='Gary',hour_words='twenty to ten')),
'M4':('P4',dict(name='Dennis',manner='blunt and laughing',nerve=.4,mouth=.6,greed=.8,law=.15,grudge=.3),dict(told_by='Irene',told_words='It was one of the cab men.',offer='make a van disappear',share='half',work_place='the yard',starts='eight',owner='Gary',thing_plain='van',sum='ten pounds',inside_his="his father's mallet")),
'M5':('P5',dict(name='Karen',manner='quiet and quick',nerve=.4,mouth=.5,greed=.8,law=.3,grudge=.3),dict(asked_by='the constable',asked_words='Who wears a long dark coat?',favour='paid my fortnight and never said a word',sum='eighteen pounds',when='Tuesday night',hour_words='twenty to ten')),
'M6':('P6',dict(name='Colin',manner='straight and slow',nerve=.5,mouth=.2,greed=.7,law=.1,grudge=.4),dict(hurt='wrist',hurt_shows='in plaster',cannot='work the crane',sum='six weeks',hands='cut up his dinner'))}
out={}
for m,(p,t,f) in M.items():
    f['self']=t['name']; f['frank']='Frank'; c=[]
    for i,v in enumerate(d[p]):
        w=v['when']; 
        if t['manner'] not in w['manner'] or any(n not in f for n in v['needs']): continue
        ok=all((t[k]>=.5)==(x=='high') for k,x in w.items() if k!='manner')
        if ok: c.append((len(w),-w['manner'].index(t['manner']),-i,v))   # the most particular first
    c.sort(key=lambda x:x[:3],reverse=True); v=c[0][3]; print(m,p,len(c),'fit')
    g=lambda s:re.sub(r'\{(\w+)\}',lambda q:f[q[1]],s)
    out[m]='['+g(v['stage'])+']\n'+'\n'.join((t['name'] if a=='self' else 'Frank')+': '+g(b) for a,b in v['lines'])
def rd(x):
    r={};k=None
    for l in open(x+'/OUT.txt',encoding='utf-8'):
        l=l.rstrip()
        if re.fullmatch(r'M\d',l): k=l; r[k]=[]
        elif k and l: r[k].append(l)
    return {k:'\n'.join(v) for k,v in r.items()}
V={'a':rd('a'),'b':out,'c':rd('c'),'e':rd('e')}
try: V['d']=rd('d')
except Exception: pass
random.seed(77); key={}; txt=[]
mom=re.split(r'\n(?=M\d\.)',open('moments.txt').read())
for i in range(1,7):
    m='M%d'%i; order=list(V); random.shuffle(order); key[m]=order
    txt.append('################ '+mom[i].strip()+'\n')
    for n,o in enumerate(order,1): txt.append('--- %s version %d\n%s\n'%(m,n,V[o][m]))
open('j/VERSIONS.txt','w').write(mom[0].strip()+'\n\n'+'\n'.join(txt)); json.dump(key,open('key.json','w')); print(key); print(out['M4']); print(out['M6'])
