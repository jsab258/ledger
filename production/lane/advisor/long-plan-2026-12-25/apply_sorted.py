"""25 December, 21:50: lays the fresh session's sorting (read/sorted-*.csv) over COVERAGE.csv. Run after coverage.py."""
import csv, os
H=os.path.dirname(os.path.abspath(__file__)); R=list(csv.DictReader(open(H+'/COVERAGE.csv',encoding='utf-8'))); F=list(R[0])
I={x['item'] for x in csv.DictReader(open(H+'/ITEMS.csv',encoding='utf-8'))}
A={x['id']:x for x in csv.DictReader(open(H+'/read/sorted-156-parts.csv',encoding='utf-8'))}
B={x['id']:x for x in csv.DictReader(open(H+'/read/sorted-43-rows.csv',encoding='utf-8'))}
OWN={'FIT-L01':'2.5b','CS-24':'6.6'}  # own lines belong to every full part; lessons at the boxing club to the pastimes
L={x['id']:x['line'] for x in csv.DictReader(open(H+'/read/lines-47-rows.csv',encoding='utf-8'))}
n=[0,0,0]
for r in R:
    if r['list']=='building list' and r['step']=='1' and r['id'] in L and not r['proof']: r['proof']=L[r['id']]
    if r['list']=='blueprint' and r['id'] in A:
        a=A[r['id']]; it=OWN.get(r['id'],a['item'])
        if a['picture']=='yes': assert it in I,(r['id'],it); r['picture']='same' if it==r['item'] else it; n[0]+=1
        else: r['picture']='none needed: '+a['reason']; n[1]+=1
    elif r['reason']=='exists and is used' and r['id'] in B:
        b=B[r['id']]
        if b['kind']=='thing': assert b['item'] in I,(r['id'],b['item'])
        r['reason']='exists; a tool or a paper, nothing for a player' if b['kind']=='tool' else 'exists; comes before a player with '+b['item']; n[2]+=1
w=csv.DictWriter(open(H+'/COVERAGE.csv','w',encoding='utf-8',newline=''),F); w.writeheader(); w.writerows(R); print(n)
