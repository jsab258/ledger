# SC10 closeness check: 2.5.2's report term over the named townspeople (temper/tempers.json)
# Run: python3 production/research/lane/generalise-2026-12/sc10_check.py production/lane/blueprint/
# Counts named townspeople whose 2.5.2 report term reaches 0.5 for seen damage (seriousness 0.3),
# regard at or under the middle (not on the doer's side), with and without the 18 Dec closeness weight.
import json,glob,sys
B=sys.argv[1]
T=json.load(open(B+'temper/tempers.json'))['people']
P={f.split('/')[-1][:-5]:json.load(open(f)) for f in glob.glob(B+'data/people/*.json')}
def R(t,s,menace,w):  # law + 0.05 + 0.6(s-0.5) - fear - regard part + closeness
    return t['law']+0.05+0.6*(s-0.5)-0.35*menace*(1-t['nerve'])+w
pops={'default and honest stance (friend or nobody)':lambda p:T[p]['keepsQuiet'] in('friend','nobody'),
      'ordinary townspeople at the default stance (minor and regular, friend)':lambda p:T[p]['keepsQuiet']=='friend' and (P[p].get('kind') or P[p].get('tier')) in('minor','regular'),
      'everyone but owner stance':lambda p:T[p]['keepsQuiet']!='owner'}
for name,sel in pops.items():
    ids=[p for p in T if p in P and sel(p)]
    out=[]
    for lab,w,m in [('off his street',0,0),('on his own street, closeness 0.8',0.2,0),('his own things, closeness 1',0.25,0),('own street, menace 0.5',0.2,0.5),('off street, menace 0.5',0,0.5)]:
        n=sum(R(T[p],0.3,m,w)>=0.5-1e-9 for p in ids); out.append(f'{lab}: {n}/{len(ids)} = {100*n/len(ids):.0f}%')
    print(name, '|', '; '.join(out))
