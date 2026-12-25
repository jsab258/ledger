K = dict(
ST="stands and talks", SI="sits and talks", SD="sits down", SU="stands up", SH="shifts along a seat",
WA="walks to or past a spot", WB="walks beside him",
LH="looks at a person or follows them with the eyes", LU="looks him up and down (clothes)", LS="looks up and down the street",
LT="looks at a thing or place", LK="looks at his hands", CW="checks a watch",
TR="turns round (turns back or faces again)", LA="laughs", TL="tightens the lips",
GV="gives a small thing into a hand", OF="holds out a small thing and waits", EH="holds out an empty hand", TK="takes a small thing",
HO="holds a small thing", DL="holds a thing and does not let go", PD="puts a small thing down on a surface", PA="pushes or turns a small thing across a surface",
KH="keeps a hand on a thing lying on a surface", SW="shows a thing (holds it up)", AW="puts a small thing away", CO="counts coins or notes",
WR="writes in a book or on paper", PG="opens a book or turns its pages", TS="touches his sleeve and keeps the hand there",
FO="shakes out and folds cloth", WI="wipes a surface", SP="sweeps", HA="wipes own hands",
CA="carries a load (basket, crate, buckets)", LD="puts a load down on the ground", LP="picks up a load",
NA="hammers a nail into a board", SE="sews cloth", BT="bites off a thread", TE="stirs a cup", SV="serves at a counter", CR="coils a rope",
SG="turns a sign", BL="draws a bolt", DS="shuts a door in front of him", HD="holds a door open", GS="holds a gate shut", CD="opens a car door from inside",
DR="drives a car", BK="sits in the back of a car", FR="sits in the front of a car",
BO="looks under a bonnet", SB="straightens up from bending", LE="leans on a counter, gate or car")
S = """
1 ST FO
2 SI CA LH CW ST
3 ST CA WA LT OF DL
4 ST WI LH
5 ST PG PA PD TK
6 ST HO LH SG BL
7 SI SP PD TK CO
8 SI WI ST LU
9 LE ST GV HO LT LK AW GS
10 SI CR SH ST
11 BK DR LH LT
12 ST WA WB HO
13 BO ST SB HA
14 ST LT WI AW
15 ST NA EH DL
16 SI SE SW BT PD LH WA
17 ST WR LT AW HD
18 ST PG SW DL LS
19 ST CA WA LD EH
20 ST LE LT PD PA
21 ST SW PD LT
22 FR DR CD
23 SV ST PD PA
24 ST LK PD KH SI
25 BK DR HO LT CO GV DL
26 ST FO PD CO GV SG DS
27 CA WA ST LU LD TS LT LP LH
28 LE ST LA CO PA TK
29 SI ST LT WR PD PA
30 SI TE LH SD PD PA
31 BK DR HO LT
32 ST FO CO OF TK
33 ST LD TR LH TS TL LT LP
34 LE CO LA AW SW ST
35 ST LU LS PD PA DL
36 SI TE LH
37 BK DR HO CO GV TK LA
38 SG OF TK DL LK DS ST
39 ST CA LU TS WA LH
40 ST CO LA PA KH
41 ST LH LS LU PD PA OF SG
42 SI SD SU WA PD ST
"""
import csv,itertools,collections
sc={}
for l in S.split("\n"):
    if l.strip():
        p=l.split(); assert all(c in K for c in p[1:]),p; assert len(set(p[1:]))==len(p[1:]),p
        sc[int(p[0])]=set(p[1:])
assert len(sc)==42
with open("ACTS.csv","w",newline="") as f:
    w=csv.writer(f); w.writerow(["scene","act"])
    for n in sorted(sc):
        for c in sorted(sc[n]): w.writerow([n,K[c]])
cnt=collections.Counter(c for s in sc.values() for c in s)
print("distinct",len(cnt),"lines",sum(cnt.values()),"once",sum(1 for v in cnt.values() if v==1))
for c,v in cnt.most_common(25): print(v,K[c])

# greedy: add the act bundle that completes most scenes per new act; ties by partial progress
def greedy():
    have=[];H=set()
    while len(H)<len(cnt):
        best=None
        cands={frozenset(s-H) for s in sc.values() if s-H}
        for m in cands:
            done=sum(1 for s in sc.values() if s-H and s<=H|m)
            prog=sum(cnt[c] for c in m)/len(m)
            key=(done/len(m),prog,sorted(m))
            if best is None or key>best[0]: best=(key,m)
        for c in sorted(best[1],key=lambda c:(-cnt[c],c)): have.append(c);H.add(c)
    return have
def full(S_): return sum(1 for s in sc.values() if s<=set(S_))
def improve(sel):
    sel=list(sel)
    def score(x):
        X=set(x); return (full(X), sum(1/len(s-X)**2 for s in sc.values() if s-X))
    while True:
        base=score(sel);best=None
        for o in sel:
            for i in cnt:
                if i in sel: continue
                t=[c for c in sel if c!=o]+[i]; v=score(t)
                if v>base and (best is None or v>best[0]): best=(v,t)
        if not best: return sel
        sel=best[1]
order=greedy()
import random
res={}
for n in (10,20,30,40,50):
    starts=[order[:n],[c for c,_ in cnt.most_common(n)]]
    random.seed(n)
    starts+=[random.sample(list(cnt),min(n,len(cnt))) for _ in range(40)]
    res[n]=max((improve(s) for s in starts),key=full)
    print("top",n,"greedy",full(order[:n]),"swapped",full(res[n]),"popularity",full([c for c,_ in cnt.most_common(n)]))
print("40 list")
for c in sorted(res[40],key=lambda c:(-cnt[c],K[c])): print(cnt[c],K[c])
print("left out",[K[c] for c in cnt if c not in res[40]])
