import re,random,json
def rd(x):
    r={};k=None
    for l in open(x+'/OUT.txt',encoding='utf-8'):
        l=l.rstrip()
        if re.fullmatch(r'M\d',l): k=l; r[k]=[]
        elif k and l: r[k].append(l)
    return {k:'\n'.join(v) for k,v in r.items()}
base=dict(owner='Gary',owner_full='Gary Mawer',thing='the van',thing_plain='van',inside_mine="my dad's mallet",inside_his="his father's mallet",where='North Road',spot='at the bus stop',day='Tuesday',hour_words='twenty to ten',light='under that lamp',wears='a long dark coat',told_by='Irene Lowther',asked_words='who wears a long dark coat',since='since Monday',weeks='six weeks')
F=rd('f')
for m,w in dict(M1='last night',M2='last night',M3='Tuesday night',M4='Tuesday night',M5='Tuesday night',M6='Monday').items():
    f=dict(base,when=w,favour_line="you ran me home in the rain and wouldn't take a penny"); F[m]=re.sub(r'\{(\w+)\}',lambda q:f[q[1]],F[m])
V={'a':rd('a'),'d':rd('d'),'e':rd('e'),'f':F}; random.seed(5); key={}; txt=[]; mom=re.split(r'\n(?=M\d\.)',open('moments.txt').read())
for i in range(1,7):
    m='M%d'%i; o=list(V); random.shuffle(o); key[m]=o; txt.append('################ '+mom[i].strip()+'\n'); txt+=['--- %s version %d\n%s\n'%(m,n,V[k][m]) for n,k in enumerate(o,1)]
open('VERSIONS2.txt','w').write(mom[0].strip()+'\n\n'+'\n'.join(txt)); json.dump(key,open('key2.json','w'))
