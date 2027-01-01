import csv,json
R=list(csv.DictReader(open('/home/claude/lane/production/lane/advisor/bar/BAR-final.csv',encoding='utf-8-sig')))
G=[("The place",range(1,9)),("Light and weather",range(9,15)),("People: looks",range(15,22)),("People: movement",range(22,27)),("Cars",(27,28,36)),("Danger",(29,30,31,32,39)),("A living town",(35,37,38,40,41)),("What you hear",(42,43,44)),("Story and things to do",(45,46,47,48)),("Playing it",(33,34,49,50,51,52,53))]
ours={1:"Seven shop fronts on Quay Street, bricks from real scans. Several lit doors are only pictures.",2:"Two or three rooms you can enter, still bare.",3:"Setts, kerbs and puddles in their true size.",4:"Brick and pavement hold close up. Doors, road and roofs do not.",5:"Lamps, bins, crates, bikes. Little to pick up.",6:"The evening paper, the Ledger, shop signs.",7:"A dark harbour with almost no colour in it.",8:"Far shore, sheds and cranes. Not one plant.",9:"A whole day of light on one road. Rooms are missing.",10:"Clouds that move, a rather blank grey sky.",11:"Thin rain, rings in puddles, haze round lamps.",12:"One flat mirror for wet ground, painted rooms behind panes.",13:"Chimney smoke and one window that breaks. No fire.",14:"Our night look: about 6.5 of 10 beside your own four pictures.",15:"The docker's head beats the others in still pictures, but it is not in the game. In the game, faces are dolls.",16:"The docker has 94,000 grown hairs. In the game, thick flat strips.",17:"Fingers can grip now. Bodies all stand the same.",18:"The new jacket hangs well when he stands. In the game, clothes are stiff.",19:"Mouths follow loudness, the rest of the face takes no part.",20:"60 people run smoothly. About eleven are in your evening.",21:"Gulls. No dog, no cat, no pigeon that reacts.",22:"The new walking man, learned from real people. Not in the game yet.",23:"A few ways of standing about. Twenty everyday movements are being made.",24:"Hand on the door in the new test. In the game, doors open by themselves.",25:"Five movements with real touches, which you picked today. The fight scene from film.",26:"He is knocked down by the car and helped up. One fall only.",27:"The cab. You like it best of all.",28:"The cab looks coarse close up, glass grainy.",29:"First rules and moves. The good fight stands beside the game.",30:"Nothing yet. Guns are planned for Friday.",31:"One window to break in by hand, hearing through doors.",32:"The constable takes the keys. No real chase to see.",33:"Behind him, but it can hang behind a door post in a long talk.",34:"The car answers well, walking does not yet.",35:"119 people live seven weeks by rules, beside the game. Eleven in your evening.",36:"Up to twelve cars that keep to the road.",37:"Witnesses, gossip, help, the paper writes about it. Days later they still know.",38:"You type freely and they answer. They miss the point too often.",39:"Nobody fights beside or against you as a group.",40:"One constable who knows only what he was told, and files a case.",41:"Pawnshop, debts and wages of one evening. The firm is on paper.",42:"Eleven voices without life. Ron is being recast with you now.",43:"97 recorded sounds, echo, radio through the wall.",44:"A radio through Mickey's wall. No stations.",45:"A story written to its end. One evening of it plays.",46:"An opening of 34 seconds and a few small moments.",47:"One break-in with three ways. Dull from half past eight.",48:"You are free after 34 seconds, but wait up to three minutes before that.",49:"The evening paper as front page.",50:"Nothing on the screen while you play. The Ledger is your book.",51:"45 to 60 pictures a second in rain at dusk, five late ones a minute.",52:"One to three minutes the first time, half a minute later.",53:"The harbour quarter, 938 metres round, no loading on the way."}
learn={1:("Houses come from public city records, a rule guesses the rest. One free surface scan serves many walls.","Our bricks are already ahead. Next: depth behind the doors."),
2:("Each room is one packed file. The light is worked out once, one layer for daylight and one for each group of lamps.","Exactly this way of lighting, first for Mickey's office and Rita's shop."),
3:("","We lead, and the new ground is better still by day. Next: the puddles at night."),
4:("About 170 pictures, each painted for one thing, with light and dirt already in it.","A dirt layer laid by place, on doors, walls and road."),
5:("Free scans of bins, boxes and hydrants, made light. 467 small finds, each with a line of its own.","Things made from pictures: tried, our own code is better. So ours by code, and small finds with a line each."),
6:("","We lead. Your own deed as a photo on the front page is still missing."),
7:("Many small waves and a few long ones, foam where they press together, colour by depth.","The whole recipe, for our dark harbour."),
8:("Few kinds of trees, thick trunks, leaves that let light through, haze with distance.","A dozen bare trees and weeds. We have no plant at all."),
9:("A grid of light points in the room, one set for each state of light, plus the live sun.","Our road has the better of two ways since 30 December. The rooms come later."),
10:("Clouds from a formula, with a shaded underside and haze at the horizon. Costs almost nothing.","Take it as it is, in our grey."),
11:("Mist in layers, wet road with the sky in it, lamps drawn long on it, drops on the rear window.","Drops on the panes and mist in the low places."),
12:("The street is mirrored in one small picture, used for floor and windows.","The harbour lamps in colour on the water. Windows after that."),
13:("One filmed burn of 64 pictures, used for hundreds of flames. Walls are cut beforehand and fall where hit.","Fire and breaking things, both cheap."),
14:("Three colours chosen for a whole town, every sign and lamp keeps to them.","Ours from orange street lamps, wet slate and one lit window."),
15:("","We lead in still pictures. The head must get into the game."),
16:("Eight hairstyles that move, on the free Google head. Cheap way: one surface that swings, loose hairs on top.","The cheap way, for everybody near."),
17:("Bones, muscles and skin as true layers. Costs a whole picture for one person.","Too dear for the game. Good for checking our bodies."),
18:("Folds learned beforehand on cut patterns, seams and collar as own pieces.","Same road as our jacket. Take the seams and collar."),
19:("49 feelings, each acted once in a short AI film, laid in layers: blinking, mood, what just happened, words.","The layers, for our lips and faces."),
20:("Few bodies, many clothes and colours, everybody at a stall, in a pair or on an errand.","Many clothes on few bodies, everybody with a purpose."),
21:("A dog from a formula, fur from thin shells, paws that print the sand.","One dog, one cat, pigeons that fly up."),
22:("A recorded act carried onto any body.","Our walking man learns from recorded people."),
23:("Everybody who stands has something to do, and goes on with it after being disturbed.","The best single idea of the search. Twenty movements are made."),
24:("Every door, drawer and lid knows its hinge, its reach and its weight.","The same for our doors, plus a real hand on the handle."),
25:("Two people act the hold in a short AI film. Both bodies are read together and played as one piece.","This way made your fight scene. The five pairs use recordings plus touches."),
26:("Falls come out of the same films, a loose body only at the very end.","Falls from films, after the five pairs."),
27:("Springs at four wheels, a body that leans, mud that slows.","Ours is your favourite. Nothing to take now."),
28:("One car built with care: gaps, ribbed lamps, badge, chrome, seats, name on the plate.","The same care for our cab first."),
36:("Each car follows a line, brakes for what is ahead, goes round when free, and has a horn and a voice.","Horn, voice and going round."),
29:("Blows taken from films of real fights. Another game shows the best rules: light, heavy, guard, parry.","Blows from films, rules from the second game."),
30:("A camera that sways, light through doors, wounded men dragged off, a group with a plan.","For the guns."),
31:("Guards see worse in shadow, remember your coat colour, and miss you in a group.","These rules, cheap, for breaking in."),
32:("A thief who talks back, things in the way, people who cheer.","People on the kerb who react to a chase."),
39:("Each has a role: one shoots, one goes round, one drags the wounded.","For the guns, and for Ron beside you."),
35:("","We lead. Must get into the game."),
37:("Who is struck ducks, comes over the counter and strikes back. Others call for help.","Striking back at once. Ours already remembers it days later."),
38:("Free typing plus four small moves such as asking back or staying silent. Nerves can be heard.","Small moves beside typing, and silence that counts."),
40:("","We lead. Must get into the game."),
41:("A price slider, patience that runs out, your gain always shown.","Haggling at the pawnshop and in the cab."),
42:("Written line, voice described in words, spoken by a free model, then cut by hand.","We are past this with Ron. The hand cutting is worth taking."),
43:("40 recordings, each at its place, sent through the hall's own echo.","We have 97 sounds. Take the placing."),
44:("Six stations with their own hosts, and a news station that carries the story.","Stations for the cab that talk about what you did."),
45:("A known book, every line cut to what your hand is doing.","Shorter lines, tied to what you do."),
46:("Same people, place and light as in play: over the shoulder, close, wide, then you walk on.","One scene of ours made this way."),
47:("Each fare is a small scene: haggling, talk, a turn on the radio, a debt as the reason.","The same for our cab fares."),
48:("It teaches by doing: the wall in front of you is the lesson.","First deed within a minute, no waiting."),
33:("Cuts set by hand: over a shoulder, close on hands, into the mirror.","For talks, so nobody stands behind a door post."),
34:("Every press is seen, heard and felt at once. One key, one deed.","One button, one deed, for walking too."),
49:("","We lead. Keep it."),
50:("The map is the town itself: the camera rises from the street until all of it lies there.","This map, for our town."),
51:("Little at once, things of one kind drawn in one go.","Two changes of this kind go in on Saturday, the speed run follows."),
52:("A light version first. You play in it while the rest loads.","The same. Not begun."),
53:("The map in small pieces made beforehand, far ones only as pictures.","The same, when the town grows past the harbour.")}
# state of 1 January 2027, 08:12. "no date yet" = nobody works on it and it has no day
N='No date yet'
nxt={7:"Made, into the game on Saturday",8:"Made, into the game on Saturday",10:"Made, into the game on Saturday",12:"Water and puddles on Saturday, windows later",3:"Puddles on Saturday",
23:"Saturday, those you approve",25:"Saturday",24:"Saturday, those you approve",15:"Monday night",16:"Monday night, the docker first",30:"In work, this evening",39:"In work, with the guns",31:"Made in a yard, into the game from 18 January",
42:"In work, Ron first",38:"Saturday, then three scenes from Monday",45:"Three scenes from Monday",19:"Made once, one more round before the cab",28:"Designs today, built from 7 January",18:"Week of 11 January",9:"Week of 11 January",
4:"Measured on 6 January, built from the 11th",2:"Mickey's office, from 18 January",51:"First speed run, probably next week",22:"Four versions, films this evening",35:"Saturday, if nothing breaks",40:"Saturday, if nothing breaks",37:"Saturday, if nothing breaks; striking back has no date yet",6:"Keep it",49:"Keep it",27:"Keep it"}
wait={}
ours.update({7:"Since Thursday night water that carries the lamps, in a copy of the game.",8:"Bare trees, ivy and weeds since Thursday night, in a copy of the game.",10:"A slightly deeper sky, a small step only.",12:"Lamps now lie in the water and in puddles. Panes are still painted rooms.",
23:"Twenty everyday movements are made. Sixteen wait for your numbers.",24:"Carrying a crate, opening a door and a van are made, with real hands.",25:"Five movements with real touches, which you picked. They go in on Saturday, the envelope gets mended.",22:"A new walk, which did not convince you. Four versions are being compared.",
30:"A yard of its own with guns, three strangers have fought in it.",31:"A hiding yard you have tried. It becomes a haulier's yard.",42:"Haigh and Ada approved, Danny settled, Ron waits for your ear.",35:"119 people live behind your evening, in a copy of the game.",37:"On Thursday two people come to you because of what you did on Wednesday, in a copy of the game.",
38:"You type freely and they answer. Lines made for the moment beat our written list 70 times in 100.",45:"A story written to its end. The lines are too short and too alike, hence the three scenes.",19:"Lips that move with live speech, 71 of 100 by Astra. Cheeks and corners are still dead.",
28:"The cab looks coarse close up. Four designs of our own are being painted.",52:"45 seconds, the very first time about three minutes.",48:"You are free after 34 seconds, but wait 45 seconds to three minutes before that.",18:"The new jacket hangs well when he stands. It has to move next."})
D=[]
for g,ns in G:
    for n in ns:
        x=[r for r in R if int(r['nr'])==n][0]
        u=x['address'].split(';')[0].split()[0] if x['address'].startswith('http') else ''
        jb=x['judged by'].lower(); his=jb.startswith('his ')
        D.append(dict(n=n,g=g,a=x['area'],o=ours[n],l=x['what AAA has that we lack'],t=x['AAA best'],b=x['best AI-made'],u=u,v=x['ours against best AI'],us=x['ours to AAA'],ai=x['best AI to AAA'],s=nxt.get(n) or N,e=his,h=learn[n][0],k=learn[n][1]))
assert sorted(d['n'] for d in D)==list(range(1,54))
json.dump(D,open('/home/claude/areaspage/data.json','w'),ensure_ascii=False)
from collections import Counter
print(Counter(d['us'] for d in D),Counter(d['v'] for d in D),Counter(d['s'] for d in D),sum(d['e'] for d in D),[d['t'] for d in D][:8])
def names(s):
    for a,b in (("RDR2","Red Dead 2"),("KCD2","Kingdom Come 2"),("RDR Online","Red Dead Online")): s=s.replace(a,b)
    return s
W={'near':2,'far':1}
for d in D: d['t']=names(d['t']); d['us']=W[d['us']]; d['ai']=W[d['ai']]; d['l']=d['l'][0].upper()+d['l'][1:]+'.'; d['a']=d['a'][0].upper()+d['a'][1:]
H=open('page.html').read().replace('/*DATA*/',json.dumps(D,ensure_ascii=False).replace('<','\\u003c'))
open('index.html','w').write(H); print(len(H))
