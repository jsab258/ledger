# B4 oracles: The fight core

Written by the session opening B4 ahead of the build (production/lane/openings/B4, 15 December 2026; the opening
brief production/lane/openings/OPENING-BRIEF.md, verify.md's "Open a step"), from STAGE-1-PROMPT heading 5 B4
(Builds 1.3.1 1.3.2 1.3.3 1.3.4 CS-08 CS-13 1.3.7 CS-26 CS-31 CS-35 RT2-11 5.2.2 5.2.8 5.5.6 CS-00 CS-01 CS-02 CS-03
CS-05 combat/COMBAT-SYSTEM.md verb:strike verb:guard verb:grab; Reads blueprint/combat/SIM, data/tune.json,
sounds.json, tools/lane/melee_drills.py, FEEL-TARGETS-MELEE-2026-11-18; Proves lab-fight; Finish; Routes P R), the
parts by part.py, COVERAGE-1.csv's B4 rows (oracle folder test/oracles/B4/, driver folder test/drivers/lab-fight/,
twins "of S08 off the path", "of S03 off the path", "of N03 off the path"; light in stage 1 for CS-13, CS-35 and
RT2-11 by the owner's note of 3 Dec), data/verbs.json's strike, guard and grab rows, and EARLIER-WORK.json's
MELEE-DRILLS entry. Read-only to the builder from "B4 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the fight core as the blueprint sets it is a capability the build has not made. On the
head the prototype's street ladder (src/fight.js) runs on its own keys (Q, R, J, U, K, Space), the door wires no
mouse (the verb book's strike and guard are on the mouse), no sound of a fight is named, there is no grab of a
person (F is the cab key), no takedown from behind by grab, and the Labs menu's Fight ring reaches no scene. Reuse:
EARLIER-WORK.json serves B4 with MELEE-DRILLS (tools/lane/melee_drills.py and FEEL-TARGETS-MELEE), no floor, so
check 8 has nothing to compare; these oracles read the fight through melee_drills.py's event format, so the same
record scores the browser and later Unreal.

Run: `node test/oracles/B4/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3]`. Two seeds,
1990 and 20261207, on the stepped clock (60 logic steps a real second). The oracle presses every fight control
itself on fixed logic steps, by the verb book's bindings, so two runs on one seed get the same input. --route is the
verifier's second route at check 3, applied to the scene drivers' start (harness/perturb.mjs: P the stubbed pad in
place of the driver's keys, R a reload with its mark between steps 60 and 600 of the start; untold). A whole run
takes about 40 minutes on the cloud's software renderer (each scene starts from a fresh launch; a single logic step
read with its sounds costs about 0.1 s); --only runs a part.

## What the builder owes these oracles

- Three scene drivers in `test/drivers/lab-fight/`, each exporting `start(door, { seed })`: handed the door after
  launch, at the title, it opens Labs from the title screen, then the Fight ring, then its scene, by keys alone,
  steering by what the screen shows, and returns at the scene's start with Frank in control (control() says
  movesFrank). It presses no fight control after that.
  - `one.mjs`: one unarmed man, fresh and calm (no rung reached yet), facing Frank 1.0 to 1.5 m away on open ground
    (no wall, kerb or step within 3 m), nobody else within 4 m. Once struck he fights back by the town's own temper
    rule (CS-01: no lab-only fighter).
  - `behind.mjs`: one unaware man standing with his back to Frank, 1.5 to 3 m ahead, Frank facing his back, nobody
    else within 4 m. It also exports `CHOKE = { start: [...], release: [...] }`: the presses (each {device, control,
    action}) that take the choke from behind on the keys, and those that let go, the game's own binding from
    data/verbs.json's grab row ("F; from a grab, F and a direction"): the first press F, a later one a direction
    key, each press with an optional `wait` (logic steps after the one before) at the game's own timing. The choke
    is timed from its last start press. The oracle walks Frank up behind him slowly (Z held, then W), so the camera
    must look along Frank's facing at the start, as it does behind him on foot.
  - `ladder.mjs`: the same calm man as one.mjs; it also exports `default(door, { seed })`, which climbs the ladder
    from the first rung by keys, through the game's own acts (stare, square up, threaten, shove or grab), to the
    first blow, steering by what the screen shows, and returns after the blow.
  Drivers speak only through the door, navigate by cues, never tick counts, press only mapped keys (heading 2).
- The door takes `press({device: 'mouse', control: 'MouseLeft' | 'MouseMiddle' | 'MouseRight', action})` as the
  game's own mouse buttons (the contract already allows the mouse; the head answers "only the keyboard and the pad
  are wired to the door yet"). The verb book binds strike to the left mouse (tap a jab) and the middle mouse (a heavy
  without the hold), guard to the right mouse held, the slip to Space and a direction, grab to F. If the verb book's
  rows change, run.mjs stops and the oracles are re-read against it.
- The fight's own record at `LEDGER.F.tele` (where the head already keeps it, src/fight.js): from the scene's start,
  written as the fight steps, one event an object in melee_drills.py's format, t in seconds of the game's stepped
  clock (1/60 s a logic step; any zero point, one per scene). It is the record the fight writes, never a copy made
  for the oracle (harness/monitor-paths.json, second_copy_rule). The events these oracles read, with the head's
  conventions: input (actor player; action jab, heavy, grab or choke, dodge, block), hit_start (actor, action),
  hit_contact (actor the striker, target the man struck: "player" for Frank, else the man's id as the monitor
  channel's people map keys him), miss, hitstop_start, hitstop_end, telegraph_start (the man's wind-up becoming
  readable), block (actor the striker whose blow was stopped, target the man whose guard stopped it), guard_up,
  dodge_start and dodge_end (the slip), knockdown, ko, getup_start or getup (actor the man), death. Every strike and
  grab press is an input event at its own step, even one that meets nobody (there is no combat mode, CS-01).
- Fight sounds named by source.ledgerSound with their data/sounds.json row ids (group fight): blow_whoosh,
  hit_light, hit_heavy or hit_weapon, pain_cry, attack_shout, body_fall, the name being the row id itself (as B1's
  door rows); a block and a slip each heard as a fight row. No world_music row heard in a fight scene.
- Deeds for each rung in the monitor channel's deeds map (LEDGER.G.ev, kind field), as the head's ladder writes them
  (stare, squareup, threat, shove, strike): one deed an act (1.3.4, CS-01).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the one on one from two fresh launches on one seed, the oracle's fixed fight script (a jab and a heavy, a heavy with the guard raised in its wind-up, ten seconds of guard with a slip, then a jab every second and a heavy every third, the guard held between, to 60 s): the fight record, the monitored world every 30 steps and the end state of Frank and the people identical; at least 2 of Frank's blows land (a fight, not two empty runs: a harness floor); every press accepted by the door | B4 Finish "one on one from one seed gives the same result twice"; 1.3.4's chance rule; CS-00 |
| O2 | in run 1 of O1, both seeds: the record tied to the oracle's clock (every strike press an input event of its action at one offset, within one step); every blow starts within 0.10 s of its input; every jab that reaches him (lands or is blocked) does so 0.16 to 0.27 s after it starts, every heavy 0.63 to 0.85 s, counters left out (1.3.2: 0.6 of the wind-up within 0.45 s of a block or slip); hit-stop 0.025 to 0.05 s on a landed jab, 0.06 to 0.12 s on a landed heavy; the heavy pressed with the guard raised 10 steps later still ends in contact, a miss or a block, with no guard up in its wind-up | 1.3.1; CS-02 "every action answers within 0.1 s"; CS-03; 5.2.2; verb:strike |
| O3 | in run 1 of O1, both seeds: every ordinary blow of the man's (his counters left out) that lands on Frank or is blocked was readable (his telegraph_start) 0.45 to 0.80 s before; in the ten seconds of guard at least one of his blows is blocked and Frank is never floored; the slip (Space with A held) answers within 0.10 s and lasts 0.25 to 0.35 s | 1.3.2; CS-02 (guard, slip); CS-03; verb:guard |
| O4 | behind the unaware man, both seeds, each from a fresh launch: Frank walks up slowly within 1 m; (a) a heavy from behind knocks him down within 1.5 s, never out, nobody dead; (b) the driver's CHOKE (F, then F and a direction) puts him out 6.5 to 10 s after it starts (never before 4 s); let go at once, he stays out 10 to 60 s and gets up; nobody dead | CS-13 and revision 1; CS-08; 1.3.7; verb:grab; B4 Finish "the takedown from behind work[s]" |
| O5 | the ladder driver's climb, both seeds: the deeds new after the start that are not the man's own, each counted once, name, in order of their time, stare, square up, threaten, shove or grab, and the blow | 1.3.4 (eight rungs; each rung an act); CS-01; B4 Finish "the ladder ... work[s]" |
| O6 | over O1's run 1 (its first 1,300 steps, read step by step) and O4's fist and choke runs, both seeds: every blow's whoosh first heard from 0.05 s before to 0.10 s after its start; every contact's impact within 0.034 s and a pain cry 0.05 to 0.30 s after; an attacker's shout heard at least 0.40 s (and at most 2 s) before every blow of the man's that lands or is blocked; every block heard within 0.034 s and every slip within 0.10 s as a fight row; every knockdown or knock-out heard as body_fall within 0.5 s; no music | 5.5.6; SND-19; CS-26; B4 Finish "every blow, block, slip and fall heard by mix(); no music" |

The harness's tolerances and windows, which are not criteria of the step: one logic step either side of every band
(an event is stamped at the step it happens in); the slip's "about 0.3 s" read as 0.25 to 0.35 s; a block heard
within 0.034 s and a slip within 0.10 s (5.5.6 says only "heard"; the impact's and whoosh's own windows); a fist from
behind floors him within 1.5 s of the press (the heavy's 0.85 s and a fall's start); 30 ms of real time after each read step before mix() is read (the harness's
sound sampler measures every 20 ms; B4_HEAR_WAIT_MS sets it); a shout looked for at most 2 s before the blow it
belongs to; a fall's sound looked for within 0.5 s; the approach capped at 20 s; the choke held at most 15 s.

Not checked here, and why: 5.2.2's and 5.2.8's look (fight animation, reeling by the side struck, falls) are judged
by the keyframes of the two-hourly review and the gate against the rubric, as COVERAGE-1.csv marks them ("visual
rubric"); CS-26's animation lab test is Unreal's. The two-on-one limits (at most two swing at once, 0.4 s apart),
the shares (careful and masher, the choke's 87%) and the drills are B5's (1.3.8, FIT-P18, CS-11, 6.11.4). 1.3.3's
three-men targeting and the doorway rule need two or more men, B5's two-on-one scenes. 1.3.7's and CS-05's harm
table, CS-31's zones and CS-35's thirteen lines are golden rows of the body rule (their Test lines: "S: golden rows";
"B: the simulator"), checked at C25 and in the gate by the simulator's 2,000-run tables, not by one lab fight; here
only "fists never kill alone" (no death in O4) is read. RT2-11's finishing choice is stage 2 (light in stage 1: "a
blow at a downed man lands by the ladder's harm rules, with no finishing choice"). The struggle of a choke heard 6 m
off has no data/sounds.json row yet and is left to C25. "A blocked fist does little" (1.3.2) is read only as Frank
never floored while guarding: the harm he takes is not on the monitor channel. The same end at 30, 60 and 144 frames a second is B5's
shares' standard.

## Red at the opening, and calibration (15 Dec, the opening job)

On stage-1-build's head (75deea065) with stage-1-wip/B1 (52aaf1f10) merged locally, never pushed (build
f9eaf2e668c4, the ready-made start matching its manifest), both seeds: O1 to O6 red, "no driver at
test/drivers/lab-fight/one.mjs" (and behind.mjs, ladder.mjs). With the verb book's bindings every fight press is
refused by the head's door: "only the keyboard and the pad are wired to the door yet (mouse)".

Probes heard, with scratch drivers outside the commit that start a fight on the head's street through the page (the
head's own fight, src/fight.js, set on the nearest man, its record switched on) and the head's own fight keys in place
of the verb book's (J jab, U heavy, K guard; calibration only):
- O1, seed 1990: two fresh launches gave the same record, track and end, 5 of Frank's blows landing: passes on the
  head's own keys, so O1 is red only for the missing lab, driver and mouse (a regression guard of the Finish line
  after that). Seed 20261207: the same twice, but the head's fight ended after one landed jab (threshold 2).
- O2, both seeds: the record ties to the oracle's clock at one offset (-0.033 s, every matched press within 0 s), so
  the probe hears; the head's jab reaches him 0.283 s after it starts (band 0.16 to 0.27, one step's tolerance to
  0.287), its heavy 0.700 s (0.63 to 0.85), hit-stop 0.050 s on a jab (0.025 to 0.05) and 0.100 s on a heavy (0.06
  to 0.12); every blow starts at its input (0 s; 0.10). Red on its own capability: of 45 strike presses the head's
  record has 6 (seed 1990) and 1 (seed 20261207) as inputs, since the head's fight ends and drops every later press
  (a combat mode, which CS-01 rules out); the uncancelled heavy is not judged without the tie.
- O3, seed 1990: the man's blows read 0.517 s and 0.750 s before they land (band 0.45 to 0.80), nine of them: the
  probe hears. Red on its own capability: in the ten seconds of guard no block (threshold 1), and the slip wrote no
  dodge, since the head's guard comes up only from its idle state; seed 20261207: the head's fight was over before
  the guard phase (no enemy blow).
- O4, both seeds: Frank walked up slowly to 0.892 m (threshold 1 m), so the approach is heard. Red on its own
  capability: the heavy from behind and the driver's choke wrote nothing to the record (the head has no blow or grab
  outside its fight; F with a man ahead is the cab key): no knockdown (threshold within 1.5 s), no knock-out (6.5 to
  10 s).
- O5, seed 1990: the head's ladder climbed by Q and R wrote stare, squareup, threat, shove and strike in order (five
  of five): passes on the head, so O5 is red only for the missing ladder driver and lab, a regression guard after.
  Seed 20261207: four of five (stare, squareup, threat, shove; the head's man gave way at the shove, so the scratch
  driver's blow found no fight): the read hears each rung's deed.
- O6, seed 1990 (an earlier run of the same probe, before the fresh reviewer's fixes): mix() heard the fight's sounds
  but every one as "unnamed" (15 blow starts, 9 contacts, 10 enemy blows, 3 blocks, 1 slip; all unheard by name),
  beside B1's named footsteps (step.surf_wet.gait_slow_walk) in the same read: the red is the missing names, not the
  probe. No music heard. With the reviewer's fixes the run is red earlier, at the clock tie, as O2.

Mends after the fresh reviewer, before landing: counters left out of the timing bands; the opening lighter (one jab,
one heavy) so the man still fights at step 400; the approach a slow walk to 1 m; the choke timed by the driver and
checked as F then a direction; every strike press tied; deeds counted once, in time order, not the man's own; the
choke's run read for its fall's sound; the uncancelled heavy moved from step 330 to 360 (after the head's run showed
the heavy at 240 busy to about step 325). The last change was made after the calibration runs and is not yet run.

Audit line, 21 December 2026, verifier hb-20261221-1610-verify: O6 amended on flag B-246 (the builder's, B4 slice 1).
On the choke run the oracle read the mix step by step only until the record showed the knock-out (within 0.1 s of it),
and O6 keeps only events more than 0.5 s before the end of the part read step by step, so the knock-out's fall never
lay inside what O6 judges and the run could count no blow and no fall whatever the game did: the mend promised above
("the choke's run read for its fall's sound") had not taken. The release and the first second after it are now read
step by step as well; the release keeps its step, so O4's timings are unchanged. Source lines unchanged: B4 Finish
"every ... fall heard by mix()", 5.5.6, SND-19. Seen on the builder's slice 1 build (stage-1-wip/B4 dd9c09dc8, seed
1990, run from a copy outside the repository): the choke run now counts its knock-out (falls 1) and finds it unheard
(only an unnamed sound), a fault of the game's, not the oracle's; O4's choke reads the same as the builder's own run
(out after 7.533 s, out for 20.017 s). On stage-1-build's head every oracle stays red (no drivers). Frozen again from
this commit; read-only to the builder.

Audit line, 22 December 2026, verifier hb-20261222-0943-verify, at B4 green (attempt 3, build 1feb2c5d21db; here because
build/DECISIONS.md stands 63 bytes under its cap). B-256 to B-269 accepted; B-246 ruled on 21 Dec; B-239 to B-255
accepted at attempt 2. B-256: the save stays at version 5 with the fight an optional field, as B-129, B-191 and B-209.
B-269: a blow stopped on a man's guard writes the strike (rung 5, "Lands a committed blow"; CS-05, a guarded blow lands on
the forearms); a miss writes nothing. No new door, spawn point, money holder or routine override.
The ladder driver (test/drivers/lab-fight/ladder.mjs) is frozen with its shortfall named: it looks for "it has come to
blows", words the game does not show, so it presses the strike nine times, 45 steps apart, in place of steering by the
screen as this README asks. It walks nowhere, presses only mapped keys, and O5 reads the game's own deeds, not the
driver's word; so O5's verdict stands. B4f puts the fight's controls on screen (his pick A of 22 Dec): its verifier then
makes the driver steer by them.
Owed, named and accepted: the ankle grab (CS-08) and the crawl on a broken leg (CS-31) have no clip; a choke in a fight and
a hold on Frank from behind need a second man (B5); test/builder/b4_fight_reload.mjs has one case that asks for a fight the
man, on the ground at that save, does not hold (the test's fault; the builder's to mend at the next step on the fight); with
a man choked out Frank's arm stays raised and the prompt says Let go until F is pressed (for B4f or B5).
