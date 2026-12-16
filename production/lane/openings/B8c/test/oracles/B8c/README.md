# B8c oracles: Crews, flanks and the hunt

Written by a verifier session opening B8c ahead of the build (16 December 2026, production/lane/openings/B8c on
lane-2026-11; the advisor lands it on stage-1-build under the build's lease), from STAGE-1-PROMPT heading 5 B8c
(as it stands on stage-1-build: Builds LAB-RANGE-PINNED-FLANKER LAB-RANGE-COUNTING-SHOTS LAB-RANGE-HUNTED-MAN CS-38
CS-40 CS-41; Reads CS-36 CS-37 CS-39, data/cover.json, verbs.json; Proves lab-range; Finish "the lab tests of CS-38,
CS-40 and CS-41 pass; the three drills whole by pad twice from one seed; its lab's materials and props carry C5's
grime (5.12.5) and C6's wet rows, checked over every drill start's drawn scene"; Routes P R), the parts by part.py (CS-38, CS-40, CS-41, 6.11.6, with 1.7.1, 1.3.12,
RT-10, CS-12, DP5-C03, G12 and G16 one hop out), combat/COMBAT-SYSTEM.md and combat/GUNFIGHT-RULES-2026-12.md (CS-38
to CS-41, whose Test lines are the oracles' text), COVERAGE-1.csv's B8c rows (driver folder test/drivers/lab-range/;
twins "lab twins of lab-range (another seed, pad for keys, Reset mid-drill)"), FINISH-1 section 6 ("Gun range") and
data/tune.json's gunfight rows. EARLIER-WORK.json serves B8c with no entry (no reuse, no floor). Read-only to the
builder from "B8c tests red" on (BUILD-METHOD 4.4).

B8c builds on B8 (the player's gun, the range itself) and B8b (armed men and cover, CS-36, CS-37, CS-39), which were
opened at the same time in other sessions. These oracles are written from B8c's own block and parts; they name the
range only by 6.11.1's and 6.11.6's words and read nothing B8 or B8b's oracles define. Where B8 or B8b's oracles
name the same read (the lab bot, the sight map, the cover rows), one function serves both: the verifier at B8c's
first check reconciles the names with an audit line, never by two functions.

Mark: first, Fable. Checked: the build has not made this capability. On the head (stage-1-build with
stage-1-wip/B1 merged) data/labs.json lists the Gun range (LAB-GUN) as not built; there is no range, no armed lab man,
no order, no count of shots, no flank and no hunt in src/; no lab bot and no read of the sight map or the cover rows.
data/tune.json already carries the B8c rows at their source values (gunfight.dash_rise_s and the rest), with no
source label.

Run: `node test/oracles/B8c/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]`.
Two seeds, 1990 and 20261207, on the stepped clock (60 logic steps a real second). O1 plays by keys with no route, adds
every drill by the stubbed pad (route P) and with a reload mid-drill (route R, its window from the same drill's run by
keys, B1's routeWindow) on every seed, and the Finish's second pad run on the first seed; --route P, R or pick limits
the added runs to the verifier's second route at check 3. --runs lowers the 2,000 of the two share cases for a scratch
run only; a deciding run uses 2,000 and fails O2 and O5 at any other count.

Cost: two share cases of 2,000 runs (a flank of up to about 25 s, a hunt of up to 120 s) and eight cases of 10 runs, per
seed. The hunt alone is 2,000 times up to 7,200 logic steps, about 14 million steps a seed: at the town's speed (about
3,700 steps a real second, B6's measure) over an hour, so the builder should step only the lab's own rule code in a
bot run (still on the 1/60 s logic step); the oracle counts the steps each run reports. On a plain JavaScript plant
the whole bot half took about a minute a seed.

## What the builder owes these oracles

- The Gun range in the Labs menu (6.11.1): a panel marked data-door="panel" whose words carry Labs and Gun range; the
  range's drill list a panel naming "Gun range" and B8c's drills "A pinned man and a flanker", "Counting shots" and
  "A hunted man" (6.11.6's words; B8 and B8b's drills may sit beside them). Each drill shows, when done, a panel
  naming the drill and one of the words complete, completed, done or finished. data/labs.json lists the three drills
  (LAB-RANGE-PINNED-FLANKER, LAB-RANGE-COUNTING-SHOTS, LAB-RANGE-HUNTED-MAN) in lab LAB-GUN.
- One driver a drill in `test/drivers/lab-range/`: `pinnedflanker.mjs`, `countingshots.mjs` and `huntedman.mjs`, each
  exporting `start(door, { seed })` (from the title, Labs, the Gun range and its drill, by keys, returning at the
  drill's start with Frank in control), `default(door, { seed })` (plays the drill whole by keys, returning once the
  done panel shows) and `RESET = { key, pad }`, as B1's drivers do. Drivers speak only through the door, navigate by
  cues, press only mapped keys. Played twice from one seed by the pad, a drill ends in the same world (the monitor
  channel's record) after the same number of steps.
- The yard (6.11.6 "two armed men against Frank in a yard with two cars and a wall"), in the map plane, metres, x and
  y as data/labs.json's drill starts give them.
- `LEDGER.sees({ drill, from: { x, y, facing }, to: { x, y } })`: true when a watcher standing at from, facing that
  way (radians, as the game's own angles: facing 0 looks along +x, pi/2 along +y), would see a figure at to by the one
  sight map (G12; B6's map), in the drill's own light and with the cover rows between them (CS-37). The watcher looks
  from his own cover as he stands in it (leaning out, CS-46), so a point 2 m straight ahead of Frank in the flank case
  is seen: O2 asks it as a control. The same function every watcher in the lab sees by.
- `LEDGER.coverBetween({ drill, from: { x, y }, to: { x, y } })`: the id of the first cover (data/cover.json's row, or
  the drill's prop with its cover kind) on the straight line between, or null for a clear line. O2 asks it as a
  control from each man's first sampled place to Frank's (the men start in cover): it must name a cover.
- `LEDGER.labBot({ lab: 'LAB-RANGE', drill, case, runs, seed })` (lab 'LAB-RANGE' as B8b's oracles ask it; the range's
  id in data/labs.json stays LAB-GUN): runs the case `runs` times from `seed` on the game's
  own rule code and 1/60 s logic step, and answers `{ runs, steps, rows, results }`: rows the values the rule ran
  with by tune key (all eight keys in b8clib.mjs ROWS, in every case, War's included); results one record a run, each with its own `steps` (the logic
  steps it played) and `events` (`{ t, kind, by, ... }`, t in seconds from the run's start). The same seed gives the
  same results. Event kinds the oracles read: `order` (order, to), `refuse`, `shot` (from, to, friends: the positions
  of the shooter's friends at the shot, band press, hold or keep_down, blind), `cover_fire` (a shot fired as covering
  fire, at: 'target'), `reload_start`, `reload_end`, `click`, `dash` (gap: reload, click or cover; Frank is never
  pinned, CS-39 giving the player no fear term), `flank_start`, `flank_reached`, `flank_give_up`, `rush` (band). Frank
  is `frank` where he fires (the crew cases) and `target` in the flank and lone cases (his reloads and clicks there are
  by `target`). Orders are compared by their letters alone ("Go round!" is "go round"). The cases:
  - pinnedflanker / flank (2,000 runs): two armed men (one covering, one ordered round) against Frank behind the wall,
    who keeps watching his front; each record also carries `flank_place` ({ x, y, at_s } where the flanker reached a
    place with a line to Frank, or null; the flanker's own next sample must be within 1 m of it) and `samples` every
    0.5 s from the run's start (`{ t, target: { x, y, facing }, men: [{ id, x, y }] }`, every armed man in every
    sample). A flank starts only once Frank is held.
  - pinnedflanker / lone (10): one armed man and Frank, no friend to hold him.
  - Every countingshots record carries `men` (the three ids: two men and a leader), `leader_id`, `hour` (the game
    hour; by day is 07:00 to 19:00), and `leader` and `frank` ({ x, y } at the order, or at the start where no order is
    given). Every shot by a lab man lists `friends` (the other two, where they stand at the shot).
  - countingshots / go_round_30 and go_round_40 (10 each): the leader orders "Go round" by day with Frank 30 m off,
    then 40 m off (the oracle measures leader to frank); `heard` lists what each hearer held (`{ by, order }`).
  - countingshots / nerve_03 (10): the leader orders "Go round" to a man of nerve 0.3; `nerve` gives each man's nerve
    by id.
  - countingshots / sixth (10): Frank fires six; countingshots / hold_back (10): Frank fires five and holds his sixth,
    the run going on at least 10 s after his fifth.
  - Every huntedman record may carry `hunt_start_s` (when Frank went out of their sight and the hunt began; 0 if
    omitted); the 120 s and every time are judged from it.
  - huntedman / still (2,000): Frank still and silent in the yard's dark doorway, two armed men hunting; `found_at_s`
    (or null), `ended_at_s`, `end` (found, time, constable or will) and `roles` ({ watch: [ids], search: [ids] }).
  - huntedman / gravel (10): Frank moves on gravel inside a hunter's hearing; `steps_heard` (`{ t, x, y, surface,
    gait, crouch, hour, rain, dist_m, reach_m }`, dist_m to the nearest hunter, reach_m the map's reach for that step)
    and `turns` (`{ by, t, toward: { x, y } }`). `LEDGER.noiseReach` (B6's read, before B8c in the order) must answer
    for each step's gait, crouch, hour and rain on gravel, and reach_m must be its answer within 1%.
  - huntedman / constable (10): a constable comes into the hunters' sight during the hunt; `constable_seen_at_s`,
    `ended_at_s` and `end`.
- The rows: data/tune.json keeps each B8c number at its source value, and each carries a source label (6.11.1's
  'simulator first value', 'design value' or 'measured'): a data/labs.json feel row whose src names the tune key, as
  B1's feel rows do, or the tune row's own `source`. Any of the three passes: 6.11.6 says 'design value' until the
  loops retune a row, and 6.11.1 lets a row read 'measured' once measured.
- Each drill's start draws the lab's scene with C5's grime (LEDGER.look({ surfaces: true }) lists none without grime or
  a macro row) and every lit material drawn listed in `LEDGER.wet().materials` with its 5.12.1 wet row (C6's read), as
  B6's O7 asks of the Stealth yard.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the three drills, both seeds, by keys, by the stubbed pad (every press a pad press) and with a reload mid-drill: Labs, the Gun range and the three drills shown; Frank in control at the start; the done panel seen after the start; FAULTS empty; no driver or page error. Each drill by the pad twice from the first seed: both whole, the same steps and the same world at the end | B8c Finish "the three drills whole by pad twice from one seed"; 6.11.6 Drills; 6.11.1 Standard; Routes P R; FINISH-1 section 3 |
| O2 | the flank case, both seeds, 2,000 runs: a flanking place reached within 20 s of Frank first held (worked out from the events: a friend's covering fire at him), no flank started before he is held, the flanker's own sample at the place, in at least 70%; every run with two armed men; each run's steps at least its flank's time; the first 50 places put to coverBetween, each a clear line to Frank; the controls (2 m ahead seen; cover on each man's starting line); the lone case's 10 runs with no flank started; 200 runs twice on one seed the same; the rule ran with the tune rows | CS-38 Test B; CS-38 How it works ("whose target is held"; "a place with a line to the target that the target's cover does not cover"; "A lone gunman does not flank"); 6.11.6 Gunfight pass (2,000 runs); 6.11.6 drill "two armed men against Frank in a yard with two cars and a wall" |
| O3 | the flank case: in the first 20 runs, at every 0.5 s sample while a man is flanking, the map's sees from Frank's place and facing to that man is false (Frank is never pinned, so every flanking moment counts); every dash in every flank and lone run starts in a gap the events show: a reload Frank started and has not ended, a click of his not followed by a shot or a reload's end, or another man's covering fire at Frank inside 1.5 s | CS-38 Test S (both lines); CS-39 (the player has no fear term); CS-40 (covering fire every 1.5 s); G12 |
| O4 | both seeds, 10 runs a case: two men and a leader in every run; "Go round" heard by Frank with leader and Frank 30 m apart (within 0.5 m) at a day hour in every run, and not heard 40 m apart though given; the nerve 0.3 man refuses and neither starts a flank nor dashes; after Frank's sixth shot a man at press rushes within 1 s in every run, none before it; with five fired and the sixth held, no rush in at least 10 s; over every lab man's shot in every case, no friend within 1 m of the line from shooter to aim point (worked out here; in the flank case the friends are the run's own sampled men, in the crew cases two friends listed) unless the shooter was at keep_down and blind | CS-40 Test B (four lines, "two men and a leader") and Test S; CS-40 How it works (35 m by day) |
| O5 | the still case, both seeds, 2,000 runs: not found within 120 s of the hunt's start in at least 60%; every unfound hunt ends by time at 120 s (within two steps) and reports the steps for it; every hunt with one watcher and one or two searchers apart from him; the gravel case: the first gravel step inside a hunter's hearing at the map's reach (noiseReach, within 1%) and a hunter turned within 1 s toward a point within 1 m of it, every run; the constable case: every hunt ends, end constable, within 6 steps of the constable seen | CS-41 Test B (both lines) and Test S; CS-41 How it works (roles, 120 real s); 6.11.6 Gunfight pass; CS-12 and 1.4.3 (heard reach) |
| O6 | data/tune.json holds gunfight.dash_rise_s 0.5, flank_max_path_m 40, flank_max_s 20, covering_fire_every_s 1.5, no_fire_friend_line_m 1, hunt_max_real_s 120, hunt_war_times 2 and noise.reach_day_m.shout 35, each with a source label; data/labs.json lists the three drills in LAB-GUN; every lab bot case ran with those values | 6.11.6 ("rows in tune.json labelled 'design value'"; "Every feel number is a data row"); 6.11.1 (source labels); GUNFIGHT-RULES-2026-12.md CS-38, CS-40, CS-41 first values |
| O7 | at each drill's start by keys, both seeds: B6's judgeScene (imported, unchanged): look({ surfaces: true }) counts pieces and lists none without grime or a macro row; every lit material drawn is in wet().materials with a wet row in C6-O1's ranges | B8c Finish (C5's grime and C6's wet rows over every drill start's drawn scene); 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1 |

Where the numbers come from. 70% and 60% are CS-38's "7 runs of 10" and CS-41's "6 runs of 10" read as shares over
6.11.6's 2,000 runs (at 10 runs a true 70% share fails "7 of 10" about one time in three: a count of 10 cannot hold
the line). They are floors ("at least"), so no window below them; a share far above is not a fault. 20 s, 120 s, 1 s,
1 m, 30 m and six shots are the Test lines' own. By day is 07:00 to 19:00 (the town code's Sighting.h night, 19:00 to
07:00, as B6 reads it). The flanking place's 1 m and the 2 m control are the verifier's. 35 m is CS-40's shout reach by day: the 40 m control is the
verifier's tightness check, past that reach. "At once" (CS-41 Test S) is read as within 6 steps, 100 ms, the answer
time of 1.1.1 and 6.6 that B1's oracles use. The 1 s and 1 m of O5's turn are the verifier's (6.11.1's careful
reaction of 0.25 s with room for the turn). The 10 s O4 watches after a held-back sixth is the verifier's (longer than
CS-39's 3.6 s and six times the 1.5 s cover rhythm). O2 and O3 work out "held" from the events (CS-38: "pinned, or
kept covered by a friend's fire"); a near miss on Frank is a flinch, not fear (CS-39), so for Frank held is covering
fire alone, and he is never "pinned" for CS-38's S line (every flanking moment is asked of the sight map).

FINISH-1 section 6's "Gun range" row asks that the lab tests of CS-36 to CS-42, CS-45 and CS-46 pass: B8c's share of it
is CS-38, CS-40 and CS-41 here.

Not checked here, and why: Reset mid-drill (COVERAGE-1.csv's lab twins) is a hidden twin, the gate's (O1 runs a
reload, route R, instead); the orders heard at their reach at night (twice the day's) and the friends term falling
when the leader goes down (CS-40 How it works) have no Test line; the run heard by the man being flanked (CS-38 "his
run is heard by the noise rules") is B6's map, held by B6's O4; outfits by temper data (CS-40) are C-stage people;
calling him by name (CS-41) needs a name a lab man knows; the hunt doubled at War is a town state (stage 3), its row
held by O6 only; the hunter's withdrawal by the way he came has no Test line. The distances, reaches and roles a
run reports (dist_m, reach_m, roles, constable_seen_at_s) are the rule's own claims, tied where a read exists
(noiseReach; the flanker's own samples) and otherwise audited at green. Every shot heard by mix() is B8's.

## Red at the opening, and calibration

See production/lane/openings/B8c/OPENING.md for the table. In short, on stage-1-build's head with stage-1-wip/B1
merged locally (build 43b2b6de1ab9, the ready-made start matching its manifest), both seeds: with no driver, every
oracle red ("no driver at test/drivers/lab-range/pinnedflanker.mjs" and the rest; O6 on the missing source labels and
drills); with scratch drivers, each red on its own capability; on plants of the reads in plain JavaScript (no
simulator gives B8c's cases a figure, so the plant's shares are made, not measured), the sound plant passes O2 to O5
and each planted fault fails its own oracle.
