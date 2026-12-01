# Tally of the checked reader (item 10d): overall marks, ranks, verdicts, fit on the eight, aspect means.
import re,sys,os
sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..','..','reader-check'))
from agree import check
D=os.path.dirname(os.path.abspath(__file__))
lab={}
for line in open(D+'/LABELS.txt'):
    m=re.match(r'reader (\d+): (.*)',line)
    if m: lab[m.group(1)]=dict(x.split('=') for x in m.group(2).split(', '))
ranks={}; marks={}; verd={}; asp={}
for r,L in lab.items():
    t=open(f'{D}/reader-{r}/RESULT.md').read()
    rk=re.search(r'RANK:\s*([A-J ,]+)',t).group(1)
    order=[L[c.strip()] for c in rk.split(',') if c.strip()]
    ranks['reader'+r]=order
    for c,g in L.items():
        m=re.search(r'\*\*%s:\s*(\d+(?:\.\d)?)'%c,t) or re.search(r'(?m)^[#\s*-]*%s[\s*:,.)-]+\s*\(?(\d+(?:\.\d)?)'%c,t)
        marks.setdefault(g,{})[r]=float(m.group(1)) if m else None
        v=re.search(r'VERDICT %s:\s*(YES|NO)'%c,t); verd.setdefault(g,{})[r]=v.group(1) if v else None
    for a in range(1,16):
        m=re.search(r'SCORES A%d:\s*(.*)'%a,t)
        if not m: continue
        for c,s in re.findall(r'([A-J])=(\d+(?:\.\d+)?)',m.group(1)):
            asp.setdefault(L[c],{}).setdefault(a,[]).append(float(s))
print('Ranks:'); [print(' ',k,' '.join(v)) for k,v in ranks.items()]
print('Overall marks (mean):')
for g in sorted(marks,key=lambda g:-sum(x for x in marks[g].values() if x)/3):
    print('  %-7s %s mean %.2f  places %s  verdicts %s'%(g,marks[g],sum(x for x in marks[g].values() if x)/3,[ranks['reader'+r].index(g)+1 for r in lab],list(verd[g].values())))
print('Fit on the eight (LEDGER removed):')
eight={k:[g for g in v if g!='LEDGER'] for k,v in ranks.items()}
print('\n'.join(check('q10d',eight)))
print('Aspect means:')
for a in range(1,16):
    row={g:sum(asp[g][a])/len(asp[g][a]) for g in asp if a in asp[g]}
    best=max(v for k,v in row.items() if k!='LEDGER'); bg=[k for k,v in row.items() if k!='LEDGER' and v==best]
    print('  A%-2d LEDGER %.1f  best shipped %s %.1f'%(a,row['LEDGER'],'/'.join(bg),best))
print('Fifteen-aspect averages:',{g:round(sum(sum(v)/len(v) for v in asp[g].values())/15,1) for g in asp})
