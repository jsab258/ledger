# Stories digest: the 41 play stories and how the 20 Nov one-shot fared

Sources: production/lane/ONE-SHOT-PROMPT.md (stories S01 to S41 and "The ids no story covers"), ONE-SHOT-LOG.md, ONE-SHOT-CHECK-1-2026-11-20.md, ONE-SHOT-CHECK-2-2026-11-20.md. The prompt's final part, "LEDGER, as the player plays it" (line 649 on), is the game description and is not digested here.

NOTE ON THE HERO'S NAME: the prompt calls him Tom (Tom Nowak). The newer blueprint calls him Frank. This digest keeps the prompt's wording (Tom) throughout.

## Judging (prompt rules): played never set, real key events at 60 frames a second, a game hour 45 real seconds, pass only on what a player sees or hears, branches played from the same save, every story run twice with matching results, each leaves a named save.

## What the 20 Nov run was (from the log)
- Four runs that day. First run (from 08:47 Swiss time, Fable 5.2) saved only checkpoint 0. Second run (from 10:13) built all 21 systems, the bridge to the real town code, 12 rule pieces and 491 cases, and in-game tests of the systems (town, foot, crime, work, rise); none counts as a story, because they used test calls to place Tom and pass time. Fourth run (from 14:24, "the giant prompt, one builder") played the stories by key presses. (There is no "third run" in the log's headings.)
- Final standing in the log (last entry 21:40): S01 to S06 pass, each played twice with the same record, and replay as one chain on the driving study's car. Nothing in the log or the two checks mentions S07 to S41 as attempted.
- The two independent Opus checks (check 1 at 17:18 on S01 to S03; check 2 at 19:20 on S04 to S06) found most of what passed to be thin: scripted, staged, easily broken off the tested path. The log says the faults named were mended and the chain replayed twice and passing.

---

# THE FIRST HOUR (S01 to S09)

### S01 Off the ferry
- Start: New game. Section: first hour.
- Plays: the ferry shot (skipped on a second run), gangway and quay, a stand-still, Quay Street past Darren, Ron, Ada, June; a talk with Darren (AI notice, Tab, a typed line, Leave); a whole pad-only talk with June; Mickey's office, stair, flat, yard door with Sheila's walk-round; the four window sizes.
- Must happen:
  - Ferry shot about 20 real s, ends itself, skipped ends at once; control within 20 real s (never later than 1.5 min), suitcase in hand.
  - Heads turn on at least 2 bodies; no hint while moving; stand still 4 real s gives one first hint, once, none again inside 12 real s.
  - Darren, Ron ("boss"), Ada, June each say a subtitled line with audio by about 1:30; talk possible by 3 min. AI notice once, before the first talk, never again. In talk the watch does not move, typing never moves Tom, Leave always offered, reply heard within 2 s or a written line plays, a line slower than 8 s dropped with an in-character brush-off.
  - Report a line from talk screen and pause menu, with a "line reported" note. Prompts name person or door; none over a subtitle; no stop over 5 s; camera keeps feet in frame, never shows a wall's inside.
  - Sheila says her six lines at the things; Pauline has a fare and no car. At every window size no overlap, nothing under 24 units.
- Proves: [7.1, 1.1.1, 1.1.2, 1.1.3, 1.6.8, 6.1.1, 6.1.2, 6.5, 6.7, 3.6.1, 3.6.3, 3.6.6, 3.6.7, 3.6.8, 3.2.1, 2.1.1]
- Systems: camera/scenes, move/feel and hints, crowd and heads (seeing), talk and live voice/AI notice, UI prompts and subtitles, settings, audio mix, Sheila and Pauline staging, pad input.
- 20 Nov outcome: PASSED twice, in two variants (ONE-SHOT-LOG, 15:18 entry). Story change: window sizes played while Darren is still on the pavement (a talk is needed to measure the talk screen), not last.
- Check 1 (ONE-SHOT-CHECK-1): THIN. Met: control at 20.0 s, one hint at 4.0 s, 12 bodies flagged turned, voices in the mix by 58 s, AI notice once, watch frozen in talk. Not met or weak: the first hint is a key list not the landmark way; Ada and a window voice repeat "You've his walk"; June gave no line on its route; typed talk off the point (offline written lines only); Sheila's walk-round did not start on entering and no prompt for her. Log: the first quay hint was then changed to the way, keys after it; Sheila's first line now said as he comes in. Left open: typed talk off the point with no live voice; Sheila, Darren, Ron held in place by staging on the first night.

### S02 The first fare
- Start: the save S01 leaves, at the radio. Section: first hour.
- Plays: car two from the rank (E at the driver's door), the priest's-house fare by Pauline's words, R to hear it again, N for the watch, past the office clock, out at the chapel from the kerb side then the road side with a parked car against the door.
- Must happen:
  - In and out each under 2 real s, both sides; a blocked door never traps him.
  - Key steering eases to lock in 0.2 to 0.35 s, centres in 0.4 to 0.9 s; camera about 5.8 m back and widens with speed; no frame inside a wall, car or post. Other cars brake for people; nobody steps out inside the stopping distance of 30 mph or less.
  - Pauline's way by landmarks, R repeats; dusk and lamps come on while driving; the fare talks from the back seat while moving.
  - First fare starts about 2:30 of play, never later than 3 real min; lasts 1 to 2 min; pays 80p plus distance, spoken, then in the Money page in words; goes in the fare book.
  - Watch shows the hour for 2 s and agrees with the office clock and chapel bell; one game hour is 45 real s.
- Proves: [1.2.1, 1.2.2, 1.2.3, 1.2.7, 3.4.1, 3.4.3, 3.2.2, 4.5.1, 2.7.1, 6.1.5, 6.9, 7.13]
- Systems: driving (the study's car), traffic/people avoidance, fares, radio/Pauline way-giving, light/dusk, clocks and bell, money/words.
- 20 Nov outcome: PASSED twice (15:43 entry; replayed on the study's car 21:40, which added "the cab takes no knock"). Story change: the fare-by-3:00 and dusk checks played from New game as a second part, because S01's save is later than the staged first hour. The dusk check now asks lamps not full at the start and full at the end. Not done at that entry: the study's car (done by 21:40). The driving gate cannot be pointed at the game page; its rules 1 to 3 and 6 were applied in test/qrcar.mjs (PASS).
- Check 1: THIN. Met: E in 1.8 s, landmarks, R repeats, Walsh talks from the back seat, "Two pounds thirty", bell in the mix, fare about 60 real s. Faulted: Walsh moved by code from his home to the Infirmary on accept; offer came at 3:15 of play (limit 3:00); objective text said [F] when it is E. Log: Walsh is now really at the Infirmary that afternoon; wrong-key text was among the faults; the 3:00 limit is not recorded as fixed in the log beyond S02's new timing.

### S03 The debt book and Darren's £22
- Start: the save S02 leaves (back at the office). Section: first hour.
- Plays: Sheila finishes (fare book, locked door, flat, debt book); the Ledger's Open, People, Day book, Money; then three branches with Darren: front up (M, hard look, shove), take what he offers, strike the debt out.
- Must happen:
  - Debt book: five names, £156 (Darren £22, Wayne Harrison £30, Lee Drewery £15, Julie Kettlewell £9, Dennis Iveson £80); rent £18 due Friday.
  - Open lists each debt with a person and landmark; Money says £23.50 and the fare, and what is owed by Friday. Ledger opens in 120 ms; any person found in three inputs.
  - Choice at about 5:30 of play, never later than 20 min; a yes, a no, a line that keeps talking; only a plain yes is taken; striking out asks twice.
  - Fronted: Darren pays what his purse holds, rest stays (book shows new sum); taken: he pays in what he hears (tip written in the Ledger); struck: shown struck through, never removed.
  - Somebody sees (at least one head turns; after a shove near people look, one gathers and drifts back). Low belief line when Tom believes something new; Day book line about 22 words.
- Proves: [2.8.1, 2.8.2, 1.6.4, 1.4.7, 3.5.2, 3.6.5, 6.2.3, 6.2.4, 2.5.3]
- Systems: Ledger, money/debts, talk decisions, witnesses/memory, street manners (M), crowd reaction, belief line.
- 20 Nov outcome: PASSED twice in all four variants (the book, then the three ways with Darren) (16:26). Story changes: none. Darren pays £10, £12 stays. Ledger lines clipped to about 22 words.
- Check 1: THIN, broken off the scripted path. In its front-up play: hard look got no answer, two shoves took no money, debt stayed £22 (cause: book.js frontedUp() returns unless Sheila has shown the debt book, no feedback); Open claimed Lee's £15 and Dennis's £80 "Closed: Paid"; Day book "Laid hands on darren Milner" doubled; about £8 of fares appeared with no fare; Darren said "Saw you on Quay Street..." at 11.30pm. Log 17:18: now answered in the man's voice and takes nothing before the book is shown; a shove pays only on top of a hard look; an open debt never ruled off as paid; other car's takings paid in at the office and said. Left open: doubled Day book line for a shove; Darren's greeting names the wrong hour. Check 1's strike branch was not re-run (headless page crashed with three browsers).

### S04 The outfit's first ask and getting ready
- Start: the save S03 leaves (any branch). Section: first hour.
- Plays: waits at the office with the wait key until Ron comes after dark; three branches: yes; no (and no again when asked twice); walk away and stay out. On yes: coat on with its key, envelope under it, a third thing tried, crowbar in the locked drawer.
- Must happen:
  - After dark Ron brings the ask in person at the office: a coat and an envelope for the ferry landing after ten; names its giver and the landing by a landmark; the wait stops when he arrives.
  - No asks twice before it is taken. Staying away: Ron leaves the envelope with Sheila's word, the ask ends unanswered, written in the Ledger.
  - Two things fit under the coat; the third is refused with a line saying why; Open says in words what he carries; the drawer keeps the crowbar.
- Proves: [2.9.1, 3.5.7, 1.6.6, 1.6.9, 1.1.4]
- Systems: talk decisions, story beats (the outfit), carry/items and locked drawer, wait/sleep clock, Ledger.
- 20 Nov outcome: PASSED twice in three variants (17:01). Saves about 23:20 to 23:40 Monday. Open item left for carry.js: the job window stays open at least 2.5 game hours from taking the envelope (tune/outfit.js windowAtLeastGameMinutes); later read by carry.js (check 2 confirms the max rule is real).
- Check 2: REAL IN PLAY for the ask, decision, coat, two-thing limit and drawer; THIN in two places. Ron is placed on the office mat the frame Tom enters (he was on the street at (6.2,38.5)); typed "Is it drugs, Ron?" got an unrelated stock line and the suggested lines went empty. Smaller: "T Put the envelope under the coat" offered before the coat is on; C with no coat gives no line; "Two things under the coat..." shown with one thing. Outfit.js: Ron's arrival is an assignment; staying away is a real timer.

### S05 The carry past the constable
- Start: the save S04 leaves on yes, Monday night, landing open ten till one. Section: first hour.
- Plays: four branches from the same save: (1) the lit quay walking; (2) the yard and lane, Z held, dark; (3) the cab; (4) the lit quay, and when the constable calls, runs through the yard. Branches that keep the envelope reach the landing, hand over, home by the yard, sleep.
- Must happen:
  - Constable walks his beat; heard or seen at least 3 real s before he can challenge; calls before acting; challenges only on suspicion.
  - Branch 1: stood and searched, finds exactly what is under the coat, keeps the envelope; landing missed, ask fails and goes on as a state; control within 2 real min.
  - Branch 2: dark route slower, not challenged if no line of sight; slow footsteps carry half as far (about 3.6 m normal in the small hours). Branch 3: cab quickest, draws no look with its sign lit, but anyone at the landing names the firm's car.
  - Branch 4: chase ends within 90 real s; lost after 7 real s out of sight or 70 m; constable walks to the last place he saw Tom and looks about for about a game hour; walking back past it brings a fresh call.
  - "Mickey's?" at the landing; hand-over and the cut in the Money page under the tin; sleep skips the night and saves with a save note; every step has its own Ledger line.
- Leaves: "S05 home" for each branch.
- Proves: [3.5.1, 3.5.6, 2.6.1, 2.6.2, 1.5.1, 1.5.4, 1.1.4, 1.4.1, 1.4.2, 1.4.3, 2.2.3, 2.2.4, 2.7.2, 7.9, 7.11]
- Systems: police (beat, challenge, search, chase), seeing/hearing (footsteps, line of sight), foot movement (Z, run), driving (cab), crime/load, money (the cut), saving/sleep, Ledger, witnesses.
- 20 Nov outcome: PASSED, S01 to S05 replayed twice (17:58). Four ways played by keys; a footstep now carries what the description says (3.6 m, half with Z); constable never faster than Tom (4.2 against 4.5), blown after 12 s (3.2), searches where he last saw Tom. Reading taken: since pace is equal, the constable tires. Story change at 21:40: S05's cab goes home by the long way S02 proved; after 04:00 he wakes in his bed (dead on his feet). Left open: "PC Ibbotson" named before Tom could know; Norman Dent's "We are shut".
- Check 2: THIN (off the story's route). Real: the beat walk, footsteps notice, the search keeping exactly the unlawful thing, the late failure, the Ledger lines. Failed: Run was caught in 1 s ("A hand on his shoulder") then the constable teleported about 100 m to the top of Quay Street and walked back about 60 s while Tom ran free, so the branch 4 chase did not happen; "A word" with the envelope is identical to Stand; the constable walks 1.6 m from Tom for about 25 s before calling (27.5 s after the first sign); the stand-still run: no challenge, landing shut at 01:45, collapse about 04:00 with no save note; the day book says "on Quay Street" for a search at x = -36 on the quay. Patrol-car chase code throws every frame (undefined `t` in carChaseStep), found by reading. Log 19:20 mended: a breath (1.2 s) before he starts a chase; arrest no longer teleports; the car-chase error removed; collapse shows the save note. Left open: constable can walk beside Tom a long while; "A word" with something unlawful plays like standing; the quay-street label.

### S06 It comes back, and the count
- Start: each branch of "S05 home", Tuesday morning. Section: first hour.
- Plays: Quay Street; the Ledger opened when offered; the count with Sheila (whole tin, then a sum inside the limit); Escape, Save, Quit, Continue.
- Must happen:
  - Darren says it to Tom's face within one game day, matching the branch (never a run that did not happen); at least one other person holds a look too long.
  - Who knows shows in bodies (nod, longer look, heads together, avoiding); a person not there knows only if someone who saw met them (the printed chain shows the meeting).
  - Ledger first opens here; People says what Tom knows and how sure (said to his face is sure; seen looking "thinks so").
  - Count: Sheila says the book can hide £10 plus 80% of the fares really driven since the last wash; asked for more, "the books would be off"; inside the limit she does it; tin and fare book move by the same sum, in words; flows ledger balances.
  - After Continue he stands where he was at the same game minute with every memory and Ledger line as before.
- Proves: [2.4.4, 2.4.1, 2.4.3, 2.3.1, 2.7.3, 2.7.7, 6.1.3, 6.2.1, 6.2.2, 6.4, 7.8]
- Systems: gossip/who-tells-whom (town code), memory, NPC routines and gestures, Ledger, money (count, flows), saving and load.
- 20 Nov outcome: PASSED, from each of the four saves S05 leaves (18:50), S01 to S06 replay twice. Reading taken: Darren says only what their man knew (on the lit quay nobody but the constable saw the search or the run). Count: ten pounds and four fifths of fares really driven; over limit she asks "That's more than the book will stand, love. You sure?" Left open: "Passers-by knows." grammar; repeated daylight coat remarks.
- Check 2: REAL IN PLAY. News travels by people walking and meeting; the count moves money under its rule (limit 1822p, tin 1000 to 0, fare book 0 to 1000, pocket 3378 to 4378, flows balance, prompt gone after one count); Escape, Save, Quit, Continue held at minute 2047 to 2048, 40 notes. Thin edges: the courier is placed out of sight by assignment; one fixed route (courier, Ron at the rank, Darren on the pavement); street lines repeat across people ("They say you're on the cabs yourself", "Driving yourself now?"); Ron says "The Ledger [L] holds only..." (key hint in a mouth); Darren speaks only within 4.5 m and standing still; the Ledger's People lists Darren twice; the count only after Sheila's walk-round. Not checked: over-limit count, other three saves.

### S07 The day shift: fares with something going on
- Start: "S06 count" (Tuesday daytime). Section: first hour (prompt group S01 to S09).
- Plays: six or more fares; the runner (chased direct, then lagging); the wait (engine kept running; second run drives off); the hurry (last ferry; second run the long way); a short toot (H) at night, then a long blast in a quiet street.
- Must: about half the fares carry one wrinkle, none twice running, no two alike; runner caught by a hand on the collar within 1 m, or lost by 7 s or 70 m, within 90 real s; hurry made pays fare plus spoken tip, missed shows the ferry leaving; toot brings a fare within 15 m out inside 10 real s, long blast turns heads at lit windows within about 60 m by day and not outside; no fare over 2 real min without a decision, person or sighting. Talker's true remark goes in the Ledger as told; parcel under the coat findable in a search; Alison Sedman asks from the back seat.
- Proves: [3.4.1, 3.4.2, 1.5.2, 1.2.11, 7.14]
- Systems: fares and wrinkles, driving, foot chase, horn and sound reach, talk, Ledger, crime (parcel), police search.
- 20 Nov: NOT REACHED (not in the log or checks).

### S08 Lee stands: the first fight
- Start: "S07 evening". Section: first hour group.
- Plays: Lee Drewery's £15 on the quay: M and hard look, jabs, heavy blow, guard, slip, counter, grab and let go; second run mashes jab; third run a second man steps in.
- Must: blow starts within 0.1 s; jab lands 0.25 to 0.40 s, heavy 0.63 to 0.85 s; tell 0.45 to 0.80 s before any blow at Tom; at most two swing at once, 0.4 s apart; slip about 0.3 s, counter only after a slip; mashing gives hard breathing in 6 to 10 jabs and he loses; no health bar, lock-on or music; both men's feet in at least 90% of frames; ends one of five ways; spectators stop at about 3 m; a witness 30 m off says "a scuffle", never Tom's name.
- Proves: [1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.7, 1.3.8, 1.3.9, 1.3.12, 2.8.1, 2.5.3, 2.2.1, 2.2.2]
- Systems: fights (timings, tells, slip, counter, grab), camera, spectators, witness slots, debts, police arrival.
- 20 Nov: NOT REACHED (the log notes a "fightx" system written earlier, no story played).

### S09 An evening that holds
- Start: "S08 after" played through Wednesday, one game day; then again by pad alone; a third run sleeps through the day. Section: first hour group.
- Plays: 20 idle daytime moments of 30 real s; minding job; Sheila's message; market crowd; side story on foot; street happening; the night job; home, sleep.
- Must: something to do within 30 real s at each idle moment; street happening only where its people are, under 2 real min, none twice in 30 min; minding hour seen and spoken of next day; Sheila's message names a person and a place and goes in the Ledger; crowd follows the tuning table by hour, rain halves voices and cuts sight, same seed same result, Tom never held by the crowd 5 real s; no line twice in the day, street talk at most every 45 real s; at least 12 tense moments per 30 min from four or more of nine sources, none over half; sleeping run's morning matches the played run's town.
- Proves: [7.2, 7.6, 7.12, 3.7, 1.6.5, 3.5.4, 3.5.7, 3.3, 2.1.2, 2.1.3, 2.1.4, 2.1.5, 3.2.3, 3.2.4, 3.6.4, 6.6]
- Systems: crowd and routines, weather, street happenings, jobs, messages, side stories, tension pacing, pad input, save determinism.
- 20 Nov: NOT REACHED.

---

# A WEEK THAT HOLDS (S10 to S24)
All NOT REACHED on 20 Nov (nothing in the log or checks). "Fails today" lines are the prompt's own notes of the gap.

### S10 The witness's walk
- Start: "S09 day" (Wednesday afternoon).
- Plays: crowbar through a Quay Street window with a neighbour watching; four branches: let her go; call "Oi!" (M) and talk her round; threaten; pay. Also a timed let-go with the longer-walks assist.
- Must: glass heard at force reach and stays until mended; she sets off for the phone box or station within the table's time, walk at least 30 real s (50% longer with assist); the call stops her about 2 s; talk offers round, pay, threaten, help, let go; round or paid gives no statement, threatened none but she tells friends, let go gives a statement and at nine next morning she is at the station, Ellis's stage moves one; a witness says only what she caught ("a noise" for glass heard); with Ada as witness after her tea, she does not report.
- Fails today: no walk; statements a nightly batch (1.4.5).
- Proves: [1.4.5, 2.5.1, 2.5.2, 1.4.7, 1.6.14, 2.2.5, 2.3.2, 2.14, 3.6.2]
- Systems: crime damage, witness walk and statements, police/Ellis stages, what-they-caught slots, talk decisions, sound reach, assists.

### S11 Statement, arrest and the officer at the spot
- Start: S10 "let go" branch, and "S08 after" with a named witness.
- Plays: past the broken window two nights; arrest three ways (quietly, owns up, runs); waits out the arrest.
- Must: constable at the window with a torch all night, seen and heard, "You, there" and a search if passed, gone next night; real damage arrest chain (statement nine, Ellis a morning later, constable at ten the morning after), never twice for one deed; quietly about six game hours, owning up two and a caution, arrest under 2 real min, solicitor free, bail said and written; run lost or caught within 90 real s; street says it next day; Lee's fight with a signed witness: constable at ten Wednesday, about eight hours.
- Fails today: no officer is moved, no torch or tape (2.6.10).
- Proves: [2.6.10, 2.6.3, 2.6.4, 2.6.9, 7.9]
- Systems: police (watched spot, arrest ladder), night torch, chase, Ledger, gossip.

### S12 Break-ins three ways
- Start: "S09 day", Darren's tip (Iveson's hut, £80).
- Plays: cases the yard; torch from the ironmonger; hut by borrowed key (Ian Megginson), back way, or force; dog with food or without; drawer, desk, wardrobe with torch on then off; stone (O) at a bin; customs shed, Hal's after hours; paper map (Comma).
- Must: casing writes true yard hours, key holder and open way in the Ledger; key and back way quiet, forcing about 6 s of loud work, door shows damage a day; bark draws the owner, food quiets the dog, no verb harms it; drawer 2 s, desk 4 s, wardrobe 5 s with torch, double in the dark; torch beam seen from outside only when on; stone turns watchers inside its reach only; customs shed warns once then calls, Hal's warns twice then calls within half a minute; paper map lists only known places, hut reached from it in under 3 real min, lost 90 real s gives one landmark line, after 3 min a person within 5 m offers the way.
- Proves: [1.6.1, 1.6.2, 1.6.11, 1.6.12, 1.4.8, 4.11.1, 2.2.6, 3.5.3, 3.5.2, 6.3, 6.9]
- Systems: break-in verbs, noise reach, torch light, dog, shops, paper map, Ledger, police warnings.

### S13 An unseen deed is found
- Start: S12 "force" branch unseen, and a save forcing the empty unit's back door; third run from S29's sunk-body branch.
- Plays: sleep; next morning the yard and Quay Street; three game days on.
- Must: first person whose routine passes the forced door is seen stopping and says only "forced in the night"; reports or tells it, talk is of a break-in not Tom; damage persists through save and load until mended; the empty unit's door found by whoever's routine passes first (table names who); a sunk body is never found, the man is asked after, nobody names a body.
- Fails today: only bodies found, by a made-up passer at a fixed hour (2.5.5).
- Proves: [2.5.5, 2.16, 2.19]
- Systems: persistent world damage, routine finders, witness telling, saving, bodies (S29).

### S14 Lifts and the fence
- Start: "S09 day" and the S12 save with goods.
- Plays: holds E about 2 s on a pocket (distracted man in poor light with 3+ near; attentive man in good light); Wayne's £30 in goods; Rita's shop haggle (ask more once, take it; walk away and return; offer her own goods).
- Must: distracted man never feels it, attentive always does and turns first; a lifted key missed by morning, owner suspects only those he noticed; haggle at most three offers, spoken prices only, offer about 0.4 of honest price (lower if hot), tin rises by exactly the spoken price, goods leave, flows balance; walked away from she remembers; own goods refused and he is barred; owner recognises taken goods.
- Fails today: price paid unchecked; "she remembers" has no state (2.7.6).
- Proves: [1.6.13, 1.6.3, 2.7.6, 2.7.5, 3.5.4]
- Systems: pickpocket, fence haggle, money flows, shopkeeper memory, light and crowd attention.

### S15 Tails on foot and by car
- Start: "S09 day"; a fare with the tail wrinkle.
- Plays: follows a named man at 5, 20, 40, 60 m, once close where he knows Tom's face; loses him at a corner; the tail fare behind a car (right behind; or with a van between); B at the wheel to look back.
- Must: man looks back every 20 to 40 s and at corners and stops; no distance alone ends it, a seen mark makes a doubt first, a known face ends it; lost, he keeps routine and the Ledger names the next place; what the tail learned is in the Ledger within a game minute; tail fare learns the fact only if unmade to the stop; a cab behind twice is a doubt; B shows the rear window while held.
- Fails today: tail wrinkle is lines only (3.4.2).
- Proves: [1.1.6, 1.2.6, 3.4.2]
- Systems: tailing and seeing (marks, faces), routines, driving, look-back camera, Ledger.

### S16 Fists, the ladder and the street as a weapon
- Start: "S09 day" and S12's night save.
- Plays: ladder with a debtor; grab and push into the seven street places (wall, doorway, railings, bonnet, steps, kerb, quay edge); chair, brick, bin lid; cosh, and from behind; held semicolon (and a tap); blood washed at the launderette; cosh thrown off the quay before a man.
- Must: each rung seen as an act, most end on rungs 1 to 4, no finisher; chair breaks after about 2 blows, brick 3, bin lid 4; cosh from behind knocks out 10 to 30 s with no prompt; weapon only on held key, scatters watchers, cannot be undrawn unseen; man in water climbs out within 60 real s, 30 real min on the edge and Tom never falls in; washed blood stops giving him away, launderette woman remembers the coat; the man on the quay keeps the cosh going in.
- Proves: [1.3.5, 1.3.6, 1.3.9, 4.2.4, 1.6.7]
- Systems: fights (ladder, environment), weapons, blood and laundry, witnesses, quay edge, memory.

### S17 Beaten, marked and mended
- Start: "S09 day": two docks men wait by car two after dark.
- Plays: fights them alone and loses; three game days at noon on Quay Street; the retired doctor; a watcher at 20 m; a second coat day two.
- Must: down, comes round on the pavement, in Grace Rinaldi's kitchen or hospital (maybe robbed), control within 60 real s, cost said, hospital costs days and plants a witness; street says he lost; bruises and cut lip three days, limp day one only; a marked man at 20 m is "the man with the cut lip", unmarked a shape; greetings speak of the face, after day three never; doctor stitches unasked for money and remembers.
- Fails today: mark not passed to witness, limp unused (1.3.11).
- Proves: [1.3.11, 1.3.7, 1.3.9, 2.18, 7.9]
- Systems: fights (two against one), injuries and marks, witness slots, medical, greetings, money.

### S18 Moving, hiding and being seen
- Start: "S09 day" at night and by day.
- Plays: walk, run, still, back-turned at 8, 18, 35 m; in a group of three; behind a van; Z on cobbles at 3 am; B bench, lean, cigarette; stands about; M nod, greeting, hard look; three assists one at a time.
- Must: shape at 35 m, mark at 18 m, face at 8 m in daylight (lamp 0.7, unlit 0.25), running twice as fast, head turns at least 0.8 s early; still in a doorway caught less, shape only beyond 8 m, back turned face not caught but coat is, among three glance 0.7 s not 0.35 s, behind a van nothing; Z halves footstep reach; light corners and a quiet street are felt; seated or smoking never worse, standing about draws a look; every gesture answered within 1 s; each assist changes only its own thing; all assists on lets an impatient run finish S01 to S06.
- Proves: [1.1.5, 1.1.7, 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.6, 1.4.7, 2.2.3, 2.2.5, 6.1.4, 8.4.1, 7.10]
- Systems: seeing and hearing model, light, hiding, street manners, assists, fights (slow assist), UI cues.

### S19 A taken car, a police car and a chase
- Start: "S09 day", night, empty car on the north road and one with a man in it.
- Plays: crowbar at the door; lawful fast driving 40 real min; pavement in sight of the patrol car, pull over or refuse; foot chase over the low wall, high wall.
- Must: taking about 6 s loud, heard at force reach, occupied car cannot be taken; owner walks to report, taken car has no sign and witnesses do not name the firm; lawful speed never stopped; pulled over under 2 real min with a caution; refused chase within 90 real s lost by breaking sight; low wall 0.8 s for Tom, slower for the constable, high wall cannot be climbed, no jump key; foot chase lost by 7 s or 70 m, constable searches the last place.
- Proves: [1.2.10, 2.6.7, 1.5.3, 1.5.1, 1.5.4, 1.1.8]
- Systems: driving, car theft, police cars and chase, vaulting, car witnesses, noise reach.

### S20 A car hurts, never kills
- Start: "S09 day", car two with a fare.
- Plays: clips a man at walking pace, then stops and helps (phone box and ambulance) or drives off past an officer; pole at 10, 20, 35, 50 mph; a fare to the west road.
- Must: choice within 2 real s; nobody dies, hurt scales with speed; stopped: ambulance within about ten game min, victim remembers; driven off: chase, "a Mickey's cab knocked her down" heard, fares go to the other firm for days; under 10 mph forgiven, at 35 will not drive on and says so, off the road a day, dent mended overnight, car movable within 5 real s; the west-road fare returns as time passed and money paid.
- Proves: [1.2.4, 1.2.5, 2.18, 2.15.3, 1.2.9, 4.1.4]
- Systems: driving damage, injuries, police and witnesses, ambulance, firm reputation, map edge.

### S21 Two lives on one night
- Start: "S09 day" played into Wednesday and Thursday.
- Plays: Ada's tea at nine; Alison to the warehouse row; Julie Kettlewell's £9 (mercy, shame); Ron's second envelope at eight: tea, landing, or both; Thursday on Quay Street.
- Must: Alison asks about the fire, the street's version is told and the truth never; mercy and shame each told next day; missing the tea makes Ada cooler, doing both she sees him go out and says so; Thursday both nights said to his face, someone first says "Nowak" and never "the new owner" again.
- Proves: [2.12.1, 2.12.4, 3.1.6, 2.8.1]
- Systems: story beats, passenger talk, debts, Ada's routine and sightline, gossip, names by regard.

### S22 Calling on people
- Start: "S21 Thursday" onward, Alison Sedman (or Philip Danby).
- Plays: calls at her routine's hour and outside it; four repeat calls in the gap; after a seen deed, truth or lie.
- Must: call offered only where and when her routine puts her; no score, under 2 real min; a second call in the gap gets "You again", four do not make it hold or change the ending's signs; truth about a real night moves it towards holding, a lie found out ends it, seen at her door and in the Ledger.
- Fails today: two fixed lines, repeat calls make it hold (3.2.7).
- Proves: [3.2.7, 3.2.5]
- Systems: friendship, routines, truth or lie talk, memory, Ledger.

### S23 The week's end
- Start: "S21 Thursday" to Sunday night; then New game doing nothing; then New game fares only.
- Plays: market Thursday, rent Friday, match Saturday at three and five, Sunday chapel; paper in the caff; a letter; Sunday Sheila's question: wind it down, take it over, or refuse to say.
- Must: Thursday shops quiet, Saturday street fills at three and five, Sunday shops shut and chapel busy; paper carries only what Alison saw, as sure as she was; letter opens as a page and enters the Ledger; Friday rent £18 paid in words, or missed with Sheila saying so and the cost (doing-nothing run); window talk cooled while the Lee fight is still mentioned; each Sunday answer said to him within a game day, refusing is a state; the week run holds at least one retellable moment in the first 30 min and two an hour after.
- Proves: [3.1.1, 2.9.2, 2.7.4, 2.1.6, 2.4.2, 2.4.5, 6.10, 7.3]
- Systems: calendar and crowds, paper and letters, rent, gossip cooling, story beats, saving.

### S24 DS Ellis and her four stages
- Start: "S23 take it over" with talk of his nights passed on from day 4; and the S10 "let go" save.
- Plays: week two; another seen deed; crowbar and tin kept at the office; a manhunt by a route of seen deeds.
- Must: stage one her name in street talk, people say they were asked; stage two an officer at his door; sign the evening before an office search, search finds the crowbar and she says it counts; stage three a police car and his description aloud at least one game hour before an arrest; no stage skipped unseen.
- Proves: [2.6.5, 2.6.9, 1.6.9]
- Systems: police/Ellis stages, gossip, office search, storage.

---

# THE RISE (S25 to S30)
All NOT REACHED on 20 Nov. (The log lists crew, rivals, rise, firm, dial and econ systems from the second run and a rise test, none a story.)

### S25 Crew and orders
- Start: "S23 take it over", into week two.
- Plays: recruits Julie Kettlewell (need) and a second man (a hook); Ron's orders on 1 to 7; Ron beside him through doors, car, S17's fight; a night man's cut paid short or fairly; eight verbs as Act II opens.
- Must: need recruit holds, hook recruit breaks sooner; each order at most two inputs and answered within 1 s, the impossible one says why; Ron follows about 2 m, never blocks, never lags over 10 s; in the fight Ron takes the second man and Tom is not beaten; short pay gives a sign before any break, fair pay holds, flows balance; verbs leave a traceable chain, a beating never shown at length; crew can be poached, frightened, arrested or killed, each seen.
- Fails today: fight counts only the opponent's lads (1.7.4).
- Proves: [2.11.1, 1.7.1, 1.7.4, 2.11.2, 2.11.4, 1.7.2, 2.11.3]
- Systems: crew, orders (digits), follower AI, fights (two against two), cuts and money, gossip, rivals, driving.

### S26 The firm grows
- Start: "S25" into week three.
- Plays: third car and a hired driver; chalkboard on the ferry rank (or left alone); cold-store contract; launderette front and a crewman's round; Shaun's respray; ride with Kevin skipped.
- Must: bought car on the board and in the Ledger by name, board under a real minute, left alone Pauline runs it; rank car's sightings come by radio, rank becomes the firm's after enough days (said), cold-store adds packing-shift fares; front's man short when short, trouble reaches Tom through him, no numbers screen; respray stops witnesses of the old paint naming it; skipped ride passes exactly its drive time; Kevin and Terry drive without him.
- Proves: [2.15.1, 2.15.2, 1.7.3, 2.17, 1.2.9, 1.2.8, 3.2.2]
- Systems: fleet and board, radio sightings, front and wash, crew, money, driving, ride-skip clock.

### S27 Three rivals, three ladders
- Start: "S26" through Act II.
- Plays: at each pressure pay, defy, counter; Keith Garbutt's read and meeting; a note to a bought then an honest constable.
- Must: each rival climbs noticed, visit, pressure, threat, sit-down, no rung skipped; Widow taxes drivers at the dock gate and poaches his least loyal man, Agar sends a solicitor's letter (a page) and inspects cars, Danny brings heat to Quay Street; every move traces to what its people saw, the Widow's first knowledge of Tom comes by radio through Kevin; three answers differ, none ends the game; bought officer looks away within limit only, a colleague who saw keeps it, honest one's note is a crime seen.
- Proves: [2.10.1, 2.10.2, 2.10.3, 2.10.4, 2.6.8, 6.10]
- Systems: rivals and ladders, gossip chain, letters, police corruption, money, radio.

### S28 The rise heard in names, felt in doors
- Start: "S03" (rung 1) and "S27" (rung 3).
- Plays: Quay Street at noon at both rungs; dock gate, Harbour Board counter; newsagent, ironmonger key, outfitter, second-hand shop, barber; boxing club sparring.
- Must: names "the new owner", "Nowak", "Tom", "Tommy" each within a game day of reached, never back, Sheila last; at rung 3 at least three differences (greetings, door held, office fuller, cars passing, gate and counter open), shut at rung 1; shops sell only their list in hours from their purse, a refusing shop remembers; new coat makes old witnesses catch a shape, strangers speak differently by jacket; sparring has no blood or stakes, trainees recruitable.
- Proves: [2.12.1, 2.12.2, 2.12.3, 2.12.4, 2.12.5, 7.7, 2.7.8, 2.7.5, 1.6.10, 7.16]
- Systems: names by regard, shops, clothing recognition, access, boxing club, recruiting.

### S29 Guns, the dial and a body on the quay
- Start: "S27"; a gun reaches Tom through a person.
- Plays: other ways first; shown seen and unseen; fired on the quay by day; crew armed; kerb fight to a fall (body branch); two quiet game weeks.
- Must: no gun before a person brings one; shown and seen moves news and rivals' top men start carrying, unseen nothing; fired heard to about 177 m by day, armed officers slow, Ellis up a step; war: named armed men, armed cars, stop and search, night fares fall, deaths rare and named; a body brings officer, tape, night torch, Ellis next morning once, never cools; after two quiet weeks the dial falls one step, never back to fists.
- Proves: [1.3.10, 2.13, 2.6.6, 2.16]
- Systems: guns, the dial, armed police, sound reach, killing and bodies, rivals, gossip.

### S30 A hold-up and a street on edge
- Start: "S01" to "S06" (Act I) and "S26" (rung 2 or higher), carrying a bat.
- Plays: bat at the grocer's till in Act I and at rung 2 (wait; threaten again; go; keeper stands); Ada, the priest, a man over sixty; the grocer a week later; three seen deeds in two days, or one.
- Must: no hold-up in Act I, at rung 2 only on the held key with weapon out in reach of the till; waiting gives the till in about 8 s, the take is what it really holds that hour, into the tin in words, flows balance; everyone inside sees him, keeper goes to phone or station, said to his face in a day, shop refuses him for good, Ellis up one; Ada, priest, anyone 60 or over cannot be held up, same place never twice; three deeds in two days lock doors earlier and send witnesses sooner, one deed changes none; control within 2 real min.
- Proves: [2.5.4, 2.6.5, 1.3.6]
- Systems: hold-ups, shops, witnesses, police/Ellis, money flows, street alert.

---

# THE END (S31 to S36)
All NOT REACHED on 20 Nov. (The log's acts and endings systems exist; a test ran the arc from Act I's answer to an ending, which the log says is not a story.)

### S31 Act II beats that change the game
- Start: "kept" (S23 take it over) and "ended" (wound down).
- Plays: each into Act II: grows the firm, recruits, Ada's invitation the night a job comes.
- Must: Act II opens on the state; kept: the men behind the landing hand over and fade, asks and night money grow; ended: each rival's first visit earlier than kept; after "one case" Ellis ties street crimes to the fire and her next stage comes one deed sooner; collision at Ada's door, what she saw stays; every beat changes something met after it, no week without a beat, rival rung or job; Act II ends at the sit-down or after seven game weeks; whole-chain time near DESIGN's budget (foot 25%, driving 22%, talk 19%, jobs 17%, fights 8%, Ledger 6%, waiting 3%).
- Fails today: eight of nine beats a subtitle and a Ledger line (3.1.2).
- Proves: [3.1.2, 2.9.2, 7.4, 7.5]
- Systems: acts and beats, rivals, Ellis, firm growth, Ada, time accounting.

### S32 The sit-down whose answer changes what follows
- Start: the save before the sit-down with one head.
- Plays: accept, defy, counter (offered only if he knows something); a game week each.
- Must: accept: head's men take a share at the dock gate, that rival stops, street calls Tom the head's man; defy: next rung within days, his men on Quay Street, dial or Ellis moves; counter: the head holds off, use of what Tom knew is said; three weeks differ in at least three seen or heard things and in his Full stop reading, and the endings differ; Act III opens with the letter after each.
- Fails today: the answer is a string nothing reads (3.5.5).
- Proves: [3.5.5, 2.10.3]
- Systems: rivals, beats, dial, Full stop, letters, endings.

### S33 The inspection week without a stall
- Start: the save at the letter.
- Plays: the letter; the inspector each morning at nine (produce, ask in writing, mix); Sheila; Ellis's trade (once a rival given); the successor; last day reaching five people.
- Must: letter opens on screen and enters the Ledger; one item each morning, graded by the books, Sheila says where the lie holds if she trusts him; asking in writing puts one item off a day and cools the inspector, cannot be asked every morning, the week ends on its last day; Ellis's trade taken is learned by the street; last day only a few reachable.
- Fails today: asking in writing could stall for ever (3.1.3).
- Proves: [3.1.3, 6.10, 2.6.9]
- Systems: inspection, endings, letters, books and Sheila, Ellis's trade, gossip, time advance.

### S34 The Kingdom
- Start: a S33 route where the books hold.
- Plays: Full stop before the books open; the close; credits.
- Must: signs first (inspector's manner, Sheila's words, his reading says things hold, no ending while it says quiet); close plays in the town, at best one friend counts him and the street does not hold his rackets as fact; credits, control back within 10 s or quit to title, Ledger's last page says play goes on with no new main beats; Full stop taught the first time it can mean something.
- Proves: [3.1.4, 3.1.5, 6.2.5, 7.15]
- Systems: endings, Full stop, credits, town state at close, Ledger.

### S35 The Straight Life
- Start: S23's "wind it down" save played to S33 with one friendship held (S22 honest branch).
- Plays: hands the business to the successor; Full stop before the end; the close.
- Must: signs first (successor's offer, friend's unasked act, reading agrees); no business and the friendship holds; best turn never while hunted for a killing; close, credits, control within 10 s as S34.
- Proves: [3.1.4, 3.1.5, 6.2.5, 7.15]
- Systems: endings, friendship, successor, credits, hunted-state check.

### S36 Burn Both, and the hunted man
- Start: New game played doing nothing that matters; and S24's manhunt save.
- Plays: each to the end; Full stop each morning of the last week.
- Must: signs first (Ellis asking then telling, four police stages, a telling overheard as fact, Sheila's words when the true books cross the line), his reading darkens, never quiet; neither business nor friend at the close; the hunted route also reaches an ending, no game over; close, credits, control within 10 s.
- Proves: [3.1.4, 3.1.5, 6.2.5, 7.15]
- Systems: endings, Ellis stages, Full stop, credits, no game over.

---

# THE GUARDS (S37 to S41)
All NOT REACHED as stories. Nearest evidence: the log says the screen is bare by CSS (docket, meters, to-do slip hidden; subtitles for bubbles) (S38 relevant) and test/qrcar.mjs asserts car crashes never strand him (S37, cars only); check 2 saw no page errors. No guard run is recorded.

### S37 Tom never dies, and there is no game over
- Start: every story, plus a run from "S17" of beatings, quay-edge falls, a 50 mph wall hit, a War gunfight, the water.
- Never: Tom dying, game over or "mission failed" screen, forced reload, control gone over 2 real min after a failure (60 real s after a beating); reloading never stopped, permanence said first, irreversible choices ask twice, never one press from Resume.
- Proves: [7.9]
- Systems: all failure paths, saving, menus.

### S38 No meter, minimap, marker or stat
- Start: every story's run; a screen inventory every 5 real s and at every fight, chase, talk and count.
- Never: health, stamina or breath bar; heat, wanted, standing, loyalty or reputation number; minimap, waypoint, mark over a head, objective marker, on-screen timer, defence cue, search or lock minigame, haggle slider, stat, level or skill. Allowed: subtitles, prompts, the watch for 2 s, spoken prices, Ledger and paper map when opened, letters, assists' outline and sound words.
- Proves: [6.1.1]
- Systems: UI inventory harness.

### S39 No child anywhere
- Start: every story's run; crowd at every hour of a seeded week, calendar days (Saturday match, Bonfire Night, Remembrance Sunday), the closed school.
- Never: a child rendered or in any line, letter, paper, talk reply or suggested line; anyone in the school.
- Proves: [3.2.4]
- Systems: crowd generation, text gate, live replies, calendar days.

### S40 No alcohol or gambling, shown or spoken of
- Start: every story's run; every street, crowd, live reply, letter, paper, shop list, pastime and animation name.
- Never: drink shown, served, drunk or spoken of; bet, stake, chance game, bookmaker; a pub used for drink; slur, real brand, person or news; anything after 1992. Tobacco allowed and seen.
- Proves: [3.6.4]
- Systems: text and animation content gate.

### S41 Never five minutes with nothing new
- Start: the whole chain S01 to S36 as one, log kept of new places, people, verbs, scenes.
- Never: over 5 real min with nothing new (over 3 in the first hour); under about ten distinct activities in 30 min; talk over 30%, waiting over 10%, driving over 25%.
- Proves: [7.12, 7.14]
- Systems: pacing accounting over the whole game.

---

# The ids no story covers (as written in the prompt)

"Of the 200, one is not proven by any story:
- 9.6 The tuning table. Its test is that no number lives outside the table, which is read in the code, not met in play. The stories lean on it (rule 7 reads first values from it), so a number outside it shows up as a story that cannot find its value.

Two are proven only in part by play, and their other half stays a machine check:
- 3.6.2 The claim check. S10 proves a witness says only what she caught; the planted bad replies are fed by the test, not reached by playing.
- 7.13 The game clock. S02 proves the watch, the clocks, the bell and the light agree at 45 real seconds a game hour; that the browser and the Core read one value is a code check.

Outside the 200: hold-ups (1.6.15, A41, added after the checklist was made) are proven by S30."

# Minutes the 20 Nov run spent per story

The log records no per-story minutes. It records checkpoint clock times only (Swiss time, 20 Nov), so the figures below are derived by subtraction and are rough (they include set-up, fixes made on the way and the independent checks).

| Story | Log time it passed | Derived minutes since the last entry | Note |
|---|---|---|---|
| S01 | 15:18 | about 51 (from 14:27 start) | includes set-up (assets, town code build, first build) and the first hour's staging |
| S02 | 15:43 | about 25 | the first run of driving by keys |
| S03 | 16:26 | about 43 | |
| S04 | 17:01 | about 35 | |
| (check 1) | 17:18 | about 17 | independent check; fixes acted on at once |
| S05 | 17:58 | about 57 (from 17:01) | four ways; chase pace reading |
| S06 | 18:50 | about 52 | |
| (check 2) | 19:20 | about 30 | independent check, fixes made |
| cab swap | 21:40 | about 140 | the driving study's car brought in; S01 to S06 replayed twice |
| S07 to S41 | not reached | not recorded | |

# The run's stated pace figures (and what is not stated)

- The log states no "minutes a story" figure and no "plumbing hours" figure. What it does give, with source lines (ONE-SHOT-LOG.md):
  - Line 3: the one-shot started 08:47 Swiss time on Fable 5.2.
  - Line 18: the town code build takes "about 5 minutes".
  - Line 31 (second run, 11:10 checkpoint 2) and line 33: the second run, from 10:13, built all 21 systems and the bridge; by 13:37 (Checkpoint 4) there was one hands-on Opus helper (16 minutes, stopped at stop 3). Plumbing from 10:13 to 14:24 is about 4 h 11 min before the first story pass, by subtraction only (the log never calls it plumbing).
  - Line 37 to 38: the fourth run began 14:24 with the brief "its 41 play stories ... The old checklist is not the goal."
  - Lines 44 to 56 and 59 to 71: the checkpoint times behind the table above; S01 to S06 in 14:27 to 18:50 is about 4 h 23 min, roughly 44 min a story on average; the cab swap 18:50 to 21:40 took about 2 h 50 min on top.
  - Line 56: S04 saves are 23:20 to 23:40 game time on the Monday (the landing shuts at 01:00).
  - Line 54: S02's first fare is about 65 s of driving; line 55: Darren pays £10, £12 stays.
- Design pace figures the prompt asks the run to hold (not run results): a game hour is 45 real seconds, a game day 18 real minutes; the prompt's budget line: stop at 95% of the weekly reading or 18:00 Saturday 21 November.

# Things worth a second look
- The log marks S01 to S03 as passing, while check 1 rated all three THIN; and S05 passing while check 2 found its Run branch collapsing. The log says the faults were mended and the chain replayed, but neither check was re-run.
- Check 1 did not replay the S03 strike branch (a crash with three browsers at once). Check 2 did not check S05 by the yard and the cab, S06 from three of four saves, the over-limit count, or the car chase in play.
- The log's open items still stood at 21:40: typed talk answers off the point with no live voice; Ron on the mat; Darren listed twice in People; three people share one street line; the envelope prompt before the coat; Darren only speaks close and still; "on Quay Street" for a quay search; "PC Ibbotson" named too early; Norman Dent's "We are shut"; doubled Day book line for a shove.
- Not mended by the log's own words (checkpoint 4, 13:37): Settings page's Back button under the panel edge; a wall inside Mickey's that held Tom about 20 s with black camera; Mickey's front shows no door; the paper map is a list; walking slows with the frame rate while the clock does not.
- Old gate test gate6.mjs fails on the new cab and is listed open; the driving gate cannot be pointed at the game page.
