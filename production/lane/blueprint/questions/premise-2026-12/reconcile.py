# Reconciles the two premise judges (item 10c). Agreed verdicts stand except where a rule below,
# checked at the blueprint, settles a class; disagreements settled one by one (SETTLE).
import csv,glob,collections
def load(d):
    r={}
    for f in sorted(glob.glob(d+'/P?-premise.csv')):
        for x in csv.DictReader(open(f)): r[x['id']]=x
    return r
A=load('judge-a'); B=load('judge-b')
pop={r['id']:r for r in csv.DictReader(open('POPULATION.csv'))}
NORM={'buy or sell property':'buy property','sell property':'buy property','sell a business':'buy property','open a business':'buy property',
'hire or sack':'end an arrangement','hire or sack a man':'end an arrangement','sack a man':'end an arrangement','dismiss a crewman':'end an arrangement',
'set prices':'set a price','write in a ledger':'keep books','deposit money':'pay into a bank','bank money':'pay into a bank',
'seat a person':'prop up a person','seat a body':'prop up a person','wave or signal':'signal by hand','signal':'signal by hand','signal by gesture':'signal by hand',
'wash oneself':'wash','wash clothes':'wash','hang up a thing':'wash',
'wear or take off a worn thing':'put on or take off a worn thing','take off a worn thing':'put on or take off a worn thing','put on a worn thing':'put on or take off a worn thing',
'snatch a held thing':'snatch','snatch a thing':'snatch','lead a held person':'march a held person','take a hostage':'march a held person','move a held person':'march a held person','march a person':'march a held person',
'drink':'eat or drink','eat':'eat or drink','work a labour shift':'work a casual shift','work a shift':'work a casual shift',
'plant a thing on a person':'plant on a person','forgive':'apologise or forgive','apologise':'apologise or forgive',
'push a trolley':'push a vehicle or trolley','push a vehicle':'push a vehicle or trolley','hitch a ride':'ride with another',
'shave':'change hair or face','grow facial hair':'change hair or face','change hair':'change hair or face','repaint a vehicle':'repaint a vehicle',
'listen at a door or wall':'listen at a wall','leave town':'leave the Hook for a span'}
# Class rules checked at the blueprint (each turns a candidate name into holds):
RULE_HOLDS={
 'buy property':'holds: a purchase or sale is an act with the owner asked in talk (BLUEPRINT-02 2.7, the three ways to hold premises; his decision 2)',
 'court':'holds: courting asks are suggested lines, an outing is an appointment made in talk and played as a call, presents are give-thing (BLUEPRINT-03 3.2.8; 2b.12)',
 'sleep':'holds: sleeping is a skip offered with waiting (BLUEPRINT-07 7.11); the book row wait now names it',
 'listen at a wall':'holds: standing still by a wall is walk and wait; what carries through it is the sound map (B.4, walls cut sound to a quarter)',
 'look through binoculars':'holds: a thing-act by the kinds table (1.6.8)','lift from a bag':'holds: lift (1.6.13) takes from a pocket or bag',
 'walk backwards':'holds: walk','plant a bug':'holds: put (a thing placed in a room)','fit a part to a vehicle':'holds: a thing-act by the kinds table (1.6.8)',
 'lead an animal':'holds: the premise is asking around (talk-ask)','compliment or flirt':'holds: small talk under 3.2.8',
 'repaint a vehicle':'holds: a respray is bought from Shaun Hewson (1.2.9) by talk and payment','pick a plant':None,
 'forge a paper':'holds: forgeries come only through a maker who remembers making them (G13, G21): Frank asks or pays a forger in talk (review should-fix)',
 'prop up a person':'holds: a hidden or posed body is designed in CS-16 follow-up of item 10b (N-BRE13), stage 2, by carry and put (review should-fix)',
 'plant on a person':'holds: lifting and planting small things is one verb (G13, decision 12; 1.6.13), the book row lift (review should-fix)',
 'keep books':'holds: a line written in a book Frank keeps is the enter row (BLUEPRINT-03, the line in the book; review must-fix 2)',
 'dig or bury':'holds: burial in diggable ground the map marks is designed as a body-disposal act (BLUEPRINT-01 CS-16 system pass line, BF09); the book row dispose names it'}
SETTLE={ # disagreements settled one by one: id -> (verdict, candidate, why)
 'N-BRE16':('candidate','signal by hand','flagging down a motorist needs a hand signal; the tunic is wearable (CS-33)'),
 'N-BRE40':('candidate','wash','bathing is not offered; washing blood with water exists (1.6.7), washing oneself or clothes is the candidate'),
 'N-BUS02':('holds','','hiring is an offer of a wage in talk (a wage is a debt with a weekly due, B.8)'),
 'N-BUS06':('holds','','hiring is an offer of a wage in talk (B.8)'),
 'N-BUS01':('candidate','end an arrangement','dismissal\'s consequences are designed (WI-P14) but no act ends a wage row: the input is missing'),
 'W-Q091':('candidate','end an arrangement','as N-BUS01'),'W-Q092':('candidate','end an arrangement','strike and rob hold; the sack needs the missing act'),'W-Q215':('candidate','end an arrangement','as N-BUS01'),
 'N-BUS14':('holds','','a thing-act by the kinds table (1.6.8)'),
 'N-DET06':('holds','','the barber changes the look for a week (1.6.10), paid by talk-offer'),
 'N-EXP25':('candidate','work a casual shift','no act takes paid casual work'),'N-EXP49':('candidate','work a casual shift','as N-EXP25'),
 'N-EXP42':('holds','','the premise is asking around (talk-ask)'),
 'N-GTA35':('holds','','respray bought (1.2.9), coat (1.6.10), barber (1.6.10)'),
 'N-ROL09':('holds','','no act is needed: Frank never has to eat; whether hunger exists is the design\'s answer, not a premise'),
 'N-ROM02':('candidate','knock at a door','calling a woman to her door needs the knock; taking flowers is take, giving them give-thing'),
 'N-ROM42':('candidate','knock at a door','calling at a home'),'N-SPE38':('candidate','knock at a door','calling at a home'),
 'N-SCH48':('candidate','apologise or forgive','no talk act forgives; promise and claim do not carry it'),
 'N-SPE21':('holds','','walk'),'N-SPE44':('candidate','leave the Hook for a span','the soft edge returns him after 30 game minutes (FIT-G3); staying away a month is not an act'),
 'W-Q050':('candidate','leave the Hook for a span','as N-SPE44'),'W-Q051':('holds','','the soft edge (FIT-G3)'),
 'N-STE17':('holds','','put'),'N-STE23':('candidate','prop up a person','carry exists; sitting a man upright on a bench does not'),
 'N-STE26':('candidate','put on or take off a worn thing','gloves on and off are not the coat verb'),
 'N-STE32':('holds','','follow, then lift (1.6.13)'),'N-STE47':('holds','','a thing-act by the kinds table'),
 'N-STR15':('candidate','ride with another','riding is with his own driver only (1.2.8)'),
 'N-STR50':('holds','','a claim (bluff) with the camera as a thing in hand; no recording needed'),
 'W-Q068':('holds','','small talk; courting by 3.2.8'),'WG-ST19':('holds','','follow; listening is standing by (sound map)'),
 'blind10-BQ08':('holds','','standing by a thin wall (walk, wait); the sound map carries it'),
 'blind10b1-BQ38':('holds','','recruit by offer; purchase by talk (2.7); attacks by strike or send'),
 'blind10b2-BQ20':('holds','','a purchase by talk (2.7)'),
 'N-BUS21':('holds','','a purchase by talk (2.7)'),'N-BUS22':('holds','','a purchase by talk (2.7)'),'N-BUS23':('holds','','a purchase by talk (2.7)'),'N-BUS49':('holds','','a sale by talk (2.7)'),
}
def nm(x): return NORM.get(x,x)
out=[]; log=collections.Counter()
for i,p in pop.items():
    a,b=A[i],B[i]
    va,vb=a['verdict'],b['verdict']; ca,cb=nm(a['candidate']),nm(b['candidate'])
    if i in SETTLE:
        v,c,why=SETTLE[i]; how='settled: '+why; log['settled one by one']+=1
    elif va==vb and (va!='candidate' or ca==cb):
        v,c,how=va,ca,'agreed'; log['agreed']+=1
    elif va==vb=='candidate':
        v,c,how=va,ca,'agreed candidate; names unified'; log['agreed, names unified']+=1
    else:
        raise SystemExit('unsettled '+i)
    if v=='candidate' and c in RULE_HOLDS and RULE_HOLDS[c]:
        how=RULE_HOLDS[c]+' (was candidate '+c+')'; v,c='holds',''; log['class rule to holds']+=1
    world=a['world_answer'] or b['world_answer'] if v=='out' else ''
    out.append(dict(id=i,verdict=v,candidate=c,verbs=a['verbs'] if va==v else b['verbs'],premise=a['premise'],world_answer=world,how=how,strict=p['strict'],lenient=p['lenient'],set=p['set'],question=p['question']))
w=csv.DictWriter(open('PREMISE-RECONCILED.csv','w'),fieldnames=list(out[0].keys())); w.writeheader(); [w.writerow(r) for r in sorted(out,key=lambda r:r['id'])]
print(dict(log)); print(collections.Counter(r['verdict'] for r in out))
print(collections.Counter(r['candidate'] for r in out if r['verdict']=='candidate').most_common())
print([ (r['id'],r['world_answer'][:90]) for r in out if r['verdict']=='out'])
