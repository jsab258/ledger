import datetime as D, html
W=33; START=D.date(2027,1,4)
S=[("The pieces move in, then two evenings",122,0,"Everything you approve goes into the evening you play, one piece after the other, in the order below. Beside it the town's rules move in, so that one evening leads to the next.","Two evenings in a row. Two people want you on the same one, and the one you turn down says so the next day.","After its speed runs the quay in front of the cab office holds 60 pictures a second with all of it and twenty people. If it cannot, Unreal is back on the table."),
("Your hands",214,0,"Hiding, breaking in, getting away, fighting, taking a car. Hiding first, because the study says players remember it most and we have least of it.","Any crime against anybody in three streets, and a way out when you are seen.","You go back into a yard without pay and without story, because it is fun."),
("The first week, whole",184,2.5,"The cab office, money, jobs, act one of the story, the big job of week one.","Monday to Sunday, about five hours.","Here you say whether it is fun and how big the rest becomes."),
("The last week, in rough",22,0,"The ending and the week before it, without final pictures. Until now it stood near the end of the plan.","Your own first week, then a jump to December that reads what you did.","From the ending alone a stranger can say how you played."),
("Police, your men, three rivals",132,0,"Arrest, court, men of your own, firms that act by the same rules as you, the gunfight in the town.","Get robbed and find out through the town who did it.","You do."),
("Weeks two to six",157,0,"Every week gets one big planned job with two ways, and closes something of its own. Week five first: on paper things only happen to you there.","One game week after the other, about five hours each.","You would play on after every one of them."),
("The rest of the Hook",174,0,"The other roads, 24 rooms with two ways out each, 75 more people, forty smaller jobs.","Walk in anywhere.","New rooms and people no longer change what you meet."),
("Everything to final quality",162,7.5,"Faces, clothes, rooms, sound and menus, since no Unreal does it later. Then faster, then two rounds of mending.","All seven weeks from the ferry to an ending, about twenty hours.","You say it is finished.")]
def run(f):
    t=0; out=[]
    for n,p,own,*_ in S:
        t+=p*f/W+own; out.append(START+D.timedelta(weeks=t))
    return out
a,b=run(1),run(2); m=run(1.4)
for s,x,z,y in zip(S,a,m,b): print(s[0],x,z,y)
assert sum(s[1] for s in S)==1067+100
part=lambda d:("early " if d.day<11 else "mid " if d.day<21 else "late ")+d.strftime("%B")+("" if d.year==2027 else " %d"%d.year)
lo,hi=D.date(2027,1,1),D.date(2028,10,1); span=(hi-lo).days; pc=lambda d:round((d-lo).days/span*100,2)
rows="".join(f'''<details><summary><span class="n">{i+1}</span><span><strong>{s[0]}</strong><span class="d">{s[4]}</span></span><span class="c"><span class="track" role="img" aria-label="lands between {part(x)} and {part(y)}"><i style="left:{pc(x)}%;width:{max(pc(y)-pc(x),1.6)}%"></i></span><span class="cost">{part(x)} to {part(y)}</span></span></summary><div class="in"><p><b>What is made:</b> {s[3]}</p><p><b>Done when:</b> {s[5]}</p><p><b>Guessed cost:</b> {s[1]} points</p></div></details>''' for i,(s,x,y) in enumerate(zip(S,a,b)))
import json
J=json.load(open('/home/claude/lane/production/lane/advisor/meridian/join.json',encoding='utf-8'))
join="".join(f'<tr><td>{html.escape(x["piece"])}</td><td data-l="Finished on its own">{html.escape(x["made"])}</td><td data-l="In your game">{html.escape(x["into"])}</td></tr>' for x in J)

# everything that has to be made: advisor/whole/PLACES.txt (212 kinds, counted 28 December, places given 30 December)
import csv, collections
A='/home/claude/lane/production/lane/advisor/'
W0={x['no']:x for x in csv.DictReader(open(A+'lists-2026-12-28/WHOLE.csv',encoding='utf-8-sig'))}
ST={'proven only at the old one':'rough','never tried':'none','proven at the new quality':'good'}
TO={'good':'Made once, as good as we want it','rough':'There, not good enough yet','none':'Not made yet'}
WH={**{str(i+1):'Step %d'%(i+1) for i in range(8)},'F':'Before friends play','S':'Before the sale','W':'All the time'}
K=collections.OrderedDict(); ar=None
for l in open(A+'whole/PLACES.txt',encoding='utf-8'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    if l[0]=='@': ar=l[1:]; K[ar]=[]; continue
    no,n,now,step,h=l.split('|'); assert step in WH,l
    K[ar].append((n,ST[W0[no]['way at the wanted quality']],now=='y',step,h=='h'))
allk=[k for v in K.values() for k in v]; assert len(allk)==212
cn=collections.Counter(k[1] for k in allk); homeless=sum(k[4] for k in allk); nowk=sum(k[2] for k in allk)
def area(n,v):
    c=collections.Counter(k[1] for k in v); w=sum(k[2] for k in v)
    segs=''.join(f'<i class="{q}" style="flex:{c[q]}"></i>' for q in ('good','rough','none') if c[q])
    said=', '.join(x for x in ((f"{c['good']} good" if c['good'] else ''),(f"{c['rough']} rough" if c['rough'] else ''),(f"{c['none']} not made" if c['none'] else '')) if x)
    li=''.join(f'<tr><td>{html.escape(k[0])}{" <b class=new>new in the plan</b>" if k[4] else ""}</td><td data-l="Today">{TO[k[1]]}{". <b>Being worked on this week</b>" if k[2] else ""}</td><td data-l="Comes">{WH[k[3]]}</td></tr>' for k in v)
    return f'<details class="ar"><summary><span class="n">{len(v)}</span><span><strong>{html.escape(n)}</strong><span class="d">{str(w)+" being worked on this week" if w else "nobody this week"}</span></span><span class="c"><span class="seg" role="img" aria-label="{said}">{segs}</span><span class="cost">{said}</span></span></summary><div class="in"><table class="stack"><thead><tr><th>What</th><th>Today</th><th>Comes in</th></tr></thead><tbody>{li}</tbody></table></div></details>'
areas=''.join(area(n,v) for n,v in K.items())
T=json.load(open(A+'meridian/tracker.json',encoding='utf-8')); P=[sum(s2.get('parts',[0]*4)[i] for p in T['pieces'] for s2 in p['steps']) for i in range(4)]
assert sum(P)==T['parts_total']
print('kinds',dict(cn),'new in plan',homeless,'this week',nowk,'features',P)
css=open('css.txt').read()
body=open('body.html',encoding='utf-8').read().replace('@@ROWS@@',rows).replace('@@JOIN@@',join).replace('@@AREAS@@',areas).replace('@@KG@@',str(cn['good'])).replace('@@KR@@',str(cn['rough'])).replace('@@KN@@',str(cn['none'])).replace('@@KH@@',str(homeless)).replace('@@KW@@',str(nowk)).replace('@@P0@@',str(P[0])).replace('@@P1@@',str(P[1])).replace('@@P2@@',str(P[2])).replace('@@P3@@',str(P[3])).replace('@@PT@@',format(sum(P),',')).replace('@@A@@',part(a[-1])).replace('@@B@@',part(b[-1])).replace('@@MID@@',part(m[-1])).replace('@@S1@@',f"{part(a[0])} to {part(b[0])}")
head='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n'
open('index.html','w',encoding='utf-8').write(head+css+body+'\n</body></html>')
