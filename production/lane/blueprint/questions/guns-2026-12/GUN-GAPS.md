# Gun gaps, December 2026

The 85 gun questions (GUN-QUESTIONS-ALL.csv) judged against the blueprint as it stands on 7 Dec 2026, by an independent judge working in the repository. Verdicts are in GUN-JUDGED.csv: 34 well, 44 partly, 3 missing, 1 contradictory, 3 out. This file merges the 48 shortfalls into eleven topics. The five topics the gun range lab (BLUEPRINT-06 6.11.6) needs before stage 1 is built come first; the rest are for guns in the town (stage 3) or the gun depth pass on his waiting list (BLUEPRINT-12 decision 56).

Every recommendation keeps his rulings: guns rare and late, two guns with one round each, no ricochets, no explosions, no ammunition types, no count or crosshair on screen. Cost is cheap when the fix lives only in data, rules, lines or sound, and costly when it needs anything new seen (a pose, an effect, a model). Each topic ends with what a player will try there that nobody has asked about yet and the design does not answer.

---

## Stage 1: the gun range lab needs these first

### 1. Aim, sway and the controls

- Questions: G10, G15.
- What a player would try: shoot straight after being hit, bleeding or with an arm hurt; a pad player holding the button the fight chapter names to draw.
- What the design does not say: sway grows when Frank moves, is winded, flinches or snaps a shot (CS-46), but nothing for Frank's own hurt, so a bleeding Frank aims as steady as a fresh one. The pad binding disagrees with itself: CS-02 draws on RB and guards on LB, while CS-46, 6.11.6 and the verb book draw and aim on LT, fire on RT and guard on RB. Nothing says whether a man with his gun arm out can pick the gun up with his other hand and fire, or how well. How long a shot arm stays out after treatment, and whether Frank can drive with it, is not set.
- Recommendation: take the verb book's binding as the one (LT draws and aims, RT fires, RB guards) and mark CS-02's line replaced. Add sway rows for hurt (first values: half again when hurt, twice when serious) and for the other hand (twice, and no snap shot), read by everyone. A shot arm follows CS-18's days for its level, driving clumsy as a plastered arm.
- Owner: rule now (binding and sway), data (the rows).
- Cost: cheap.
- Stage: 1 for the binding and sway rows; 3 for the arm's days.
- Not designed yet, a player will also try: firing with RT alone without aiming (hip fire); aiming crouched behind low cover (no crouched sway row); pushing the barrel against a close wall (checklist A19.24, still open); turning fast while aimed (one sensitivity per device, checklist A42.12, still open).

### 2. Downed armed men and loose guns

- Questions: G43, G14.
- What a player would try: knock an armed man down and take his gun; kick a dropped gun away; pick up a dead man's gun and keep it; leave a leg-shot man on the ground and turn his back.
- What the design does not say: a man who yields drops his gun (CS-42) and an arm hit drops it (CS-31), but a man knocked down is not said to keep or lose it, and whether a man on the ground can still fire is not stated. "A dropped gun is a thing anyone may take" names no rule for who chooses to take it (his crew, a rival's man, a passer-by), or what prints it then carries.
- Recommendation: a man knocked down keeps his gun unless he is out, hit in the arm or yields, and on the ground he may fire at press with snap-shot sway (three times). A loose gun is taken by the nearest armed man of either side whose will is at hold or above; Frank's crew take one only on his order, and a passer-by never touches one but holds where it lies and may report it. The last bare hand on it leaves its prints (CS-16).
- Owner: rule now.
- Cost: cheap, except a firing-from-the-ground pose, which is costly (one body set; the crawl cycle can carry part of it).
- Stage: 1.
- Not designed yet, a player will also try: kicking a gun across the ground (a kick moves people, not things); throwing a gun at a man; opening a taken revolver and emptying it before handing it to a crewman mid-fight; dropping a taken gun straight into the dock while the fight goes on.

### 3. Where a missed shot goes, and the range car

- Questions: G12, G21, G68 (stage 1); G67, G69 (stage 3).
- What a player would try: miss a target at 15 m and look for the hole; shoot under the range car at a crouched man's legs; shoot the car's tyres; fire at a car from inside another.
- What the design does not say: the shot goes where the barrel points and cover.json rolls whatever the line meets, but no length or backstop is set, so a miss has no stated end and a passer-by 100 m down the street is neither in nor out. The gap under a car is not a cover zone. Tyres have no row although "a shot at any thing follows the thing's own data" (GUNFIGHT-RULES 5.2). For a moving car, what an engine, tyre or windscreen hit does to the driver's control is not stated, nor ducking below the dashboard or firing out through a door from inside a parked car.
- Recommendation: a shot travels its line until it meets a thing or a person, out to the far band's edge (a first value; never a ricochet), and whatever it meets is rolled by cover.json, so a window breaks and a man down the street is hit by the body rule, every deed the shooter's. Add three cover rows: the gap under a car (clear, so a low line reaches feet), a tyre (stops the shot with a dull thud and stays up in the release) and the fuel tank (car body; it never burns or explodes, explosions being out). A crazed windscreen blinds that side for the driver, ducking in a seat is the crouch rule, and nothing else a hit does to a moving car is in the release.
- Owner: rule now (the line), data (the rows).
- Cost: cheap; a flat tyre and its pull would be costly and wait for the depth pass.
- Stage: 1 for the line and the three rows; 3 for the moving car.
- Not designed yet, a player will also try: shooting out headlamps; shooting a car's door lock to open it (no lock row); firing through the car's rear window from the back seat of a parked car; shooting into the dock water.

### 4. Menace with a gun: shown, a warning shot, the tells, and the butt

- Questions: G06, G13, G63.
- What a player would try: open his coat so a man sees the gun without pointing it; fire into the air in a hold-up; judge whether a man pointing a gun at him will fire; strike a man with the gun.
- What the design does not say: the weights exist (shown 0.9, pointed 1.0, CS-36), but LT both draws and aims, and the show verb is a stage 2 candidate (C02), so there is no way to show only. A shot into the air or the ground adds no near-miss fear (that needs a shot within 3 m of the man) and nothing says whether the held man folds or runs. "Every choice reads from stance, cover and voice" names no tells for each will band. A gun has no row as a blunt weapon.
- Recommendation: bring the show verb forward for a gun: a short press of LT with no aim shows it, rung 6 and 0.9, a deed seen. A warning shot that the held man sees adds the close near-miss fear once (0.25) and is heard and reported as any shot. Write the four bands' tells as data (press: barrel level, steps in, short words; hold: barrel still on you; keep down: barrel low, eyes away; run: looking for the way out), and let the gun strike as a cosh.
- Owner: rule now.
- Cost: cheap for the rules, lines and the cosh row; the four tell poses are costly unless they reuse the fight set's stances.
- Stage: 1 (the hold-up drill and the armed men drill).
- Not designed yet, a player will also try: thumbing the hammer back as a threat; pressing the barrel to a man's head at contact range; aiming at a crowd; threatening with a gun he knows is empty (the man's count decides, CS-40, but Frank's own knowledge has no line).

### 5. Rounds and cartridges as things

- Questions: G54, G52, G72.
- What a player would try: buy cartridges for the sawn-off; reload it at the range; pick up his spent cases; worry that an old gun will jam; wipe a gun and keep the rounds in it.
- What the design does not say: "rounds £10 a box" and the revolver's six are counted things (G13), but the sawn-off's cartridges have no box, count, seller line or price. Spent cases are named as forensic evidence (CS-16) but not where they fall. Nothing says whether a gun can jam or misfire. Prints on the rounds inside a wiped gun are not stated.
- Recommendation: one cartridge kind for the sawn-off, a counted box (first value 25) from the same deckhand at a price set by 4b; the gun holds two. A revolver keeps its spent cases in the cylinder until reloaded, when they fall at Frank's feet; the sawn-off's two are pulled out by hand and dropped unless pocketed; each case is a thing the forensic rule reads. Rounds loaded bare-handed carry prints a wipe of the gun does not reach, and no gun jams or misfires in the release.
- Owner: data (cartridge rows), rule now (cases, prints, no jams).
- Cost: cheap (the dropped cases are small props).
- Stage: 1 for the sawn-off's count and the cases; 3 for the seller and prints.
- Not designed yet, a player will also try: loading fewer than six on purpose; keeping rounds at the office apart from the gun; throwing a box of rounds in the dock; selling rounds without a gun.

---

## Stage 3: guns in the town

### 6. Getting a gun, and the ways not designed

- Questions: G01, G41, G42, G46, G47, G35 (stage 3); G44, G48, G50, G53, G59, G60 (depth pass); G49's residue.
- What a player would try: find Mickey's gun before anyone trusts him; follow or rob the deckhand; buy from a bent constable or a rival; lend a gun out for a job; set up as a gun dealer; apply for a certificate; buy a replica; hand a gun in at the station.
- What the design does not say: the deckhand's person (temper, routine, what he tells if picked up) and each firm's starting guns are called data but no file sets them. Mickey's revolver at rung 2 is flagged in BLUEPRINT-11 as uneasy with "rare and late" and left to the design proof or him, and it has no past of its own. Customs and the barrier's special have no answer to a deal on the dock. Nothing covers a bought officer selling a seized gun, a rival selling guns, lending one as an owed thing, a dealing trade, a legal route, replicas, a gun handed in at the counter, or says plainly that no townsperson keeps a gun.
- Recommendation: set the deckhand's row and each firm's starting guns in data (a first value of one revolver and one sawn-off a firm, held in its base or lock-up), and put Mickey's revolver to him as one decision, recommended gated on rung 3 like the deckhand so no gun reaches Frank before stage 3. Everything else answers no in character, said once in a line: no townsperson keeps a gun, no bought officer sells a seized one, rivals never sell, there is no dealing trade or replica, a certificate cannot come inside the seven weeks, and a gun handed in at the counter is a find linked to the man who brought it. The story lane decides whether Mickey's gun has a past.
- Owner: data, him (Mickey's gun's rung; any dealing, legal route or replica), story lane (its past).
- Cost: cheap.
- Stage: 3; dealing, the legal route and replicas to the depth pass.
- Not designed yet, a player will also try: paying the deckhand to sell only to Frank; sending Darren to buy for him as a go-between; tipping Customs about the coaster to cut a rival's supply; asking Ron or Sheila outright whether Mickey kept a gun.

### 7. Carrying and keeping a gun over days

- Questions: G05, G34, G55, G56, G57.
- What a player would try: leave a gun under a cab seat and see what the driver does; give it to a friend to keep; carry it every day; carry the sawn-off and two other things; arm a crewman.
- What the design does not say: a driver who finds a gun "knows" (CS-32), with no seriousness or row after it. Leaving a gun at a friend's house has no rule. A bulge seen day after day does not add up to "Frank carries" talk. The sawn-off's bulk is not set. A crewman with a gun has no rule for showing it off, losing it or using it on his own business.
- Recommendation: finding a gun is a held fact read by 2.5.2's report term at seriousness 0.5, with G05's hook for the greedy and the loss rule's quit for the frightened. A friend keeping a gun is a container with him as its finder, his report term read once a game week. Two people who have each seen a bulge tell it on as "Frank carries"; the sawn-off takes both coat slots and is a give-away when he runs; a crewman's gun is used on orders, shown off by his mouth dial (a sighting) and lost by the stash rules.
- Owner: rule now.
- Cost: cheap.
- Stage: 3.
- Not designed yet, a player will also try: hiding a gun in the cab's spare-wheel well; leaving one at the chapel or at Ada's; walking into the station with one under his coat; handing it to Sheila to put in the tin.

### 8. Wounds, witnesses and evidence after a shooting

- Questions: G15 (days), G17, G22, G31, G33, G38.
- What a player would try: wait to see whether the man he shot dies; worry that he names him first; play two witnesses' accounts off each other; hope two shootings are never linked; fire inside a room.
- What the design does not say: helped means a treater within a game hour, but when an unhelped dying man dies inside it, and whether he can say a name, is not stated. A gun seen in a running man's hand is not held more surely than other marks. Two signed statements whose marks disagree have no weighing. Rounds from two scenes with no gun seized are not said to be comparable. Whether a shot indoors dulls the hearing of others in the room, and whether pellet holes outlast the scene as evidence, is not set.
- Recommendation: an unhelped critical man dies at a minute drawn from the save inside the hour, and while he can talk (not a head wound) he says one line naming whom he holds as the shooter, held by whoever reaches him. A mark counts on a description only where two independent seers agree (R03), so a split coat colour drops out and a parade pick needs the face; a gun in the hand is held at sure. Two rounds with no gun can be called the same kind of gun, never the same gun (1990 practice unverified), holes and cases stay for the police's look until mended, and a shot indoors dulls everyone within 2 m as it does Frank.
- Owner: rule now.
- Cost: cheap.
- Stage: 3.
- Not designed yet, a player will also try: digging a round out of a wall; telling the dying man to keep his mouth shut; giving the first witness a description to repeat to the second; going back to the scene to pick up a case he dropped.

### 9. The dial and the police after a shooting

- Questions: G39, G24, G28, G82, G83.
- What a player would try: shoot a man and watch what changes; hide in a yard while armed police close the street; point a pipe at an armed officer; lean on his bought constable afterwards; expect the national papers.
- What the design does not say: CS-23 says a gun killing moves the dial to War and War brings armed officers from outside; 2.13 and RT-12 move it to War only on a second shooting by another side, a man wounded by another firm's shot or more than two of Frank's men seen carrying, and CS-44 and 2.6.6 keep the armed cars local. That is the one contradiction. One deed alone never sets a street on edge (2.5.4), so shops shutting early after a first shooting is not stated. How long a contained place is searched, and whether dogs come, is not set; nor whether a pipe or other gun-shaped thing counts as a gun, how a police shot is reported, whether a bought constable's arrangement survives a shooting, or whether anyone from outside comes.
- Recommendation: bring CS-23's dial sentence into line with 2.13 and RT-12 (a gun killing alone moves the dial to Fired; armed cars are the station's), and let a shooting count as three deeds for 2.5.4 so one shooting sets the street on edge. After containment the police search the place once at first light, with no dogs; any gun-shaped thing pointed at them is read as a gun, and their own shot opens an inquiry by 2.6.8's inquiry rule. A bought constable's arrangement ends at a shooting he would have to write up; no outside force or national press comes except the long heat's squad.
- Owner: rule now.
- Cost: cheap.
- Stage: 3.
- Not designed yet, a player will also try: ringing 999 himself after the shot to set the story; staying at the scene to give a false account to the first constable; hiding the gun before the armed officers come and walking out with his hands up; paying Ellis's next week the morning after.

### 10. Rivals and crew with guns

- Questions: G62, G64, G79, G80.
- What a player would try: wait to see who the rivals shoot at; find his office front shot up at night; bring a gun into the firm and watch the drivers; lose a crewman to a bullet on a job he gave.
- What the design does not say: beyond CS-43's reasons to fire first, which targets an armed rival picks is not stated, and a warning shooting at a building or parked cab is not among a rival's acts. The drivers' and crew's answer to a gun in the firm is only Ron's refusal and general fear, and harder men drawn by it are not mentioned. A crewman shot on Frank's errand gives the others no stated cause.
- Recommendation: add a warning shooting to a rival's answers (RT2-08), at Fired or War only, at night on an empty building or parked cab, a deed against the firm read like a fire's seat, its target following the rival's want (the drivers when he wants the trade, the office when he wants Frank afraid, Frank only on a send to kill). A gun in the firm or a shooting on it is a heavy cause for each driver by temper (the frightened quit, hard men's regard rises), and a crewman shot on Frank's errand holds a cause against him unless Frank helps, visits or pays within a game day.
- Owner: rule now.
- Cost: cheap (bullet marks on a front reuse the cover marks).
- Stage: 3.
- Not designed yet, a player will also try: shooting up a rival's office in return; arming his drivers for the night shift; sending a crewman with a gun to collect a debt; writing for a gunman from outside the town (G21's letters).

### 11. Edges

- Questions: G84, G85.
- What a player would try: fumble a loaded gun in the cab; shoot a streetlamp, a pub sign, a gull or a parked police car.
- What the design does not say: friendly hits in a fight are covered, but a gun going off while handled is not. A shot at a thing follows its data and a broken lamp darkens its pool, but a police car or a sign has no deed reading beyond general damage, and a gull is never harmed with no word on what the shot does instead.
- Recommendation: a gun fires only on RT, so there is no accidental shot in the release. A shot at a thing is a damage deed against its owner (G19), police property read grave as stolen police kit is, and every such shot is heard by the bands like any other. A shot at a gull misses and the bird flies, as no animal is ever harmed (CS-28).
- Owner: rule now.
- Cost: cheap.
- Stage: 3; the accidental shot to the depth pass if he ever wants one.
- Not designed yet, a player will also try: shooting a padlock or a door lock off (no lock row; the tools table opens doors); shooting the office radio set; firing at the ferry or a bus, which are scenery; shooting at the bank's camera.

---

## Out, for the record

- G03: the farmhouse and sawing the barrels. No farm on the map (the Hook and the docks, 28 Oct; no new places, 30 Nov), no crafting (23 Sep), two guns only (decision 56).
- G09: the bookmaker's. Gambling is out entirely under canon's content rule; the unloaded and replica half is answered at G53 and G28.
- G49: the amnesty. No town-wide events but canon's (25 to 30 Nov); handing a gun in at the counter is answered in topic 6.
