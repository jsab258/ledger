# COVER PENETRATION, December 2026 (job H, the cover part)

Written 3 Dec 2026 for the gunfight pass. GUNFIGHT-RULES-2026-12.md's CS-37 set soft cover from one study (Fogleman 2005: 68% of handgun rounds through police car doors). The owner asked for this to be researched properly: what stops a shot depends on the gun and load, the material, its thickness and the angle. This file answers that and gives the game a small table read from data, never a physics simulation.

What it does, in one paragraph: it sorts everything a man can hide behind in the Hook into eleven material classes, each with a thickness band where thickness matters; for each class it gives, for the .38 revolver, for each SG pellet and for a charge of birdshot, the chance a shot gets through and the harm left after it; it adds one angle rule (a glance under 10 degrees, a weaker shot between 10 and 30 degrees for glass and steel, no change above that) and one layers rule. It replaces CS-37's soft-cover paragraph with that table, keeps the rest of CS-37 (taking cover as a man does, low cover crouched, what shows round an edge, the fixed shoulder, no snap key), and lists what the player sees and hears so that the rule can be learned by looking and listening.

Every number below carries its source and the date it was read (all read 3 Dec 2026), or is marked first value (a game choice for the loops to retune), or unverified (seen but not confirmed at source).

---

## 1. Shortfalls first

1. No test of the period's load was found. The likeliest .38 load in 1990 Britain is taken to be a 158 grain lead round-nose bullet at about 230 m/s from a 4 inch barrel (Bailey and Ilyas 2003 give 271 J for it; the speed is worked from that). Every barrier test read used something else: a modern bonded hollow point in .38 (Speer), 9 mm, .22, .44 Magnum (Fogleman), rifles (Kashuba, FM 3-06.11). The .38 lead values are carried across by judgement, stated row by row. A lead round-nose does not expand, so it keeps its depth through thin barriers better than a hollow point does, but it flattens and glances on hard and angled surfaces more (Police magazine: a .38 round-nose bounced off a windscreen at a slight angle).
2. No test body's figure for a handgun against ordinary mild or weathering steel plate was found. The container-side value (plate steel, 1.5 to 4 mm) is the weakest row in the table: judgement, scaled down from an armour steel maker's figure (Industeel: 2.3 mm of their armour steel stops a .357 Magnum) and from Police magazine's note that tailgates and steel wheel rims stopped handgun bullets. It must be checked in the range lab before stage 3.
3. Birdshot through cover rests on magazine tests (McHale 2015, Gun Tests 2015), not on a test body. The distance edges for birdshot (3 m massed, 5 m stopped by board) come from one test with an 18 inch barrel; a sawn-off is slower and spreads more, so the true edges may be shorter. Unverified for a sawn-off.
4. SG: the pellet count and size (9 pellets of about 8.4 mm, 32 g, about 370 m/s) were seen only in a collector's listing and a retailer's listing in search results. Unverified. No test of SG or any buckshot through a car door by a test body was read; Police magazine calls 00 buckshot "moderately effective" against cars and says it went through a windscreen at 7 yards.
5. Sawn-off spread: no measured pattern sizes were read. Two forensic studies were reached only as abstracts (Forensic Science International 2021; AAFS 2017): both say distance (and choke) shape the spread more than barrel length, and one says the charge arrives as a single hole at 1 m or less. The spread per metre in section 5 is a first value.
6. Harm left is measured in the sources as depth in gelatin or water, never as wounds. The step from "kept its depth" to "harm full" and from "lost a lot" to "one lower" is judgement.
7. Period buildings and cars were not researched. Whether a 1990 car in the Hook has a laminated or a toughened windscreen, and whether a house's inner walls are plasterboard, lath and plaster or brick, are data per car and per building. Lath and plaster was not researched at all; it is put with plasterboard (unverified).
8. Angle: the critical angle figures (5 to 9 degrees; a windscreen glancing at 10 and pierced at 20) come from AAFS conference abstracts with 9 mm and unnamed pistol and rifle loads. Kunz 2012 (side window, 30 against 90 degrees) was read as an abstract only.
9. Ricochets are not followed. A glancing shot stops at the surface in this model (it makes its sound and mark). That is a game choice for cost and fairness, flagged for him to overturn.
10. What other games do is barely published. One developer Q and A (Battlefield V, 2018) was read. For GTA V and RDR2 only modders' pages were seen, in search results; for Hitman and Ghost Recon nothing on cover materials was found.
11. Not simulated. The combat simulator has no cover. Every test in section 6 is owed to the range lab's bots (BLUEPRINT-06 6.11.6).

Could not reach: the UK government's guide "Protection Against Bullets" (CPNI, now NPSA) failed to load (client error); the Sherman and Parrish shotgun wound table on medicalalgorithms.com did not load its table when opened (it was seen only in a search result); Forensic Science International 2021 (sawn-off spread) is closed access; Moreau and others 1985 (sawn-off patterns) had no download; DiMaio's "Gunshot Wounds" (1999) on archive.org was not opened (too large for one read); BS EN 1522 and 1523 themselves were not read.

---

## 2. The questions, written before reading

1. Against each of these, what does a .38 Special (period loads) do, and what does a 12-bore sawn-off do with birdshot and with SG: a 1980s car door and bodywork; the engine block and wheels; a laminated windscreen; toughened side windows; a shop's plate glass; a timber door and a timber fence; a market stall; a plasterboard stud wall; brick one brick thick and more; stone; a steel container's side; corrugated iron; a dustbin; wooden crates and fish boxes; a quay bollard?
2. For each, does thickness change the answer, and where are the edges a game can use?
3. Does the angle change it? For which materials (glass, thin steel), and for which hardly (the car door study)?
4. When a shot gets through, how much is left: depth kept, speed lost, aim bent? How does that map to harm levels (full, one lower, two lower)?
5. For the sawn-off: how does the pattern grow with distance, how fast do pellets weaken, and where does birdshot stop getting through thin cover?
6. What can a player read: which things look like cover and are not; how do other games (RDR2, GTA V, The Last of Us, Hitman, Ghost Recon) mark hard and soft cover, if published?

---

## 3. What was read (all on 3 Dec 2026)

Barrier tests by makers, test bodies and forensic studies
- Speer (Vista Outdoor), Gold Dot law enforcement poster, "FBI Test Events", no date, https://le.vistaoutdoor.com/downloads/catalogs/GoldDotPoster.pdf : .38 Special +P 135 gr Gold Dot from a Smith and Wesson Model 640 (a snub), 860 ft/s: bare gelatin 11.00 in; behind two sheets of 20 gauge steel 12.00 in; behind two sheets of half-inch wallboard 10.00 in; behind three-quarter-inch plywood 12.00 in (expanded to .357 in, that is not at all); behind quarter-inch laminated safety glass 11.00 in, 131.0 of 135 gr kept. The maker's own data, a modern bonded bullet.
- Fogleman, Craigie and Stobbe, "An investigation of the effectiveness of police cruiser doors as protection from handgun attack", International Journal of Occupational Safety and Ergonomics 11(4), 2005, https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-b32303c9-f22c-4d5a-a905-3cd5de580d52/c/Fogleman.pdf (read again 3 Dec): six salvage doors (four Ford Taurus, two Chevrolet Lumina), each two sheets of 20 gauge steel about 3 in apart; 15 ft; .22, 9 mm and .44 Magnum at 45 and 90 degrees; 41 of 60 through (68%); calibre significant (odds against .22: 9 mm 6.3, .44 Magnum 42.5); 90 against 45 degrees odds 3.1, not significant; at 90 degrees the door never stopped the .44; rounds that did not get through still threw debris toward where the officer would be. Per-cell counts are only in figures not in the text.
- Kashuba (RCMP Firearms Section, Edmonton), Kuzik (University of Alberta) and Hatzinikolas (Canadian Masonry Research Institute), "Resistance of exterior walls to high velocity projectiles", no date, https://masoncontractors.org/public/documents/pdf/technical-resources/resistance_of_exterior_walls_to_high_velocity_projectiles.pdf : walls shot at 25 m, straight on and at 45 degrees; clay and concrete brick veneers stopped everything short of a .50 BMG from getting fully through; concrete brick and block not penetrated by rifles up to .30-06; 9 mm through wood-frame walls with 13 and 19 mm stucco; 12-bore buckshot through a vinyl-sided wood-frame wall; against 19 mm stucco, 4 of 12 buckshot pellets reached the insulation and none the inner drywall. No .38 Special and no birdshot; handguns were not reported against brick.
- Kunz, Zinka, Fieseler, Graw and Peschel, "Laminated safety glass as an intermediate target: a wound ballistic study", Journal of Forensic Sciences 57(5), 2012, abstract via NCJRS, https://ojp.gov/ncjrs/virtual-library/abstracts/laminated-safety-glass-intermediate-target-wound-ballistic-study : 9 mm loads through a car side window at 30 and 90 degrees; handgun bullets lose substantial energy through it, more at 30 degrees; aim held at 90 degrees, seriously impaired at 30. Abstract only.
- Diaczuk and Goldfrank, AAFS 2017 B39, https://aafs.org/sites/default/files/media/documents/AAFS-2017-B39.pdf : 9 mm full metal jacket against a windscreen: glanced off at 5 and 10 degrees, went through at 20.
- Wyant, AAFS 2018 B99, https://www.aafs.org/sites/default/files/media/documents/AAFS-2018-B99.pdf : critical angles (below which a bullet glances) of 5 to 9 degrees across wallboard, car steel, wood and two glasses, with common police pistol and rifle loads.
- Bailey and Ilyas, AAFS 2003 D5, https://www.aafs.org/sites/default/files/media/documents/AAFS-2003-D5.pdf : the .38 Special 158 gr lead round-nose factory load, 10.24 g, 271 J; quotes DiMaio and others (1982): a 113 gr .38 lead round-nose perforates skin at 58 m/s.
- PubMed 33477005 (Forensic Science International 2021, sawn-off No. 4 shot), abstract, https://www.pubmed.gov/33477005/ : five 12-bores cut down step by step; at 1.0 m or less the shot arrives as one hole; at 2.5, 5 and 10 m the pattern was clearly larger from the shortened barrels; distance and choke mattered more than barrel length.
- Carcamo, Sepulveda, Lizama, Figueroa (Policía de Investigaciones de Chile) and Diaz, AAFS 2017 D13, https://www.aafs.org/sites/default/files/media/documents/AAFS-2017-D13.pdf : birdshot spread from 12-bores with barrels of 33 to 72 cm at 5 to 15 m depends mainly on range and pellet size, barrel length negligibly. No pattern sizes given.
- Industeel (ArcelorMittal), Mars protection grades, May 2020, https://industeel.arcelormittal.com/products/protection-steels/attachment/mars-protection-grades/ : EN 1522 FB3 (.357 Magnum, 10.2 g at 430 m/s) and NIJ level II need 2.3 mm of Mars 500 armour steel at 0 degrees; FB4 3.0 mm. Armour steel, not mild steel; used only to bound the plate steel row.

Police and military training material
- US Army FM 3-06.11 (FM 90-10-1), chapter 7, via The Black Vault, https://www.theblackvault.com/documents/fm/fm30611/ch7.pdf (read to 100,000 of 103,016 characters): at 25 m a 7.62 mm rifle needs 45 rounds to get through a 9 in double brick wall and one round through a 3/8 in mild steel door; wood-frame buildings and single cinder block walls give little protection from 5.56 mm; 18 to 24 in of books stop 5.56 mm; a 7.62 mm round goes through a windowpane at 45 degrees and both sides of a car body; a single 7.62 mm round goes 13 in into pine board and 5 in into dry loose sand at 25 m. Rifle data: used only as direction (if a rifle needs dozens of rounds, a revolver needs more than it has).
- R.K. Campbell, "Lead vs. Steel", Police magazine, no date, https://www.policemag.com/339020/lead-vs-steel : real vehicles shot with police handguns, .223, .30-30, 00 buckshot and a slug. Engine block: bullets flatten on it. Windscreen: shots bend downward; a .38 round-nose bounced off at a slight angle; groups about three times larger through it; 00 buck went through at 7 yards. Side and rear glass almost always shatter on the first shot. Door: the window mechanism (the regulator) stopped every handgun bullet; away from it most handgun rounds go through both sides. Rear quarters: pistol rounds usually pass through both unless they hit the spare wheel or jack. Pickup and wagon tailgates stopped or resisted handgun bullets. Steel wheel rims stopped all handgun bullets; tyre tread stopped most. A trade magazine's own test, informal.
- Officer.com, "Cover vs. concealment on a police patrol SUV" (read 2 Dec, in GUNFIGHT-RULES): the engine and wheels are the parts of a car likely to stop rounds. Direction.

Magazine and informal tests (direction only)
- Gun Tests, "Handgun Bullets: How Do They Penetrate in Home Materials?", R.K. Campbell, 13 Oct 2015 (updated 2020), https://www.gun-tests.com/?p=23539 : Winchester .38 Special 158 gr lead round-nose, 707 ft/s: through 6 in of stacked half-inch wallboard and 6 in of pine; the 158 gr +P lead semi-wadcutter hollow point 10 in and 9 in. Against brick: calibres below .38 left pock marks, .38s began to do visible damage, 9 mm and .45 rarely got through and cracked a brick after two to four shots. 12-bore No. 7 shot: 2 in of wallboard; buckshot 12 in. Distances for handguns not given.
- Gun Tests, "Heavy 38 Special Loads Tested", Todd Woodard, 22 Feb 2022, https://gun-tests.com/?p=113801 : in water jugs from a 4 in revolver, a 158 gr lead semi-wadcutter at 799 ft/s went more than 42 in; a 158 gr lead flat point at 699 ft/s 36 in. No round-nose was tested.
- Tom McHale, "Mad Gun Science: Is Birdshot Effective for Home Defense?", OutdoorHub, 18 Mar 2015, https://www.outdoorhub.com/?p=407074 : 12-bore, 18 in cylinder bore. Seven-eighths-inch (22 mm) plywood: at 10 ft (3.0 m) all four loads (No. 1 steel to No. 8 lead) made one large hole; at 15 ft (4.6 m) No. 7.5 and No. 8 did not get through and No. 4 put about a third of its pellets through. Two half-inch sheets: No. 7.5 through both at 10 ft, through the first and stopped by the second at 15 ft. In gelatin No. 7.5 went about 4.75 in at 10 ft and 4 in at 15 ft.
- USCCA blog, "Vehicle ballistics experiment: putting a car door to the test", no date, https://www.usconcealedcarry.com/blog/vehicle-ballistics-experiment-putting-a-car-door-to-the-test/ : 9 mm 124 gr Gold Dot at 10 ft through a 2012 Chevrolet Cruze door: 10 of 10 through both skins; gelatin depth 5.5 to 17.5 in behind the door against 12 to 15 in without it (no average loss).

Containers
- Budget Shipping Containers, "What is COR-TEN steel?", 4 Jun 2025, https://www.budgetshippingcontainers.co.uk/info/what-is-cor-ten-steel/ : container side walls are generally 1.6 to 1.8 mm, in weathering steel. A seller's page; a builder's specification seen in a search result gives 1.6 mm inner and 2.0 mm outer side panels (unverified).

Games
- Electronic Arts, "The importance of bullet penetration in Battlefield V", Q and A with Rickard Antroia, senior game designer, 10 Oct 2018, https://www.ea.com/games/battlefield/news/bullet-penetration-in-battlefield-5 : penetration by weapon category; sidearms go through doors and thin things such as cloth, light vegetation and glass; damage is reduced on the far side; a bullet that gets through gives a chunky debris effect to the one on the receiving end and a smaller hole; one that does not dents hard materials or cracks and rips the face toward the shooter. The article does not say how players tell beforehand which materials can be shot through.

Seen only in search results, not confirmed (unverified)
- Sherman and Parrish shotgun wound types as tabled on medicalalgorithms.com: deep and often fatal wounds under 5 m with a standard barrel and under 2 m with a sawn-off; superficial or shallow beyond 12 m standard and beyond 4 m sawn-off. The page did not load its table when opened; the original (Journal of Trauma, 1963) was not read.
- SG: Eley-Kynoch SG, 9 pellets of about 8 mm (a collector's listing, homefrontcollection.com); Sellier and Bellot "UK SG", 8.43 mm, 32 g, 370 m/s (a retailer's listing, ontargetsportingarms.com).
- Journal of Forensic Identification 63(3), 2013 (abstract on NCJRS): bullets through a laminated windscreen bent within plus or minus 5 degrees in all but two shots.
- Moreau and others, Journal of Forensic Sciences 30(1), 1985 (abstract): 00 buckshot spread grows as the barrel is cut to 6 in; other loads grew or stayed the same, by brand.
- Modders' pages for GTA V (gta5-mods.com: per-material bullet behaviour lives in a data file, materials.dat; vanilla furniture and cars stop bullets) and RDR2 (Gaming Bible, 4 Sep 2023, on a mod that adds material-based penetration). The Last of Us Part II: GameSpot on its glass system (all glass is pre-broken and shown whole until hit).

---

## 4. The answers

### 4.1 The guns and loads

- Revolver: .38 Special, 158 gr (10.24 g) lead round-nose, 271 J (Bailey and Ilyas 2003), so about 230 m/s from a 4 in barrel. A snub is slower (Gun Tests measured 707 ft/s, about 215 m/s, for a 158 gr round-nose, barrel not given). Over street distances (under 50 m) its loss of speed is ignored here (first value).
- SG from the sawn-off: 9 lead balls of about 8.4 mm, about 3.6 g each, about 370 m/s from a full barrel (unverified listings), so about 240 J a ball at the muzzle: each ball is close to a .38 bullet in energy, but a ball is blunter and slows faster, so it gets through less (judgement). The sawn-off's shorter barrel lowers its speed further (unverified).
- Birdshot from the sawn-off: hundreds of small pellets (No. 6 to No. 7.5 game and clay loads). Close up they arrive as one mass and act like a heavy slug; beyond a few metres they arrive as a spray of light pellets that a board stops (McHale 2015).

### 4.2 Question 1, material by material

- Car door and bodywork. Two skins of thin steel with fittings between (Fogleman: two 20 gauge sheets about 3 in apart). Handgun rounds mostly go through (68% for .22, 9 mm and .44 together, the .22 dragging it down; Fogleman 2005); what stops them is the window mechanism and bracing (Police magazine). A .38 bonded bullet kept all its depth behind two 20 gauge sheets (Speer: 12 in against 11 in bare). Rear quarters and boot: through, unless the spare wheel is in the way. SG: 00 buckshot "moderately effective" on vehicles (Police magazine): first value, half the balls through within 10 m. Birdshot: no test read; at contact range the massed charge holes thin steel, beyond 3 m it dents it (judgement).
- Engine block and wheels. The engine stops every handgun bullet (bullets flatten on it) and steel rims stop all handgun bullets (Police magazine). Hard against all three loads. The bonnet in front of the engine and the wing beside it are bodywork until the line reaches the block.
- Laminated windscreen. A .38 bonded bullet went through a quarter-inch laminated pane at the FBI's 45 and 15 degree angles and kept its depth (Speer). A .38 lead round-nose bounced off at a slight angle and shots bend downward, with groups three times larger (Police magazine). Glances at 10 degrees or less, through at 20 (Diaczuk 2017, 9 mm). 00 buckshot went through at 7 yards (Police magazine). The pane stays in place, holed and crazed.
- Toughened side and rear windows. Almost always shatter on the first shot, and the second goes through unhindered (Police magazine). No test of toughened glass was read: Kunz 2012 found substantial energy loss through a laminated side window, more at 30 degrees than at 90 (9 mm), so the first-pane loss for toughened glass here is judgement. Some 1990 cars may still have toughened windscreens, which behave the same way (unverified: data per car).
- Shop plate glass. No handgun test read. A rifle round goes through a pane at 45 degrees (FM 3-06.11); rifle bullets lose speed and turn unstable through panes (Waghmare 2004, abstract seen in search only). Judgement: plate glass stops nothing a 1990 criminal carries; the first shot is weakened and bent a little, the pane falls in shards.
- Timber door and fence. A .38 bonded bullet went through three-quarter-inch plywood and kept its depth (Speer); a .38 lead round-nose went through 6 in of pine (Gun Tests 2015). Any door, fence board or stall board is no cover from the revolver. SG: buckshot went through a wood-frame wall at 25 m (Kashuba); first value, most balls through a board within 10 m. Birdshot: through 22 mm plywood as one hole at 3 m, stopped at 4.6 m (McHale 2015).
- Market stall. Its parts are its classes: the front and counter boards are board timber; canvas hides and stops nothing; goods stacked on it (crates of fruit, sacks) are packed mass (below).
- Plasterboard stud wall. A .38 lead round-nose went through 6 in of stacked wallboard, about twelve sheets or six walls (Gun Tests 2015); a .38 bonded bullet lost 1 in of depth through two sheets (Speer). No cover from the revolver or SG (Gun Tests: buckshot 12 in of wallboard). Birdshot: No. 7 went through 2 in of wallboard, about two walls (Gun Tests 2015, distance not given).
- Brick one brick thick and more. Brick veneer (about 90 mm) stopped everything short of a .50 BMG (Kashuba); handguns rarely got through a brick and cracked one after two to four shots in the same place (Gun Tests 2015); a 7.62 mm rifle needs 45 rounds through a 9 in double brick wall (FM 3-06.11). Hard against all three loads, from half a brick up. Concrete and breeze block: the same (Kashuba: no penetration by rifles up to .30-06; Gun Tests: pistols left pock marks in cinder block).
- Stone. No test read. Judgement: as brick or harder. Hard.
- Steel container side. Corrugated weathering steel about 1.6 to 2.0 mm (container seller and a builder's specification). No handgun test read. Two separate sheets of 0.9 mm steel did not slow a .38 bonded bullet (Speer), but one sheet twice as thick, corrugated, is a different matter; armour steel of 2.3 mm stops a .357 Magnum with three and a half times the .38's energy (Industeel; 943 J against 271 J). Judgement: the revolver gets through about 3 times in 10 with little left; SG and birdshot do not. Unverified, the first thing for the range lab. The container's corner posts and end frames are heavy steel: hard.
- Corrugated iron. A single thin galvanised sheet (thickness not read at source). Judgement: as one car skin or less; the revolver goes through, SG mostly, birdshot only close.
- Dustbin. 1990 bins are galvanised steel or plastic wheelie bins (judgement). Empty: thin sheet, no cover. Full of rubbish: packed mass.
- Wooden crates and fish boxes. Empty: board timber, no cover. Full of fish and ice: packed mass, like water or flesh. A 158 gr lead bullet went 36 to more than 42 in through water (Gun Tests 2022); flesh and gelatin stop a bullet sooner than water does. Birdshot stops in about 4 to 5 in of gelatin (McHale). Judgement: one full box (about 30 cm) lets the revolver through weakened; two may; three do not; birdshot is stopped by one. Sacks of sand, earth or coal are hard: dry sand stops even a rifle round within 5 in (FM 3-06.11).
- Quay bollard. Solid cast iron or steel (judgement). Hard.

### 4.3 Question 2, thickness bands

Thickness matters for timber, steel and packed goods; it hardly matters for masonry (any wall a man can hide behind stops a revolver) or for glass and plasterboard (no pane or partition stops it). The bands:
- Timber: up to 5 cm (doors, fences, boards, crates, furniture) the revolver goes through with all its harm; 5 to 15 cm (posts, beams, sleepers, a stack of pallets, a solid counter) about half the time, weakened (a lead round-nose went 6 in into pine, Gun Tests 2015); over 15 cm, hard. Edges first values.
- Steel: up to 1.2 mm single skin (corrugated iron, a bin, a shed) and car bodywork: through. 1.5 to 4 mm plate (container sides, van sides, steel doors, tailgates): mostly stopped. 5 mm and over (bollards, crane legs, the engine, wheel rims, ship's plating): hard. Edges first values.
- Packed goods (full boxes, sacks of goods, a full bin, a water butt, a bale of newspapers): by depth along the line, in steps of 30 cm. First values.
- Plasterboard: by the number of walls in line; full harm through two walls, one lower from the third (first value; Gun Tests shows six or more walls for a lead round-nose).

### 4.4 Question 3, angle

- Every surface has a critical angle below which a bullet glances off; for wallboard, car steel, wood and glass it lies between 5 and 9 degrees (Wyant 2018). A windscreen made a 9 mm glance at 10 degrees and let it through at 20 (Diaczuk 2017).
- For glass and thin steel a shallow angle costs a lot: through a side window at 30 degrees handgun bullets lost more energy and their aim was seriously impaired, against little effect at 90 (Kunz 2012). The path through a sheet lengthens as the angle falls: twice the thickness at 30 degrees, nearly three times at 20, nearly six times at 10 (geometry).
- For a car door between 45 and 90 degrees the angle made no significant difference (Fogleman 2005). So above 30 degrees the table ignores the angle for every class.
- For timber, plasterboard and packed goods no angle data were read; judgement: they are thick and soft enough that only the glance matters. Masonry and heavy metal stop everything at every angle.

### 4.5 Question 4, what is left after a shot gets through

- Thin barriers take little from a bullet that does not expand: a .38 bonded bullet went as deep or deeper behind steel and plywood as in bare gelatin, because the barrier stopped it expanding (Speer). A lead round-nose never expands, so it keeps its depth too. A 9 mm through a car door went 5.5 to 17.5 in against 12 to 15 in bare: scattered, not weaker on average (USCCA, informal). So the old CS-37's "harm one level lower on the far side" is wrong for thin soft cover: harm stays full, and the aim is bent instead.
- Glass costs more: substantial energy lost through a side window (Kunz 2012), aim bent down and groups three times larger through a windscreen (Police magazine), and lead round-noses fare worst. Harm one lower for the first shot through a pane, full through the hole after (toughened glass is gone after one hit).
- Thick or dense things weaken what gets through: heavy timber, plate steel, deep packed goods. Harm two lower where the bullet barely gets through (judgement).
- Shotgun balls and pellets, being round, lose more than a bullet to any barrier (judgement); SG balls through soft cover are one lower; birdshot that gets through as a mass close up is one lower, as a spray two lower.
- Harm levels in this file are CS-31's: full (as if no cover), one lower, two lower, stopped. A shot whose drops add past two stops in that layer (first value).

### 4.6 Question 5, shotgun range

- Spread: at 1 m or less the charge is one hole (Forensic Science International 2021, abstract); beyond that the pattern grows with distance, faster from a cut-down barrel, but distance matters more than how much was cut (the same abstract; Carcamo 2017). No pattern sizes were read; first value: the pattern's width grows 4 cm a metre beyond the first metre (about 0.4 m across at 10 m), to be checked when pattern data are found.
- Pellet power by distance: birdshot in the open gives deep, often fatal wounds close up and mostly shallow ones beyond a few metres from a sawn-off (Sherman and Parrish's types as tabled online: under 2 m, 2 to 4 m, beyond 4 m for a sawn-off; unverified, seen only in a search result). In gelatin, No. 7.5 went about 12 cm at 3 m and 10 cm at 4.6 m (McHale).
- Through thin cover, birdshot stops being dangerous early: through 22 mm plywood at 3.0 m as one hole, not at 4.6 m; through two 12 mm sheets at 3.0 m, only one at 4.6 m (McHale, 18 in barrel). The game's edges: within 3 m the charge counts as massed; 3 to 5 m it gets through a thin board (up to 1.5 cm) weakened; beyond 5 m board, car body and steel stop it; glass and one plasterboard wall let weakened pellets through to 10 m (judgement).
- SG keeps its power much further: buckshot went through a wood-frame house wall at 25 m and 4 of 12 balls got through stucco and plywood (Kashuba). First values: SG balls through board and sheet within 10 to 15 m at high chance, lower beyond.

### 4.7 Question 6, what players can read, and other games

Things that look like cover and are not: a car's doors, wings and boot; any wooden door, fence, shed or stall; a shop window; an inner stud wall; corrugated iron; an empty bin; empty crates and fish boxes; canvas. Things that are: brick, stone, concrete and breeze block walls; the engine end and the wheels of a car; bollards, crane legs and a container's corners and ends; sacks of sand or coal; a deep stack of full fish boxes. In between: a container's side, a thick post, one or two full boxes.

Other games, as far as published: Battlefield V decides penetration by weapon class and shows it after the fact (debris and a small hole for the man on the far side; a dent or chipped face where the bullet stopped); its designer gives no pre-marking of materials (EA 2018). For GTA V and RDR2 nothing from Rockstar was found; modders' pages (search results only) say GTA V keeps per-material bullet behaviour in a data file and that in the shipped game furniture and car metal stop bullets, and that RDR2 needed a mod for material-based penetration. Nothing published was found for Hitman, Ghost Recon Wildlands or Breakpoint, or The Last of Us beyond its glass. So the common practice is either no penetration (all cover is hard) or penetration shown only by its effects; none of these games is a bar for this rule. LEDGER's own principle (readable, no markers) decides section 8.

---

## 5. The recommended table

Eleven classes. Each prop in the data carries one class and, where the class has a band, its thickness along its face (cm for timber and packed goods, mm for steel). A car carries zones: engine end and wheels (heavy metal), doors, wings and boot (car body), windscreen (windscreen, or glass for a toughened one), side and rear windows (glass).

How to read the loads: each gun has one round (his rulings: one kind of round each; no ammunition types, 24 Nov): the revolver fires the .38 lead round-nose of 4.1 and the sawn-off fires birdshot (a game cartridge, No. 6 to No. 7.5), which matches the shotgun wounds already in CS-23 and the combat simulator. Revolver is one roll per shot. Birdshot is one lookup for the whole charge by the distance from the muzzle to the cover: massed (within 3 m), near (3 to 5 m), far (beyond 5 m). The SG column is research only, kept so the owner can see what a heavier load would do (4.1); it is not written to cover.json, tune.json or any test. "Full", "-1", "-2" are harm left (CS-31's levels); "stop" means nothing gets through.

| Class | What in the Hook | Band | Revolver: chance, harm | SG per ball: chance, harm | Birdshot: massed / near / far | Angle rule | Basis |
|---|---|---|---|---|---|---|---|
| masonry | brick, stone, concrete, breeze block, quay edge, sacks of sand, earth or coal | half a brick (10 cm) and up | 0 | 0 | stop / stop / stop | no | Kashuba; Gun Tests 2015; FM 3-06.11 |
| heavy_metal | engine end and wheels of a car, bollard, crane leg, container corners and ends, ship's plating, timber over 15 cm | steel 5 mm and up | 0 | 0 | stop / stop / stop | no | Police magazine (engine, rims); judgement for bollard and plating |
| plate_steel | container side, van side, steel door, tailgate, skip | 1.5 to 4 mm | 0.3, -2 | 0 | stop / stop / stop | yes | unverified: judgement on Industeel and Police magazine |
| car_body | car doors, wings, boot, roof, bonnet away from the engine | two skins | 0.75, full | 0.5 within 10 m, 0.25 beyond; -1 | -1 / stop / stop | yes | Fogleman 2005; Police magazine; Speer; SG and birdshot first values |
| sheet_metal | corrugated iron, empty galvanised bin, shed, cabinet, roller shutter | single skin to 1.2 mm | 0.95, full | 0.9 within 15 m, 0.6 beyond; -1 | -1 / -2 / stop | yes | Speer (two 20 gauge sheets); first values |
| glass | car side and rear windows, toughened windscreens, shop and house windows, door panes | any | 1.0; first shot through a whole pane -1, then full | 1.0, -1 | -1 / -1 / -2 to 10 m, stop beyond | yes | Police magazine; judgement (Kunz 2012 tested laminated side glass, used as direction only) |
| windscreen | laminated windscreen | any | 0.8, -1 | 0.6, -1 | -2 / stop / stop | yes | Speer; Police magazine; Diaczuk 2017; -1 is a first value for lead round-nose |
| board | doors, fences, stall boards, sheds, floorboards, plywood, empty crates and fish boxes, furniture | up to 5 cm | 1.0, full | 0.9 within 10 m, 0.5 beyond; -1 | -1 (to 2.5 cm) / -2 (to 1.5 cm) / stop | no | Speer; Gun Tests 2015; McHale 2015; Kashuba (SG direction) |
| heavy_timber | posts, beams, sleepers, stacked pallets, solid shop counter | 5 to 15 cm | 0.5, -2 | 0 | stop / stop / stop | no | Gun Tests 2015 (6 in of pine); first values |
| partition | plasterboard stud wall, lath and plaster (unverified) | per wall | 1.0; full through 2 walls, -1 from the third | 1.0; full through 1 wall, -1 after | -1 one wall / -2 one wall / -2 one wall to 10 m, stop beyond | no | Gun Tests 2015; Speer; first values |
| packed | full fish boxes, sacks of goods, a full bin, water butt, bales of newspapers, a shelf of books | per 30 cm | to 30 cm 1.0, -1; 30 to 60 cm 0.5, -2; over 60 cm 0 | to 30 cm 0.5, -2; over 30 cm 0 | stop / stop / stop | no | Gun Tests 2022 (water); McHale (gelatin); FM 3-06.11 (books); first values |

The angle rule (one rule, for the classes marked yes): measure the angle between the shot's line and the surface.
- Under 10 degrees: the shot glances off every class, marked yes or not; nothing gets through (Wyant 2018: 5 to 9; Diaczuk 2017: 10). The glance is not followed (shortfall 9).
- 10 to 30 degrees: chance through halved and harm one more lower (first values; Kunz 2012; the path is 2 to 6 times the thickness).
- 30 degrees and over: no change (Fogleman 2005).

The aim after cover: a shot that gets through glass bends by up to 2 degrees (5 degrees for a windscreen, downward), through car bodywork by up to 3 degrees, through anything else not at all (first values; the windscreen figure from the 2013 abstract, unverified). Where the bent line goes is a violent-end chance under the chance rule, fixed to the save.

Layers: a line through several things rolls each in turn, nearest first; the harm drops add up; a shot whose drop would pass two stops in that layer. A man behind a car with the door open is behind two layers of car body.

Two worked cases, to show the table is learnable:
- A man crouched behind a car's front door, shot from 8 m at 60 degrees to the door: the revolver gets through 3 times in 4 with full harm, aim bent up to 3 degrees; the sawn-off's birdshot, at 8 m in its far band, is stopped. He moves two steps forward behind the front wheel and engine: nothing gets through.
- Frank behind three full fish boxes in a row (90 cm): nothing. Behind one (30 cm): the revolver comes through one level weaker every time; birdshot never.

What the old CS-37 said, and what changes: "a revolver bullet goes through about 2 times in 3, harm one level lower on the far side" becomes a car door 3 in 4 at full harm, a board, a pane or a stud wall every time, a container side 3 in 10 much weakened, and masonry and heavy metal never. "Shotgun pellets through thin wood or a car door at under 5 m, stopped by it beyond 15 m" becomes the SG and birdshot columns above.

---

## 6. Replacement text for CS-37

### CS-37 Cover, by what it is made of

How it works: cover is anything between a man and the line of a shot. Each prop, wall and car zone in the data carries a material class and, where the class has a band, its thickness (data/cover.json, eleven rows; section 5 of COVER-PENETRATION-2026-12.md). Hard classes (masonry, heavy metal) stop every shot a man in the Hook carries. Every other class hides a man but lets shots through by the table: by gun, by thickness and by the angle the line makes with the surface (under 10 degrees the shot glances off any class; for glass and steel, 10 to 30 degrees it is weaker; above 30 the angle does not matter). A shot that gets through keeps the harm the table leaves it (full, one lower, two lower); things in line are rolled in turn, nearest first, and the drops add. Thin soft cover takes little from a revolver bullet but bends its line (glass, car bodywork). Where a shot lands after the bend, and whether it gets through, are the violent-end chances the chance rule allows, fixed to the save.
Taking it: a man shot at or shown a gun moves to the nearest cover that hides him from every gun he holds to be on him, if it is within 6 m (first value), hard before soft at equal distance, and at a car to its engine end and wheels before its doors. Every man reads a thing's class as Frank does, by its look (data), never by a hidden flag. A man at press (CS-36) whose target is behind cover he can see is soft may fire through it at the place he last saw or heard him; at hold or below, and behind hard cover, he waits for him to show (CS-36's hold: show to shoot only when the target shows). Low cover (under 1.2 m: a car, a wall, a stall) is used crouched. A man in cover is hidden by the sight map like any figure. Showing to shoot from cover exposes only the zones that clear its edge (head and the shooting arm round a side; head and both arms over a top), so a shot at a man firing from cover hits the head or arm or the cover itself (CS-31's arm rule: an arm hit makes him drop the gun). No snap-to-cover key (CS-29). The fixed aiming shoulder (his ruling of 24 Nov) applies to everyone: leaning out from the right side of cover shows the head and right arm; from the left side a man shows more of his body. Frank shares every rule.
What shows: every hit marks the thing as its class does and the mark stays: hard cover chips, sparks and puffs dust and is not holed; soft cover is holed, throws splinters, glass or paint flakes out of its far side, and lets light through its holes. Each class has its own impact sound, and a shot through cover adds a punch-through sound on the far side, heard by the man behind it (section 8). No outline, icon or colour marks cover by default; an optional hard-cover outline sits with the other aim aids (AX-05), off by default.
Standard: cover works as its material does, and readably: hard cover stops every shot of 1990's guns, soft cover hides a man and does not save him, and a player can tell which is which by looking and listening before he trusts it. Test: B (range lab, one each of the eleven classes and a car): 2,000 revolver shots at 90 degrees into each class (packed at 20 cm and 45 cm deep, partition one wall and three) pass within 5 points of the table; 0 of 2,000 through masonry, heavy metal or the car's engine end; through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10; S: every prop in the props list carries a class (and a thickness where the class has a band); every shot's log line holds the class, angle, layers, through or stopped and harm left; no class number appears in code, only in cover.json; H: after the range lab's hard-and-soft drill, a player shown 12 props he has not seen, drawn only from the hard classes and the plainly soft ones (car body, sheet metal, glass, windscreen, board, partition), names each hard or soft right at least 10 times in 12 (first value).
This changes CS-23's "anything solid ... blocks a shot", for him to overturn. Law 2 (things), with law 5. Rules: G13, G12, G19. Stage 1 in the range lab, stage 3 in the town.

---

## 7. Data rows

### 7.1 data/cover.json (new, one row per class)

The eleven rows are the table in section 5, one row each, with these fields: class, hard (true for masonry and heavy_metal), band_unit (cm, mm, walls, none), band_min, band_max, revolver_through, revolver_harm_drop, bird_massed, bird_near, bird_far (each a harm drop or "stop"), angle_rule (true or false), deflect_deg, deflect_down (true for windscreen), break (none, holes, shatters, falls, crazes), impact_sound, through_sound, basis (the source label as in section 5). Packed and partition carry their steps as rows of steps (depth or wall count, through, harm drop). The SG column of section 5 is research only and is not written (one round per gun). The birdshot board limits are the tune rows cover.bird_massed_board_max_cm and cover.bird_near_board_max_cm.

### 7.2 tune.json, group cover (and three gun rows)

| Key | Value | Unit | Basis |
|---|---|---|---|
| cover.glance_below_deg | 10 | degrees | Wyant 2018 (5 to 9); Diaczuk 2017 (glanced at 10, through at 20) |
| cover.shallow_below_deg | 30 | degrees | Kunz 2012 (30 against 90); Fogleman 2005 (45 against 90 not significant) |
| cover.shallow_through_times | 0.5 | ratio | first value |
| cover.shallow_harm_extra | 1 | level | first value |
| cover.max_harm_drop | 2 | levels | first value (a shot past two lower stops) |
| cover.first_pane_harm_drop | 1 | level | judgement; Police magazine (first shot shatters, second unhindered); Kunz 2012 (laminated side glass) as direction |
| cover.deflect_glass_deg | 2 | degrees | first value |
| cover.deflect_windscreen_deg | 5 | degrees | JFI 2013 abstract (unverified); Police magazine (bends downward) |
| cover.deflect_car_body_deg | 3 | degrees | first value |
| cover.board_max_cm | 5 | cm | first value |
| cover.heavy_timber_max_cm | 15 | cm | Gun Tests 2015 (lead round-nose through 6 in of pine) |
| cover.sheet_max_mm | 1.2 | mm | first value (car door skins are 20 gauge, Fogleman 2005) |
| cover.plate_max_mm | 4 | mm | first value; heavy from 5 mm |
| cover.packed_step_cm | 30 | cm | first value |
| cover.partition_full_walls | 2 | walls | first value; Gun Tests 2015 (about six walls for a lead round-nose) |
| cover.birdshot_massed_m | 3 | m | McHale 2015 (one hole through 22 mm plywood at 3.0 m) |
| cover.birdshot_board_stop_m | 5 | m | McHale 2015 (No. 7.5 and No. 8 stopped by 22 mm at 4.6 m) |
| cover.birdshot_glass_stop_m | 10 | m | judgement |
| cover.bird_massed_board_max_cm | 2.5 | cm | McHale 2015 (one hole through 22 mm plywood, and through two 12.7 mm sheets, at 3.0 m) |
| cover.ricochet_followed | false | flag | game choice (shortfall 9) |
| cover.hard_outline_default | false | flag | AX-05 aids off by default |
| gun.sawn_off.one_hole_m | 1 | m | Forensic Science International 2021 abstract |
| gun.sawn_off.spread_cm_per_m | 4 | cm per m | first value, to replace when pattern data are read |
| cover.bird_near_board_max_cm | 1.5 | cm | McHale 2015 (No. 7.5 through one 12.7 mm sheet and stopped by the second at 4.6 m) |

Superseded: CS-37's soft-cover numbers (2 in 3; harm one lower; pellets through under 5 m, stopped beyond 15 m) and its range-lab test "68% within 5 points", which was a check of the one study, not of the game's table.

---

## 8. What the player sees and hears

Seeing, before he trusts it:
- Hard things look heavy and are built thick: brick and stone show their coursing and depth at every corner and opening; a car's engine end is the high, boxy front with the wheel under it; bollards and crane legs are squat iron. Every wall's thickness shows where it ends, at doors, windows and corners, so a player can learn "brick is thick" from the street.
- Soft things show their thinness: a door's edge, a fence's gaps, light between a stall's boards, a car door's thin shut line and the window in it, the ripples of corrugated iron, a shop window you can see through. Things that look solid but are hollow show it once: a crate with a broken slat, a bin with its lid off, a fish box seen from above.
- The in-between things are taught by their marks: a container's side dents and only sometimes holes; a thick post takes splinters and sometimes a hole; a stack of full boxes leaks water and ice where it is hit.

Seeing, when shots land: hard cover chips, sparks (iron) or puffs brick dust and keeps no hole; soft cover is holed and the holes stay for the scene, and in the dark each hole lets a thin shaft of lamplight through, so after a fight the player can see what was cover and what was not. A shot that gets through throws its cover out of the far side: splinters, plaster dust, glass, paint flakes (Fogleman: debris flew toward the officer even from rounds that stopped). Toughened glass bursts into a heap of small cubes on the first hit and is gone; plate glass cracks and falls in long shards; a windscreen crazes white round a hole and stays, and a man can no longer see through it.

Hearing (design, not sourced; judgement):
- Each class has its own hit sound, heard by the shooter and by the man behind it: masonry a hard smack and a trickle of grit; heavy metal a flat clang (an engine, a bollard) with no ring; plate steel a deep boom with a short ring; car bodywork and sheet metal a hollow tinny punch; glass a crack and a fall; board a dry crack and a split; plasterboard a dull puff; packed goods a wet thud.
- A shot that gets through adds a second sound on the far side: the punch-through, a sharp tearing crack with debris pattering after it, close and loud to the man behind. A shot that stops has no second sound. So a man behind a car door who hears the tear knows the door is not saving him, and the player learns it the same way.
- A glance under 10 degrees gives a short whine and a streak on the surface, so the shallow-angle rule announces itself.
- The near-miss crack and flinch of CS-39 apply as before: a shot that comes through soft cover within 1 m of a man counts as a near miss.

Learning it: the range lab's hard-and-soft drill (BLUEPRINT-06) becomes a walk past one of each class and a car, with Frank firing at each and watching what comes out the back; the first fight with a gun in stage 3 is better set where both kinds stand side by side (a brick yard wall and a wooden gate) than among cars only. No icon or outline teaches it; an optional outline for hard cover sits with the other aim aids, off by default.

---

## 9. Recipe notebook

- Made: COVER-PENETRATION-2026-12.md: an eleven-row material table for shots through cover (three loads, thickness bands, one angle rule, one layers rule), a replacement for CS-37 with standard and tests, tune and data rows, and the look and sound that make it readable.
- Method, in setting-free words: write the questions down first; look for published tests by makers, test bodies, forensic journals, and police and military training material before magazines and forums; open and read each source rather than trusting the search snippet; carry numbers from the nearest tested gun to the game's gun by a stated judgement; merge materials whose numbers are alike into classes until the table fits on one screen; keep one angle rule only where the sources show the angle matters; mark every value as sourced, first value or unverified; put the table in data, not code; write tests a bot can run and one a person can run.
- Target and check: a table small enough to learn by playing (eleven rows, one angle rule) that matches what the tests read show; checked by the range lab's bot tests in section 6 and the blind hard-or-soft naming test.
- Cost: about 1.5 hours of one session (an estimate, not timed).
- What failed and why: no barrier test of the period's .38 lead round-nose exists in what was reached, only modern bonded bullets and other calibres, so the revolver row is a carried-across judgement; no test body's figure for a handgun against ordinary steel plate was found, so the container row is a guess to be tested; birdshot through cover is known only from magazine tests; the UK government's bullet protection guide would not load; a medical page would not show its table; several forensic papers were abstracts only or closed; game makers publish almost nothing on how they mark cover (one Battlefield V Q and A).
