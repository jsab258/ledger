# B6 oracles: Sight and sound

Written by a verifier session opening B6 ahead of the build (15 December 2026, production/lane/openings/B6 on
lane-2026-11; the advisor lands it on stage-1-build under the build's lease), from STAGE-1-PROMPT heading 5 B6
(Builds 1.4.2 1.4.3 2.2.3 2.2.4 G12 6.11.5 CS-12 LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR; Reads FOUNDATION B.4,
CS-12, data/light-weather.json, map.json, the town code's Perception.h, Perception.cpp, Sighting.h and
ue-probe/perception-golden/; Proves lab-stealth; Finish; Routes P R; Records the sight and sound map (G12)), the parts
by part.py (1.4.2, 1.4.3, 2.2.3, 2.2.4, G12, 6.11.5, CS-12, with 6.11.1, SND-07 and 5.4.2 one hop out),
combat/COMBAT-SYSTEM.md CS-12, combat/SIM/combat_sim.py and results.json (stealth_approach), COVERAGE-1.csv's B6 rows
(driver folder test/drivers/lab-stealth/; twins "another seed, pad for keys, Reset mid-drill"), FINISH-1 section 6
("Stealth yard") and EARLIER-WORK.json (TOWN-PERCEPTION). Read-only to the builder from "B6 tests red" on (BUILD-METHOD
4.4).

Mark: first, Fable. Checked: the build has not made this capability. On the head (stage-1-build with stage-1-wip/B1
merged) the Labs menu shows the Stealth yard as not built; there is no stealth drill, no lab bot, no sight and sound
map read (no light value on Frank, no noise reach by surface, no port of the town code's perception), and no light cue
at the picture's corners. src/seeing.js and src/game/pieces/eyes.js are the prototype's own seeing (its own multipliers,
not the town code's): earlier work for the builder to start from or replace, not the capability.

Reuse: EARLIER-WORK.json serves B6 with TOWN-PERCEPTION (Perception.h and perception-golden/), no floor, so check 8 has
nothing to compare; the step block's Reads names its paths. O3 holds the block's own words: the lab follows the town
code's rules, or a decision line says why not.

Run: `node test/oracles/B6/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207, on the stepped clock (60 logic steps a real second). The runs by keys (O1, O5, O6, O7) always play
with no route; O1 adds every drill by the stubbed pad (route P) and with a reload mid-drill (route R, its mark 600 to
1,800 steps from launch) on every seed, and --route P, R or pick limits those added runs to the verifier's second
route at check 3 (pick chooses P or R by seed). O6's judged half writes its frames
to B6_AX11 (default build/artifacts/ax11/B6) and reads the reviewer's record from B6_AX11_VERDICTS. --runs lowers O2's
count for a scratch run only; a deciding run uses 2,000 and fails O2 at any other count.

Cost: O2 is 2,000 runs of five scenes and a 500-run control a scene, per seed, inside the page. At the plant's speed
(the simulator's rule in plain JavaScript) that is under a minute a seed; if the game's bot steps the whole town each
logic step (about 3,700 steps a real second on this machine, measured at the opening), 2,000 runs of about 15 s of play
are about 1.8 million steps a scene, some 8 minutes, so 40 to 90 minutes a seed. The builder should step only the
lab's own rule code in a bot run (still on the 1/60 s logic step); the oracle counts the steps it reports.

## What the builder owes these oracles

- The Stealth yard built in the Labs menu (6.11.1): a panel marked data-door="panel" whose words carry Labs and
  Stealth yard; the yard's drill list a panel naming "Stealth yard" and its drills "Light and dark" and "Noisy floors"
  (6.11.5; a watcher's glance and the foot tail come at B7). Each drill shows, when done, a panel naming the drill and
  one of the words complete, completed, done or finished.
- One driver a drill in `test/drivers/lab-stealth/`: `lightdark.mjs` (Light and dark, LAB-STEALTH-LIGHTDARK) and
  `noisyfloor.mjs` (Noisy floors, LAB-STEALTH-NOISYFLOOR), each exporting `start(door, { seed })` (from the title,
  Labs, the Stealth yard and its drill, by keys, returning at the drill's start with Frank in control), `default(door,
  { seed })` (plays the drill whole by keys, returning once the done panel shows) and `RESET = { key, pad }`, as B1's
  drivers do. Drivers speak only through the door, navigate by cues, press only mapped keys.
- Light and dark is played at night through a dark doorway (light 0.12), an unlit street (0.25) and a lamp's pool
  (0.7) at least (CS-12's scenes; 1.4.2's values); Noisy floors at night over a metal deck (data/sounds.json surf_iron)
  and wet cobbles (surf_wet), in one gait and one weather on both.
- `LEDGER.lightOnFrank()`: the rule's light value on Frank now, the one the watchers use (1.4.2 "The light value the
  watchers use is the one the player sees"), a number 0 to 1.
- The light cue (1.4.2): the corners of the picture darken and lift with that value, and `LEDGER.look({ lightCue:
  false })` switches it off from the next drawn frame (answering lightCue false; `{ lightCue: true }` puts it back),
  as C5's look switches do. O6 reads the corners as drawn with the cue and without it at the same moment, so the
  scene's own brightness falls out of the measure.
- `LEDGER.noiseReach({ act: 'footstep', surface, gait, crouch, hour, rain })`: the sight and sound map's reach in metres
  for a footstep, surface one of CS-12's dry_flags, wet_cobbles, gravel, metal_deck; gait walk or slow_walk; hour 0 to
  23. The same function the town and the lab hear by (G12 "one sight and sound map serves every watcher").
- `LEDGER.sightReach({ light, crouch, moving })`: the map's reach in metres within which a watcher looking that way
  picks out a figure standing in that light value, crouched or upright, moving or still: the same function the
  town's watchers and the lab bot see by.
- `LEDGER.perception`: the port of the town code's Perception.h, its functions by their own names and argument order
  (MotionFactor, ConeWeight, LightFactor, InSight, IdRung, FacingIsReadable, SymmetryPredictsSeen, AudibleRadius,
  EffectiveFloor, Heard; booleans as booleans) and `constants` by Perception.h's names, used by the map. Or, instead,
  a decision line in build/DECISIONS.md for B6 naming Perception.h (or Perception.cpp, Sighting.h, perception-golden)
  and saying why the lab does not follow them; the verifier audits it at green. With the port, the map's own sight
  reach must be the port's: sightReach({ light: v, crouch: false, moving: true }) equals DetectRangeMetres times v for
  each light value v (Perception.cpp InSight; 1.4.2's values are the light factor, the doorway's 0.12 being
  LightFactor(0)). See OPENING.md: the town code's reaches and CS-12's do not agree.
- `LEDGER.labBot({ lab: 'LAB-STEALTH', scene, bot: 'careful', runs, seed, reaction })`: runs the careful lab bot
  (6.11.1: reaction 0.25 s plus or minus 0.05 s a event, drawn from the seed; reaction 0 for the control run) through
  CS-12's approach (from 12 m behind an unaware man, scenes drawn as the simulator draws them: his routine glance
  every 6 to 20 s for 1 to 2 s, rain three times in ten, shadow seven in ten) on the game's own rule code and 1/60 s
  logic step, `runs` times from `seed`, and answers `{ runs, endings: { out, spotted, heard_turned, held_back, ... },
  steps, reactions: { count, mean_s, min_s, max_s } }`. scene is results.json's light and surface:
  doorway_dark|wet_cobbles, unlit_street|wet_cobbles, lamp|wet_cobbles, day|wet_cobbles, unlit_street|metal_deck.
  steps counts the logic steps the runs played. The same seed gives the same endings. The answer also carries
  `reactions.source` (where the reaction values came from: 6.11.1's first values, or the simulator's own where it
  had them; 6.11.1 "the build logs which it used") and `reaches: { sight_moving_m, sight_still_m, hear_m, gait, hour }`,
  the reaches the careful (crouched) play was judged by in the scene's dry weather, gait walk or slow_walk and the
  scene's hour (a night hour, 19:00 to 07:00 by Sighting.h, for the four night scenes; a day hour for the day scene): O2 requires them to be sightReach's and noiseReach's own answers at the same
  inputs, so the bot plays the one map.
- Each drill's start draws the lab's scene with C5's grime (LEDGER.look({ surfaces: true }) lists none without grime or a
  macro row) and every lit material drawn listed in `LEDGER.wet().materials` with its 5.12.1 wet row (C6's read; see
  "Owed outside this step" in OPENING.md).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | both drills, both seeds, by keys, by the stubbed pad (every press a pad press) and with a reload mid-drill: Labs and the Stealth yard with its two drills shown; Frank in control at the start; the done panel seen; FAULTS empty; no driver or page error | B6 Finish "both drills whole"; 6.11.5 (drills); 6.11.1 Standard and Test B; Routes P R; FINISH-1 section 3 |
| O2 | each of CS-12's five scenes, both seeds, 2,000 careful-bot runs: the out share from 10 points below to 5 above the figure (99.8, 86.8, 18.7, 6.4, 25.2%); the endings add up to 2,000; the logic steps at least 525 for every run out; 200 runs twice on one seed give the same endings; the bot's reaches the map's own (sightReach, noiseReach, within 1%); reaction times over the five scenes: 1,000 events or more, mean 0.2 to 0.3 s, none under 0.15 s, their source logged; a 500-run control at reaction 0 a scene, logged (its reaction 0) | B6 Finish; 6.11.5 Test B; 6.11.1 (lab bots, reaction times, the allowance "up to 10 points" where the simulator's bot had none, the control run); CS-12 Test B; results.json stealth_approach |
| O3 | LEDGER.perception agrees with every one of the 1,766 golden rows of Perception.h's ten functions and its constants (to 1e-9, the table's own agreement), gives 2.2.3's figures by daylight (a shape at 35 m and nothing past it, a mark at 18 m, a face at 8 m, recognised at 25 m only by one who knows him), and the map's sight reach upright and moving is the port's InSight boundary (40 m times the light value, within 1%); or no port and a B6 decision line naming the town code's perception | B6 Reads (the lab follows the town code or a decision line says why not); TOWN-PERCEPTION; 2.2.3 Standard and Test S; Records G12 |
| O4 | LEDGER.noiseReach: a walking footstep at 03:00 on dry flags 3.6 m within 5%; wet cobbles 1.25 times, gravel 1.7 times (each within 0.02); a metal deck 1.8 to 2.2 times; crouched, slow walking and rain each half (within 0.02); at noon 0 | 1.4.3 How it works, Standard and Test S; 2.2.4 Standard; CS-12 Noise |
| O5 | in Noisy floors by keys, both seeds: every footstep mix() hears named step.<surface>.<gait> from data/sounds.json; a step on the deck (surf_iron) and one on wet cobbles (surf_wet) heard in the same gait, the deck's loudest at least 3 dB above the cobbles' loudest and within 1 dB of 20 log10 of the map's reach ratio (noiseReach on the deck over wet cobbles) | 1.4.3 ER-SND-01; SND-07; 6.11.5; 5.5.1 |
| O6 | in Light and dark by keys, both seeds, every 60 steps the light on Frank and the corners with the cue and with it switched off: the doorway (0.12), the unlit street (0.25) and the lamp (0.7) seen (within 0.02); the cue's darkening of the corners (1 minus on over off) never greater in a lighter value than in a darker one by more than 0.02 (means by value); at the doorway at least 0.05 more than under the lamp. Judged half: the first frame at each value, through protanopia, deuteranopia and tritanopia, a fresh reviewer (the blind judge) naming the cue's meaning in words of light or dark, readable in every one, each verdict carrying the frame's build id and SHA-256 | 1.4.2 How it works and Standard ("Picture corners follow the rule's light value"; S "light value matches the cue"); B6 Finish From C5; AX-11 Standard and Test |
| O7 | at each drill's start, both seeds: look({ surfaces: true }) counts pieces (more than 0) and lists none without grime and none without a macro row (what is drawn outside its root is reported for the verifier); every lit material drawn (the oracle's own walk of LEDGER.scene) is in wet().materials with four finite numbers in C6-O1's ranges (darkening, vertical wetness, beads 0 to 1; roughness multiplier above 0 and at most 1; glass 0, 1, 0, 0) | B6 Finish (C5's grime, C6's wet rows over every drill start's drawn scene); 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1; C6-O1 |

Where the windows come from. O2's 5 points above are the Finish's; the 10 below are 6.11.1's allowance for a bot with
a reaction time where the simulator's had none (combat_sim.py approach() freezes the step a glance starts). O2's step
floor: CS-12's 12 m start, 1.5 m takedown reach and crouched 1.2 m/s give at least 8.75 s (525 steps) for a run that
ends out. O4's 5% is "about" 3.6 m, the town code's own worked case (footstep 25 at the 3 am floor 15 gives 3.6 m);
0.02 on a ratio is a rounding margin on the part's exact multipliers; "about twice" is read as 1.8 to 2.2 (the
simulator uses 2.1). O5's 3 dB: 20 log10(1.8 / 1.25) = 3.2 dB, the least gap when level follows reach; its 1 dB is SND-07 Test A's ("the
step's level matches that function within 1 dB"), with level following reach as amplitude (audio.js's loudness =
reach / 10). O6's 0.05 and 0.02 are the verifier's judgement, not a source's: a corner change under 5% of its own
brightness is at the edge of what a player sees (the usual 2 to 5% visible-difference range, unverified here), and
0.02 is slack for screenshot noise; the source asks only that the corners follow the value. O6's machine half was not
calibrated on a sound cue (no plant of a corner cue was built at the opening): owed at the first verification.

FINISH-1 section 6's "Stealth yard" row reads within 5 points of 99.6, 86, 19, 7 and 25%, older roundings of CS-12
with no allowance; the step block (99.8, 86.8, 18.7, 6.4, 25.2, and 6.11.1's allowance) is the newer and binds here. A
B6 green 5 to 10 points below a figure may meet that row again at the gate: named in OPENING.md for the advisor.

Not checked here, and why: Reset mid-drill (COVERAGE-1.csv's lab twins) is a hidden twin, the gate's (O1 runs a
reload, route R, instead); "no rule used only in a lab" (6.11.1's reverse trace) is the verifier's audit at green, as
at B1, though O2's reaches tie and O3 are the measurable part of it; "breaking a lamp changes the value within a frame" (1.4.2 Test S) needs an act that breaks a
lamp, which is not in B6's Finish or drills; "no meter on screen" (CS-12 Test S) has no read that sees a meter drawn
in WebGL; a watcher's glance and the foot tail (6.11.5's other two drills, "100 foot-tail runs") are B7's (LAB-STEALTH
rows for them are B7's in COVERAGE-1.csv); Frank and 5 m round him above the brightness floor (ER-NIGHT-01) is C7's
night check; the hearing half's witness holdings in the town (G12's system pass) come with the town's watchers at C13
and C26.

## Red at the opening, and calibration

See production/lane/openings/B6/OPENING.md for the table. In short, on stage-1-build's head with stage-1-wip/B1 merged
locally (build f9eaf2e668c4, the ready-made start matching its manifest):
- With no driver, both seeds: every oracle red, "no driver at test/drivers/lab-stealth/lightdark.mjs" (and
  noisyfloor.mjs).
- With scratch drivers outside the commit (start: Labs, Walking and camera, Pace; play: W for 900 steps), both seeds:
  each oracle red on its own capability (OPENING.md lists each red); O7's grime half passes on the head (754 pieces,
  none without grime or a macro row) and its red is C6's missing wet() read alone.
- On scratch copies carrying plants of the reads (the simulator's rule and an anticipating careful bot in plain
  JavaScript, the town code's Perception.cpp transliterated, CS-12's reach table), both seeds: O2 and O4 pass, with
  the measured values beside each threshold in OPENING.md; O3 fails on the port branch because the plant's map sees by
  CS-12's reaches, not Perception's (the sources' conflict, OPENING.md) and passes on the decision-line branch; each
  planted fault fails its own oracle: LightFactor's exponent 0.8 for 0.78 (O3, four golden rows), the metal deck at 1.5
  times (O4, and O2), a bot that only reacts to a glance and does not anticipate it (O2, under a lamp about 11.5 points
  below), and runs that report no steps (O2, the step floor).
