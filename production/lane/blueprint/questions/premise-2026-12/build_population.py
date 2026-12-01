# The premise pass population (item 10c): every question judged answered well or partly, newest verdict winning.
import csv, glob, json
text={}; src={}
for f in ['QUESTIONS.csv','QUESTIONS-WHOLEGAME.csv']:
    for r in csv.DictReader(open(f)):
        text[r['id']]=r['question']; src[r['id']]=f
for f in sorted(glob.glob('measure-2026-12/step1/B*-questions.csv')):
    for r in csv.DictReader(open(f)):
        text.setdefault(r['id'],r['question']); src.setdefault(r['id'],f)
rows={}
orig={}
for f in ['QUESTIONS.csv','QUESTIONS-WHOLEGAME.csv']:
    for r in csv.DictReader(open(f)):
        v={'answered well':'well'}.get(r['verdict'],r['verdict']); orig[r['id']]=(v,v)
for r in csv.DictReader(open('measure-2026-12/step1/RECONCILED.csv')):
    orig[r['id']]=(r['strict'],r['lenient'])
for i,(s,l) in orig.items():
    rows[i]=dict(id=i,question=text.get(i,''),strict=s,lenient=l,set='main',source=src.get(i,'RECONCILED'))
# blind sets: verdicts of the two judges; strict = worse, lenient = better
order={'well':0,'partly':1,'missing':2,'contradictory':3,'out':4}
def blind(qf,ja,jb,tag):
    qt={r['id']:r['question'] for r in csv.DictReader(open(qf))}
    a={r['id']:r['verdict'] for r in csv.DictReader(open(ja))}
    b={r['id']:r['verdict'] for r in csv.DictReader(open(jb))}
    for i in qt:
        vs=sorted([a.get(i,'missing'),b.get(i,'missing')],key=lambda x:order.get(x,9))
        rows[tag+'-'+i]=dict(id=tag+'-'+i,question=qt[i],strict=vs[1],lenient=vs[0],set=tag,source=qf)
blind('measure-2026-12/step2/BLIND-QUESTIONS.csv','measure-2026-12/step2/blind-judge-a.csv','measure-2026-12/step2/blind-judge-b.csv','blind10')
blind('measure-followup-2026-12/remeasure-1/BLIND-QUESTIONS.csv','measure-followup-2026-12/remeasure-1/J1-answers.csv','measure-followup-2026-12/remeasure-1/J2-answers.csv','blind10b1')
blind('measure-followup-2026-12/remeasure-2/BLIND-QUESTIONS.csv','measure-followup-2026-12/remeasure-2/J3-answers.csv','measure-followup-2026-12/remeasure-2/J4-answers.csv','blind10b2')
pop=[r for r in rows.values() if r['lenient'] in ('well','partly')]
missing_text=[r['id'] for r in pop if not r['question']]
w=csv.DictWriter(open('premise-2026-12/POPULATION.csv','w'),fieldnames=['id','question','strict','lenient','set','source'])
w.writeheader(); [w.writerow(r) for r in sorted(pop,key=lambda r:r['id'])]
allw=csv.DictWriter(open('premise-2026-12/ALL-VERDICTS.csv','w'),fieldnames=['id','question','strict','lenient','set','source'])
allw.writeheader(); [allw.writerow(r) for r in sorted(rows.values(),key=lambda r:r['id'])]
import collections
print('all',len(rows),'in scope',len(pop),'no text',len(missing_text),missing_text[:5])
print(collections.Counter(r['set'] for r in pop))
