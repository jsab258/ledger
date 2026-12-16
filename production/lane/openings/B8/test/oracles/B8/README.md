# B8 oracles: The player's gun

Written by a verifier session opening B8 ahead of the build (16 December 2026, production/lane/openings/B8 on
lane-2026-11; the advisor lands it on stage-1-build under the build's lease), from STAGE-1-PROMPT heading 5 B8
(Builds 6.11.6 LAB-RANGE-TARGETS LAB-RANGE-MOVING LAB-RANGE-REVOLVER-SAWNOFF LAB-RANGE-HEARD-AFAR CS-23 RT-10 CS-46
CS-45 GF-RELOAD GF-SHOT-BANDS 1.3.10; Reads CS-31, AX-05, blueprint/combat/GUNFIGHT-RULES-2026-12.md, data/verbs.json,
sounds.json, tune.json; Proves lab-range; Finish; Routes P R), the parts by part.py (6.11.6, CS-23, RT-10, CS-46,
CS-45, 1.3.10, CS-31, AX-05, with 6.11.1 one hop out), combat/SIM/combat_sim.py (gun_hit, gun_table) and results.json
(guns, n 2,000, seed 1990, revision 1), COVERAGE-1.csv's B8 rows (driver folder test/drivers/lab-range/; twins
"another seed, pad for keys, Reset mid-drill"), FINISH-1 section 6 ("Gun range") and EARLIER-WORK.json (no entry
serves B8; the reuse sweep of 14 Dec found no earlier gun, cover or crew code). Read-only to the builder from
"B8 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the build has not made this capability. On the head (stage-1-build with stage-1-wip/B1
merged) the Labs menu shows the Gun range as not built (data/labs.json LAB-GUN built false); nothing draws, aims,
fires or reloads a gun; the door wires no mouse ("only the keyboard and the pad are wired to the door yet"), though
the verb book aims and fires with it; no shot's band, no lab listener, no shot line and no steady-aim bot exist;
data/sounds.json's shot rows still name tune:sound.reach.shot, not CS-45's band keys, and hold no empty click.

Reuse: EARLIER-WORK.json lists no entry serving B8, so check 8 has nothing to compare; the simulator's gun table
(SIM/results.json) is the standard O2 measures against, not earlier work to start from.

Run: `node test/oracles/B8/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]`.
Two seeds, 1990 and 20261207, on the stepped clock (60 logic steps a real second). The runs by keys (O1, O6, O8)
always play with no route; O1 adds every drill with a reload mid-drill (route R, its window from the same drill's run
by keys, as B1's amended window) on every seed; --route P, R or pick sets the verifier's second route at check 3
instead (pick by harness/perturb.mjs pickRoute). Route P is not played by default: harness/perturb.mjs maps
MouseRight to PadRB and MouseLeft to PadX (the fight's guard and strike), while the verb book aims with LT held and
fires with RT, so a range drill driven by the mouse becomes guard and strike under P and would fail on a right build.
Until a verifier amends that map with an audit line (OPENING.md, what is owed), O4 carries the gun by the pad and P
is played only when asked for. --runs lowers O2's count for a scratch run only; a deciding run
uses 2,000 and fails O2 at any other count. A full run on the cloud's software renderer is long (see OPENING.md):
about 3 to 4 minutes a page opened, some 40 pages for both seeds.

## What the builder owes these oracles

- The Gun range built in the Labs menu (6.11.1): a panel marked data-door="panel" whose words carry Labs and Gun range;
  the range's drill list a panel naming "Gun range" and its drills "Targets", "Moving targets", "Revolver and
  sawn-off" and "Heard from afar" (6.11.6; the cover, armed men and hold-up drills come at B8b, the pinned man,
  counting shots and the hunted man at B8c, and may be listed as not built yet). Each drill shows, when done, a panel
  naming the drill and one of the words complete, completed, done or finished.
- One driver a drill in `test/drivers/lab-range/`: `targets.mjs`, `moving.mjs`, `revolver-sawnoff.mjs`,
  `heard-afar.mjs`, each exporting `start(door, { seed })` (from the title, Labs, the Gun range and its drill, by
  keys, returning at the drill's start with Frank in control and the revolver in his hand, not drawn), `default(door,
  { seed })` (plays the drill whole by keys and mouse, returning once the done panel shows) and `RESET = { key, pad }`,
  as B1's drivers do. Drivers speak only through the door, navigate by cues, press only mapped keys. The Targets
  drill's start is where O3, O4 and O9 press the gun themselves: Frank faces a target with the revolver loaded with
  six, nothing else firing.
- The door takes the mouse (MouseLeft, MouseRight; B4 owes the same) and the pad's PadLT and PadRT held and tapped.
- The gun by the verb book (data/verbs.json shoot and reload, read by the oracle at run time): Q draws (1.5 s,
  gun.draw_s); right mouse held aims; left mouse fires only while aiming; R reloads a round; on the pad LT draws and,
  held, aims, RT fires while aiming and, not aiming, reloads a round. Six shots, then the click. One reload press loads
  one round, and the next pull fires it (the oracles' reading of "each press a round" with the cylinder "showing spent
  and live": the round loaded comes under the hammer); the round is in within 3 s of the press.
- In the Revolver and sawn-off drill both guns fire, each heard under a shot row of its own naming its band keys.
- Sounds: every shot heard by mix() under a data/sounds.json sound_list row whose id names the shot or whose owner
  names a firearm, that row naming CS-45's band keys (gun.sound.near_day_m, middle_day_m, far_day_m for its gun) in
  place of tune:sound.reach.shot (GF-SHOT-BANDS); the empty click heard under a row of its own (the builder's first
  value; its id names neither a shot nor an echo), each within 0.1 s of the press.
- `LEDGER.shotLog()`: one line a shot fired since launch, `{ met: 'thing'|'ground'|'person'|'max', end_m }`, ending
  where CS-23 says (at what it met, or at gun.shot_line_max_m), never after a glance (no `glance` or `ricochet` true,
  one segment).
- `LEDGER.shotBand({ gun: 'revolver'|'sawn_off', path_m, hour, weather: 'dry'|'drizzle'|'rain', busy, through:
  'open'|'wall'|'open_door' })` answering `{ band: 'near'|'middle'|'far'|'none', ... }`: CS-45's one band rule, the
  one the lab listeners and later the town hear by. through 'wall' is a wall or shut door between, 'open_door' an
  open door.
- `LEDGER.labListeners()`: after the Heard-from-afar drill, its listeners, each `{ gun, path_m, hour, weather, busy,
  through, band, reading, words }`; reading one of flees, takes cover (near), looks (middle), nothing (far, none);
  words "a gunshot, close", "a bang, that way" or "a bang, far off" by band (none for none). The drill has listeners
  in all three bands, by day and by night (19:00 to 07:00), indoors and out, and shows the three bands' words on the
  screen (sound shown on: the drill starts with it on, or the driver switches it on). A near listener flees or takes
  cover within 30 m (gun.heard.flee_within_m) or in the open; a near listener farther off behind a wall or door may
  read "stays in" or "looks" (GUNFIGHT 4.3).
- `LEDGER.labBot({ lab: 'LAB-GUN', case, gun, range_m, aimed, bot: 'steady', runs, seed, reaction, aimError })`:
  the steady-aim bot (6.11.1: reaction 0.25 s plus or minus 0.05 drawn from the seed, aim error 0.5 degrees one SD
  added to the weapon's own sway; reaction 0 and aimError 0 for the control) firing `runs` steady aimed shots at a lab
  figure on the game's own gun rule and data rows, answering `{ runs, zones: { arms, legs, torso, head, neck, miss },
  dead, shots: [{ zone, dead }], rows: { sway_steady_deg }, aim_error_deg, reactions: { count, mean_s, min_s, max_s,
  source } }`. case is `revolver|3|arms`, `revolver|8|legs`, `revolver|8|torso` or `sawn_off|3|torso`. The same seed
  gives the same shots; rows.sway_steady_deg is the sway the shots were drawn with (data/tune.json gun.sway_steady_deg,
  or its retuned value there, logged).
- The pause page (6.11.1) in a range drill lists the gun's feel rows (the draw, the sway, the reload among them), each
  with its own source label written after its name.
- Each drill's start draws the lab's scene with C5's grime (LEDGER.look({ surfaces: true }) lists none without grime or
  a macro row) and every lit material drawn listed in `LEDGER.wet().materials` with its 5.12.1 wet row (C6's read).
- In the town nothing changes: shoot and reload stay stage 3 with lab_stage 1, and from New game the gun's keys fire
  nothing.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the four drills, both seeds, by keys, by the stubbed pad and with a reload mid-drill: Labs and the Gun range with its four drills shown; Frank in control at the start; the done panel seen; FAULTS empty; no driver or page error | B8 Finish "the four drills whole"; 6.11.6 Drills; 6.11.1 Standard and Test B; Routes P R |
| O2 | each of four cases, both seeds, 2,000 steady-aim shots: revolver at the arm at 3 m (64.1%), at the legs at 8 m (47.2%), at the body at 8 m (76.5%), sawn-off at the body at 3 m (hit 100.0%, kills 49.5%), each share from 10 points below to 5 above; the shot records adding up to the counts; 200 shots twice on one seed the same; the bot drawing on gun.sway_steady_deg; reaction times over 1,000 events or more, mean 0.2 to 0.3 s, none under 0.15 s, their source logged; aim error not zero; a 500-shot control at reaction 0 and aim error 0 a case, logged | B8 Finish; 6.11.6 Standard and Test B; 6.11.1 (lab bots, the allowance "up to 10 points" where the simulator's bot had none, the control run); CS-23 Test B; CS-31; CS-46; SIM/results.json guns |
| O3 | in the Targets drill, both seeds, by keys and mouse: draw, aim, seven pulls 0.67 s apart: a shot heard at each of the first six, the seventh no shot and the click; one reload press, 3 s, aim again, two pulls: a shot, then the click; the shot under a row naming the band keys, the click under a row of its own, each within 0.1 s (6 logic steps); the shot line log one line a shot, each ending at a thing, the ground, a person or 400 m, never after a glance or ricochet; and in the Revolver and sawn-off drill by keys, two shot rows heard, each naming the band keys | B8 Finish (six shots then the click; every shot heard by its row); GF-RELOAD; GF-SHOT-BANDS; CS-46; RT-10; 1.3.10; CS-02; CS-23 Test S |
| O4 | O3 by the pad (LT held, RT; RT not aiming reloads) | as O3; the verb book's pad; 6.11.1 "whole by pad alone" |
| O5 | LEDGER.shotBand at 432 golden rows (two guns, by day at 12:00 and by night at 02:00, dry, drizzle and rain, busy or not, outdoors, through a wall and through an open door; each edge from 10% inside and outside) equals the band CS-45's text gives; data/sounds.json's firearm rows name the band keys | B8 Finish "CS-45's golden band rows"; CS-45 Test S; GUNFIGHT-RULES 4.2 and 4.3; GF-SHOT-BANDS |
| O6 | the Heard-from-afar drill by keys, both seeds: every listener's band the band rule's own at his inputs, his reading his band's, his words his band's; near, middle and far all there, by day and by night, indoors and out; the three bands' words seen on the screen | 6.11.6 (Heard from afar); GUNFIGHT-RULES 4.3 Standard; LAB-RANGE-HEARD-AFAR; 6.11.1 (no lab-only rule) |
| O7 | data/verbs.json shoot and reload at stage 3 with lab_stage 1; from New game (the frozen S01 walk to Mickey's door) the gun's keys, mouse and pad presses accepted, no firearm sound heard and no shot line logged | B8 Finish (the town keeps them at stage 3); 6.11.6; FINISH-1 section 6 "No gun in the town"; CS-23 |
| O8 | at each drill's start, both seeds: look({ surfaces: true }) counts pieces and lists none without grime or a macro row; every lit material drawn is in wet().materials with four finite numbers in C6-O1's ranges | B8 Finish (C5's grime, C6's wet rows over every drill start's drawn scene); 6.11.1 "Lab grime and wet-row measure" |
| O9 | the Targets drill's pause page names the draw, the sway and the reload, each with its own source label after its name ("to be measured" not counted) | 6.11.6 Test S; 6.11.1 (the pause page's feel rows and their labels) |

Where the windows come from. O2's 5 points above are the Finish's; the 10 below are 6.11.1's allowance. That is a
reading, written as one for the advisor to overturn: the Finish gives the allowance "where the simulator's bot had
none" and lists these five figures in the same sentence, and 6.11.1 says the lab bots take the simulator's values
"where the simulator's own bots carried a reaction time and aim error (SIM/combat_sim.py's player model)"; the gun
table's gun_hit draws one spread a shot ("a player's aim, simulated as a bot's error") with no reaction time and no
separate aim error, so the lab bot keeps 6.11.1's first values and the allowance applies. Read the other way (the
simulator's spread as its bot's aim error), the window is 5 points either side and the bot's aim error 0. The
calibration (OPENING.md) shows why it matters: CS-46's 1.0-degree sway with 6.11.1's 0.5-degree aim error puts the
legs at 8 m about 10 points below 47.2%, at the allowance's very edge, so the builder is likely to retune the sway rows
(6.11.6 allows it, logged) whichever reading stands. The 2,000 shots are 6.11.6's ("at 200 shots
a 5-point gap comes by chance alone up to about one time in six"). FINISH-1 section 6's "Gun range" row reads 63, 47
and 79%, older roundings (CS-31's lead), with no allowance; the step block's figures (results.json's 64.1, 47.2,
76.5) and 6.11.1's allowance are the newer and bind here, as at B6. O3's 0.1 s is CS-02's "every action answers within
0.1 s"; the pulls are 0.67 s apart, slower than gun.rate_of_fire_per_s (2.0) and the aim's return (0.1 s), so no pull
is a worse shot or refused for its timing; seven presses wait 0.83 s for the aim after the draw's 2.5 s (gun.draw_s
1.5; gun.aim_time_s is owed). O5's 10% either side of each edge keeps every row clear of the next edge (the nearest,
near's 1.1 against middle's 0.9, are 66 and 162 m) and of rounding; the hours are CS-45's "by day" and "by night"
taken at noon and at 02:00, inside data/tune.json's dead of night, where noise.night_factor (2) is the only hour
factor; other hours are not checked, CS-45 naming no hours.

Not checked here, and why: the 15 m rows and the 20 other rows of results.json (6.11.6: "recorded for later steps and
not checked here"); moving targets' shares (no simulator value: design values set at build and logged; O1 plays the
drill); "no crosshair, count or meter" (CS-46 S, RT-10 S) has no read that sees a mark drawn in WebGL, and is the
review's keyframe matter; the sway shown in Frank's arms and the gun, the kick and return, the spent cases and the
cylinder showing (CS-46) are pictures for the review and his notes (6.11.6 H); the photosensitivity line once before
the first shot and 'reduce flashing' and 'loud noise softening' (5.9, AX-03, AX-04) are settings checks for C22's
sweep; AX-05's aim assist three steps (designed in, "once guns exist") is not in B8's Finish; the shot ringing within
2 m (CS-46) is in B8's Builds but not its Finish; CS-45's town behaviour (report errands, the dial) is stage 3; a
sawn-off's own six-and-click (it takes two) is not in the Finish; Reset mid-drill is a hidden twin, the
gate's (O1 plays route R instead); "no rule used only in a lab" is the verifier's audit at green, of which O2's sway
tie and O6's band tie are the measurable part.

## Red at the opening, and calibration

See production/lane/openings/B8/OPENING.md for the table and the measured values. In short, on stage-1-build's head
with stage-1-wip/B1 merged locally, the ready-made start matching its manifest: with no driver every oracle but O7 is
red, "no driver at test/drivers/lab-range/..."; with scratch drivers outside the commit (Labs, Walking and camera,
Pace), each oracle is red on its own capability (no Gun range, no mouse at the door, no gun, no shot rows, no band
rule, no listeners, no bot, no gun feel rows, C6's wet() read). O2, O3, O5 and O6's verdicts were calibrated on
plants (a steady-aim bot on CS-46's sway and 6.11.1's aim error, CS-45's band rule, synthetic records), each planted
fault failing its own oracle.
