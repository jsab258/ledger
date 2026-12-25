# Gives every part of the blueprint (572) and every row of the building list of 24 December (1,096) its place in PLAN.md, or a reason. Prints what has none.
import json,csv,re,collections,sys,os
H=os.path.dirname(os.path.abspath(__file__)); N=H+'/../thursday-2026-12-24/new-list/parts.csv'
P=[]
for f in sorted(os.listdir(H+'/read')):
    if f.startswith('rows-') and f.endswith('.csv'): P+=list(csv.DictReader(open(H+'/read/'+f,encoding='utf-8')))
# step -> ids; a trailing * takes everything that begins so. The first place that names an id wins, in the order written.
S={
'1':'''G01 G03 G04 G07 G08 G09 G12 G13 G23 G26 2.1.1 2.1.3 2.1.4 2.1.6 2.2.* WI-P09 RT2-03 2.3.* 2.4.1 2.4.2 2.4.3 2.4.4 2.5.1 2.5.2 2.5.3 2.5.5 GV-02 2.6.1 2.6.3 2.6.10 FIT-G5 2.14 2.14.1 2.12.4
 3.6.1 3.6.2 3.6.3 3.6.5 3.6.6 3.6.8 RT-14 6.1.* 6.2.1 6.2.2 6.2.3 6.2.5 6.7 7.8 7.13 RT-18 RT2-20 CLK-03 4.7 4.8 1.1.1 1.1.2 1.1.3 1.1.7 1.4.1 1.4.2 1.4.3 CS-12 1.4.5 1.4.6 1.4.7 5.2.6 5.4.* 5.12.* 5.3.2 5.3.3 5.5.1 5.5.2 5.5.3 5.5.4 5.5.7 5.6.2 5.6.3 5.8.3 5.9
 8.8 RT-15 8.10 8.11.* 8.12.* 9.3 9.5 9.6 9.13.* 9.9 7.2 GV-06 6.6 2.7.4 RT-16 1.6.14 9.7 9.12 9.14 9.10 9.11 9.7.1 9.7.2 G02''',
'2':'''1.2.3 5.5.5 1.3.1 1.3.2 1.3.3 1.3.4 1.3.5 1.3.6 1.3.7 1.3.8 1.3.9 1.3.11 1.3.12 CS-08 CS-13 CS-16 CS-17 CS-20 CS-24 CS-26 CS-27 CS-28 CS-29 CS-30 CS-31 CS-33 CS-34 CS-35 RT-09 RT-11 RT2-11 RT2-12 RT2-13 WI-P15 FIT-P17 FIT-P18 FIT-P04 1.2.10 1.1.4 1.1.5 1.1.6 1.1.8 1.4.4 1.4.8
 1.6.* WI-P05 WI-P12 G05 G11 G14 G17 G19 G25 2.5.4 RT2-10 2.6.2 WI-P08 RT2-16 2.16 RT2-05 WI-P02 2.18 WI-P11 3.6.4 FIT-F19 FIT-L01 RT-07 2.12.5 2.14.2 3.5.3 3.5.6 6.11.4 6.11.5 6.11.1 6.11.2 1.2.4 1.2.5 5.5.6 FIT-G4 GV-01 FIT-P52 2.12.3 4.3.8 2.19 5.1.5 2.1.5 1.5.3 1.5.4 FIT-G3 FIT-F03 FIT-F04 DP5-* 4.1.4 FIT-G1 3.2.6''',
'3':'''1.2.* DRV-REP GV-03 FIT-G2 FIT-F05 2.7.* RT-17 FIT-G8 FIT-F24 GD-07 2.8.* 2.9.* RT2-01 2.15.* RT2-06 3.4.* FIT-G7 FIT-F20 3.5.1 3.5.2 3.5.7 3.5.8 RT2-19 G20 6.2.4 6.2.6 6.2.7 6.2.8 6.3 6.9 6.10 7.1 7.3 7.9 7.11 7.12 GD-02 FIT-F32 CLK-* 5.5.5 5.7.1 FIT-P09 2.1.2 FIT-G9 FIT-G10 4.5.1 4.1.1 4.3.1 4.3.2 3.7 FIT-G6 3.2.2 6.11.3 7.18-FF 3.1.7 GD-01 G22 2.4.5 3.2.7 6.5 4.6.1 GD-08 RT-03 3.2.1 3.1.1 RT-02 3.2.5 4.2.1 4.3.3''',
'4':'''1.5.1 1.5.2 RT2-22 WI-P10 2.6.* LH-* WI-P03 WI-P07 WI-P04 RT-13 RT2-02 G15 G16 CS-19 4.3.7''',
'5':'''1.7.* RT-08 2.10.* 2.11.* WI-P01 WI-P06 WI-P13 WI-P14 RT-05 RT-06 2.13 RT-12 RT2-07 RT2-08 RT2-09 RT2-14 RT2-17 RT2-18 2.17 2.17.* 2.12.1 2.12.2 G10 G18 1.3.10 CS-21 CS-22 CS-32 CS-36 CS-37 CS-38 CS-39 CS-40 CS-41 CS-42 CS-43 CS-44 CS-45 CS-46 RT-10 6.11.6 3.5.4 3.5.5 4.4 4.3.5''',
'6':'''4.* GV-04 FIT-P34 FIT-P45 3.2.* 3.3 5.6.1 5.7.* 7.14 7.16 G06 G21 7.7 5.8.1''',
'7':'''3.1.6 5.8.2 3.1.2 3.1.3 3.1.4 3.1.5 RT-01 RT2-04 RT2-15 7.4 RT-04 FIT-F13 FIT-F15 FIT-F16 RT-19 7.17 G27''',
'8':'''7.* GD-03 GD-04 GD-05 RT2-21 G24 G28 G29 G30 G31 G32 AX-* 8.2.1 8.3.1 8.4.1 8.6.1 8.7 8.9 6.4 6.8 CS-25 3.6.7 9.8 10.3 GV-05''',
'9':'''5.1.* 5.2.* 5.3.* 5.10 5.11.* 8.1.* 8.5 9.1 9.1.* 9.2 9.4 10.* GD-06''',
}
OUT={'OUT-*':'left out on purpose, by his rulings; a check that it stays out runs from step 1'}
WHY9={'5':'pictures of people, clothes, houses at final quality: Unreal; the prototype keeps them readable','8':'the player\'s PC in Unreal','9':'clothes tool and art pipeline: feeds Unreal','1':'release','G':'after release'}
def step(i):
    for p,w in OUT.items():
        if re.fullmatch(re.escape(p).replace(r'\*','.*'),i): return 'out',w
    best=None
    for s,t in S.items():
        for p in t.split():
            if p==i: return s,''
            if p.endswith('*') and i.startswith(p[:-1]) and (best is None or len(p)>best[1]): best=(s,len(p))
    return (best[0],'') if best else (None,'')
def way(x): # how it is made and judged
    j=x['judge']; e='exact' in j or 'count' in j; o=any(k in j for k in('senses','hands','read'))
    return 'rule' if e and not o else 'eye' if o and not e else 'both'
B={x['id']:x for x in P}; R=[]; miss=[]
for x in P:
    s,w=step(x['id']); 
    if s is None: miss.append(x['id'])
    R.append(dict(list='blueprint',id=x['id'],what=x['title'],step=s or '?',made=way(x) if s not in('out','9') else '',reason=w or (WHY9.get(x['id'][0],'') if s=='9' else '')))
# the building list: parts take their own place; its other rows follow the place of the parts they need, else its old piece
OLD={'1':'1','2':'3','3':'5','4':'7','5':'8','6':'9','out':'out'}
K={'S38':'1','S39':'1','S40':'1','S37':'1','S10':'1','S11':'4','S20':'2','S19':'2','S13':'1','S16':'2','S17':'2','S15':'2','S18':'2','S12':'2','S14':'2','S01':'3','S02':'3','S04':'3','S05':'3','S03':'3','S06':'1','S07':'3','S08':'2','S21':'3','S41':'3','S23':'3','S09':'1','S25':'5','S27':'5','S28':'5','S26':'5','S24':'4','S22':'6','S29':'5','S30':'5','S31':'7','S32':'7','S33':'7','S34':'7','S35':'7','S36':'7',
'SM-01':'2','SM-02':'1','SM-03':'1','SM-04':'1','SM-05':'1','SM-06':'2','SM-07':'1','SM-08':'2','SM-09':'5','SM-10':'1','N01':'3','N02':'8','N03':'3','N04':'2','N05':'3','N06':'2','N07':'2','N08':'2','N09':'5','N10':'2','N11':'4','N12':'1','N13':'6','N14':'1','N15':'8','N16':'3','N17':'7','N18':'5','N19':'6','N20':'2',
'D01':'2','D02':'5','D03':'5','D04':'2','D05':'5','D06':'2','D07':'2','D08':'5','D09':'6','D10':'6','D11':'out','D12':'2','D13':'2','D14':'4','D15':'4','D16':'5','D17':'3','D18':'3','D19':'6','D20':'7','D21':'3','D22':'4','D23':'7','D24':'4','D25':'2','D26':'8','D27':'3','D28':'8','D29':'5','D30':'5','D31':'7','D32':'6','D33':'8','D34':'5','D35':'8','D36':'7','D37':'2','D38':'8',
'GV1':'1','GV2':'6','GV3':'2','GV4':'3','GV5':'6','GV6':'2','GV7':'2','GV8':'2','GV9':'5','R16':'2','R19':'5','R09':'3','R10':'3','R11':'2','C13':'8','CS-OUT':'out','CS-23':'5','CS-11':'5','CS-HO':'2',
'INV-01':'6','INV-02':'3','INV-03':'6','INV-04':'6','INV-05':'5','INV-06':'3','INV-07':'6','INV-08':'6','INV-09':'2','INV-10':'6','INV-11':'2','INV-12':'3','INV-13':'3','INV-14':'6','INV-15':'6','INV-16':'6','INV-17':'6','INV-18':'3','INV-19':'1','INV-20':'6','INV-21':'3','INV-22':'6','INV-23':'6','INV-24':'6','INV-25':'1','INV-26':'6','INV-27':'9','INV-28':'6','INV-29':'1','INV-30':'1','INV-31':'6','INV-32':'1','INV-33':'1'}
# the 95 rows of work that no blueprint part names, placed by hand (25 December, after two critics); R = replaced by the way itself
# data files, combat papers: where their rows are first needed
DF={'data/lines/own-*.json':'2','data/crowd.json':'2','data/lines/shared-street.json':'2','data/lines/directions.json':'3','data/rooms.json':'2','data/places.json':'1','data/fares.json':'3','data/police.json':'4','data/lines/frank.json':'1','data/paper-map.svg':'3','data/ledger-texts.json':'1','data/ui-text.json':'3','data/sounds.json':'1','data/light-weather.json':'1','data/vehicles.json':'2','combat/COMBAT-SYSTEM.md':'1','combat/SIM/combat_sim.py':'1','data/lines/story.json':'3','data/jobs/':'3','data/letters-and-print.json':'3','data/happenings.json':'3','data/side-stories/':'6','data/jobs/, second group':'5','economy/economy_run.py':'3','economy/ECONOMY-DESIGN-2026-11-26.md':'3','economy/PRICES-WAGES-1990.md':'3','data/timetables.json':'1','data/map-topdown.svg':'1','data/cast.json':'1'}
# begun in an earlier step than the one that finishes them
BEGUN={'1.3.1':'1','1.3.2':'1','1.3.9':'1','RT2-13':'1','1.6.4':'1','1.6.1':'1','G14':'1','2.8.1':'1','1.3.8':'1','5.2.1':'1','5.2.3':'1','5.2.4':'1','5.2.5':'1','5.2.8':'1','5.2.9':'2','5.1.1':'1','5.1.2':'1','4.1.2':'1','5.6.1':'1','4.3.4':'2','4.3.3':'3','3.3':'6','G04':'1','G10':'2','2.10.3':'2','2.11.2':'3','1.5.1':'2'}
X={}; left=[]
for s,ids in {'1':'X1.1a X1.2a X1.2b X1.3a X1.3c X1.4d X1.7a X2.1a X2.3d X2.3e X2.14c X4.1d',
 '2':'X1.4a X1.4b X1.4c X2.1c X2.1d X2.4b X2.5a X2.5b X2.5c X2.6b X2.11b X2.11c X2.18a X2.19a X3.2a X3.2b X3.4a',
 '3':'X2.3f X2.12b X2.18c X2.20a X2.20b X4.1a X4.1b X4.1c X4.2a X4.3a X4.4a X4.4b X4.4c X4.5a X4.5b X4.5c X4.6a X4.6b X4.9a X4.9b X4.9c',
 '4':'X2.10a','5':'X3.11b X5.4a X5.4b X5.5c',
 '6':'X1.5a X2.15b X2.16a X2.17a X2.21b X4.7b X5.5a X5.19b X5.22b',
 '7':'X5.1a X5.1b X5.1c X5.5d X5.6a X5.7a X5.7b X5.7c X5.9a X5.11a X5.12a X5.12b X5.13a X5.14a X5.14b X5.15a X5.16a X5.17a X5.18a X5.18b X5.18c X5.19c X5.20a X5.21b',
 '8':'X2.19b X5.17b X5.21a','9':'X1.6a X6.1a','out':'X2.2a X2.2c'}.items():
    for i in ids.split(): X[i]=s
for x in csv.DictReader(open(N,encoding='utf-8')):
    i=x['id']; w=''; base=i.split('+')[0]
    if i in B: s=step(i)[0]
    elif i in K: s=K[i]
    elif i in DF: s=DF[i]
    elif i in X:
        s=X[i]
        if s=='out': w='replaced: nothing is joined to the evening as a system (PLAN 3); its rules are freed instead'
    elif base in B: s=step(base)[0]
    elif x['kind'] in('law','candidate rule','tech plan item','data file'): s='1'
    elif x['kind']=='combat part': s='2'
    elif i[:1] in'YZ' and x['kind']=='work no part names': s={'1':'1','2':'3','3':'5','4':'7','5':'8','6':'9'}.get(x['piece']); w='trying it and mending: part of every step'
    else: s=OLD.get(x['piece']); left.append((i,x['kind'],s))
    if s=='out': w=w or x['out_reason'] or OUT['OUT-*']
    if s is None: miss.append(i)
    R.append(dict(list='building list',id=i,what=x['what'][:110],step=s or '?',made='',reason=w))
ITEM={m['id']:m['item'] for m in csv.DictReader(open(H+'/read/item-map.csv',encoding='utf-8'))}; IT={i['item']:i for i in csv.DictReader(open(H+'/ITEMS.csv',encoding='utf-8'))}
for r in R: # a part goes where the piece of work goes that makes it (sorted by a fresh session on 25 December, doubtful ones by hand); a row of the building list that is a part, or adds to one, follows it
    k=ITEM.get(r['id']) or ITEM.get(r['id'].split('+')[0]); r['item']=''
    if k and r['step'] not in('out','9'):
        r['item']=k; r['step']='1' if k=='stands' else k.split('.')[0]
        if k=='out': r['reason']='a list of what is left out, or replaced since'
ROW={m['id']:m for m in csv.DictReader(open(H+'/read/item-map-rows.csv',encoding='utf-8'))}
for r in R:
    m=ROW.get(r['id'])
    if m and not r['item'] and r['step'] not in('out','9'):
        if m['item'] in('LAW','STANDS','WHY'): r['reason']=r['reason'] or m['note']
        else: r['item']=m['item']; r['step']=m['item'].split('.')[0]
for r in R:
    if r['step']=='9' and not r['reason']: r['reason']="Unreal's own or feeds it (see the part of the same name)"
for r in R: r['begun']=BEGUN.get(r['id'].split('+')[0],'')
# LANE: which line of the step's work makes it; PRICE: points that line has in that step (PLAN 9). A row in a line without points stops the program.
LN=[('mending',r'^[YZ]\d'),('the whole',r'^(X2\.19b|7\.(?!8)|GD-|CLK|RT-04$|RT-18$|FIT-F1[356]|FIT-F32|RT2-2[01]$|G24$|G27$|G28$|G29$|G3|TP-07|INV-33|X5\.1[78]|X5\.2|C13)'),
 ('contests',r'^(1\.[2-7]|6\.11\.6|CS-|DRV|GV-0[123]|FIT-G[234]$|FIT-F0|FIT-P(04|17|18)|DP5|RT-(09|10|11)$|RT2-(11|12|13|14|22)$|WI-P(05|10|12|15)$|combat|X1\.4|X2\.[156][a-z]|GV3|GV8|GV6|S1[1-9]|S20|N0[47])'),
 ('bodies',r'^(1\.1|5\.[128]|X1\.5|GV-06|GV2$|X1\.3)'),('talk and sound',r'^(5\.[567]|FIT-P09|3\.6|FIT-F19|FIT-L|RT-1[45]$|6\.7|8\.[68]|9\.8|X1\.2|ai-|SM-10|R20)'),
 ('places and things',r'^(4\.|5\.(3|4|9|10|11|12\.[1-689])|5\.11|FIT-G1$|FIT-P(34|45|52)|GV-04|GV[15]$|G21|data/(map|rooms|places)|X2\.1[5-9]|X2\.2|X4|X5\.5|D19|D14|INV-2[2-6]|G13$|G14$)'),
 ('people and words',r'^(3\.|S3[1-6]|FIT-G[67]$|FIT-F20|RT-0[123]$|RT-19|RT2-(04|15)$|G22|G25|G06|data/(lines|fares|people|crowd|content)|S0|X3|X5\.(1|6|7|9|1[1-6])|N\d|D\d|INV)'),
 ('screens and comfort',r'^(6\.|7\.8|8\.|AX|GV-05|5\.12\.7|10\.|TP-|X1\.7|S3[789]|S40)')]
def lane(i,w):
    for n,r in LN:
        if re.match(r,i): return n
    return 'rules'
for r in R:
    r['line']=lane(r['id'],r['what']) if r['step'] not in('out','9','?') else ''
BAR={x['id']:x for x in P}
PROOF1={m['id']:m['proof'] for m in csv.DictReader(open(H+'/read/proof-step1.csv',encoding='utf-8'))} if os.path.exists(H+'/read/proof-step1.csv') else {} # rewritten as "fails when ..." or "he sees ...", step by step before each step begins
class _P(dict):
    def get(self,k,d=''): return '7.7'
PIC=_P()
for r in R: # proof: what can fail, or the moment in which a player meets it, from the blueprint's own bar; seen: the build in which a stranger met it. No step closes with an empty cell.
    x=BAR.get(r['id']); r['proof']='' if not x or r['step'] in('9','out') else ({'rule':'check','eye':'moment','both':'check and moment'}[way(x)]+': '+(x['bar'] if x['bar'].strip().lower() not in('','none','-') else x['does'])[:140]); r['seen']=''; r['picture']=PIC.get(r['id'],'') if r['item']=='7.1' else ''
for r in R:
    if r['id'] in PROOF1 and r['step']=='1': r['proof']=PROOF1[r['id']]
    if r['item']=='7.1' and r['id'].startswith('X5') and r['id'] not in('X5.12b','X5.18a','X5.18c'): r['picture']='7.2'
PICT={'1.0':'1.1f','1.0b':'','1.1a':'1.1f','1.1b':'1.1f','1.1c':'1.1f','1.2c':'1.2e','1.2f':'1.2b','1.3a':'1.3d','1.3c':'1.3d','2.10':'2.1b','3.2':'3.19','3.12':'3.8','3.13':'1.1h','3.14':'3.19','3.15':'3.6','4.1':'4.5','4.7':'4.2','5.1':'5.11','5.1b':'5.11','5.9':'5.11','5.8':'5.2','6.10':'6.8','7.5':'7.2','8.2':'8.1','1.0':'1.1f','8.3':'8.1','stands':'the night'}
OWED={m['id']:m['owed'] for m in csv.DictReader(open(H+'/read/proof-step1.csv',encoding='utf-8'))}
nopic=[]
for r in R: # what must be seen has a piece that makes the picture; a full line that needs a later piece names it
    r['owed']=OWED.get(r['id'],'') if r['step']=='1' else ''
    if r['list']!='blueprint' or r['step'] in('9','out') or r['picture'] or not(IT.get(r['item'],{}).get('judge')=='hand and eye' or r['made'] in('both','eye') or re.match('he (sees|hears)',r['proof'],re.I)): continue # must show
    if IT.get(r['item'],{}).get('judge')=='hand and eye': r['picture']='same'
    else:
        r['picture']=PICT.get(r['item'],'')
        if not r['picture']: nopic.append((r['id'],r['item']))
SEEN={'1.7.3':'1.1h','2.15.3':'3.19','RT2-09':'5.11','2.6.9':'4.2','2.17.3':'5.11','data/jobs/, second group':'6.4'}
for r in R: # a bare source is no proof: it moves to "bar", and the proof of steps 2 to 8 is empty until the first job of the step writes it
    r['picture']=SEEN.get(r['id'],r['picture']); r['bar']=''
    if r['proof'] and not re.match('(fails when|he sees|he hears)',r['proof'],re.I): r['bar'],r['proof']=r['proof'].split(': ',1)[-1],''
w=csv.DictWriter(open(H+'/COVERAGE.csv','w',encoding='utf-8',newline=''),['list','id','what','step','item','line','begun','made','bar','proof','owed','seen','picture','reason']); w.writeheader(); w.writerows(R)
print('blueprint parts',len(P),'; building list rows',len(R)-len(P),'; without a place:',miss)
for l in('blueprint','building list'): print(l,dict(sorted(collections.Counter(r['step'] for r in R if r['list']==l).items())))
c=collections.defaultdict(collections.Counter)
for r in R:
    if r['list']=='blueprint': c[r['step']][r['made']]+=1
for s in sorted(c): print('  step',s,dict(c[s]))
if '-v' in sys.argv:
    for s in sorted(c): print('\n## '+s+': '+'; '.join(r['id']+' '+r['what'][:28] for r in R if r['list']=='blueprint' and r['step']==s))
print('placed only by the old plan:',left)

Q=collections.defaultdict(collections.Counter)
for r in R:
    if r['line']: Q[r['step']][r['line']]+=1
N=collections.Counter(r['item'] for r in R if r['list']=='blueprint' and r['item'])
print('\npieces of work, points / parts of the blueprint:'); pts=collections.defaultdict(float)
for k,i in IT.items(): pts[k.split('.')[0]]+=float(i['points'])
for st in '12345678': print(st,f'{pts[st]:.0f} points:',' '.join(f"{k}:{i['points']}/{N[k]}" for k,i in IT.items() if k.split('.')[0]==st))
print('all',sum(pts.values()),'; stands',N['stands'],'; parts whose piece has no points:',[r['id'] for r in R if r['item'] and r['item'] not in('stands','out') and not float(IT[r['item']]['points'])])
print('blueprint parts without a piece:',[r['id'] for r in R if r['list']=='blueprint' and not r['item'] and r['step'] not in('9','out')])

print('rows of the building list with neither piece nor reason:',[r['id'] for r in R if not r['item'] and not r['reason'] and r['step'] not in('9','out')])

bare=[r['id'] for r in R if r['list']=='blueprint' and r['step']=='1' and not re.match(r'(fails when|he sees|he hears)',r['proof'],re.I)]
print('step 1: parts whose proof is not yet a sentence that can fail:',len(bare),bare[:12])

print('must be seen and has no piece for the picture:',nopic)

print('proofs still to be written, by step:',dict(sorted(collections.Counter(r['step'] for r in R if r['list']=='blueprint' and r['step'] not in('9','out') and not r['proof']).items())))
