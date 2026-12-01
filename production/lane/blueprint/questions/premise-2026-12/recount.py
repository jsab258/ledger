import csv,collections
rec={r['id']:r for r in csv.DictReader(open('premise-2026-12/PREMISE-RECONCILED.csv'))}
# premise for the 81 outside the first pass, judged by this session (most already out by his ruling)
EXTRA={'B-45':'holds','B5-A2-09':'holds','N-ACC41':'holds','N-ACC43':'holds','N-ACC46':'holds','N-ROL02':'holds','N-ROL45':'candidate','N-STR20':'out'}
allv=list(csv.DictReader(open('premise-2026-12/ALL-VERDICTS.csv')))
def prem(i):
    if i in rec: return rec[i]['verdict']
    return EXTRA.get(i,'n/a (already out)')
L=[]
for setname in ['main']:
    rows=[r for r in allv if r['set']==setname]
    for mode in ['strict','lenient']:
        for drop in [False,True,'cand']:
            rr=[r for r in rows if not ((drop is True and prem(r['id'])=='out') or (drop=='cand' and prem(r['id']) in ('out','candidate')))]
            c=collections.Counter(r[mode].replace('out by his ruling','out') for r in rr)
            n=sum(v for k,v in c.items() if k!='out')
            L.append(f"| {mode} | { {False:'all',True:'without premise-out','cand':'without premise-out and candidate'}[drop] } | {len(rr)} | {c['well']} ({100*c['well']/n:.1f}%) | {c['partly']} ({100*c['partly']/n:.1f}%) | {c['missing']+c['contradictory']} ({100*(c['missing']+c['contradictory'])/n:.1f}%) | {c['out']} |")
print('| Reading | Questions | Counted | Well | Partly | Missing or contradictory | Out by his ruling (not counted) |'); print('|---|---|---|---|---|---|---|')
print('\n'.join(L))
# blind sets: miss = a build-level shortfall ('rule now') in either judge (strict) or both short and one rule now (lenient)
def blindrates(qf,ja,jb,tag):
    a={r['id']:r for r in csv.DictReader(open(ja))}; b={r['id']:r for r in csv.DictReader(open(jb))}
    ids=list(a)
    out=[]
    for drop in [False,True]:
        use=[i for i in ids if not (drop and prem(tag+'-'+i)=='out')]
        s=sum(1 for i in use if (a[i]['verdict']!='well' and a[i].get('owner','')=='rule now') or (b[i]['verdict']!='well' and b[i].get('owner','')=='rule now'))
        l=sum(1 for i in use if a[i]['verdict'] not in ('well','out') and b[i]['verdict'] not in ('well','out') and 'rule now' in (a[i].get('owner',''),b[i].get('owner','')))
        out.append((len(use),s,l))
    return out
print()
for tag,qf,ja,jb in [('blind10','measure-2026-12/step2/BLIND-QUESTIONS.csv','measure-2026-12/step2/blind-judge-a.csv','measure-2026-12/step2/blind-judge-b.csv'),('blind10b1','measure-followup-2026-12/remeasure-1/BLIND-QUESTIONS.csv','measure-followup-2026-12/remeasure-1/J1-answers.csv','measure-followup-2026-12/remeasure-1/J2-answers.csv'),('blind10b2','measure-followup-2026-12/remeasure-2/BLIND-QUESTIONS.csv','measure-followup-2026-12/remeasure-2/J3-answers.csv','measure-followup-2026-12/remeasure-2/J4-answers.csv')]:
    (n0,s0,l0),(n1,s1,l1)=blindrates(qf,ja,jb,tag)
    print(f"| {tag} | {s0}/{n0} = {100*s0/n0:.1f}% | {l0}/{n0} = {100*l0/n0:.1f}% | {s1}/{n1} = {100*s1/n1:.1f}% | {l1}/{n1} = {100*l1/n1:.1f}% |")
outs=[i for i in rec if rec[i]['verdict']=='out']+[k for k,v in EXTRA.items() if v=='out']
print('premise out',len(outs),outs)
