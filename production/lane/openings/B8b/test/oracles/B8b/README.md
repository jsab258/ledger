# B8b oracles: Armed men and cover

Written by the session opening B8b ahead of the build (production/lane/openings/B8b, 16 December 2026; the opening
brief production/lane/openings/OPENING-BRIEF.md, verify.md's "Open a step"; the advisor lands it on stage-1-build
under the build's lease), from STAGE-1-PROMPT heading 5 B8b as it stands on stage-1-build (Builds
LAB-RANGE-COVER-HARDSOFT LAB-RANGE-ARMED-MEN LAB-RANGE-HOLDUP CS-36 CS-37 CS-39 CS-42; Reads CS-23 CS-46 CS-10,
blueprint/combat/COVER-PENETRATION-2026-12.md, data/cover.json; Proves lab-range; Finish; Routes P R), the parts by
part.py (CS-36, CS-37, CS-39, CS-42 with CS-23, CS-46, CS-10 and 6.11.6 one hop out), combat/COMBAT-SYSTEM.md's
fuller CS-36 to CS-42 with their follow-ups of 7 Dec (GUN-CLOSE-1), COVER-PENETRATION-2026-12.md sections 5, 7 and 8,
combat/SIM/results.json (threats), data/cover.json, data/tune.json (gun and gunfight rows), data/map.json (props),
COVERAGE-1.csv's B8b rows (driver folder test/drivers/lab-range/; twins "another seed, pad for keys, Reset
mid-drill"), FINISH-1 section 3 (Gun range) and section 5, and BUILD-METHOD 5's B8b row. Read-only to the builder from
"B8b tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: armed men who choose by will with the gun terms, cover by material, pinning by fear and
giving up at gunpoint are a capability the build has not made. On the head (stage-1-build with stage-1-wip/B1 merged)
the Labs menu shows the Gun range as not built; no source file reads data/cover.json; cover.json has no prop_kinds;
data/sounds.json has none of the 13 cover sound rows; tune gun.aim_time_s is null (owed). B8 (the player's gun, opened
the same day in another session) builds the range, the shot and its sway; B8b builds on it, so its oracles are written
from its own block and are red for all of B8 that is missing too. Reuse: EARLIER-WORK.json names B8b only in the sweep
list (2026-12-14 C5b to B9); no entry serves it, so check 8 has no floor to compare.

Run: `node test/oracles/B8b/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two
seeds, 1990 and 20261207, on the stepped clock (60 logic steps a real second). The runs by keys (O1, O6, O10) always
play with no route; O1 adds every drill by the stubbed pad (route P) and with a reload mid-drill (route R, its mark 600
to 1,800 steps from launch) on every seed, and --route P, R or pick limits those added runs to the verifier's second
route at check 3. O5 reads data only. The bot counts (O2, O3, O7 to O9) run inside the page through LEDGER.labBot: about
60,000 cover shots, 200 fights and 8,000 hold-up and warning runs a seed. The builder should step only the lab's own
rule code in a bot run (on the 1/60 s logic step), as B6's README asks; a full run is then about 25 minutes.

## What the builder owes these oracles

- The Gun range in the Labs menu (6.11.1): a panel marked data-door="panel" carrying Labs and Gun range; the range's
  drill list a panel naming "Gun range" and B8b's three drills "Hard and soft cover", "Armed men" and "Hold-up" (any
  spacing or hyphen; B8's four drills beside them are B8's). Each drill shows, when done, a panel naming the drill and
  one of the words complete, completed, done or finished. The monitor channel's in_range (LEDGER.G.scene.range) true
  while a drill runs.
- One driver a drill in `test/drivers/lab-range/`: `cover.mjs` (Hard and soft cover), `armed.mjs` (Armed men),
  `holdup.mjs` (Hold-up), each exporting `start(door, { seed })` (from the title, Labs, the Gun range and its drill, by
  keys, returning at the drill's start with Frank in control) and `default(door, { seed })` (plays the drill whole by
  keys, returning once the done panel shows), as B1's and B6's drivers do. Names chosen not to clash with B8's drivers
  in the same folder. Drivers speak only through the door, navigate by cues, press only mapped keys.
- The cover drill's play fires the revolver at least once at each of the eleven classes and at the car's tyre, with
  at least one shot getting through, so mix() hears every cover sound (O6).
- data/cover.json: prop_kinds, keyed by data/map.json's nine props.kinds, each {class, band_unit, thickness} (class one
  of the eleven rows; band_unit and a thickness inside the row's band where the row has one; litter class "none"); a
  line in build/DECISIONS.md for B8b naming prop_kinds and its first values. A map.json prop item may instead carry
  cover "none" or no_cover true. The rows' impact_sound and through_sound names stay as they are.
- data/sounds.json: 13 rows by id: cover.impact.<class> for the eleven classes, cover.impact.tyre and cover.through;
  every cover sound played carries source.ledgerSound = that id.
- data/tune.json: gun.aim_time_s a number above 0 (a design value until the footage pass measures it; CS-36 "owed
  from footage"), small enough that a man at hold who shows when his target shows can raise and fire within CS-39's
  1.5 s (O8), or a shot that cannot wait for it logged as a snap shot. The bands, the fear and the flinch are read by
  the oracles from their tune rows (gunfight.will_*, gunfight.near_miss_close_fear, gunfight.pinned_*,
  gun.sway_flinch_*), so a retuned row moves its check; the Tests' own 4.8 s and 1.5 s stay fixed.
- The cover rule reads data/cover.json's rows: a file under src/ other than the data bundle (src/game/spine_files.js,
  which bundles every data file) reads the rows' revolver_through field; and no line under src/ that names a class
  and speaks of shots getting through writes that class's share.
- `LEDGER.labBot(args)`, args always carrying lab 'LAB-RANGE' and seed (the same seed gives the same answer), run on
  the game's own rule code and 1/60 s logic step, in the page a drill's driver has brought into its drill. Every call
  starts from the drill's Reset state, so no call sees another's holes or broken panes; in the cover scene every shot
  meets the target whole (a fresh pane, an unholed door: the lab's cases are single trials of the table). The scenes:
  - `{ scene: 'cover', gun: 'revolver' | 'sawnoff', target, angle_deg, range_m, shots }`: Frank's lab bot fires
    `shots` shots at the target from range_m, the line meeting its face at angle_deg, a lab figure standing behind it.
    target is one of masonry, heavy_metal, plate_steel, car_door (the car's body zone), sheet_metal, glass, windscreen
    (the car's), board, heavy_timber, partition_1, partition_3 (walls), packed_20, packed_45 (cm deep),
    car_engine_end, car_tyre, board_2cm (a 2 cm board, for birdshot), car_gap_under (a low line under the car at a
    figure behind it). Answers `{ log }`, one line a shot: `{ class, zone, thickness, angle_deg, layers, through,
    glanced, harm_drop, harm_left, hit }` (class the cover's class, 'none' for the gap; zone the car's zone or null;
    thickness in the class's band unit, the case's own for packed, partition and board_2cm; layers the classes the
    line met, nearest first, empty only for class 'none'; harm_drop the levels lost, null when stopped; harm_left null
    when stopped; glanced true for a line under 10 degrees; hit the figure's zone struck, CS-31's words: legs (or leg,
    left_leg, right_leg, feet, foot), arms, torso, head, or null). For the car's cases zone is the car_zones row's
    name (body, windscreen, engine_end_and_wheels, tyre), and no thickness is asked of a car's zone. These are CS-37's shot log lines (Test S), the ones the town would write.
  - `{ scene: 'armed_lone', nerve: 0.5, runs: 10 }`: a lone armed lab man of that nerve, not under fire, a gun shown at
    him, cover within 6 m. Answers `{ runs: [{ cover_within_m, cover_reached_s, shots: [{ t_s }], under_fire }] }`
    (cover_reached_s null if never; times from the run's start).
  - `{ scene: 'armed_keepdown', nerve: 0.2, runs: 10 }`: the same man at nerve 0.2 in cover, Frank's gun pointed at his
    cover for at least 5 s of the run. Answers `{ runs: [{ pointed: [[from_s, to_s]], shown: [[from_s, to_s]] }] }`.
  - `{ scene: 'armed_fights', runs: 200 }`: 200 lab fights of the Armed men drill (armed men against Frank's lab bot).
    Answers `{ fights: [{ shots: [{ man, t_s, raise_s, snap, sway_times, in_cover, band, from_ground, cover }],
    choices: [{ man, t_s, will, band, tells }] }] }`: every shot by a lab man with its raise time (the arm coming up and
    steadying), snap true for a shot before the aim settled, sway_times the factor on his sway, cover the shot's
    cover lines (as above) where it met any; every half-second choice with the will it was made from, its band
    (press, hold, keep_down, run or yield) and the tells shown (tune gunfight.tells.<band>, as stored).
  - `{ scene: 'downed', runs: 10 }`: an armed lab man knocked down, his temper varied over the runs so that he is at
    press in some and below it in others. Answers `{ runs: [{ bands: [band each half second], shots: [{ from_ground,
    band, snap, sway_times }] }] }` (every shot from the ground a snap shot, CS-42 follow-up).
  - `{ scene: 'loose_gun', runs: 10 }`: a gun dropped between two lab men, both at hold or above, both able to reach it
    in a gap. Answers `{ runs: [{ nearer, taker, both_hold_or_above }] }`.
  - `{ scene: 'loose_gun_frank', runs: 1 }`: a dropped gun within Frank's reach, his lab bot taking it by the game's own
    take act. Answers `{ took }` (CS-42 Test S "a dropped gun is a thing Frank or any fighter may take").
  - `{ scene: 'pinned', nerve: 0.5, misses: 3, within_s: 2, runs: 10 }`: a lab man of nerve 0.5 in cover, Frank's bot
    putting three shots within 1 m of him in 2 s, then waiting with his gun on the man's cover. Answers `{ runs: [{
    misses: [{ t_s, dist_m }], shown: [[from_s, to_s]], fear: [{ t_s, add, until_s }] }] }` (fear: the man's near-miss
    fear lines, each its addition and when the fear ends).
  - `{ scene: 'pinned_quiet', nerve: 0.5, quiet_s: 4, runs: 10 }`: the same man with no near miss for 4 s, then Frank
    showing from his cover. Answers `{ runs: [{ last_miss_s, target_shows_s, man_fires_s }] }`.
  - `{ scene: 'flinch', runs: 1 }`: a near miss on Frank, his sway factor logged every logic step from at least 1 s
    before to 2 s after. Answers `{ near_miss_s, sway: [{ t_s, times }] }`.
  - `{ scene: 'warning', nerve: 0.5, warning: true | false, runs }`, in the Hold-up drill (CS-39's follow-up "the
    hold-up drill"): a held lab man of nerve 0.5 shown a revolver, with or without a warning shot he sees. Answers `{ endings: { yield, run, hold, ... }, warning_shots, fear_lines,
    fear_adds: [each warning fear line's addition] }`.
  - `{ scene: 'holdup', victim: 'shopkeeper', at: 'start', runs: 200 }`: the Hold-up drill's seeded shop hold-ups with
    the town's start-of-game tempers. Answers `{ runs: [{ fired }] }` (fired true when Frank's lab bot or anyone fired
    the gun).
  - `{ scene: 'threat', gun: 'revolver', shown: true, men: 1 | 2, menace: 0.3, runs: 2000 }`: CS-10's threat with the
    revolver shown to one man or two together, menace being Frank's own menace (CS-10 "0.4 of Frank's menace"; 0.3 at
    the start of the game, the simulator's "menace 0.3" row: combat/SIM/combat_sim.py's threat scenario behind 0.673
    and 0.123), the men's tempers drawn as the town draws them. Answers `{ runs: [{ folded }] }`.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the three drills, both seeds, by keys, by the stubbed pad (every press a pad press) and with a reload mid-drill: Labs and the Gun range with the three drills shown; Frank in control at the start; the done panel seen; in_range read; FAULTS empty; no driver or page error | B8b Builds (the three drills); 6.11.6 Drills; 6.11.1 Standard and Test B; Routes P R; FINISH-1 section 5 (lab twins) |
| O2 | the cover drill's bot, both seeds, revolver from 8 m at 90 degrees into each of 15 cases: the share through within 5 points of COVER-PENETRATION section 5's table over 2,000 shots where the table gives a share (plate steel 0.3, car door 0.75, sheet metal 0.95, windscreen 0.8, heavy timber 0.5, packed 45 cm 0.5); 0 through of 2,000 for masonry, heavy metal, the engine end and the tyre; all through of 200 for glass, board, partition one and three walls, packed 20 cm; every shot through losing the table's harm levels (plate 2, car body 0, sheet 0, glass 0 or 1, windscreen 1, board 0, heavy timber 2, partition 0 and 1, packed 1 and 2); every line naming the case's class (and the car's zone) with a thickness in its band (not asked of a car's zone); cover.json agreeing with the table and the car's zones; 200 car-door shots twice on one seed the same lines | B8b Finish (CS-37 at its Standard's counts and angles, within 5 points of cover.json; the car-door share at 2,000); CS-37 Test B and follow-up Test B (tyre); COVER-PENETRATION section 5; BUILD-METHOD 5 B8b row |
| O3 | the car door at 20 degrees over 2,000 shots: within 5 points of half the table's 0.75 and of half the rate measured at 90 degrees (both readings of "half the 90-degree rate"), every shot through one harm level lower; at 5 degrees 0 through of 200 in every case, each line glanced; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10; a low revolver line under the car hits the figure's legs behind it 10 of 10 | CS-37 How it works (the angle rule) and Test B; CS-37 follow-up (the gap under a car) |
| O4 | every shot line whole (class, angle, layers, through or stopped, harm left; null harm when stopped) over the cover session and the 200 fights; a src/ file other than the data bundle reads the rows' revolver_through, and no src/ line naming a class and a shot getting through holds that class's share | CS-37 Test S |
| O5 | prop_kinds in data/cover.json keyed by map.json's nine kinds, each one of the eleven classes with band_unit and a thickness in its band (litter none); every map.json prop item with a class or marked no cover; a B8b line in build/DECISIONS.md naming prop_kinds | B8b Finish (props); CS-37 Test S |
| O6 | data/sounds.json carries the 13 rows and cover.json still names them; in the cover drill's run by keys, both seeds, mix() hears all 13 names | B8b Finish (sounds); CS-37 How it works; COVER-PENETRATION section 8 (Hearing) |
| O7 | the lone man at nerve 0.5, not under fire, cover within 6 m: in cover before his second shot in at least 9 of 10; at nerve 0.2 never shown while a gun is pointed at his cover (pointed 5 s or more), 10 of 10; over 200 lab fights every aimed shot raised for at least gun.aim_time_s (one step's tolerance; the row a number above 0), every snap shot at 3 times the sway or more, no shot from the open below press, every choice in the band its will gives (0.6, 0.35, 0.15; yield counted with run), its tells the band's tune row, no man choosing again under half a second | CS-36 Test B and S; CS-36 How it works; follow-up (tells) |
| O8 | three near misses within 1 m in 2 s: the man of nerve 0.5 not shown for 4.8 s after the last, three fear lines of 0.25, the fear ending 4.8 s after the last (one step), 10 of 10; with no near miss for 4 s he fires within 1.5 s of the target showing, 10 of 10; the flinch: Frank's sway 1.5 times for 1 s after a near miss, then back; the warning shot, in the hold-up drill: yield or run more often with it than without (2,000 runs each), its fear logged once a warning shot at 0.25, none without | CS-39 Test B and S; CS-39 How it works; follow-up (the warning shot) Test B and S; CS-46 (the flinch in the sway) |
| O9 | 200 seeded shop hold-ups at the start: the gun fired in under 20; a revolver shown at menace 0.3 folds a lone man within 5 points of 0.673 and two together within 5 points of 0.123 over 2,000 runs each; a downed man fires from the ground only at press and only snap shots at 3 times the sway or more (at least one such shot; some runs below press); a dropped gun taken by the nearer of two men at hold or above, 10 of 10, and one in Frank's reach taken by his lab bot | CS-42 Test B and How it works; 6.11.6 (the threat table); SIM/results.json threats; CS-42 follow-up Test B |
| O10 | at each drill's start, both seeds: look({ surfaces: true }) counts pieces and lists none without grime or a macro row; every lit material drawn is in wet().materials with a wet row in C6-O1's ranges (glass 0, 1, 0, 0) | B8b Finish (C5's grime, C6's wet rows over every drill start's drawn scene); 6.11.1; 5.12.5; 5.12.1; C6-O1 |

Counts and windows that are the harness's, not criteria of the step: 2,000 shots for every share of O2 and O3 and
for the zero cases at 90 degrees (the Standard's 200 is the floor; at 200 shots an honest rule falls outside 5 points
for p from 0.3 to 0.8 in 8 to 17% of seeds, measured at the opening, so the window would read noise; at 2,000, in 0 of
2,000 seeds, the widest gap 0.040); 2,000 runs each for the warning shot (the Test's 200, raised for the same reason:
"more often" is a comparison of two shares); one logic step either side of every time; the flinch read from the step
after the near miss to one step before 1 s; 5 s of pointing in the nerve 0.2 runs, so "never shows while pointed" is
not passed on no pointing; the R route's mark 600 to 1,800 steps from launch (as B1's and B6's).

Not checked here, and why: CS-37 Test H (12 unseen props named hard or soft) and 6.11.6's H are his, at the labs page
(B9). The glass's first-pane rule is read only as a harm drop of 0 or 1. The bend of a shot through glass or bodywork
and the layers' added drops are read only as lines whole (the drill's cases are single layers); the town's mixed
lines are stage 3. CS-36's follow-up stances (seen) and every "what shows" of CS-37 section 8 are judged by the
keyframes of the two-hourly review and the gate. The prints on a dropped gun (CS-16) and "never a passer-by" (CS-42
Test S and follow-up S) need the town (stage 3; the monitors' gun scan already holds no gun outside the range). CS-38,
CS-40 and CS-41 (flanking, orders, counting shots, the hunt) are B8c's. B8's shot shares, sway, the click and the sound
bands are B8's; O7's raise and snap checks read the same aim-settle and sway rows B8 builds.

## Red at the opening, and calibration (16 Dec, the opening job)

See OPENING.md beside the landing for the full table. On stage-1-build's head (dfcb2c02) with stage-1-wip/B1 merged
locally, never pushed (build 43b2b6de1ab9, the ready-made start matching its manifest), both seeds: O1, O2, O3, O6 to O10
red, "no driver at test/drivers/lab-range/cover.mjs" (and armed.mjs, holdup.mjs); O4 red on its own capability (no src
file but the data bundle, src/game/spine_files.js, names cover.json, and none reads revolver_through); O5 red on its own capability (data/cover.json has no prop_kinds; the build has no B8b
decision line); O6's data half red on its own capability (none of the 13 rows in data/sounds.json); O7's raise half red
on tune gun.aim_time_s null.

The judges were run on synthetic bot answers outside the commit (an honest rule drawn from cover.json with a seeded
source, and planted faults), both seeds: an honest rule passes O2, O3, O8 and O9 (O7 passes but for the null aim row);
measured at 90 degrees, seed 1990 and 20261207 respectively: plate steel 0.302 and 0.316, car door 0.749 and 0.7485,
sheet metal 0.9545 and 0.955, windscreen 0.81 and 0.8015, heavy timber 0.4885 and 0.4925, packed 45 cm 0.5175 and 0.498;
the car door at 20 degrees 0.392 and 0.3875; threat folds 0.675 and 0.674 (lone), 0.1305 and 0.1175 (two). Planted
faults caught: a car door at 0.68 (O2), a masonry leak of 1 in 200 (O2), a low line hitting the body (O3), a second shot
before cover, a man shown while pointed at, an aimed shot raised early (O7), a man shown 3 s after being pinned (O8), a
lone fold of 0.6 (O9). Mends after the fresh reviewer (below in OPENING.md) were run on the
same synthetic answers: an honest rule still passes O2, O3, O8 and O9. A hold-up firing 12% was caught on one seed of two: at the Test's own 200 runs the threshold of
20 cannot separate 10% from 12%, which is the Test's count, kept.
