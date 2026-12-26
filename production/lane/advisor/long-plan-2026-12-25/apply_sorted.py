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
# 26 December: lines held against step 1's hours, people and movements; lines for the later rows; Kiln is a piece of step 1 and not only Unreal's
FIT={(x['list'],x['id']):x for x in csv.DictReader(open(H+'/read/fit-step1.csv',encoding='utf-8'))}
LATE={x['id']:x['line'] for x in csv.DictReader(open(H+'/read/lines-later-rows.csv',encoding='utf-8'))}
KILN={'9.1':"He sees Frank's jacket hang, pull and swing as he walks, and nobody can say it was made by a machine from behind.",'9.1.1':"Fails when a garment needs a hand's click between its pattern and the folds of a walking man.",'9.1.2':"Fails when a garment that passed Kiln's own checks shows a crossing or a nick in the game.",'9.1.3':'Fails when a garment comes without its lighter versions or costs the picture more than the one it replaces.','9.1.4':'Fails when cloth breaks with arms up, in a stride, sitting or striking.','9.1.7':'Fails when a sleeve is draped on a bent arm.','X1.6a':"He sees the constable's tunic lie on him like cloth, not like a shell, while he walks and writes."}
for r in R:
    f=FIT.get((r['list'],r['id']))
    if f: r['proof'],r['owed']=f['line'],f['owed']
    if r['id'] in LATE and r['list']=='building list' and not r['proof'] and not r['bar'] and not r['reason']: r['proof']=LATE[r['id']]
    if r['id'] in KILN: r.update(step='1',item='1.2g',line='bodies',proof=KILN[r['id']],reason='',picture='same',owed='2.5d' if r['id'] in('9.1','X1.6a') else '')
    if r['id']=='4.7': r['proof'],r['owed']='He sees dusk fall as lamps and windows come on by themselves, and on Friday the shadows move between noon and four.','6.1'
for r in R: # 26 December, critics Q1 and Q2: firsts have pieces of their own; three rows that must be seen name their picture
    if r['item']=='7.2' and 'ending' in r['what'].lower(): r['item']='7.8'
    if r['item'] in('5.3','5.4') and r['line']=='contests': r['begun']='5.0'
    if r['id'] in('1.6.6','D08','D29'): r['picture']={'1.6.6':'3.19','D08':'5.6','D29':'5.11'}[r['id']]
MOVE={'4.3.6':'6.2','4.2.2':'6.1','4.3.8':'3.7'}; PICTURE={'6.11.4':'2.2a','6.11.5':'2.3a'} # critics R1 and R2
MOVE.update({'RT-02':'7.2'}); BEG={'4.3.3':'1.3f','INV-24':'1.3f'}
for r in R:
    if r['id'] in BEG: r['begun']=BEG[r['id']]
    if r['id']=='data/rooms.json': r['reason']='exists; comes before a player with 1.3f and 2.3e'
    if r['id'] in MOVE: r['item']=MOVE[r['id']]; r['step']=r['item'][0]
    if r['id'] in PICTURE: r['picture']=PICTURE[r['id']]
    if r['id']=='data/tune.json': r['owed']='5.4'
RULE={x['id']:x['first_piece'] for x in csv.DictReader(open(H+'/read/rules-for-a-kind.csv',encoding='utf-8'))} # rules for a whole kind: in the order of the first piece of that kind (critic V2, a fresh session, 26 December)
for r in R:
    if r['id'] in RULE and r['step'] not in('9','out'): r['begun']=RULE[r['id']]
w=csv.DictWriter(open(H+'/COVERAGE.csv','w',encoding='utf-8',newline=''),F); w.writeheader(); w.writerows(R); print(n)
