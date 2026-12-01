# Item 10d step 1: the sealed blind 40's three misses (BQ05, BQ18, BQ29), closed at the rule (class level).
# Run once from production/lane/blueprint/questions/fix-round-2026-12/ ; it edits the blueprint parts in place.
import os
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')

def add(path, heading, line):
    p = os.path.join(B, path)
    s = open(p).read()
    if line[:80] in s:
        return
    i = s.index(heading); j = s.find('\n### ', i + len(heading)); k = s.find('\n## ', i + len(heading))
    ends = [x for x in (j, k) if x != -1]; e = min(ends) if ends else len(s)
    block = s[i:e].rstrip('\n')
    s = s[:i] + block + '\n' + line + '\n' + s[e:]
    open(p, 'w').write(s)

def replace(path, old, new):
    p = os.path.join(B, path)
    s = open(p).read()
    if new in s:
        return
    assert s.count(old) == 1, (path, old[:60])
    open(p, 'w').write(s.replace(old, new))

# 1. BQ05: one rule for a stranger seen again and again, on foot or by car, for every watcher.
R1 = ("- Follow-up (item 10d, 1 Dec 2026), a stranger seen again and again (sealed blind 40 of item 10c, BQ05; the class: any watcher noticing one person or one car met again and again, "
"on foot or by car, whether that watcher is being followed, keeps a shop, stands a post or walks his round; the car tail's 'two junctions is a doubt' made general, so (2) above and 1.1.6's "
"'a mark is a doubt' are now instances of this line and read by it). (1) A sighting is a catch of the same person or car at mark rung or better (2.2.3: a mark at 18 m by daylight, scaled by "
"light; among three or more people within 2 m the glance takes 0.7 s, so a follower kept inside a crowd is caught at shape more often, and a shape adds nothing) in a fresh place: after the "
"watcher has turned a corner, crossed a junction, stopped, gone into or out of a place, or after 2 game minutes with the other out of his sight. (2) Each watcher counts, in his own memory "
"(law 1), the fresh sightings of each mark he holds. Within one leg of his way (from one place on his routine to the next; one game hour for a man with no routine, such as a shopkeeper behind "
"his window or a man on a post): two sightings is a doubt, always shown first and never hidden (he looks back every 10 to 20 s on foot instead of 20 to 40, speeds up, changes route, steps into "
"a shop to let the other pass; a keeper or a post watches the other go and tells his ties, 2.4.1); three is made, and he acts by temper, read from the fight model's will to fight (1.3.8) and "
"where he stands: confront and ask, go to people or a lit place, run, ring the police where 2.5.2's report term holds, or, a man carrying something for somebody, give up the errand and go back "
"to whoever sent him (a send re-weighed, 1.7.2's follow-up of item 10c). A face he knows as hostile, or as police, makes him at once, as before. (3) Across days: a mark he held seen near him "
"on an earlier day counts as one sighting already when it is caught again within four game days (first value), so the first catch on a later day is a doubt. (4) The chain runs by the mark he "
"holds: a change of coat, hat, bag or car breaks it, unless he caught the face, which keeps it whatever is worn; a coat's colour is the mark most often caught, held by light as 2.2.3's "
"follow-up says, so a grey coat in drizzle may be held as blue and a later blue coat continues the chain. (5) A doubt never made fades at the leg's end; the held sighting stays in memory as "
"(3) says. Nothing shows as a meter, a ring or a hidden distance at which the tail fails; losing sight is still not failing (1.1.6). The same rule for every watcher and every follower (G10, "
"G16): a rival's man tailing Frank is caught by the player's own eyes and by Frank's people who know that man; an officer's watch is counted the same way by whoever he follows. A doubt or a "
"make is a held fact, told by 2.4.1 ('Bloke in a grey coat, twice down the quay and once at the gate'). Law 1, with law 3. Rules: G12, G10, G16; 1.1.6, 1.7.2; 2.2.3. Stage 1 (the foot tail; "
"the car tail with it, as S15 and S19 need). Data: tail.repeat_doubt_count 2, tail.repeat_made_count 3, tail.repeat_memory_game_days 4, tail.doubt_look_back_s 10 to 20 (first values for the "
"data keeper). Test: S: Frank tails a courier across the docks by day: kept at 22 m in the open and caught at mark at two fresh corners of one leg, a doubt (he changes route); a third, made, "
"and he takes his parcel back to his sender; the same tail kept among dockers within 2 m of three men is caught at shape only and builds nothing; Frank changes his coat after the first catch "
"and the chain restarts; the same courier meets Frank's grey coat the next morning and doubts at once; a cab behind him at two junctions of one leg is a doubt and at three is made, as before.")
add('BLUEPRINT-12-general-rules.md', '### G12 One sight and sound map for every watcher', R1)
add('BLUEPRINT-01-hands.md', '### 1.1.6 Tailing on foot',
    "- Follow-up (item 10d, 1 Dec 2026): repeated sightings on foot, by car and across days, for every watcher, are G12's follow-up of item 10d (a stranger seen again and again: two fresh sightings at mark rung in one leg a doubt, three made, a held mark from an earlier day counting as one). The distance bands are 2.2.3's (shape 35 m, mark 18 m, face 8 m, scaled by light); 'to be measured' here now means only their tuning in play. Law 1. Rules: G12.")

# 2. BQ18: 2.17.1's one-firm door against its contested state, settled as one class rule.
replace('BLUEPRINT-02-town.md',
    "A paying door (a shop, a stall, a front, a trade) pays at most one firm: a protection obligation in force between its owner and that firm in the one ledger of obligations (G04), its collector's day its due time (R17); it changes firm only by its owner's choice under 2.17's fold rule.",
    "A paying door (a shop, a stall, a front, a trade) pays one firm by its owner's own choice: a protection obligation in force between its owner and that firm in the one ledger of obligations (G04), its collector's day its due time (R17); it changes firm only by its owner's choice under 2.17's fold rule. A second firm can squeeze it into paying it too, so a door pays at most two firms at once, never more (the follow-up of item 10d below).")
replace('BLUEPRINT-02-town.md',
    "Contested: two firms each collect from a door there, or one holds its post while another holds its doors, or both stand on its post.",
    "Contested: two firms each collect from doors there (different doors, or one door paying both), or one holds its post while another holds its doors, or both stand on its post.")
R2 = ("- Follow-up (item 10d, 1 Dec 2026), a door asked by a second firm, refused, reported or paying both (sealed blind 40 of item 10c, BQ18; the class: every paying door when more than one "
"firm asks it, for Frank, a rival or any firm, G10). (1) A door has one payer by choice: the firm whose obligation its owner entered by the fold rule (2.17) first, or chose since. (2) When a "
"second firm asks, the owner re-tests 2.17's fold rule against that firm's menace as he holds it. Not folded, he refuses (and after three squeezed weeks, a grudge, he tells, as 2.17 says). "
"Folded, he does one of two things, read once from his nerve and his regard for his first payer: with regard for the first payer at 0.5 or more, or nerve at 0.5 or more, he tells the first "
"payer's collector at the next collection (2.4.1), which is how wars between neighbouring firms start (2.17.1); otherwise he pays both and keeps quiet. (3) Paying both: two protection "
"obligations stand on the one ledger (G04), each with its own collector's day; the door's weekly cost is both, read against its bearing line (EC-05, 2.7.5), so most doors paying two firms are "
"squeezed from the first week (2.17: three squeezed weeks, a grudge, refuses one and tells; six in all, it shuts, 2.7.5). For ground, a door paying two counts for neither firm's 'more than "
"half' and makes its patch contested. Each firm learns of the other only as the world shows it: the owner telling, a collector seeing the other's man on a collection day (a sighting, R07), "
"or the street's talk (2.4.1); never by a flag. (4) Going to the police: an owner whose nerve passes 2.5.2's report term reports a demand as a deed (a demand with menaces) to the constable or "
"the station; the police act on it only as 2.5.2 and 2.6.2 say (a statement to sign, a named man, grounds to arrest); the collector's firm learns it as the world shows it (an officer at the "
"door on collection day, a man arrested, talk), and what it does next is its own rule (G10). A threat can stop the report, never the street's talk (his ruling, 3 Oct). Nothing here is a "
"special act: the fold rule, the one ledger of obligations, the bearing line and the report term, read as ever. Law 4, with law 1. Rules: G04, G10, R14, R17; 2.17, 2.7.5, 2.5.2. Stage 3 (the "
"rule, with RT2-07 to RT2-09). Test: S: three parade shops asked by Frank while each pays the reckless crew: the grocer (nerve 0.7) refuses and, after three squeezed weeks, tells; the "
"ironmonger (nerve 0.6, report term held) reports the demand and a constable is at his door on the next collection day; the newsagent (nerve 0.3, regard for the crew 0.2) folds and pays "
"both, his week past its bearing line from the first Friday, his patch contested, and the crew's collector sees Frank's man on the Friday and the crew holds it from then.")
add('BLUEPRINT-02-town.md', '### 2.17.1 Ground: the doors that pay', R2)

# 3. BQ29: one rule for any seller refusing a man, by fear, temper and regard.
R3 = ("- Follow-up (item 10d, 1 Dec 2026), a seller refusing a man (sealed blind 40 of item 10c, BQ29; the class: every seller asked to serve anyone, a shop, a stall, the caff, the chip shop, "
"a garage, the pawnbroker, a firm's office taking a booking, Frank's own included for other people). One rule, read at the moment a man asks to buy (a purchase in talk, 2.7, or a booking), "
"from what the seller holds of him (law 1) and the seller's own temper (FOUNDATION B.3), never from a list of men: menace m (what the seller holds of the man's deeds, by G26's reading: violent, "
"cruel), regard r, grudge g, nerve n, and who stands with the seller now (people of his within 5 m, or a constable in sight, s, at most 2). (1) Refuse: if r is 0.2 or less, or g is 0.5 or more, "
"or m is 0.5 or more, and n is at least 0.3 + 0.4 x m - 0.1 x s, he refuses to his face, in his own words by temper ('Not in here, son'; 'We're shut'), and holds the refusal. (2) Serve in fear: "
"if m is 0.5 or more and his nerve fails that line, he serves, fast and without a word (2.2's step 'the grocer serves him without a word'), takes no haggle and asks the board's price, and from "
"then on, on a street on edge (2.5.4) or after a second deed he holds of the man, he shuts or locks his door when he catches the man coming at mark rung (an early shut, G27's own answer), which "
"is a refusal by avoidance. (3) Otherwise he serves at his board, haggling by 2.7.5. A refusal or a locked door is a held fact, told along his ties (2.4.1), so the next seller on the street "
"meets the man already holding it; a refusal never becomes a mob, a patrol or a fight started by the seller (his decision 37), and a seller never calls the police for a refusal alone. It "
"eases as the world eases it: regard rising by kindness and amends (G07; FOUNDATION B.3 rule 5), menace fading as talk cools (2.4.2), never by a timer. The same rule for any buyer: a rival's "
"man, a known thief, an officer off duty (G10). The escalation's ceiling stays G27's and decision 37's: fear hardens, people avoid him and keep watch, and arrests follow only statements and "
"finds. Law 3, with law 1. Rules: G27, G26, G07, G10; 2.5.4, 2.7. Stage 2 (the purchase in talk and the street's fear; stage 1 reads it for the caff and the chip shop). Test: S: after Frank "
"punches six passers-by on one evening on the high street (each a deed held by the street, which goes on edge): next morning the grocer (n 0.3, m 0.7, alone) serves him fast and silent and "
"the evening after locks his door when he sees him coming; the barber (n 0.7, a customer in the chair, m 0.7) refuses to his face; the tea room's owner, who saw nothing and was told once, "
"holds m 0.4 and r 0.5 and serves at her board; a week of amends to the grocer (a window paid for, an apology with something given) brings him back to (3).")
add('BLUEPRINT-02-town.md', '### 2.7.5 Purses, tills and shops', R3)
print('ok')

# Wording fixes from the fresh re-judge (REJUDGE-NOTES.md), applied 1 Dec 2026.
replace('BLUEPRINT-01-hands.md', "will not serve him for a game week and tells his own people", "refuses or serves him from then on by 2.7.5's seller rule (item 10d) and tells his own people")
replace('BLUEPRINT-01-hands.md', "Ellis rises a stage, and the shop refuses him;", "Ellis rises a stage, and the shop refuses him or serves him in fear by 2.7.5's seller rule (item 10d);")
replace('BLUEPRINT-01-hands.md', "An owner who holds a cause against Frank, or a driver whose fear refuses him (2.5.2's fear), turns the booking down in his own words.", "An owner or driver refusing him by 2.7.5's seller rule (item 10d: a cause held, or fear with the nerve to say no) turns the booking down in his own words.")
replace('BLUEPRINT-02-town.md', "a door asked by two firms tells each about the other through its owner (2.4.1), which is how wars between neighbouring firms start;", "a door asked by two firms may tell its first payer about the other through its owner (2.4.1; the follow-up of item 10d below says when), which is how wars between neighbouring firms start;")
replace('BLUEPRINT-02-town.md', "Not folded, he refuses (and after three squeezed weeks, a grudge, he tells, as 2.17 says). Folded, he does one of two things, read once from his nerve and his regard for his first payer: with regard for the first payer at 0.5 or more, or nerve at 0.5 or more, he tells the first payer's collector at the next collection (2.4.1), which is how wars between neighbouring firms start (2.17.1); otherwise he pays both and keeps quiet.", "Not folded, he refuses (and after three weeks pressed, a grudge, he tells, as 2.17 says). Folded, he pays the second firm as well, and does one of two things, read once from his nerve and his regard for his first payer: with regard for the first payer at 0.5 or more, or nerve at 0.5 or more, he tells the first payer's collector at the next collection (2.4.1), which is how wars between neighbouring firms start (2.17.1); otherwise he keeps quiet. Each obligation is re-weighed at its own due (FOUNDATION B.8 (3)).")
replace('BLUEPRINT-01-hands.md', "a mark is a doubt (he speeds up or changes route, always shown first), a face he knows ends the tail and he turns and says so, or runs.", "a mark caught twice in fresh places in one leg is a doubt (he speeds up or changes route, always shown first; G12's follow-up of item 10d), three is made, and a face he knows as hostile, or as police, ends the tail and he turns and says so, or runs.")
replace('BLUEPRINT-12-general-rules.md', "Stage 1 (the foot tail; the car tail with it, as S15 and S19 need).", "Stage 2 (S15, S19), as 1.1.6 in STAGES.csv.")
print('fixes ok')
# Second re-check's two lines (REJUDGE-NOTES.md, After the fixes).
replace('BLUEPRINT-02-town.md', "A door asked by two firms tells each about the other through its owner (2.17.1),", "A door asked by two firms may tell its first payer about the other through its owner (2.17.1's follow-up of item 10d),")
replace('BLUEPRINT-01-hands.md', "following a man who knows the follower's face (the ladder's top above),", "following a man who knows the follower's face,")
print('second fixes ok')
