# D07 The returning pool: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the gap at BLUEPRINT-11 line 1105 (a returning-people pool, everyone Frank hurt, shamed, spared, paid or let down, with the deed, a mark and an attitude, from which beats cast carriers; SYSTEMS-THE-STORY-NEEDS S24; no part holds it) and its twin at line 1177 (no pool: a humiliated man never comes back with friends, a helped stranger returns with no favour; BLIND 48, FIFTY 50). STAGE2-READINESS-1 gap 6 (branch pc2/stage2-readiness, line 122) lists it as "the returning-people pool (1105)".

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: STORY-FRAME-2026-11-26.md section 7 (memory), which S24 cites; EMERGENT-MEASURE.md's worked example 3; temper/TEMPER-MODEL.md; the CS-18 section of combat/COMBAT-SYSTEM.md in full (only its marks line, 371, was read); CAST.md and CAST-CHANGES.md beyond a search for "pool" (no hit).
2. The three examples S24 gives (the spared taxman driving the van at the Landing, the squeezed debtor as week five's witness, the yard cast from the pool) are not on today's spine cards: a search of SPINE-CARDS.md finds no carrier slot cast from a pool. Two lane cards use the idea in words: side card D03's ending "joins the pool as a man let down" (SIDE-CARDS.md line 49) and the struck S41's condition "a man of Danny's who was paid short, shamed or spared" (SPINE-CARDS.md line 735). Whether the lane still wants pool casting on the spine is unconfirmed; see story choice 1.
3. A guess: the mapping from deed fields to the seven pool kinds (rule 3), and the three attitude tests (rule 5). Both are read from existing records; the cut-off values are first values.
4. First values, all marked below: the three-game-day seek window, the nerve and grudge cut-offs for seeking, the two-game-day casting rest, the weight order, the twelve-game-day gap for a second cast.
5. Not yet reviewed by a fresh helper against its sources (the job asks for one).

## The part

- What it is: the set of people who hold a deed in which Frank acted on them, each with what was done, any mark it left and how they stand to Frank now; read by the street (who comes back unasked) and by the story director (who is cast into a beat).
- Proposed id: a new part 2.4.6 "Those who come back" in BLUEPRINT-02, under 2.4 Gossip, beside 2.4.4 (2.4.4 says that a deed comes back to Frank's face; 2.4.6 says who comes back). A search of the blueprint finds no 2.4.6 in use; the keeper assigns the id (unconfirmed).
- It is a view over records, never a store of its own. FOUNDATION B.5 (line 358) says facts that are not events are read from deeds, never stored twice; B.3 (line 249) keeps a reading cache rebuilt from holdings on load. The pool follows the same shape: a cache rebuilt from holdings, so a fix never needs a save edit.
- It extends: 2.4.4 It comes back (BLUEPRINT-02 line 315); BLUEPRINT-03 3.1.7 rule 1, the card's Carriers field (line 109), with a pool slot; 2.14.2 conditions (BLUEPRINT-02 line 1450), read for who can come; 1.3.11 Marks that last (BLUEPRINT-01 line 444) and combat/COMBAT-SYSTEM.md line 371 (a face wound leaves a scar the town names a man by); G07's ladder (BLUEPRINT-12 line 79); FOUNDATION B.2 (feeling, grudge causes), B.3 (feared, the menace sum) and B.8 (obligations).
- Stage 2 stories it serves (ONE-SHOT-PROMPT.md S10 to S24; NEW-STORIES.md N07 to N15): S10 (the witness let go, talked round, threatened or paid each enters the pool by a different kind); S16 (the man who owes, struck on the ladder, comes back; the man coshed from behind who caught only a shape does not); S20 (the man clipped by car two: helped, or left); S21 (Julie Kettlewell's £9 struck kindly or with shame); S23 (the week run's "it came back" moments); N12 (the same deed read two ways by the people who hold it); N14 (a refusal by a pool member is a consequence with its cause). Stage 3 reads it for casting (S44 the yard; side cards D03 and D10), and the measure reads it every evening (EMERGENT-MEASURE.md line 25, K4 returning enemy).

## How it works

1. Who is in it. A person is in the pool when he holds a deed (FOUNDATION B.5, table 2) whose target or one of whose targets is himself, and whose actor, as he holds it, is Frank, or a man he holds to be Frank's on Frank's business. This is B.3 rule 1's test for a mark (FOUNDATION line 251), applied to the deed's target. A man who caught only a shape or a coat is not in the pool for that deed (law 1): S16's cosh from behind leaves the victim out unless someone later tells him who it was, at which point he enters, at the strength he was told.
2. Kin and household count. A deed against a person also puts his kin and household rows (FOUNDATION B.2) in the pool for it, kind "his own hurt", once each of them holds it by any route. This is B.2's killer-of-kin rule widened from killing to every pool kind (first value; the narrower reading is story choice 3).
3. What was done: seven kinds, read from the deed's own fields, never set by hand.
   - hurt: a blow, a wounding, fire or theft from him (kinds blow, theft, fire, lift from his stock).
   - shamed: a deed against him that he lost or yielded, done before at least one first-hand watcher besides the two of them (B.5's first_hand or crowd_seen), or a debt struck out with words of shame (S21's shame branch).
   - spared: Frank had him down or held a hook on him and let him be: a fight won with no blow on a downed man; a debt struck out kindly (S21's mercy branch); a hook held and not spent at a sit-down or a demand (G05).
   - helped: a gift, a free fare, help after harm (S20's stop and help), a word to the police for him; generous +1 or more on the deed's labels (B.3).
   - paid: money or goods given for an act or a silence: a bribe row, a kept-silence row or a payment deed (B.8), S10's fourth branch included.
   - let down: an obligation to him missed or broken by Frank (B.8 state missed; a promise broken, L11), a man short-paid (ledger-texts.json day_book, db_man_short), thrown out or sacked (D03).
   - poached: a man Frank took off a rival's crew (the crew tie's kind changed by hiring, B.2); his old head enters too, kind let down.
   A deed may give two kinds (a public beating is hurt and shamed); each is its own entry.
4. The mark. Each entry points to the mark the deed left, read from the record that holds it, never copied: on the person, the injury record of 1.3.11 for its days, and for a face wound the scar of COMBAT-SYSTEM.md line 371, which lasts the run; on his things, the thing's marks and state (B.1) and the town's marks (2.19: a window boarded until mended). An entry with no mark is valid; a mark is what he shows and speaks of first (MEMORY-SYSTEMS.md MEM-04, line 88).
5. The attitude. Read at the moment it is asked, from what he holds, never stored and never shown (law 3, G26). Three words, any of which may hold at once:
   - owes: he is the owing side of an open row to Frank (B.8), or he holds a spared or helped entry and his regard is 0.6 or more (first value).
   - hates: his feeling toward Frank (B.2: base plus warm causes) is below the base of a rival row (B.2, "rival cold"; first value), or he holds a heavy cause against Frank (B.2's "heavy causes never cool"); his grudge dial (2.14) decides how long a middling cause stays warm.
   - fears: the menace sum for Frank, 0.3 + 0.5 x his feared value of Frank (B.3 rule 6, FOUNDATION line 251 onward), reaches his nerve.
   An entry answered and forgiven by B.3 rule 5 (amends, then two quiet weeks) reads "settled" when none of the three holds. Nothing is deleted: the entry stays and can wake again on a new deed (canon.md line 172, nothing is ever wiped).
6. Coming back unasked (the street's return). The pool changes no routine by itself. What it adds is the first thing said at a meeting: when a pool member meets Frank (a talk act, a greeting, a fare) and has not yet spoken of the entry, his first line names it, with the detail he holds and the mark if he carries one (MEM-01, MEM-04). His G07 rung decides the act around the line: comment, avoid, refuse or confront.
7. Seeking him (the confront rung). A pool member who hates, with nerve 0.6 or more and grudge 0.5 or more (first values), adds one stop to his routine within three game days of the deed (STORY-05's window, PLAYERS-STORIES.md line 93): the place his holdings say Frank is usually found (B.5's derived "usually found"), at an hour his routine allows. He may bring a tie who shares the grievance (B.2's shared grievance rule): this is line 1177's "comes back weeks later with friends", read from ties, never authored. A member who fears does the opposite: he crosses the street or leaves a room Frank enters, seen as avoidance (B.5's avoidance deed). One who owes brings nothing unasked; his debt waits for a card or Frank's ask.
8. Casting a carrier (the director's return). A card's Carriers field (3.1.7 rule 1) may hold a pool slot in place of a name: "from the pool: kind K, attitude A", with optional limits (a role such as driver or rival's man, a place in his routine, a tie to a named person). The slot is always followed by a named Fallback and a Second fallback, as rule 1 asks; the card-pool lint fails a pool slot without them.
9. How the director fills a slot, in one fixed order (law 5, R18): candidates are pool entries matching K and A, whose holder is free (2.14.2), not cast into another card in the last twelve game days (first value), and reachable inside the window by routine or by the card's own sign (3.1.7's follow-up on R15, line 135). Among them: the heaviest deed first (the largest label magnitude on the deed, B.3), then the most recent, then the lowest person id. No candidate: the named Fallback plays. The director never makes a person a candidate (law 7): a slot reads only what the holdings already say.
10. A cast man comes with what he holds. He says the deed as he holds it, at his strength, including a borrowed or wrong detail (2.3.2's follow-up); his act in the beat is chosen by his own dials (law 3), so a cast man who owes may still refuse if his fear now outweighs it. The card's outcome is written as any deed, and the beat's deeds carry part_of (B.5), which is how rule 9's twelve-day rest is read without a second record.
11. A second meeting at rest. After a pool member has said his entry to Frank's face, his next meetings use ordinary greetings (2.12.4) until a new deed, a change of attitude (a word crossing its test in rule 5) or a card casts him. This keeps the pool from repeating itself (MEM-07: two witnesses never say the same line in one game day).
12. Rivals' men (STORY-05's second half). Once a rival has noticed Frank (the first rung, 2.10.1), at least one of that rival's men in the pool, or failing one, the rival's man nearest Frank's routine, meets Frank twice in the next game week. The pool supplies the first; the second is the rival's own visit (RT2-07). Law 3.
13. What it never does. It never writes a fact into anyone (law 7); never shows a list, a count or a mood to the player (law 8, his ruling D27/D30 in RULINGS.md line 113); is never cleared by payment (MEM-09, line 93).
14. Cost. The cache holds one row per (person, deed, kind): a person id, a deed id and a kind byte, about 9 bytes. At about 10,000 deeds over seven weeks (FOUNDATION B.5's cost line) and perhaps one in ten touching a target who holds Frank as actor, about 1,000 rows, under 10 kB. Attitude is computed on ask from B.2, B.3 and B.8, which already exist.

## Standard

- Pass: a person enters the pool only through a holding that names Frank as actor. Test: S: S16's cosh from behind, the victim holding a shape; C: no pool row for him; then a teller names Frank to him; C: the row appears at the told strength.
- Pass: every man Frank beat or shamed who is free and on the street meets him again within three game days and names the deed first. Test: S: 16 seeded weeks from "S09 day" with the man who owes struck on the ladder (S16) and Julie's shame branch (S21); C: STORY-05's count per evening, each meeting's first line naming the deed (MEM-04).
- Pass: a man who hates, with nerve and grudge at or above the cut-offs, seeks Frank within three game days; one who fears avoids him. Test: S: the same deed done to a high-nerve and a low-nerve regular; C: one seek stop and one avoidance deed in the change log.
- Pass: the mark is read, never copied. Test: C: a pool row stores no injury, scar or thing state; S: a scarred man named by his scar after his bruises fade.
- Pass: attitude is computed, never stored or shown. Test: C: no attitude field in the save; S: the same man reads owes before Frank short-pays him and hates after.
- Pass: casting is deterministic and reads only holdings. Test: S: one save, the same pool slot woken twice; C: the same man cast both times; C: a slot with no candidate plays its named Fallback.
- Pass: every pool slot names a Fallback and a Second fallback. Test: C: the card-pool lint of 3.1.7 extended to pool slots.
- Pass: no pool member is cast twice inside twelve game days. Test: S: a seeded seven-week run; C: the casting log.
- Pass: nothing of the pool shows on screen. Test: H: the six Ledger pages and every screen of a week's run; no list of grievances, no mood word, no count.
- Pass: half of full moments come from witnesses, recognition or a returning person. Test: S: EMERGENT-MEASURE.md T2 (line 39) over five evenings.

## Data

- Reads, no change: the deed and holding tables of FOUNDATION B.5 (save data); ties.json and B.2's directed rows (feeling, causes, regard); B.3's labels and reading cache; B.8 obligation rows; people/*.json temper (nerve, grudge; schemas.json "people/<id>.json"); routines.json (for reachability and the seek stop); the injury record of 1.3.11 and CS-18 (save data).
- Needs, named and not written:
  - tune.json rows: pool.seek_nerve_min (0.6), pool.seek_grudge_min (0.5), pool.seek_window_game_days (3), pool.owes_regard_min (0.6), pool.cast_rest_game_days (12). All first values.
  - A pool kind table (data, beside B.3's label table): for each of the seven kinds, the deed kinds and fields that make it (rule 3), so no rule hard-codes the mapping.
  - A person field for a lasting scar, if CS-18 does not already hold one: zone and deed id, life the run (COMBAT-SYSTEM.md line 371 designs the scar; whether its record exists is unconfirmed).
  - The card format (3.1.7 rule 1): a Carriers value of kind "pool" with K, A and optional limits; the lane's card file gains the slot where a card wants it.
  - line-situations.json: a situation "first meeting after a deed against him", per pool kind and attitude, for the first line of rule 6; the lines are owed to the story lane as 2.4.4's line bank already is.

## Rules by id

- Law 1 (knowing): membership and every word said come from the member's own holdings (rules 1, 6, 10).
- Law 3 (people): attitude and every act are the member's own dials and ties (rules 5, 7, 10).
- Law 5 (time): casting resolves in one fixed order (rule 9); R18 same save, same world.
- Law 7 (story): the director reads the pool and never writes into it (rules 8, 9, 13); G22's fallbacks two deep.
- Law 8 (the player): nothing of it shows (rule 13).
- G07 regard by deeds: the ladder (comment, avoid, refuse, confront) is the act around the first line.
- G08 ties as data: kin, household and shared grievance (rules 2, 7).
- G10 rivals and crew: poached men and rivals' men (rules 3, 12).
- G22 beats read what already happened: the pool slot and its fallbacks (rules 8, 9).
- G26 reputation per person: B.3's actor test and feared value (rules 1, 5).
- G27 the town adapts: seek and avoid are the town answering Frank's style.
- R03 independent seers count once: a member told by two mouths is one entry.
- R12 one stated condition per person: only the free are cast (rule 9).
- R15 one order when claims collide: a cast man's stop against his routine (rule 9).
- R18 same save, same acts, same world: rule 9's order.

## Reference game method

- Shadow of Mordor and Shadow of War, the Nemesis system: the orc speaks the history, carries a scar from how it was beaten, and acts on the memory (betrayal by a humiliated orc, loyalty from a rescued one); a faction-wide layer was built and cut in favour of person by person; a shop selling followers was removed (production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29). Taken here: the first line names the deed (rule 6), the scar (rule 4), the attitude per person (rule 5), never bought away (rule 13).
- The players' stories study: of 21 stories that came back, the recurring enemy carried 10 and witnesses 7; physics and driving none (production/research/lane/aaa-studies/PLAYERS-STORIES.md line 91; STORY-05 at line 93).
- production/research/players-and-a-world-that-remembers/SUMMARY.md: remembering is quiet unless something comes back; Nemesis was loud because the orc came back and said so.
- production/research/emergent-story-legibility/SUMMARY.md: Mordor's callback is the famous half; a memory nobody voices reads as none.
- KCD2 refused trade and Watch Dogs: Legion's personal memory (MEMORY-SYSTEMS.md MEM-03, line 87; table at line 79): one person's memory, rolled up only by people.
- No shipped game's casting of a story beat from a pool of the player's victims was found in the repository's research: not researched.

## From S2's research

- production/research/lane/stage2/WITNESS-CONTAMINATION.md (lines 23 to 40): people take on details from those they know and trust, often without knowing it. It bears on rule 10 only: a pool member may say the deed with a borrowed detail, as 2.3.2's follow-up already designs. Nothing in it changes the pool.
- The other four files (ARM-LEG-GUN-FIGURES, BEAT-KIT-AND-IMPERSONATION-1990, CUSTODY-DURATIONS-1990, DUTY-AND-TRUST-IN-POLICE): none.

## Story choices for the advisor

1. Pool casting on the spine. Today's cards name their carriers; S24's three examples are not on them. Recommendation: keep the slot in the card format now (it costs one field and a lint), and let the story lane decide card by card in its next card pass which carriers, if any, become pool slots; the yard (S44) and side cards D03 and D10 are the natural first.
2. The seven kinds. BLUEPRINT-11 line 1105 names five (hurt, shamed, spared, paid, let down); SYSTEMS-THE-STORY-NEEDS S24 adds poached, and line 1177 adds the helped stranger. Recommendation: keep all seven, since each is read from existing deeds at no extra cost.
3. Kin and household in the pool (rule 2). Recommendation: yes, because B.2 already writes a cause on kin rows for a killing and the lane's cards lean on families (Grace, Julie, the Widow); the narrower choice is the victim only.
4. Seeking him with friends (rule 7). The confront rung makes a humiliated man come to Frank's usual place within three game days, possibly with a tie who shares the grievance. Recommendation: keep it, since it is the one way line 1177's "comes back with friends" happens without an authored beat; the lane may want a cap on how many seekers come at once (first value: one tie).

## For him

None. His rulings already settle the frame: no numbers or meters on screen (RULINGS.md line 113, D27, D30), nothing ever wiped (canon.md line 172), depth follows play (JAFAR-DECISIONS-28-29-NOV.md decision 16, line 31), and the lane wins over helper files (decision 11, line 20).

## Sources read

- production/lane/blueprint/BLUEPRINT-11-conflicts-and-gaps.md lines 545, 1105, 1176, 1177.
- production/lane/build-plan/STAGE2-READINESS-1.md on branch pc2/stage2-readiness, line 122 (gap 6).
- production/lane/blueprint/BLUEPRINT-02-town.md: 2.4.1 (line 269), 2.4.2 (line 289), 2.4.4 (lines 315 to 328), 2.14 (line 1428), 2.14.2 (line 1450), 2.19 (line 1707).
- production/lane/story/frame/SYSTEMS-THE-STORY-NEEDS.md: summary row 24 (line 39); S16 (lines 116 to 117); S23 and S24 (lines 136 to 141).
- production/lane/story/paper/SPINE-CARDS.md: "What a card is" (line 15); pacing and fallbacks (lines 17 to 26); S41 struck (lines 732 to 745); S44 (lines 774 to 787).
- production/lane/story/paper/SIDE-CARDS.md: opening (lines 1 to 8); D03 (lines 42 to 50); D10 (lines 136 to 146).
- production/lane/blueprint/foundation/FOUNDATION.md: A.1 laws (lines 11 to 29); A.3 (line 36 onward); B.2 (line 208); B.3 (lines 242 to 265); B.5 (lines 318 to 368, lines 353 to 360 in particular); B.8 (line 409).
- production/lane/blueprint/BLUEPRINT-03-story.md: 3.1.7 rules 1 to 4 (lines 109 to 112) and its R15 follow-up (line 135).
- production/lane/blueprint/BLUEPRINT-12-general-rules.md: G07 (line 79), G22 and its card rules (lines 324 to 338).
- production/lane/blueprint/BLUEPRINT-01-hands.md: 1.3.11 (line 444); production/lane/blueprint/combat/COMBAT-SYSTEM.md line 371.
- production/lane/ONE-SHOT-PROMPT.md: S06, S10, S16, S17, S20, S21, S23 (lines 151 to 435).
- production/lane/build-plan/NEW-STORIES.md: N12, N14 (lines 254 to 305).
- production/lane/story/frame/EMERGENT-MEASURE.md lines 5 to 13, 25, 30, 39 to 40, 48.
- production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29, 85 to 95; PLAYERS-STORIES.md lines 91, 93.
- production/research/players-and-a-world-that-remembers/SUMMARY.md; production/research/emergent-story-legibility/SUMMARY.md; production/lane/blueprint/PRIOR-RESEARCH-INDEX.md lines 86, 134.
- production/research/lane/stage2/WITNESS-CONTAMINATION.md (whole).
- production/lane/blueprint/data/schemas.json (people/<id>.json); data/ledger-texts.json day_book (line 3808 onward).
- canon.md line 172; RULINGS.md line 113; production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md lines 20, 31.
