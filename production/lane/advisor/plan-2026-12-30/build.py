import datetime as D, html
W=55; START=D.date(2027,1,4)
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
lo,hi=D.date(2027,1,1),D.date(2028,2,1); span=(hi-lo).days; pc=lambda d:round((d-lo).days/span*100,2)
rows="".join(f'''<details><summary><span class="n">{i+1}</span><span><strong>{s[0]}</strong><span class="d">{s[4]}</span></span><span class="c"><span class="track" role="img" aria-label="lands between {part(x)} and {part(y)}"><i style="left:{pc(x)}%;width:{max(pc(y)-pc(x),1.6)}%"></i></span><span class="cost">{part(x)} to {part(y)}</span></span></summary><div class="in"><p><b>What is made:</b> {s[3]}</p><p><b>Done when:</b> {s[5]}</p><p><b>Guessed cost:</b> {s[1]} points</p></div></details>''' for i,(s,x,y) in enumerate(zip(S,a,b)))
import json
J=json.load(open('/home/claude/lane/production/lane/advisor/meridian/join.json',encoding='utf-8'))
join="".join(f'<tr><td>{html.escape(x["piece"])}</td><td data-l="Finished on its own">{html.escape(x["made"])}</td><td data-l="In your game">{html.escape(x["into"])}</td></tr>' for x in J)
css=open('css.txt').read()
body=open('body.html',encoding='utf-8').read().replace('@@ROWS@@',rows).replace('@@JOIN@@',join).replace('@@A@@',part(a[-1])).replace('@@B@@',part(b[-1])).replace('@@MID@@',part(m[-1])).replace('@@S1@@',f"{part(a[0])} to {part(b[0])}")
head='<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n'
open('index.html','w',encoding='utf-8').write(head+css+body+'\n</body></html>')
