import csv,collections
q=collections.defaultdict(list)
for r in csv.DictReader(open('questions/premise-2026-12/PREMISE-RECONCILED.csv')):
    if r['verdict']=='candidate': q[r['candidate']].append(r['id'])
# name: (general form, anim family, props, rules touched, band, styles, extra unlocks, stage, why stage)
C={
'knock at a door':("knock at any door (a home, an office, a back door) to bring the occupant to it","one-body knock at a door (the use set's reach, a sound)","none","G14 (the door answers by occupant's routine and temper, 2.2.6 warnings kept), B.4 opening states","cheap",["talker","clean firm","patient"],"stage 1 lines stand Frank at Julie's, Rita's and Sylvia's doors (writing stage 1); courting calls (3.2.8); witnesses at home (1.4.5)",1,"stage 1's own lines put Frank at doors; cheap; general"),
'put on or take off a worn thing':("put on or take off any worn thing he holds, anywhere (gloves, a mask, a cap, shoes, a scarf, the coat); a worn thing can come off in a chase or a fight and lie where it fell","the coat's on-and-off family widened (one family, garment swapped)","worn kinds in the kinds table (size class worn)","1.6.10, 1.4.4 give-aways, G13 (a dropped worn thing points to its owner), B.1","expensive",["ghost","schemer","brute"],"his own example (the cap over the bridge); gloves and fingerprints (CS-16)",2,"stage 1 keeps the coat verb (SM-01); the general form needs CLO layers in Unreal"),
'leave the Hook for a span':("go out of the Hook for days (by the ferry, a train, the soft edge) and come back, the town running on","none (the soft edge's out-and-back, longer)","none","FIT-G3, 7.11, R12 conditions (away), the story engine's absent lines","none",["patient","clean firm"],"bail (W-Q050); the close's walk-out",3,"the absent lines and away condition belong to stage 3's span; FIT-G3 covers stage 1 and 2"),
'eat or drink':("eat or drink a thing he buys or is given (tea, a meal, fish and chips) where he sits","the sit set with a cup or plate prop","cup, plate, wrapped chips","none beyond buy and sit; no hunger (depth follows play: it is colour and an alibi-maker)","cheap",["patient","talker"],"detail 48 (tea 30p); a man sitting with tea belongs (1.1.7)",2,"colour only; stage 1's sit and smoke already make Frank belong"),
'end an arrangement':("end an arrangement he holds (sack a man, end a lease, call off a deal or a protection)","talk only","none","B.8 (an obligation closed by a stated act), WI-P14 (a dismissed man's grudge), RT-14 (an eleventh act or a refuse on the row)","none",["clean firm","brute"],"crew and the firm (2.9)",2,"crew from Act II; Ron and Sheila cannot be dismissed in Act I (WI-P14)"),
'apologise or forgive':("say sorry for a deed, or forgive one (an amends in words, a grudge let go)","talk set","none","B.3 rule 5 (amends), G07, RT-14 (one more act; the 300-line labelled set re-labelled)","none",["talker","clean firm"],"amends after the first fight; WG-PT23",2,"changes RT-14's act set and its labelled bar; stage 2 with the amends depth"),
'forge a paper':("forge a paper (a signature, a licence disc, a document)","the write family","pen, paper, a blank form","R05 records, G03 (a forgery weighed when shown), 2.6 justice (forgery as a deed)","cheap",["schemer"],"",2,"the schemer's papers come with stage 2's justice and records"),
'signal by hand':("signal by hand (wave a man on, flag down a car, a sign to a lookout)","the manners gesture set (one more pick)","none","1.4.7 manners, 1.7.1 orders at a distance","cheap",["ghost","schemer"],"posing as a constable (CS-33's tunic)",2,"one more manners pick; the uses (lookouts, the tunic) are stage 2"),
'wash':("wash himself or his clothes (a sink, the washroom, the launderette, a line)","the use set at a sink","none","1.6.7 (blood comes off with water), 1.4.4","cheap",["ghost"],"detail 43 (blood until washed) is designed under dispose",2,"blood washing is already stage 1 under dispose; the rest is colour"),
'push a vehicle or trolley':("push a thing on wheels (a trolley, a barrow, a car out of gear)","push set (two hands on a load)","trolley, barrow","1.2.4 (a car rolls), F30 water edge, 1.1.4 loads","medium",["ghost","brute"],"a car with a body into the dock (T-FN23)",3,"body disposal by car is stage 2 to 3; low count"),
'work a casual shift':("take a casual shift (the docks, the bin round) for pay and what he sees","none (the shift passes as a wait with a scene)","none","2.1 routines, 2.7 pay, 7.11 wait","none",["clean firm","patient"],"",2,"the clean firm's early money; stage 2's week"),
'set a price':("set a price on his own board (the fares, a business he owns)","none (the board)","the board","law 4 (every business sets its own board), EC rules, G27","none",["clean firm","patient"],"undercutting a rival firm",2,"the firm's board is stage 2's economy"),
'keep books':("write entries in a book he keeps (the debt book, two sets of books)","the write family","the book","R05 records, 2.7.3 the wash, the inspector","cheap",["schemer","clean firm"],"",2,"the books are Sheila's in stage 1"),
'pay into a bank':("pay money into a bank or take it out","none (the bank is off the walked map: a letter and a counter line)","none","2.7 money, R10 cash as a thing, the Exchange (soft edge)","none",["patient","clean firm"],"",3,"the bank is a soft-edge place; Q21 open"),
'prop up a person':("put a man down or out into a pose (seated on a bench, in a cab seat)","two-body place-a-body set","none","CS-16 bodies, 2.5.5 finding","expensive",["brute"],"",3,"rare; expensive two-body"),
'march a held person':("move a man he holds, walking him (a hostage, a held man to a car)","two-body escort (the hold family)","none","2b.10 holding, CS-08 grabs","expensive",["brute"],"",2,"belongs with hold (stage 2)"),
'plant on a person':("slip a thing into a man's pocket or bag (the lift's reverse)","the lift family (pocket, two-body)","none","G13 plant deed, 1.6.13 felt by fixed limits","expensive",["schemer"],"",2,"belongs with lift (stage 2)"),
'snatch':("snatch a held thing from a person and run","grab family with a prop","none","WI-P05 robbery, CS-08","medium",["brute"],"",2,"robbery's family; stage 2"),
'mark a thing by hand':("mark a small thing (fold a note's corner)","none","none","B.1 marks","none",["schemer"],"",3,"one question; marks on things exist as data"),
'wrap a thing':("wrap a thing or a body (a carpet, a sheet)","two-body body set","carpet, sheet","CS-16","expensive",["brute"],"",3,"rare"),
'show':("show a thing or a paper to a person","one-body show set","none","G03 claim weighed with evidence, 1.3.6 menace","cheap",["schemer","talker"],"warrant card (RT-14 papers)",2,"already C02"),
'change hair or face':("change his face beyond the barber (grow or shave a moustache)","none (a face state)","none","G13 rule 4, 1.6.10","medium",["ghost"],"",3,"the barber covers stage 1 and 2"),
'repair a thing':("mend a thing he broke (a window) as amends","use set","glass, tools","law 2 ladder, B.3 amends","cheap",["clean firm"],"",3,"one question"),
'teach a skill':("teach another a skill (driving)","none (outings)","none","CS-24 taught skills (in reverse)","none",["talker"],"",3,"one question"),
'ride with another':("ride in another's vehicle by asking (a lift from a foreman, a stranger)","the ride set","none","1.2.8, the one ask rule","cheap",["talker"],"",2,"general but low count"),
'address a crowd':("speak to many at once (a speech from a crate)","talk set to a group","none","F26 talk with several, 2.4 gossip","medium",["talker"],"",3,"one question"),
'tow a vehicle':("tow a vehicle","none (car rig)","rope","1.2 driving","medium",[],"",3,"one question"),
'swim':("swim or climb out of the water by himself","none (a conscious man climbs out, 4.2.4)","none","F30 water edge","cheap",[],"",3,"the design already climbs a conscious man out; a swim verb only for a chosen swim"),
}
band={'none':0,'cheap':1,'medium':2,'expensive':3}
rows=[]
for k,ids in q.items():
    g=C[k]; unlock=len(ids)+2*len(g[5])+(3 if g[6] else 0); cost=band[g[4]]+ (1 if g[3].count(',')>=2 else 0)
    rows.append((unlock/(1+cost),k,ids,g,unlock,cost))
rows.sort(key=lambda t:-t[0])
L=["# LEDGER: the verb candidates, ranked","","Written 1 Dec 2026 for item 10c. The shopping list: every act a question's premise needed that the verb book lacked (the premise pass, questions/premise-2026-12/PREMISE-RECONCILED.csv, two judges reconciled), ranked by what it unlocks against its cost. Score = unlock / (1 + cost); unlock = questions + 2 per play style that uses it + 3 where a stage 1 story, a detail of the fifty or his combination tests reach it; cost = the Unreal band (none 0, cheap 1, medium 2, expensive 3) plus 1 where three or more rules are touched. Neither combination test (the paid woman's lure, the lone street robber) needed a candidate: both hold on the book.","","Adopted into the book now (stage 1 needs them): C01 give a thing (adopted in step 1: S05's hand-over, G07's cigarette) and knock at a door (C03 below: stage 1's own lines stand Frank at three women's doors). Every other candidate waits for its stage, entering the book only with its stage's prompt.","","| Rank | Candidate | Questions | Unlock | Cost | Band | Stage | Why that stage |","|---|---|---|---|---|---|---|---|"]
for n,(s,k,ids,g,u,c) in enumerate(rows,1):
    L.append(f"| {n} | {k} | {len(ids)} | {u} | {c} | {g[4]} | {g[7]} | {g[8]} |")
L+=["","## Each candidate","",]
for n,(s,k,ids,g,u,c) in enumerate(rows,1):
    L.append(f"### {n}. {k}\n")
    L.append(f"- General form: {g[0]}.")
    L.append(f"- Animation family: {g[1]}; props: {g[2]}; Unreal band {g[4]}.")
    L.append(f"- Rules touched: {g[3]}.")
    L.append(f"- Unlocks: {len(ids)} questions ({', '.join(ids)}); styles: {', '.join(g[5]) or 'none'}{'; also '+g[6] if g[6] else ''}.")
    L.append(f"- Recommended stage: {g[7]}. {g[8][0].upper()+g[8][1:]}.\n")
open('VERB-CANDIDATES.md','w').write('\n'.join(L))
print('\n'.join(L[8:8+len(rows)]))
