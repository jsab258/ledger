# GUNFIGHT RULES, December 2026 (job H, the rules part)

Written 2 Dec 2026 for the gunfight pass (GUNFIGHT-BRIEF.md: his words of 1 Dec, "yes gunfight feel measurement is a good idea" and "guns sooner would be great"; end state A stands: guns rare and late, after fists and knives, AAA when used). This file holds the rules and the research. EDITS-GUNFIGHT.md carries them into BLUEPRINT-01, BLUEPRINT-02, BLUEPRINT-06, COMBAT-SYSTEM.md and tune.json as edit blocks.

What it does, in one paragraph: it replaces "men with guns shoot from where they stand and run when outmatched" with general rules for armed men (CS-36 to CS-44), all read from CS-09's temper and the chance rule, never per-scene scripts; it replaces the single shot reach of 177 m with three bands by gun, hour, weather, indoors and town noise (CS-45); and it sets down what the player meets in a gunfight and what still waits on the footage measuring on the PC (CS-46). Nothing here changes canon or a ruling. Guns stay out of the town until stage 3; the gun range lab (BLUEPRINT-06 6.11.6) builds these rules in stage 1, outside the story, as it already says.

Every number below is a first value for the loops to retune unless it carries a source. Every source carries its link and the date it was read (all read 2 Dec 2026). Anything not confirmed at source is marked unverified.

---

## 1. Shortfalls first

1. No feel number is measured from life. Draw, aim settle, sway, recoil and aim return, rate of fire, reload, the empty click cue: all wait on the footage measuring on the PC (section 5.3). Since 7 Dec the footage pass gives the revolver's rate of fire, reload and aim return as leads from game footage (section 5.3). The one sway figure here (about 1.0 degree steady) is derived from the combat simulator's gun table, not from footage or from life.
2. The sound bands rest on thin real figures. The open-country reach comes from one television test (Indiana State Police with a .45 pistol and an AR-15, not a .38 revolver or a shotgun, May 2017) and one vendor blog with no method and no date (ShotSpotter, now SoundThinking). The scaling into a town by day uses the Core's own distance law and an assumed gap of about 20 dB between a quiet range and a town street by day: that gap is judgement, not read at source. No 1990 background level for a British port street was read; the 1990 National Noise Incidence Study was reached only as shares of dwellings above 55 and 65 dB (Hansard and the BRE abstract). The sawn-off's factor over the revolver (1.4) is judgement. No source was found on how far off people recognise a gunshot as a gunshot; the near band's edge is judgement built on the echo research.
3. Pinning by fear rests on 1970s US Army research about rifle and machine-gun rounds passing soldiers in the field (Kubala and Warnick 1979, a review). It is not about pistols in a street. In that data the .45 pistol was the second least frightening weapon tested, after a flechette round.
4. Soft cover rests on one study: 9 mm, .22 and .44 Magnum at 15 ft against a modern police car door (Fogleman and others, 2005). Not a .38 Special, not a 1990 British car, and nothing on shotgun pellets through doors or wooden stalls.
5. Police in 1990: the national counts are read at source (Hansard 1991: 2,874 operations, police shots fired on 3 occasions). How armed officers were called out and how long they took rests on a 1987 answer about three forces' armed response cars and on the Hungerford report (rural Berkshire, 1987). No 1990 county force's armed response time was read. The 1983 and 1987 Home Office guidelines on issuing firearms were not read: unverified.
6. The behaviour numbers (will bands, how far a man runs to cover, how long a flank or a hunt lasts, how many shots a man counts) are judgement, to be run in the range lab and retuned.
7. Not simulated. The combat simulator (SIM/combat_sim.py, revision 1) has guns as hits by zone and range only; it has no armed-man AI. Every behaviour test below is owed, to be run by the range lab's bots (6.11.6) before stage 3.
8. Hand-overs, not done here: data/verbs.json owes a reload row and the four gun orders (the verb book is rendered from it, so the book is not edited by hand); sounds.json owes the shot's three band keys in place of sound.reach.shot; the blind gun-question set is a separate job (the brief).
9. RESEARCH-WOUNDS.md's gaps stand as they were (per-region gunshot mortality, shotgun range classes). This pass adds nothing to wounds.

---

## 2. What was read (all on 2 Dec 2026)

Sound and hearing
- The Indy Channel (Call 6 Investigates), "Was that a gunshot or fireworks?", 4 May 2017, https://www.theindychannel.com/news/call-6-investigators/was-that-a-gunshot-or-fireworks : Indiana State Police fired a .45 handgun and an AR-15 at the Pendleton outdoor range; a photographer stopped every quarter mile; shots were still heard two miles away; the piece says sound carries farthest when the ground is cooler, late at night or early morning; Marion County's 911 centre had 741 shots-fired calls in the month before. No wind, terrain or calibre-by-distance figures.
- SoundThinking (ShotSpotter) blog, "Is there more to ShotSpotter than meets the ear?", Brigid Menoni, no date, https://soundthinking.com/blog/is-there-more-to-shotspotter-than-meets-the-ear : handgun shots typically heard one to two miles off depending on calibre, shotgun and rifle shots up to five miles; human ears cannot pinpoint where a shot came from the way sensors can, and callers often say only "somewhere". A vendor's claims, no method.
- Carr and Doleac, "The geography, incidence, and underreporting of gun violence: new evidence using ShotSpotter data", Brookings, April 2016, https://www.brookings.edu/wp-content/uploads/2016/07/Carr_Doleac_gunfire_underreporting.pdf (abstract as returned) : in Washington DC only 12.4% of gunfire incidents brought a 911 call to report shots (9.3% to 18.0% by police district); the paper gives no such share for Oakland (checked at source 3 Dec 2026). A present-day American city, used only as a direction: most heard shots are never reported.
- McFadden, "Why did the earwitnesses to the John F. Kennedy assassination not agree about the location of the gunman?", Frontiers in Psychology 12, 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8637832 : of 190 witnesses only 64 gave any place for the gunman; echoes off hard surfaces carry the place of the wall, not the gun; the first sound to arrive dominates where it seems to come from; a single impulsive sound leaves front and back confused (a 25% reversal rate cited for attenuated gunshots); trained listeners in the 1978 re-enactment chose the right one of two places 86% and 93% of the time.
- Meinke and others, "Auditory risk estimates for youth target shooting", International Journal of Audiology 53 (suppl. 2), 2014, https://pmc.ncbi.nlm.nih.gov/articles/PMC4659434 : peak levels at the shooter's left ear: a .357 revolver firing .38 Special 164.7 dB standing (microphone 47 cm from the trigger); 12-bore shotguns 155.2 to 161.5 dB standing. Peak at the ear, not reach: used only to say the two guns are of the same order and the revolver is not the quieter by much.
- Hansard, HC Deb 9 December 1994 vol 251 cc380-1W, https://api.parliament.uk/historic-hansard/written_answers/1994/dec/09/noise-policy : from the 1990 national noise incidence study at 1,000 dwellings, under 1% of people were exposed to more than 65 dB LAeq at night and 10% to more than 65 dB by day. BRE abstract (Sargent and Fothergill), https://www.thenbs.com/PublicationIndex/documents/details?Pub=BRE&DocId=83081 : 56% of dwellings above 55 dB LAeq by day. Shares only; no street background level.

Fighting with guns
- RAND (Rostker and others), "Evaluation of the New York City Police Department Firearm Training and Firearm-Discharge Review Process", 2008, https://www.rand.org/content/dam/rand/pubs/monographs/2008/RAND_MG717.pdf (read pp. 14 to 15) : NYPD hit rate 1998 to 2006 was 18% in gunfights and 30% when the man did not fire back; 37% at seven yards or less, 23% beyond; in 2006 an average of 11.1 shots per gunfight against 4.7 when the man did not fire back. Trained officers, present-day New York: a direction for how badly people shoot when shot at.
- Kubala and Warnick, "A further look at the prediction of weapons effectiveness in suppressive fire", US Army Research Institute TR-79-A19, May 1979, https://apps.dtic.mil/sti/pdfs/ADA071116.pdf (read to about 100,000 of 112,678 characters) : suppression is temporary (p. 1-2); one model sets a minimum of about 3.6 s, lengthened about 0.6 s for each further close round (p. 1-4); most models use 10 to 60 s, called best guesses (p. 1-4); for the M60 a miss at 6 m gave a 0.5 chance of suppression and under 1 m was needed for 0.9 (p. 2-9); the loudness of passing rounds was the main thing that made them feel dangerous (p. 2-3); the .45 pistol rated second lowest on perceived danger (index 27, above only the XM645 flechette at 23; p. 2-4, Table 2-3).
- Fogleman, Craigie and Stobbe, "An investigation of the effectiveness of police cruiser doors as protection from handgun attack", International Journal of Occupational Safety and Ergonomics 11(4), 2005, pp. 451 to 456, https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-b32303c9-f22c-4d5a-a905-3cd5de580d52/c/Fogleman.pdf : 41 of 60 rounds (68%) from .22, 9 mm and .44 Magnum went through the doors at 15 ft at 45 and 90 degrees; calibre mattered (odds against the .22: 9 mm 6.3, .44 Magnum 42.5, both significant) and the angle did not (90 against 45 degrees, odds 3.1, not significant).
- Officer.com, "Cover vs. concealment on a police patrol SUV", no date read, https://www.officer.com/vehicles-fleet/article/53081819/cover-vs-concealment-on-a-police-patrol-suv : the engine and wheels are the parts of a car likely to stop rounds. A trade magazine, used as a direction only.

Police and armed crime, 1987 to 1991
- Hansard, HC Deb 14 October 1991 vol 196 cc26-7W, https://api.parliament.uk/historic-hansard/written-answers/1991/oct/14/police-officers-firearms : England and Wales, 1990: 7,411 authorised firearms officers, 2,874 operations against people known or believed to be armed, shots fired by police on 3 occasions (1989: 7,311, 2,583, 4).
- Hansard, HC Deb 2 March 1987 vol 111 cc469-70W, https://api.parliament.uk/historic-hansard/written-answers/1987/mar/02/police-armed-response : armed response cars ran in three forces (Nottinghamshire, West Yorkshire, Hampshire), two or three cars at a time, two firearms officers each, revolvers and (in two forces) a shotgun; all weapons in locked boxes opened only on a senior officer's authority; weapons drawn from the box twice in a year in Nottinghamshire, twelve times in Hampshire.
- Hansard, HC Deb 21 March 1994 vol 240 c30W, https://api.parliament.uk/historic-hansard/written-answers/1994/mar/21/police-firearms : by 1994, 31 forces ran armed response vehicles. So in 1990 a county force may or may not have had one: unverified for any given force.
- Colin Smith, Chief Constable, Thames Valley Police, report on the shootings at Hungerford, 19 August 1987, via JESIP, https://www.jesip.org.uk/uploads/media/incident_reports_and_inquiries/Hungerford%20Shootings.pdf : first 999 call 12.40 (para 44); unarmed local officers on scene about 12.55 (para 49); first armed officer about 13.20, a second 13.28, five more by 14.00 (para 51), from headquarters 34 miles off (paras 3, 51); containment of the school complete by 18.00 (para 63); two prime witnesses were not at first surprised by gunfire, which was not unusual from the Common (para 45); some 999 calls reported shootings up to 40 minutes after they had stopped (para 48); the coroner's remark that the public cannot have an unarmed police and expect armed officers at the drop of a hat (para 70).
- Hansard, HC Deb 10 November 2000 vol 356 cc424-5W, https://api.parliament.uk/historic-hansard/written_answers/2000/nov/10/armed-robbery : robberies recorded in England and Wales in which firearms (air weapons included) were used: 3,939 in 1990.
- Hansard, HC Deb 24 January 1983 vol 35 c264W, https://api.parliament.uk/historic-hansard/written_answers/1983/jan/24/armed-robberies-statistics (England and Wales table, checked at source 3 Dec 2026) : robberies with firearms where the weapon was fired: 47 of 1,083 in 1979, 77 of 1,149 in 1980, 103 of 1,893 in 1981 (54 of 1,317 is the same year's Metropolitan Police District row); 227 of 4,125 over the three years, 5.5%. About one in twenty: in a British armed robbery of the time the gun was nearly always shown, seldom fired.

---

## 3. How armed men fight

These are general rules. Each reads the same temper (CS-09: nerve, friends standing, the menace faced, hurt, numbers, Frank's menace, grudge), the same sight and sound map (G12, FOUNDATION B.4) and the same body rule (CS-05, CS-31) as everything else. They apply to everyone: Frank's men, a rival's men, a constable, a man defending his shop. Nothing is written for one scene or one person. Every choice is fixed by state the player can see or hear; the only chances are the violent-end ones the chance rule already allows (where a shot lands once the barrel points, what a hit does), fixed to the save.

### CS-36 The armed man's choice

How it works: every half second each man in a confrontation where a gun is shown or fired, who is not mid-act, chooses by his will to fight (CS-09), with these terms for guns:
- Menace faced: 1.0 for each gun he holds is pointed at him (barrel line within 1 m of him), 0.9 for a gun shown and not pointed (CS-10's weight), plus the fear of near misses (CS-39).
- Friends standing: an armed friend in sight counts 1.0, an unarmed friend 0.5 (first values).
- Outnumbered: by guns, not by men: guns against him minus guns on his side.
He then chooses by band (first values):
- 0.6 or more, press: shoot when he has a line and his aim has settled; move to nearer cover (CS-38); flank (CS-38); rush a man he holds to be empty (CS-40).
- 0.35 to under 0.6, hold: stay in cover, show to shoot only when the target shows, call for help, give or take orders.
- 0.15 to under 0.35, keep down: stay in cover and do not show; he may fire without looking (over the top or round the edge, the barrel pointing where his arm is, not where he sees: wild) only when his grudge is 0.6 or more.
- under 0.15: run by a way out the shooter's line does not cover; with none, yield (CS-42).
A man without a gun facing one chooses the same way with no shoot option: run, take cover (CS-37), freeze, yield or beg.
Readable shots (the gun version of CS-03's readable blow): an aimed shot at anyone is preceded by the arm coming up and steadying for at least the aim-settle time (gun.aim_time_s, owed from footage, working 0.4 s). A man who fires before his aim settles fires a snap shot at three times his sway (first value). So Frank always gets a chance to see a barrel come up, as he always gets the wind-up of a blow; he can still be hit by a man he never looked at.
Standard: no armed man stands in the open shooting; every choice reads from stance, cover and voice; no shot at Frank without a visible raise. Test: B (range lab): a lone armed man of nerve 0.5 under no fire, with cover within 6 m, reaches it before his second shot in 9 of 10 runs; the same man with nerve 0.2 never shows while a gun is pointed at his cover; S: every shot in 200 lab fights logged with its raise time, none under the aim-settle time unless flagged snap.
Law 3, with law 1 and law 5. Rules: G26, G19, G12. Stage 1 in the range lab, stage 3 in the town.

### CS-37 Cover, hard and soft, taken as a man takes it
Superseded on 3 Dec 2026: COVER-PENETRATION-2026-12.md section 6 (cover by material class) replaces this part, and EDITS-GUNFIGHT.md as amended by REVIEW-GUNFIGHT-COVER-2026-12.md carries that text, not this one. The text below is kept as the record of 2 Dec and is not carried into the blueprint.

How it works: cover is anything between a man and the line of a shot. Each prop and wall in the data carries a cover kind:
- Hard: brick, stone or concrete walls, a quay bollard, a crane leg, the front of a car over its engine and its wheels. A hard thing stops a revolver bullet and shotgun pellets.
- Soft: a car door or body panel, a wooden door, a market stall, a fence, a shop window, a dustbin. A soft thing hides a man but does not stop a shot: a revolver bullet goes through about 2 times in 3 (Fogleman 2005: 68% of handgun rounds through police car doors at 15 ft), harm one level lower on the far side (first value); shotgun pellets through thin wood or a car door at under 5 m, stopped by it beyond 15 m (judgement, no source read).
Taking it: a man shot at or shown a gun moves to the nearest cover that hides him from every gun he holds to be on him, if it is within 6 m (first value), hard before soft at equal distance. Low cover (under 1.2 m: a car, a wall, a stall) is used crouched. A man in cover is hidden by the sight map like any figure; a shooter aims at where he last saw him or heard him. Showing to shoot from cover exposes only the zones that clear its edge (head and the shooting arm round a side; head and both arms over a top), so a shot at a man firing from cover hits the head or arm or the cover itself (CS-31's arm rule: an arm hit makes him drop the gun). No snap-to-cover key (CS-29). The fixed aiming shoulder (his ruling of 24 Nov) applies to everyone: leaning out from the right side of cover shows the head and right arm; from the left side a man shows more of his body. Frank shares the rule.
Standard: a man takes cover as a man does, readable, and soft cover is no safe place. Test: B (range lab): 200 steady revolver shots at a target behind a car door pass 68% within 5 points; 0 of 200 through a brick wall or a car's engine end; S: every prop in the props list carries a cover kind (hard, soft or none).
This changes CS-23's "anything solid ... blocks a shot", for him to overturn. Law 2 (things), with law 5. Rules: G13, G12, G19. Stage 1 lab, stage 3 town.

### CS-38 Moving cover to cover, and flanking

How it works:
- Moving: a man at press, or a man whose cover is flanked (a gun has a line to him) or being shot through (soft cover), moves to the next cover that brings him nearer his aim or out of the line. He goes when no gun he knows of is pointed at the gap: during a reload he sees, after a click he hears, while the shooter is pinned (CS-39), or under a friend's covering fire (CS-40). The dash is a run (5.5 m/s, tune walk and run rows) plus 0.5 s to get up from a crouch (first value); he is in the open for that long.
- Flanking: a man at press whose target is held (pinned, or kept covered by a friend's fire) takes the shortest path to a place with a line to the target that the target's cover does not cover, keeping out of the target's sight as the sight map gives it (behind cars, through a yard, round the block). He gives up and holds if the path is longer than 40 m or takes over 20 s (first values), if his will falls to hold, or if the target moves. His run is heard by the noise rules (a run about 14 m by day, twice at night, more on gravel or a metal deck), so the man being flanked can hear him coming; nothing is shown on screen.
- One man does not flank alone against a target he cannot keep held: flanking needs a friend's fire or a pinned target (so a lone gunman holds or moves cover to cover).
Standard: men move only when the gap is safe as they hold it; a flank is always heard or seen if the target listens and looks. Test: B (range lab, a yard with two cars and a wall): two armed men against a pinned target reach a flanking place within 20 s in at least 7 of 10 runs; S: no flanker path crosses the target's sight while the target is unpinned and facing it; S: every dash starts only in a gap (reload, click, pinned shooter, covering fire).
Law 3, with law 1. Rules: G12, G26. Stage 1 lab, stage 3 town.

### CS-39 Pinned by fear

How it works: a shot passing close frightens. A near miss adds to the menace a man faces (CS-36): 0.25 for a shot within 1 m of him or striking his cover, 0.1 within 3 m (first values; the 1979 review: suppression likely only with misses under about 1 m, half the time at 6 m for a machine gun, so a pistol's reach is set tighter). The fear lasts 3.6 s after the last near miss, plus 0.6 s for each further near miss within that time, at most 10 s (the CDEC model in Kubala and Warnick 1979, p. 1-4; the cap is a first value inside their 10 to 60 s). A shotgun's charge counts as one near miss, measured from the nearest pellet of its pattern, however many pellets pass; its louder report adds 0.05 (judgement). So each barrel fired is one near miss, never hundreds. While the fear lasts his will may sit in keep-down: he does not show, and the man who pinned him has his gap to move. It wears off on its own: suppression is temporary.
Frank: the player has no fear term; being shot at shows in Frank's hands instead. A near miss on Frank adds half again to his sway for 1 s (first value), shown as a flinch, so firing back at once is worse than waiting a beat. The same flinch applies to everyone.
Standard: a man kept under close fire stays down; one who is not shot at comes up again within seconds. Test: B (range lab): a man of nerve 0.5 in cover, given three near misses in 2 s, does not show for at least 4.8 s after the last; with no near miss for 4 s he shows to fire within 1.5 s of the target showing; S: the flinch is in the sway log.
Law 3, with law 5. Rules: G26. Stage 1 lab, stage 3 town.

### CS-40 Crews with guns, orders and counting shots

How it works:
- Who leads: in a group of armed men, the one with the highest standing in their firm (data) gives orders; Frank leads his own (1.7.1).
- Orders are speech: "Cover me", "Go round", "Hold", "Go!" (rush), "Out!" (withdraw). Each is a shout at its reach on the sound map (35 m by day, twice at night), so the other side hears them too, and Frank can act on what he hears. A man obeys by the same rule as Frank's crew (CS-09: regard and loyalty to the one ordering, against his own will): a frightened man does not go round, an angry one may go early.
- Covering fire: a man told "Cover me" fires at the target's cover each time it shows, and at it every 1.5 s while his friend is in the open (first value), counting his own rounds.
- Friends in the line: nobody fires with a friend within 1 m of his line (first value), unless his will is in keep-down and he fires without looking; the sawn-off's spread can still take a friend (CS-31), as it can take anyone.
- Counting shots: every man in hearing holds the number of shots he heard from each gun (a heard holding, B.4), and what kind of gun he saw. A man who holds that a gun is empty (six from a revolver, two from a sawn-off, or a click heard, or a reload seen) treats its holder as unarmed until he sees or hears it loaded: at press or hold he rushes or moves, at press he shouts "He's empty!" to his friends. Frank can do the same, and can be caught by a man who kept one back: a count is what was heard, not what is in the gun.
- Outfits differ by temper data, never by code: the dockside syndicate's men come in numbers (more men, so more friends standing); Cammack's crew are quick to draw and quick to run (low nerve, high grudge); Agar's men seldom carry and send for help or the police (CS-11's habits, read through the same terms).
- When the leader goes down, or half the guns on a side are down or empty, every man's friends term falls (CS-11's rule).
Standard: a crew with guns acts together by heard orders and readable moves; numbers and the count of shots matter. Test: B (range lab): two men and a leader against Frank: the leader's "Go round" is heard by Frank's position at 30 m by day; a flanker of nerve 0.3 refuses it and holds; after Frank's sixth shot, a man at press rushes within 1 s; with Frank holding his sixth round back, nobody rushes; S: no man fires with a friend within 1 m of his line except at keep-down.
Law 3, with law 1. Rules: G12, G26, G10, G08. Stage 1 lab, stage 3 town.

### CS-41 Hunting a man who has hidden

How it works: when the man they fight goes out of sight, each armed man holds where he last saw or heard him (law 1). The leader sends one man to watch the ways out of that place (the doors and street mouths the map gives, nearest first) and one or two to search it, moving by cover, looking into the likely places in order of nearness to the last-seen spot (doorways, behind cars, yards, an open door: the alert search of CS-12), calling out to him by name if they know it ("Come out, Nowak": a threat act, CS-10). A footstep, a breath or a dropped thing inside a hunter's hearing turns him to it (CS-12). The hunt ends when the hunters' will falls to keep-down (one of them hit, a near miss from the hidden man), when a constable or a police car is seen or heard, when he is found, or after 120 real s (first value, the same span as the police search after a lost chase, DP5-C03). At War the span is doubled (first value). A hunter who has ended the hunt withdraws by the way he came, and holds the place as where the man was.
Standard: hiding works and fails by the senses, as stealth does; the hunt has a readable end. Test: B (range lab, the yard): a hidden Frank who stays still in a dark doorway and makes no sound is not found in 120 s in at least 6 of 10 runs; one who moves on gravel within a hunter's hearing is turned on; S: the hunt ends at once when a constable is seen.
Law 1, with law 3. Rules: G12, G16. Stage 1 lab, stage 3 town.

### CS-42 Giving up when there is a gun about

How it works:
- At gunpoint: a man with no gun raised, a gun pointed at him from within 8 m (first value), yields (hands up, a weapon dropped) unless his will stays at hold or above. A man of nerve 0.8 or more may call the bluff by temper (CS-10). A hold-up is CS-10's threat with menace 1.0, unchanged: at the start of the game a revolver shown folds 68% of lone men, 12% of two together (simulator).
- An armed man who gives up drops his gun where he stands (a thing on the ground, CS-08) and puts his hands up. A man who yielded may go for the gun again when the gun on him turns away or Frank is busy, if his grudge is 0.6 or more and his nerve 0.5 or more (first values); that is a deed the watchers see.
- Running: a man below 0.15 runs by the way the shooter's line does not cover; a man with a leg hit cannot (CS-31) and yields or crawls.
- Frank's own yield (hands up) is answered by the other side's temper and purpose (CS-14): a robber robs, a rival's men may take him, a man defending himself leaves. Frank cannot die (CS-15).
- Most hold-ups end with no shot: in England and Wales the gun was fired in about 1 in 20 robberies with firearms (47 of 1,083 in 1979, 77 of 1,149 in 1980, 103 of 1,893 in 1981; Hansard 24 Jan 1983). The rules reach that by temper: a shown gun mostly folds people.
Standard: a way to give up at every moment, both ways; a hold-up is mostly a threat, rarely a shooting. Test: B: 200 seeded hold-ups of a shopkeeper at the start of the game end with the gun fired in under 1 in 10 (by the temper rules, not a cap); S: a dropped gun is a thing anyone may take.
Law 3, with law 2 and law 6. Rules: G26, G13, G19. Stage 3 (hold-ups in the town are 1.6.15's; the range lab's hold-up drill is stage 1).

### CS-43 The War stage, for men with guns

How it works (2.13's War, the dial at 3, made general):
- Who carries: each firm's named carriers carry on firm business after dark and at meetings (2.13: a few named men on each side, and everyone knows who); data names them (first value: the head's man and up to two more). Frank's men carry only what Frank gives them (CS-21); more than two of his seen carrying moves the dial to War (RT-12).
- When a man fires first. Below War a man with a gun fires only when (a) he is fired on, (b) a gun is pointed at him or at a man he guards and his will is at press with grudge 0.6 or more (otherwise the standoff of CS-10), (c) he is attacked with a weapon within 2 m and cannot run, or (d) his errand is to shoot (a send to kill, CS-21). At War two more: (e) a known carrier of a rival firm draws within his sight: drawing is answered by firing; (f) a man he holds to have shot one of his firm comes within 20 m (first value) and his will is at hold or above.
- The hunt lasts twice as long (CS-41).
- The town: at War a bang in the middle band is read as shots (CS-45); nobody but an officer on duty goes to look; watchers run sooner and fewer people are out after dark (2.13). The dial falls one step after about two quiet game weeks, never to 0 (2.13).
- The police at War: an armed car works the Hook and stops where the station's records place the most shots and carrying, first values the dock gate and the north road junction (2.6.6, RT2-17), so a gun call is answered at an ordinary call's speed (CS-44).
Standard: War changes who carries and when men fire first, never what a hit does (D3). Test: B: the dial forced to Fired and to War with the same seeded meeting of two firms' carriers: at Fired a draw brings a standoff and no shot unless fired upon; at War the draw is answered by a shot within 1 s; S: the dial never moves on a deed nobody saw or heard.
Law 3, with law 1. Rules: G27, G10, G15. Stage 3.

### CS-44 What the police do when shots are fired, 1990

How it works:
- The call: a reported gun call is any report holding a gun seen or a shot recognised (a near-band hearing, or a middle-band hearing read as shots, CS-45). It is taken in R15's order with a deed in progress, after a person hurt or a body.
- The unarmed officer first: the nearest constable or car goes as for any call and radios as he goes. He comes to the edge of the place by cover; once he holds that there is a gun (seen, or a shot heard in his near band) he stops, takes cover, keeps people back, watches and waits for armed officers. He closes in only at nerve 0.8 or more with a person down in his sight (first value). Unarmed constables carry a truncheon, a radio and a whistle (2.6.6, his ruling of 25 Nov).
- Armed officers: no armed officer before the dial reaches Fired (2.6.6); the shot that is heard moves it there. Weapons are drawn from a locked store on a senior officer's word (the 1987 answer on armed response cars), so armed officers arrive later than an ordinary call: about 2.5 times the ordinary call's time, never sooner than the ordinary call plus 3 real minutes (first values, from Hungerford: unarmed officers about 15 minutes after the first call, the first armed officer about 40). At War the armed car is already out and answers as an ordinary call.
- What armed officers do: contain (cover the ways out of the place: street ends, the building's doors), challenge before any shot ("Armed police!", a shout at its reach), call the man out, and wait. They fire only at a man who points or fires a gun at an officer or another person in their sight. A man who drops his gun and shows his hands is arrested (RT2-17's 12 hours, always a charge). They enter a building at night only when someone inside is in danger; otherwise they search it by daylight (judgement; Hungerford's school was contained for hours before it was entered). In 1990 police fired in 3 of 2,874 armed operations in England and Wales (Hansard 14 Oct 1991): the rule makes a police shot rare because men mostly give up or hide, not by a cap.
- After: the spot is watched and the next morning's knocks follow (2.6.10); Ellis rises a step (2.13); casualty reports a gunshot wound (CS-30, 2.18); the charges are CS-23's (Firearms Act 1968 ss.16 to 19, unverified maxima marked there).
Standard: police answer a gun slowly, carefully and rarely shoot; nothing of it shows on a map. Test: B: the dial at Fired, a seeded shot on Quay Street at 23:00: the constable stops in cover at his near band's edge; armed officers arrive no sooner than the rule allows; in 200 seeded containments where the man yields or hides, police fire 0 times; S: the challenge is heard before any police shot in every log.
Law 1, with law 3. Rules: G15, G16, R15. Stage 3.

---

## 4. Gunshot sound in bands (CS-45)

### 4.1 From the real figures to the bands

Real reach in open country: a handgun is heard one to two miles off (ShotSpotter's blog, a vendor); in the Indiana State Police test a .45 was still heard two miles off (May 2017). Call it 1.6 to 3.2 km, quiet countryside, a single listener who is listening.

The Core's own distance law: FOUNDATION B.4's values, as WI-P09 quotes them, are a wall or shut door 22 dB, about 0.15 of reach, and an open door 8 dB, half of reach. Both fit one law: a sound's reach halves for every 8 dB it loses (2 to the power of minus 22 over 8 is 0.149). This pass uses that law, so gunshots obey the same sound map as every other noise.

Into a town by day: a quiet range against an ordinary town street by day is taken as about 20 dB more background noise (judgement: 56% of 1990 dwellings had over 55 dB LAeq by day, 10% over 65; no range background was read). 20 dB at 8 dB a halving cuts reach to about 0.18: 1.6 to 3.2 km becomes about 280 to 570 m. The far band's edge for a revolver by day is set at 400 m.

The middle and near edges: the middle edge is kept at 180 m (the old 177 m, rounded): a shot there arrives about 9 dB above barely heard, loud and sharp but with the street's echoes on it, so it is a bang a man may take for a shot or a car backfiring, and he holds only the rough way it came (McFadden 2021: echoes carry the place of the wall, the first sound to arrive decides where it seems to be, and a single crack leaves front and back confused). The near edge is set at 60 m, about 22 dB above barely heard (the same margin as a wall): close enough that the crack is unmistakable and the direct sound beats its echoes, so he knows it for a gunshot and can place it. Both edges are judgement; no source on recognition distance was found.

The sawn-off: its report is taken as about 4 dB stronger than the revolver's, a factor of 1.4 on every edge (judgement: the blog gives shotguns a longer reach than handguns, the peak levels at the ear are of the same order, Meinke 2014).

### 4.2 The bands

The edges are path distances on the sound map (the Core's path, round corners and through openings), for a shot fired outdoors, in ordinary town noise by day:

| Gun | Near: a gunshot, placed | Middle: a bang, shot or backfire, rough direction | Far: a bang |
|---|---|---|---|
| Revolver, by day | up to 60 m | 60 to 180 m | 180 to 400 m |
| Revolver, by night | up to 120 m | 120 to 360 m | 360 to 800 m |
| Sawn-off, by day | up to 85 m | 85 to 250 m | 250 to 560 m |
| Sawn-off, by night | up to 170 m | 170 to 500 m | 500 to 1,120 m |

The same multipliers as every sound, no new ones except busy noise:
- Night: noise.night_factor (2) on every edge, as for every sound (the Indiana piece: sound carries farthest when the ground is cool, late at night or early morning).
- Rain: noise.rain_factor (0.6); drizzle noise.drizzle_factor (0.8).
- Busy noise (new, first value 0.7): where and when the data marks a place busy (the docks in working hours, the market, the crane running, the road at rush hour), every edge times 0.7.
- Indoors: a shot inside a building reaches the street through the sound map's openings (B.4: a wall or shut door about 0.15 of reach, an open door 0.5, a closed window halves again from inside). So a revolver fired in a shut room by day is a gunshot to the next rooms and next door, and a far bang to the street within about 60 m; with the street door open it is a middle-band bang to about 90 m.
- Where bangs are usual (the scrap yard and the docks in working hours, data): a single bang in the middle band is read as the place's own noise (Hungerford: gunfire from the Common was not unusual, so two prime witnesses were not at first surprised).

### 4.3 What each band makes a hearer do, through the existing rules

Every hearer writes a heard holding (2.2.4's system pass line), with the band's certainty (2.3.2's words) and the count of bangs.
- Near: he holds "a gunshot" at sure, with its place (the node the sound map's path starts from) if the path from it to him has at most one turn, else the way it came, and how many shots. Then: (1) fear: he reads it as a weapon seen (2.5.3): within 30 m or with a line of sight to the place (first value) he flees away from it toward a door, or drops behind cover by CS-37; (2) look: an officer on duty goes, radioing first (CS-44); anyone else stays in, or looks from his window or door at nerve 0.5 or more; nobody walks toward a gunshot except at nerve 0.8 or more with a tie to someone at the place (first value); (3) report: weighed by 2.5.2's report term with seriousness 0.7 (shots fired at someone, as a wounding), set off at once at law over 0.55, the way chosen away from the shot (a home phone, then the nearest box not toward it); (4) tell: by mouth, as usual; (5) a sleeper wakes (WI-P09). A near hearing is enough to move the dial to Fired.
- Middle: he holds "a bang" with the way it came (the direction of the opening the sound reached him through, wrong whenever the path bends) and how many bangs. He reads it as shots, at thinks so, when two or more bangs come within 3 s (first value), when a scream or a shout follows within 10 s, or when the dial is at Fired or War; otherwise as a car backfiring, at thinks so. Read as shots: he stays in, and only an officer goes to look; a report is weighed at seriousness 0.5; a tell errand ("Did you hear that?") as usual; a sleeper wakes. Read as a backfire: 2.2.4's look errand by nerve, nothing else. A middle hearing alone never moves the dial; it becomes a gunshot in his memory when someone he believes tells him so (a near hearer, an officer, the paper), at the told strength.
- Far: he holds "a bang, far off", the hour, and the count if two or more. No errand, no waking. It matters later: told that there were shots, he holds that his bang was one, and "I heard a bang about eleven" becomes a time on a case (2.6.11's alibi window, R03).

The reach of the rule in play: Carr and Doleac found only 12% of gunfire incidents in Washington DC brought a call to report shots. The Hook in 1990 has few guns, so a gunshot is shocking, and the report term decides it person by person; the test below checks the shape, not a target rate.

Standard: a shot is heard in three bands by gun, hour, weather, indoors and busy noise; each band changes what people hold and do; the player hears every shot at the same strength the rule hears it (ER-SND-01), and with "sound shown" on, the words say "a gunshot, close", "a bang, that way" or "a bang, far off". Test: S: golden rows for each band, gun, day and night, indoors and out; B: a seeded revolver shot on Quay Street at 23:00 with the town data brings at least one report errand in 9 of 10 runs; a shot heard by nobody nearer than the far band brings none; S: the dial moves to Fired on a near hearing and never on a far one; H: in the range lab's heard-from-afar drill he hears the three bands and names them blind 4 times in 5.
Law 1, with law 5. Rules: G12, G02, G15, G27. Stage 3 in the town; the band rows exist in data from stage 1 for the range lab's drill.

### 4.4 Data rows (tune.json, group gun.sound and gun.heard)

| Key | Value | Unit | Basis |
|---|---|---|---|
| gun.sound.near_day_m.revolver | 60 | m | judgement on McFadden 2021 |
| gun.sound.middle_day_m.revolver | 180 | m | the old 177 m, rounded |
| gun.sound.far_day_m.revolver | 400 | m | Indiana State Police 2017 and the blog, scaled by the Core's law |
| gun.sound.near_day_m.sawn_off | 85 | m | revolver times 1.4 |
| gun.sound.middle_day_m.sawn_off | 250 | m | revolver times 1.4 |
| gun.sound.far_day_m.sawn_off | 560 | m | revolver times 1.4 |
| gun.sound.sawn_off_over_revolver | 1.4 | ratio | judgement |
| gun.sound.busy_factor | 0.7 | ratio | judgement |
| gun.sound.shots_read_within_s | 3 | s | judgement |
| gun.sound.scream_confirms_within_s | 10 | s | judgement |
| gun.sound.placed_max_path_turns | 1 | count | judgement on McFadden 2021 |
| gun.heard.seriousness_near | 0.7 | number | 2.5.2's scale (as a wounding) |
| gun.heard.seriousness_middle_as_shots | 0.5 | number | 2.5.2's scale (as an assault) |
| gun.heard.flee_within_m | 30 | m | judgement |
| gun.heard.look_from_window_nerve | 0.5 | number | judgement |
| gun.heard.walk_toward_nerve | 0.8 | number | judgement |

The armed men's rows (group gunfight), the sway rows and the police response rows are listed in EDITS-GUNFIGHT.md's tune.json block, each with its source label.

Superseded: gun.shot_reach_day_m (177) and gun.shot_reach_cap_m (250) keep their values for the alias sound.reach.shot until sounds.json reads the band keys (hand-over).

---

## 5. What the player meets

### 5.1 How a fight with guns feels in the design (CS-46)

- Drawing: held LT on the pad (semicolon on keys) draws from under the coat. It is a shown act that cannot be undrawn unseen (CS-02): everyone who sees it holds a gun shown, and the dial moves to Shown.
- Aiming with no crosshair: the camera goes to the aim row from one fixed shoulder (his ruling of 24 Nov). The barrel sways and the shot goes where the barrel points (CS-23). Sway shows in Frank's arms and the gun: steady after his aim settles, about 1.0 degree (a first value derived from the simulator's table, below), larger while he moves, when his wind is low, for 1 s after a near miss (CS-39), and on a snap shot before the aim settles (three times). An optional dot stays off by default, and the aim assist's three steps come with guns (AX-05).
- Each shot: the report at its bands, a kick of the barrel (recoil) and its return to aim. A shot fired before the barrel returns is a worse shot: that, not a cap, is the rate of fire.
- The six shots: no count on screen. The player counts; the sixth is followed by the click (his ruling of 24 Nov). The men he fights count too (CS-40): a man who has heard six comes for him, and a player who keeps one back can catch him.
- Reloading: a shown action, round by round, which can be stopped after any round (a judgement that keeps the count honest: the cylinder shows its spent and live rounds while it is open). The sawn-off breaks open and takes two.
- Cover as a man takes it: Frank moves behind things; crouch behind low cover; no snap key. Aiming from cover leans him out from his shoulder, showing his head and arm; from the wrong side he shows more. Soft cover hides him and can be shot through, both ways (CS-37).
- Being shot: CS-31's zones decide; Frank goes down or is out, never dead (CS-15). A shot fired within 2 m of Frank leaves the world's sound dulled and ringing for about 2 s (first value, judgement, tied to the loud-noise softening setting, AX-04).
- The world answers by its rules: people near flee from the shot and toward doors; men with guns go to cover, shout orders he can hear, flank, count his shots, and give up when beaten; far off a bang is a bang.

The one sway first value: a steady sway of 1.0 degree (one standard deviation) reproduces the simulator's revolver table closely: at 8 m a torso taken as a circle of 0.25 m radius is hit 80% (simulator 79%); at 3 m an arm taken as a strip 9 cm wide is hit 61% (simulator 63%); at 8 m one leg as a strip 15 cm wide 41% (simulator 47% for the legs). Calculated for this pass; the range lab's test (6.11.6, within 5 points of the simulator, else the sway rows retuned) is the check.

### 5.2 Can-yous this pass adds (his principle, advisor 377)

| Can you | Fun | Fit | Animation |
|---|---|---|---|
| Count a man's shots and rush him on the sixth, or hold one back and catch him rushing | yes: reading the fight by ear | yes | reload set (round by round, one body), rush is the run |
| Hear the other crew's orders ("Go round!") and turn to meet the flanker | yes | yes | shout barks (voice), none new |
| Shoot a man through a car door, or be shot through one | yes, grimly | yes | reused hit reactions |
| Pin a man with close shots while a crewman goes round | yes | yes, late and rare | cover crouch and peek set (one body, shared) |
| Hide in a doorway while armed men search, and slip out when a constable's whistle ends their hunt | yes: tension | yes | reused stealth and search sets |
| Have a far-off witness's "a bang about eleven" become the time on your case | yes: the town's memory | yes | none |

Checked out: blind-fire tricks as a player verb beyond the rule (out: only men at keep-down fire without looking, and Frank's barrel points where his arm does); shooting locks or tyres as a feature (not a can-you this pass adds; a shot at any thing follows the thing's own data).

### 5.3 What still waits on the footage measuring on the PC

Each is a tune.json row with a working value today, marked owed. The footage pass of 7 Dec 2026 (feel-footage-2026-12/ROWS-GUNS.md, applied to tune.json by FEEL-ROWS-1 on 8 Dec) gave three of them (aim return, rate of fire, the revolver's reload) as leads, kept the draw and the click cue, and added the sawn-off's reload, each marked in the table; the rest stay owed. Measure in RDR2 (revolvers, a double-barrelled sawn-off) and GTA V (a revolver, a sawn-off), and GTA VI first if it is installed (rulings of 17 and 23 Nov: the higher bar wins). KCD2 is the bar for finish but holds no revolver or shotgun, so it gives no numbers here.

| Row | Working value | What to measure |
|---|---|---|
| gun.draw_s | 1.5 s (kept by the footage pass: RDR2's 0.13 to 0.16 s open-holster draw, a lead, does not fit a coat) | press to the gun up from under a coat |
| gun.aim_time_s | 0.4 s | gun up to aim settled (the readable raise of CS-36) |
| gun.recoil_deg | 3 | barrel kick per shot, revolver and sawn-off apart |
| gun.aim_return_s | 0.1 s (footage pass, GTA V, a lead; was 0.5 s) | kick back to settled |
| gun.rate_of_fire_per_s | 2.0 for the revolver (footage pass, GTA V and RDR Online, each a lead: the fastest checked cadence, which may be capped by the player's pace; was 1.5) | aimed shots a second at a man at 8 m |
| gun.reload_s | 2.7 s for the revolver from empty, band 2.3 to 2.7 (footage pass, GTA V and RDR2, each a lead; was 3 s); the sawn-off's break and two in gun.reload_sawn_off_s, 0.9 s (a lead, the lab choosing within 0.9 to 2.1) | to be split: per round for the revolver (not read) |
| gun.empty_click_cue_s | 0.3 s (kept by the footage pass as a design value, none found) | click to the hand's reaction |
| gun.hit_chance_by_distance, gun.hit_chance_moving_modifier | 0.9, 0.5 | replaced by sway rows (gun.sway_steady_deg and its factors); kept until the range lab fits them |
| gun.leg_shot_stops_runner_s, gun.arm_shot_disarms_chance | 1, 0.8 | CS-31 already decides these by zone; measure only the stagger and drop timings |
| new: gun.sway_steady_deg | 1.0 | sway when settled, by footage of a still aim |
| new: gun.sway_moving_times, gun.sway_emptied_times, gun.sway_flinch_times | 2, 1.5, 1.5 | sway walking, winded, after a near miss |
| new: gunfight.snap_shot_sway_times | 3 | before the aim settles |
| new: gun.near_ring_s | 2 s | how long a close shot dulls the sound |

---

## 6. What the edits change (EDITS-GUNFIGHT.md)

- COMBAT-SYSTEM.md: CS-23 rewritten in three places (the bands, armed men by CS-36 to CS-44, hard and soft cover); the parts count in "How to read this"; CS-36 to CS-46 added before the hand-over; a gunfight line in "Which blueprint parts this replaces".
- BLUEPRINT-01: 1.3.10's how-it-works and standard (the bands, cover) and a gunfight-pass line; RT-10's armed-men sentence; 1.4.3's shot reach; CS-36 to CS-46 as entries in the chapter's form before RT-09.
- BLUEPRINT-02: 2.2.4's shot reach and standard, and a gunfight-pass line with the band holdings; 2.5.3's line for a shot heard; 2.6.6's armed response timings and conduct; 2.13's Fired wording; RT-12's War line.
- BLUEPRINT-06: the gun range's built-from line and five new drills (hard and soft cover, a pinned man and a flanker, counting shots, a hunted man, heard from afar).
- tune.json: gun.kills_only_at_war, gun.shot_reach_day_m and gun.shot_reach_cap_m marked superseded; a note on sound.reach.shot; new rows for the bands, the hearer's reactions, the gunfight behaviour, the sway and the police response; an open point naming the hand-overs.

Not edited: canon.md, RULINGS.md, the verb book (rendered from verbs.json), sounds.json and police.json (not in the zip; hand-overs listed in shortfall 8).
