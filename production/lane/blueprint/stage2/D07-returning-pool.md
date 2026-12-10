# D07 The returning pool: stage 2 design (draft)

Job S4 of ACCT2-WEEK-1 (production/lane/advisor/jobs/ACCT2-WEEK-1.md, "Job S4"), 9 December 2026, a draft for the advisor. It closes the gap at BLUEPRINT-11 line 1105 (a returning-people pool, everyone Frank hurt, shamed, spared, paid or let down, with the deed, a mark and an attitude, from which beats cast carriers; SYSTEMS-THE-STORY-NEEDS S24; no part holds it) and its twin at line 1177 (no pool: a humiliated man never comes back with friends, a helped stranger returns with no favour; BLIND 48, FIFTY 50). STAGE2-READINESS-1 gap 6 (branch pc2/stage2-readiness, line 122) lists it as "the returning-people pool (1105)".

## Shortfalls first (what was not read, what is a guess, what is a first value)

1. Not read: STORY-FRAME-2026-11-26.md section 7 (memory), which S24 cites; EMERGENT-MEASURE.md's worked example 3; temper/TEMPER-MODEL.md (the source of CS-20's grudge rates); story/STAGE2-MUST-HAPPEN-DRAFT.md (job S3's re-derived Must happen lines); the CS-18 section of combat/COMBAT-SYSTEM.md in full (only its marks line, 371, was read); CAST.md and CAST-CHANGES.md beyond a search for "pool" (no hit).
2. The three examples S24 gives (the spared taxman driving the van at the Landing, the squeezed debtor as week five's witness, the yard cast from the pool) are not on today's spine cards: a search of SPINE-CARDS.md finds no carrier slot cast from a pool. Two lane cards use the idea in words: side card D03's ending "joins the pool as a man let down" (SIDE-CARDS.md line 49) and the struck S41's condition "a man of Danny's who was paid short, shamed or spared" (SPINE-CARDS.md line 735). Whether the lane still wants pool casting on the spine is unconfirmed; see story choice 1.
3. A guess: the mapping from deed fields to the seven pool kinds (rule 3), and the three attitude tests (rule 5). Both are read from existing records; the cut-off values are first values.
4. First values, all marked below: the feeling cut-off for "hates", the regard cut-off for "owes", the weight order, the twelve-game-day gap for a second cast, the rival's man's window. The three-game-day crossing is CS-20's and STORY-05's, and the bars for coming back are 2.1.3's, not new.
5. Reviewed by a fresh helper; see The fresh review at the end.

## The part

- What it is: the set of people who hold a deed in which Frank acted on them, each with what was done, any mark it left and how they stand to Frank now; read by the street (who comes back unasked) and by the story director (who is cast into a beat).
- Proposed id: a new part 2.4.6 "Those who come back" in BLUEPRINT-02, under 2.4 Gossip, beside 2.4.4 (2.4.4 says that a deed comes back to Frank's face; 2.4.6 says who comes back). A search of the blueprint finds no 2.4.6 in use; the keeper assigns the id (unconfirmed).
- It is a view over records, never a store of its own. FOUNDATION B.5 (line 358) says facts that are not events are read from deeds, never stored twice; B.3 (line 249) keeps a reading cache rebuilt from holdings on load. The pool follows the same shape: a cache rebuilt from holdings, so a fix never needs a save edit.
- It does not redesign coming back. Three existing rules already cover that half, and the pool is the list they read: CS-20 Revenge and the man who comes back (combat/COMBAT-SYSTEM.md line 229; STAGES.csv lines 110 and 591, stage 2, S17): high nerve comes back alone, low nerve with friends, a friend may come in his place, word goes to his protector, a spared man may be recruited, and every man Frank beat crosses his path within three game days; 2.1.3's own-move pass (BLUEPRINT-02 lines 52 to 57, stage 2): answer back, report late, seek a protector, guard, keep away, each with its bar, company only for those who hold the same matter with a tie of 0.5 or more, never town-wide (decision 37); and G10's own-acts follow-up (BLUEPRINT-12 line 128, stage 3): a grudge of 0.7 or more weighed by 1.7.2's ask rule. The first thing said is 6.1.3's follow-up (BLUEPRINT-06 line 39: the cause is said for the whole game, R08) through line-situations.json's after_deed situation (line 127). A helped stranger's return is 3.7's (BLUEPRINT-03 line 630: "a helped stranger can turn up days later with a small favour").
- It extends: 2.4.4 It comes back (BLUEPRINT-02 line 315); BLUEPRINT-03 3.1.7 rule 1, the card's Carriers field (line 109), with a pool slot; 2.14.2 conditions (BLUEPRINT-02 line 1450), read for who can come; 1.3.11 Marks that last (BLUEPRINT-01 line 444) and combat/COMBAT-SYSTEM.md line 371 (a face wound leaves a scar the town names a man by); G07's ladder (BLUEPRINT-12 line 79); FOUNDATION B.2 (feeling, grudge causes), B.3 (feared, the menace sum) and B.8 (obligations).
- Stage 2 stories it serves (ONE-SHOT-PROMPT.md S10 to S24; NEW-STORIES.md N07 to N15): S10 (of the four branches, the threatened witness enters as hurt and the paid one as paid; letting him go writes no deed and talking him round only a talk deed, so neither of those enters); S17 (CS-20's revenge, the man who comes back); S16 (the man who owes, struck on the ladder, comes back; the man coshed from behind who caught only a shape does not); S20 (the man clipped by car two: helped, or left); S21 (Julie Kettlewell's £9 struck kindly or with shame); S23 (the week run's "it came back" moments); N12 (the same deed read two ways by the people who hold it); N14 (a refusal by a pool member is a consequence with its cause). Stage 3 reads it for casting (S44 the yard; side cards D03 and D10), and the measure reads it every evening (EMERGENT-MEASURE.md line 25, K4 returning enemy).

## How it works

1. Who is in it. A person is in the pool when he holds a deed (FOUNDATION B.5, table 2) whose target or one of whose targets is himself, and whose actor, as he holds it, is Frank, or a man he holds to be Frank's on Frank's business. This is B.3 rule 1's test for a mark (FOUNDATION line 251), applied to the deed's target. A man who caught only a shape or a coat is not in the pool for that deed (law 1): S16's cosh from behind leaves the victim out unless someone later tells him who it was, at which point he enters, at the strength he was told.
2. Kin and household count. A deed against a person also puts his kin and household rows (FOUNDATION B.2) in the pool for it, kind "his own hurt", once each of them holds it by any route. This is B.2's killer-of-kin rule widened from killing to every pool kind, and 2.1.3's open matter already counts a deed against his kin or household (first value; the narrower reading is story choice 3). It is bounded as 2.1.3 bounds company: kin act together only when they hold the same matter and a tie of 0.5 or more, and never town-wide (his decision 37, the town answers a brute but no vigilantes, BLUEPRINT-12 line 393). CS-20's "a man whose friend was beaten may come instead" is this rule.
3. What was done: seven kinds, read from the deed's own fields, never set by hand.
   - hurt: a blow, a wounding, fire or theft from him (kinds blow, theft, fire, lift from his stock), and a threat against him (kind threat: a weapon shown, a man held against a wall, B.5's menace row), which also raises his feared value and so may read "fears" by rule 5.
   - shamed: a deed against him that he lost or yielded as a public scene by L14 (label-table.json line 221; 2.4.2's follow-up): three or more first-hand watchers not party to it, or a shout; or a debt struck out with words of shame (S21's shame branch).
   - spared: Frank had him down and let him be: a fight won with no blow on a downed man, or a yield taken and not followed by a blow (both written as the fight's deeds); a debt struck out kindly (S21's mercy branch, an amends or gift deed).
   - helped: a gift, a free fare, help after harm (S20's stop and help), a word to the police for him; generous +1 or more on the deed's labels (B.3).
   - paid: money or goods given for an act or a silence: a bribe row, a kept-silence row or a payment deed (B.8), S10's fourth branch included.
   - let down: an obligation to him missed or broken by Frank (B.8 state missed; a promise broken, L11), a man short-paid (ledger-texts.json day_book, db_man_short), thrown out or sacked (D03).
   - poached: a man Frank took off a rival's crew (the crew tie's kind changed by hiring, B.2); his old head enters too, kind let down.
   A deed may give two kinds (a public beating is hurt and shamed); each is its own entry.
4. The mark. Each entry points to the mark the deed left, read from the record that holds it, never copied: on the person, the injury record of 1.3.11 for its days, and for a face wound the scar of COMBAT-SYSTEM.md line 371, which lasts the run; on his things, the thing's marks and state (B.1) and the town's marks (2.19: a window boarded until mended). An entry with no mark is valid; a mark is what he shows and speaks of first (MEMORY-SYSTEMS.md MEM-04, line 88).
5. The attitude. Read at the moment it is asked, from what he holds, never stored and never shown (law 3, G26). Three words, any of which may hold at once:
   - owes: he is the owing side of an open row to Frank (B.8), or he holds a spared or helped entry and his regard is 0.6 or more (first value).
   - hates: his feeling toward Frank (B.2: base plus warm causes) is below 0.3 (first value; B.2 gives its bases in words, "rival cold" among them, and no number), or he holds a heavy cause against Frank (B.2's "heavy causes never cool"); his grudge dial (2.14) decides how long a middling cause stays warm.
   - fears: the menace sum for Frank, 0.3 + 0.5 x his feared value of Frank (B.3 rule 6, FOUNDATION line 251 onward), reaches his nerve.
   An entry answered and forgiven by B.3 rule 5 (amends, then two quiet weeks) reads "settled" when none of the three holds. Nothing is deleted: the entry stays and can wake again on a new deed (canon.md line 172, nothing is ever wiped).
6. The first thing said. When a pool member meets Frank (a talk act, a greeting, a fare) and has not yet spoken of the entry, his first line names it, with the detail he holds and the mark if he carries one (MEM-01, MEM-04). This is 6.1.3's follow-up (BLUEPRINT-06 line 39), which already carries "said to his face" for the whole game, and its lines are line-situations.json's after_deed situation (line 127), extended per pool kind and attitude; no new situation is added. His G07 rung decides the act around the line: comment, avoid, refuse or confront.
7. Coming back (CS-20 and 2.1.3, read off the pool). The pool adds no bar of its own; it is the list the existing rules read:
   - The crossing (CS-20's standard; STORY-05, PLAYERS-STORIES.md line 93): every person in the pool as hurt or shamed who is free (2.14.2) crosses Frank's path within three game days of the deed. If their routines have not met by the start of the third game day, his next free routine row moves to the place his holdings say Frank is usually found (B.5's derived "usually found"), at an hour his routine allows (first value; CS-20's test names this "the routine-crossing rule"). A crossing is a meeting, not always a fight.
   - What he does is 2.1.3's own move, once a game day by its bars: answer back (nerve over 0.4 + 0.4 x menace and grudge x seriousness at least 0.35; against Frank's things before his person), report late, seek a protector (CS-20's word sent to whoever protects him), guard, or keep away (nerve under 0.4 + 0.3 x menace: for two game weeks his routine rows at places where Frank is usually found move to the nearest place with the same act). He brings company only as 2.1.3 allows: ties who hold the same matter with a tie of 0.5 or more, never town-wide. This is line 1177's "comes back with friends", read from ties, never authored.
   - CS-20 has high nerve come back alone and low nerve with friends; 2.1.3 has a low-nerve man keep away, and G10's own-acts follow-up (stage 3) has a man with a grudge of 0.7 or more come alone at nerve 0.5 or more, else with friends, and bring others when he reads Frank as feared. This design follows 2.1.3 in stage 2 (a frightened man keeps away) and leaves the friends-when-afraid reading to G10 in stage 3; the conflict is story choice 4.
   - One who holds a helped entry may turn up days later with a small favour (3.7); what the favour is, is story choice 5.
8. Casting a carrier (the director's return). A card's Carriers field (3.1.7 rule 1) may hold a pool slot in place of a name: "from the pool: kind K, attitude A", with optional limits (a role such as driver or rival's man, a place in his routine, a tie to a named person). The slot is always followed by a named Fallback and a Second fallback, as rule 1 asks; the card-pool lint fails a pool slot without them.
9. How the director fills a slot, in one fixed order (law 5, R18): candidates are pool entries matching K and A, whose holder is free (2.14.2), not cast into another card in the last twelve game days (first value), and reachable inside the window by routine or by the card's own sign (3.1.7's follow-up on R15, line 135). Among them: the heaviest deed first (the largest label magnitude on the deed, B.3), then the most recent, then the lowest person id. No candidate: the named Fallback plays. The director never makes a person a candidate (law 7): a slot reads only what the holdings already say.
10. A cast man comes with what he holds. He says the deed as he holds it, at his strength, including a borrowed or wrong detail (2.3.2's follow-up); his act in the beat is chosen by his own dials (law 3), so a cast man who owes may still refuse if his fear now outweighs it. The card's outcome is written as any deed, and the beat's deeds carry part_of (B.5), which is how rule 9's twelve-day rest is read without a second record.
11. A second meeting at rest. After a pool member has said his entry to Frank's face, his next meetings use ordinary greetings (2.12.4) until a new deed, a change of attitude (a word crossing its test in rule 5) or a card casts him. This keeps the pool from repeating itself by 2.12.4's own rule (BLUEPRINT-02 line 1361: a person's own line is said once a day).
12. Rivals' men (STORY-05's second half). Once a rival has noticed Frank (the first rung, 2.10.1), at least one of that rival's men in the pool, or failing one, the rival's man nearest Frank's routine, meets Frank twice within the next game week (first value: STORY-05 gives no window). The first meeting is rule 7's crossing; the second is the rival's own visit (RT2-07). Law 3.
13. What it never does. It never writes a fact into anyone (law 7); never shows a list, a count or a mood to the player (law 8, his ruling D27/D30 in RULINGS.md line 113); is never cleared by payment (MEM-09, line 93).
14. Cost. The cache holds one row per (person, deed, kind): a person id, a deed id and a kind byte, about 9 bytes. At about 10,000 deeds over seven weeks (FOUNDATION B.5's cost line) and perhaps one in ten touching a target who holds Frank as actor, about 1,000 rows, under 10 kB. Attitude is computed on ask from B.2, B.3 and B.8, which already exist.

## Standard

- Pass: a person enters the pool only through a holding that names Frank as actor. Test: S: S16's cosh from behind, the victim holding a shape; C: no pool row for him; then a teller names Frank to him; C: the row appears at the told strength.
- Pass: every person Frank beat or shamed who is free crosses Frank's path within three game days (CS-20's standard) and names the deed first. Test: S: 16 seeded weeks from "S09 day" with the man who owes struck on the ladder (S16) and Julie's shame branch (S21); C: STORY-05's count per evening, each meeting's first line naming the deed (MEM-04).
- Pass: a pool member who meets 2.1.3's answer-back bar answers back against Frank's things within three game days; one under the keep-away bar moves his routine rows away from Frank's usual places for two game weeks. Test: S: the same blow done to a regular at nerve 0.9 and grudge 0.8 and to one at nerve 0.2 (menace seeded at 0.3); C: one answer-back deed and one set of moved routine rows in the change log.
- Pass: the mark is read, never copied. Test: C: a pool row stores no injury, scar or thing state; S: a scarred man named by his scar after his bruises fade.
- Pass: attitude is computed, never stored or shown. Test: C: no attitude field in the save; S: a man seeded with feeling 0.5 toward Frank, regard 0.7 and a helped entry (a free fare) reads owes; after Frank short-pays him (db_man_short, a cause of weight 2) his feeling falls below 0.3 and he reads hates.
- Pass: casting is deterministic and reads only holdings. Test: S: one save, the same pool slot woken twice; C: the same man cast both times; C: a slot with no candidate plays its named Fallback.
- Pass: every pool slot names a Fallback and a Second fallback. Test: C: the card-pool lint of 3.1.7 extended to pool slots.
- Pass: no pool member is cast twice inside twelve game days. Test: S: a test card written for this check (no lane card has a pool slot yet) woken on day 1 and day 8 with one candidate; C: the casting log shows the candidate on day 1 and the Fallback on day 8.
- Pass: nothing of the pool shows on screen. Test: H: the six Ledger pages and every screen of a week's run; no list of grievances, no mood word, no count.
- Whole-game measure, not this part's test: half of full moments come from witnesses, recognition or a returning person (EMERGENT-MEASURE.md T2, line 39, over five evenings).

## Data

- Reads, no change: the deed and holding tables of FOUNDATION B.5 (save data); ties.json and B.2's directed rows (feeling, causes, regard); B.3's labels and reading cache; B.8 obligation rows; people/*.json temper (nerve, grudge; schemas.json "people/<id>.json"); routines.json (for reachability and the seek stop); the injury record of 1.3.11 and CS-18 (save data).
- Needs, named and not written:
  - tune.json rows: pool.hates_feeling_below (0.3), pool.owes_regard_min (0.6), pool.cast_rest_game_days (12), pool.rival_meet_game_days (7). All first values. The crossing's three game days and the bars for coming back are CS-20's and 2.1.3's, not new keys.
  - A pool kind table (data, beside B.3's label table): for each of the seven kinds, the deed kinds and fields that make it (rule 3), so no rule hard-codes the mapping.
  - A person field for a lasting scar, if CS-18 does not already hold one: zone and deed id, life the run (COMBAT-SYSTEM.md line 371 designs the scar; whether its record exists is unconfirmed).
  - The card format (3.1.7 rule 1): a Carriers value of kind "pool" with K, A and optional limits; the lane's card file gains the slot where a card wants it.
  - line-situations.json: the existing after_deed situation (line 127) extended with a pool kind and attitude per line, for rule 6; the lines are owed to the story lane as 2.4.4's line bank already is.

## Rules by id

- Law 1 (knowing): membership and every word said come from the member's own holdings (rules 1, 6, 10).
- Law 3 (people): attitude and every act are the member's own dials and ties (rules 5, 7, 10).
- Law 5 (time): casting resolves in one fixed order (rule 9); R18 same save, same world.
- Law 7 (story): the director reads the pool and never writes into it (rules 8, 9, 13); G22's fallbacks two deep.
- Law 8 (the player): nothing of it shows (rule 13).
- CS-20: revenge and the man who comes back, the crossing within three game days (rule 7).
- 2.1.3's own-move pass: the bars for answering back and keeping away, and company only by shared matter (rules 2, 7).
- G10's own-acts follow-up (stage 3): a grudge of 0.7 or more weighed by 1.7.2's ask rule (rule 7).
- 6.1.3's follow-up and line-situations.json after_deed: the cause said to his face (rule 6).
- 3.7: a helped stranger's small favour (rule 7).
- 2.12.4: once-a-day greetings (rule 11).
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
3. Kin and household in the pool (rule 2). Recommendation: yes, because B.2 already writes a cause on kin rows for a killing and the lane's cards lean on families (Grace, Julie, the Widow), bounded by 2.1.3's company limit and his decision 37 (no vigilantes); the narrower choice is the victim only.
4. A frightened man and his friends (rule 7). CS-20 has a low-nerve man come back with friends; 2.1.3 has him keep away; G10's own acts (stage 3) bring others when he reads Frank as feared. Recommendation: 2.1.3 in stage 2 (he keeps away; friends who share the matter may answer back on their own bars), and G10's reading from stage 3, with CS-20's line amended to say so.
5. The helped stranger's favour (3.7; line 1177's second half). Recommendation: a small favour from what he holds and his trade, offered once at the crossing (a word of who was asking for Frank, a free cup, a lift), written as a gift deed; the story lane writes the lines per role.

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
- production/lane/blueprint/BLUEPRINT-01-hands.md: 1.3.11 (line 444); production/lane/blueprint/combat/COMBAT-SYSTEM.md line 371 and CS-20 (lines 229 to 235).
- BLUEPRINT-02-town.md 2.1.3's own-move pass (lines 52 to 57), 2.12.4 (line 1361); BLUEPRINT-12-general-rules.md G10's own-acts follow-up (line 128) and decision 37 (line 393); BLUEPRINT-06 6.1.3's follow-up (line 39); BLUEPRINT-03-story.md 3.7 (line 630); data/line-situations.json after_deed (line 127); data/label-table.json L14 (line 221); build-plan/STAGES.csv lines 110 and 591.
- production/lane/ONE-SHOT-PROMPT.md: S06, S10, S16, S17, S20, S21, S23 (lines 151 to 435).
- production/lane/build-plan/NEW-STORIES.md: N12, N14 (lines 254 to 305).
- production/lane/story/frame/EMERGENT-MEASURE.md lines 5 to 13, 25, 30, 39 to 40, 48.
- production/research/lane/aaa-studies/MEMORY-SYSTEMS.md lines 17 to 29, 85 to 95; PLAYERS-STORIES.md lines 91, 93.
- production/research/players-and-a-world-that-remembers/SUMMARY.md; production/research/emergent-story-legibility/SUMMARY.md; production/lane/blueprint/PRIOR-RESEARCH-INDEX.md lines 86, 134.
- production/research/lane/stage2/WITNESS-CONTAMINATION.md (whole).
- production/lane/blueprint/data/schemas.json (people/<id>.json); data/ledger-texts.json day_book (line 3808 onward).
- canon.md line 172; RULINGS.md line 113; production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md lines 20, 31.

## The fresh review

A fresh helper reviewed this draft against its sources on 10 December 2026 and returned 15 findings (10 must-fix, 5 should); its report is reviews/D07-REVIEW.md. All 15 are applied. The main point: three existing rules already cover coming back, so rule 7 now reads CS-20's crossing and 2.1.3's own moves off the pool, drops its own nerve and grudge cut-offs, and lists the CS-20, 2.1.3 and G10 conflict over a frightened man as story choice 4. Also: the first line is 6.1.3's follow-up through after_deed; the helped stranger's favour comes from 3.7 (story choice 5); threat joins hurt and the S10 claim is corrected; shamed uses L14; "hates" has a number; the spared hook with no deed is dropped; 2.12.4 and decision 37 are cited; and the standards are made exact.
