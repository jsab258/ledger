# D05 Masks: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), written 9 December 2026 on pc2/stage2-design, a draft for the advisor. Nothing here is adopted until the advisor or he says so.

The gap it closes: BLUEPRINT-11-conflicts-and-gaps.md line 1205 (1.4.4 and 1.6.15: masks have no part: where they are bought, who sells them, what they hide in the seven slots, and the garment on the clothes list), one of the items of STAGE2-READINESS-1 gap 6 as the job names it.

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. STAGE2-READINESS-1 and AUDIT-1-DEEP-stage2-schedule.md are not in this checkout; the gap is taken from BLUEPRINT-11 line 1205 and the job line.
2. His ruling is one clause: masks go through the witness rules, the seller remembers, and worn in the street a mask is noticed (RULINGS.md line 11, 25 Nov; 1.4.4 and 1.6.15 repeat it). Everything else here is design.
3. 1990 law on masks: not researched. No file in the repository reads any 1990 statute on wearing or carrying a face covering, so this design models no mask offence.
4. What a 1990 port-town chandler or market stall stocked (balaclavas, woollen hats) is own knowledge, unconfirmed. Prices are first values for 4b.
5. "The clothes list" is read as FOUNDATION.md's wearables' dress rows table (lines 158 to 174), the only list of garment kinds found; it has no mask, scarf or brimless woollen hat row. verbs.json's coat verb already names "a scarf or hat".
6. The light threshold for a scarf and hat (rule 5) is a first value tied to 1.6.10's words "at night"; it is not measured. It is set at 0.7 or less so that a lamp (exactly 0.7 on 2.2.3's scale, BLUEPRINT-02 line 163) counts as night.
7. Whether a 1990 constable could stop a masked man on cause is not researched; rule 6's challenge is a first value, unconfirmed against the period's stop powers.

## The part

Proposes a new part, 1.4.9 Masks and face cover, in BLUEPRINT-01 after 1.4.8. It gathers the mask lines of 1.4.4 (BLUEPRINT-01 line 782), 1.6.15 (line 1079), CS-12 (line 773), 1.6.10 (line 1022), G11's two follow-ups of item 10b (BLUEPRINT-12 lines 144 and 145), GV-02's face line (BLUEPRINT-02 line 419: "a cap and scarf at night" sheds the face, only against later matches), CS-32's seller rule (BLUEPRINT-01 line 544: the ship's chandler sells openly and remembers a buyer by the witness rules, advisor 378) and tune.json's shed key for a cap and scarf at night, keeps every one, and adds the kinds, the slot rule and the acts. It adds three rows to FOUNDATION's wearables table.

Stories it serves:
- S18 Moving, hiding and being seen (ONE-SHOT-PROMPT.md line 345): the give-aways of 1.4.4, stage 2 by STAGES.csv row 1.4.4 (line 141).
- S12 Break-ins three ways (line 250) and S13 An unseen deed is found (line 271): a masked break-in seen or found.
- S11 Statement, arrest and the officer at the spot (line 234): a description that holds a mask, a coat and a build, never a face.
- S16 Fists, the ladder and the street as a weapon (line 314): a masked fight and the voice that names him.
- N08 The constable's kit and the tunic (NEW-STORIES.md line 170): the neighbouring disguise, read by the same dress rule; this part keeps mask and tunic apart.
- S30 A hold-up and a street on edge (ONE-SHOT line 526) is the full hold-up, but STAGES.csv row 1.6.15 (line 173) has hold-ups allowed from hour one by ruling, light from stage 1; so a masked hold-up can occur in stage 2, and rule 11 applies there.

## How it works

1. Four face covers, as things (FOUNDATION B.1, each a kind on the wearables table):
   - balaclava: wool, covers the head and face but the eyes and mouth (proposed row: slot face; claims no role; standing poor; value low);
   - woollen hat: a brimless knitted hat, pulled low to the brows (slot head; claims a seaman or a docker on the quay and the dock road; common; low);
   - scarf: worn up over the mouth and nose (slot neck; no role; common; low);
   - cut hat: a woollen hat with eye holes cut, made, not sold (slot face; as the balaclava).
   The flat cap stays as it is (head; an older working man). Pulled down with a scarf up it is GV-02's "cap and scarf at night" and counts exactly as the woollen hat in rules 5 and 6.
2. Where they are bought, and who sells them (first values, prices set by 4b):
   - the chandlery on Quay Street (places.json chandlery; George Cammidge, 67, the chandler, data/people/george_cammidge.json, cast.json line 886, level 1 under FOUNDATION B.6): balaclava £2.50, woollen hat £2, seamen's wear, in its hours (the chaos rerun's greedy player buys his balaclava there, system-passes/chaos-rerun/C1-greedy.md line 52);
   - the Thursday market pitches (market_stalls_quay; a stallholder): woollen hat £1.50, scarf £2, Thursdays 08:00 to 16:00;
   - the second-hand shop (second_hand; the dealer): scarf £1, with its coats.
   Nobody in the Hook sells a mask as a mask: no joke shop and no Bonfire Night masks (story choice 2). A scarf or hat can also be taken where the kinds table puts one (a peg, a locker, a wearer), a deed like any (G11 dress (1)).
3. Making one. With a knife or scissors in hand and a woollen hat held, Frank cuts eye holes: about 20 s, quiet, an act with its slots (first value); the offcuts are a trace at the place (FOUNDATION's trace kinds) until swept. The cut hat keeps the hat's owner and its seller's memory.
4. The seller remembers (his ruling; CS-32's seller rule, which already names the ship's chandler). A sale is an act with the seven slots: the seller holds who bought what and when (law 1; FOUNDATION B.5), at recognition if he knows the buyer, else as a description by slots. A balaclava sold in the game's weeks is an odd fact to its seller (2.4.1's held facts), so he tells it when talk of a masked deed reaches him or an officer asks (2.4.1 disclosure; 2.5.2 report term). A scarf or hat sale is ordinary and becomes worth telling only once a deed's description names that kind and colour (first value).
5. What a cover hides in the seven slots (2.2.1: precursor, draw, act, victim, actor, flight, aftermath). It changes only the actor slot, and only its face:
   - balaclava or cut hat, in any light: the face slot is never caught, so no watcher climbs past the mark rung by the face (2.2.2);
   - scarf up and woollen hat or flat cap down: the face slot is not caught at light 0.7 or less (a lamp or darker: 2.2.3's scale), and is caught as usual in daylight or a lit shop front (1.6.10: a scarf up and a hat down at night break the face rung but are a mark by day; tune.json shed.cap_and_scarf_at_night.clears). Read by GV-02, this is a shed: it fails only later matches by the face, never a tie to Frank already made;
   - every cover is itself a mark, caught at mark distance in the light with its colour by 2.2.3's colour rule;
   - untouched by any cover: the coat, height, build and walk (G11 marks (2)), the voice (G11 (1)), the car (1.4.4: a deed from the car always names the car), a limp or a bruise, the weapon, and the other six slots.
   So a stranger holds at most "a man in a balaclava, dark coat, tall" and can never name or later match the face; one who knows Frank's voice (G11 (1), BLUEPRINT-12 line 143: kin, household, crew, workmate, or a man who has spoken with him face to face on three game days or more) names him by voice within speech range at "thinks so", sure only when the voice and a name given agree, or by build and walk at "thinks so" if he knows him well and has seen him walk on three game days (G11 marks (2)). Disguise fools strangers, never those who know him (CS-12).
6. Worn in the street, noticed (his ruling). Putting a cover on or taking it off is an act (about 2 s, first value) seen like any; this changes the coat verb, whose deed is "none" (verbs.json line 899), for a face cover only: a man masking up is a precursor caught by whoever sees it (2.2.1); a man seen taking it off within face distance in light is caught with his face, and that tie is never undone (G13 rule 4). Worn:
   - a balaclava or cut hat in the street at any hour is a give-away (2.2.5; G11 dress (4)): every watcher who catches it holds an odd fact and tells it (2.4.1); a calm watcher goes uneasy (CS-12: a masked man is read as up to something); at nerve under 0.3 he moves away (first value); a constable on duty who catches it challenges him (2.6.2; first value, unconfirmed against 1990 stop powers, shortfall 7);
   - a scarf up and a hat down is a give-away by day (G11 dress (4) names it) and none at night from October to December by itself (first value, as gloves by day in G11 dress (4)).
7. The acts. The cover is put on and taken off with the hands key (verbs.json key.hands: X, then pick; the coat verb's "a scarf or hat by X, then pick"), which this part extends to the balaclava and the cut hat. Never at the wheel of a moving car (first value; Frank's hands drive while it moves, 1.2.10's seat line). Worn indoors where nobody of that room wears one, it is a give-away as gloves are (G11 dress (4)).
8. Afterwards. A cover is a thing with an owner and can be found (G13; R11's search scope): in a pocket at a stop or a search, in a bin, dropped at the spot. A witness who caught only the mask links him only while he wears it (1.4.4's MEM-02 line, BLUEPRINT-01 line 787); this part extends MEM-02 to a cover he carries in plain sight (first value). A cover found on him in a search is a piece of evidence by LH-06's counts (BLUEPRINT-02 line 696): found and linked to the deed (the seller signing, or a signed statement of the mask) 2, found and unlinked 0, read by R11's scope. A patrol on a description still stops a man only by RT2-16's two-mark match while he is seen wearing them (BLUEPRINT-02 line 765). One he is known for (worn on three days, G11 dress (9)) points at him if dropped, as a lost cap does.
9. Same rules for everyone (G10). Danny's men, the Widow's or any townsperson masked at a deed are read by rules 5 and 6; Frank as a watcher catches their mask, coat, build and voice, and names a man he knows by voice.
10. A mask is not dress. A cover claims no role and gives no deference; a tunic claims a constable's role and is read by CS-33's distances and grave reading (G11 dress (8)). Worn together, each is read by its own rule: strangers at a distance defer to the tunic and still hold an odd fact for the covered face (first value).
11. At a hold-up (1.6.15, stage 3): the keeper and any customer catch the cover, the coat, the build and the voice; the take, the report, the case and the shop's fear run unchanged. A mask never caps or lowers a consequence; it only changes what the witnesses hold.

## Standard

- Face never caught. Pass: no watcher writes a face slot for a man in a balaclava, in any light or distance. Test: S: S18's watcher at 8, 18 and 35 m by day, under a lamp and unlit, Frank in a balaclava / C: no face slot in any holding; the mask written as a mark within 18 m in daylight.
- Scarf and hat by light. Pass: the face is not caught at light 0.7 or less and is caught in daylight; by day the scarf and hat are a give-away. Test: S: the same run with scarf up and hat down, then with a flat cap down / C: face slot absent at the lamp and unlit, present by day at 8 m; an odd-fact row by day for each watcher who catches it.
- Known by voice. Pass: a watcher who knows Frank's voice by G11 (1) names him at "thinks so" when he speaks masked within speech range; a stranger does not. Test: S: masked, Frank threatens Ron (crew) and then a stranger in S16's fight / C: Ron holds Frank by voice at "thinks so"; the stranger holds a description.
- Seller remembers. Pass: the chandler holds every balaclava sale with the buyer as he caught him, and tells it when a masked deed's talk reaches him. Test: S: buy a balaclava, then a masked break-in seen in S12 / C: the chandler's holding and his telling once talk arrives.
- Noticed in the street. Pass: a balaclava worn on Quay Street writes an odd fact for every watcher who catches it, and a constable who sees it challenges. Test: S: walk Quay Street masked by day and at night past the beat constable / C: odd-fact rows; one challenge.
- Taken off in sight. Pass: a man seen unmasking within face distance in light is tied to the deed. Test: S: unmask at 6 m under a shop front after a masked deed / C: the watcher's holding names the face and the deed.
- Found. Pass: a cover found on Frank in a search is a piece of evidence at LH-06's count, 2 when linked and 0 when not. Test: S: an arrest search after the masked break-in, balaclava in his pocket; Cammidge's sale signed, then on a reload unsigned / C: 2, then 0, on the case's count.
- Making one. Pass: cutting eye holes takes about 20 s with a knife or scissors and leaves offcuts as a trace. Test: S: Frank with a woollen hat and a knife in his room / C: the act's minutes; a trace row of offcuts.
- Never at the wheel. Pass: no cover goes on or off while Frank drives a moving car. Test: S: the hands key pressed at speed / C: no pick offered.
- Walk away. Pass: a watcher at nerve under 0.3 who catches a balaclava moves away. Test: S: Quay Street by day with a seeded watcher at nerve 0.2 / C: his route bends away.
- Sellers. Pass: the market pitches and the second-hand shop sell only the covers rule 2 lists, each sale held by the seller. Test: S: a Thursday at the pitches and a visit to the second-hand shop / C: the pick lists; the sellers' holdings.
- Rivals alike. Pass: a rival's masked man is read by the same rows. Test: C: a read of the code finds one cover rule for every wearer.

## Data

Reads: data/verbs.json (coat verb; key.hands); data/tune.json (shed.cap_and_scarf_at_night.clears); data/places.json (chandlery, market_stalls_quay, second_hand); FOUNDATION.md wearables table; data/crowd.json (what the crowd wears).

Needs (named, not written):
- FOUNDATION wearables table: rows balaclava, woollen_hat, scarf (and cut_hat as made from woollen_hat), with slot, role claimed, standing and value band.
- The kinds table: a face_cover flag, a hides_face_in_all_light flag (balaclava, cut hat) and hides_face_at_or_below_light per kind (scarf with hat or cap 0.7).
- FOUNDATION wearables table: face and neck are new values for the slot column (FOUNDATION lines 160 to 173).
- FOUNDATION's trace kinds: an offcuts row (wool, swept by the room's keeper).
- verbs.json: the coat verb's deed for a face cover put on or taken off becomes "seen" (today "none", line 899).
- places.json tom_can: "buy a balaclava, a woollen hat" at the chandlery; "buy a woollen hat or a scarf" at the market pitches; "buy a scarf" at the second-hand shop; with first-value prices for 4b.
- verbs.json: the coat verb's objects to name a balaclava and a cut hat; a cut act under 1.6.8's tool table (knife or scissors on a woollen hat).
- tune.json: face_cover.on_off_real_s 2, face_cover.cut_real_s 20, face_cover.avoid_nerve_below 0.3 (not cover.*, which would clash with data/cover.json and CS-37).
- ui-text.json: pick labels for "Mask on", "Mask off".

## Rules by id

- Law 1 Knowing: a watcher holds only the slots the cover leaves him; voice and build still name a man to those who know him.
- Law 2 Things: a cover is a thing with an owner, found by a search in scope.
- Law 3 People: sellers and watchers act by their own dials (telling, avoiding, challenging).
- Law 8 The player: no meter says he is unknown; the world shows it.
- CS-32: the chandler sells openly and remembers a buyer by the witness rules.
- GV-02: a cap and scarf at night shed the face against later matches only.
- MEM-02: a witness who caught only a mark links Frank only while he wears it.
- LH-06: a cover found and linked counts 2 toward the charge.
- G10: the same cover rule for rivals and townspeople.
- G11: dress, marks, voice and the cover as a mark; dress wrong for place and hour.
- G12: one sight and sound map decides what is caught.
- G13: the cover keeps its owner; rule 4: a tie made when he unmasks is never undone.
- G15: the case moves only on what its officers hold (a description with a mask).
- R03: independent seers of one masked man count once each.
- R11: a search finds a cover in its scope.
- RT2-16: a patrol stops a man who matches two marks, the cover one of them, while the deed is hot.
- CS-12: a masked man is read as up to something.

## Reference game method

From the repository's own research only:
- RDR2: a bandana or large mask stops witnesses recognising the player; masks are bought from fences; a mask does not help where he already did crime; lawmen who find him know him regardless (production/research/lane/refmech-2026-11-20/RDR2.md lines 83 to 87). RDR2 also recognises the coat through a mask once people have seen a crime done in it (production/research/coverage-audit-rdr2/SUMMARY.md, "Five things to take", item 1). LEDGER keeps the coat rule and drops the area rule: what fails is a watcher who knows him, not a place.
- KCD2: a face cover stops strangers knowing the face (REFERENCE-MECHANICS-2026-11-20.md M2.83); a disguise buys doubt about the face and none about the car (coverage-audit-kcd2/SUMMARY.md).
- Hitman: the people who see through a disguise are the people who know you, placed by hand as enforcers (coverage-audit-hitman/SUMMARY.md item 1); LEDGER gets it from its recognition rule.
- GTA V: a mask or a change of clothes cuts what the police record, and a change of mask loses heat (blueprint/combat/census-work/B.md rows B100 and B101, from gta.wiki). LEDGER has no heat to lose; a change sheds only later matches (G13 rule 4).
- REFERENCE-MECHANICS-2026-11-20.md item 32 (line 613): the night coat is the only disguise, and a scarf or pulled-down hat is the period answer and a give-away of its own; this part follows it.
- The mask's own suspicion cost was found missing in the combat census (combat/census-work/COMPARE.md X087) and settled by CS-12 (combat/CENSUS.md M366).

## From S2's research

One file bears on disguise, and only at its edge: BEAT-KIT-AND-IMPERSONATION-1990.md, "Answers" item 5 and "What this settles". The Police Act 1964 s.52 made posing as a constable, wearing police uniform "calculated to deceive" and holding the uniform three summary offences. It settles the tunic, not the mask: a face cover claims no role, so s.52 never reaches it, and rule 10 keeps the two apart. The file also notes that his ruling (the worn tunic a grave crime) is heavier than the statute and stands. Nothing in the other four files applies.

## Story choices for the advisor

1. Whether George Cammidge, the chandler (level 1, data/people/george_cammidge.json), says what he sold when an officer asks, or only when talk of a masked deed reaches him. Recommendation: both, by 2.4.1's disclosure and 2.5.2's report term, as for any seller under CS-32.
2. Bonfire Night masks at Peart's before 5 November. Recommendation: none sold; Bonfire Night in the Hook is an adults' display on the quay (BLUEPRINT-07 line 595; DECISIONS.md line 543 as the review cites it, not in this checkout), and no shop sells a mask as a mask.
3. Whether any card's men wear masks (S17's two men who beat Frank; the yard). Who the two men are is the S3 draft's open choice 14 (STAGE2-MUST-HAPPEN-DRAFT.md line 370). Recommendation: none masked unless a card says so, settled with choice 14.
4. The tunic and a mask worn together (N08's worn branch). Recommendation: N08's lines stand as written; a mask added makes the face a give-away to anyone at face distance, which N08 already has seeing through him.

## For him

None. His ruling of 25 Nov (the seller remembers; worn in the street, noticed) is met by rules 4 and 6; the rest follows from canon's ladder and his decision 16 (depth follows play).

## Sources read

- BLUEPRINT-11-conflicts-and-gaps.md line 1205.
- BLUEPRINT-01-hands.md 1.4.4 (780 to 791), CS-12 (771 to 778), 1.6.10 (1020 to 1031), 1.6.15 (1077 to 1085), 1.2.10's seat line (221).
- BLUEPRINT-02-town.md 2.2.1 to 2.2.5 (135 to 200), LH-06 (694), RT2-16 (763).
- BLUEPRINT-12-general-rules.md G11 and its two item 10b follow-ups (135 to 146), G13 rule 4 (164 onward).
- foundation/FOUNDATION.md A.1, A.3, wearables' dress rows (158 to 174).
- RULINGS.md line 11 (25 Nov).
- BLUEPRINT-02-town.md GV-02 (418 to 425), 2.2.3's light scale (163), LH-06 (696), RT2-16 (765); BLUEPRINT-01-hands.md CS-32 (544), MEM-02 line (787); BLUEPRINT-12 G11 (1) (143); BLUEPRINT-07-shape.md line 595.
- data/people/george_cammidge.json; data/cast.json line 886; system-passes/chaos-rerun/C1-greedy.md line 52; STAGE2-MUST-HAPPEN-DRAFT.md choice 14 (line 370).
- data/verbs.json (coat verb, its deed line 899; key.hands); data/tune.json (shed keys near line 10575); data/places.json (chandlery, newsagent, market_stalls_quay, second_hand).
- blueprint/combat/COMBAT-SYSTEM.md (CS-12's clothes line, 158); combat/CENSUS.md M157, M366; combat/census-work/B.md B100, B101; COMPARE.md X087.
- production/research/lane/refmech-2026-11-20/RDR2.md; REFERENCE-MECHANICS-2026-11-20.md M2.83 to M2.85, item 32; coverage-audit-rdr2, -kcd2 and -hitman SUMMARY.md; design-proof/GTAVI-MAP-2026-11-21.md rows 52 and 53.
- production/research/lane/stage2/BEAT-KIT-AND-IMPERSONATION-1990.md (whole); the other four files (none applies).
- ONE-SHOT-PROMPT.md S11, S12, S13, S16, S18, S30; build-plan/NEW-STORIES.md N08; build-plan/STAGES.csv rows 1.4.4 and 1.6.15.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 13 findings (7 must-fix, 6 should); its report is reviews/D05-REVIEW.md. All 13 are applied. The main ones: a lamp is exactly 0.7, so the scarf and hat now hide the face at 0.7 or less; GV-02's "cap and scarf at night" is cited and a pulled-down flat cap counts; the seller rule is built on CS-32, which already names the chandler; the chandler is George Cammidge, so the old choice 1 is restated; the two men who beat Frank are tied to the S3 draft's open choice 14; voice naming uses G11 (1)'s list and its "thinks so" rung; a found cover now counts by LH-06, and MEM-02's "while he wears it" is kept with "carries" marked as an extension; and the stop powers, the stage of hold-ups, the new data values, five standards and item 32 are added.
