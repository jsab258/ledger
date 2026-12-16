# B8 The player's gun: opened ahead of the build

Opened 16 December 2026 (10:52 to about 12:30 Swiss time) by the opening job (OPENING-BRIEF.md, STEP = B8), the work
of build/briefs/verify.md "Open a step" with its oracles written here instead of to stage-1-build. Model:
claude-opus-5-5. The advisor lands test/oracles/B8/ from this folder on stage-1-build under the build's lease, commits
"B8 tests red" and adds the audit line below to build/DECISIONS.md.

## The ready-made start

Read (the 13 art files of the prototype's page, one Artifact read) and assembled with ready_start.py: "ready-made start
matches its manifest" (exit 0).

## The mark

"first, Fable": checked and right. The player's gun is a capability the build has not made. On the head the Labs menu
lists the Gun range as not built (data/labs.json LAB-GUN built false); nothing draws, aims, fires or reloads; the door
refuses every mouse press ("only the keyboard and the pad are wired to the door yet (mouse)"), though the verb book
aims and fires with the mouse; there is no shot band rule, lab listener, shot line or steady-aim bot; data/sounds.json's
revolver_shot and shotgun_shot still name tune:sound.reach.shot rather than CS-45's band keys (GF-SHOT-BANDS, owed
data) and it holds no empty click. Reuse: EARLIER-WORK.json lists no entry serving B8, and the reuse sweep of 14 Dec
found no earlier gun, cover or crew code, so check 8 has nothing to compare.

## The oracles

Nine, in test/oracles/B8/ (README.md names each one's source line, the builder's debts and the windows):
O1 the four drills whole (by keys and with a reload mid-drill); O2 2,000 steady-aim shots a case against the
simulator's table, with the reaction times, aim error and control run 6.11.1 asks for; O3 six shots then the click, a
round reloaded, the shot line's log, both guns' shots under band-keyed rows (keys and mouse); O4 the same six and the
click by the pad; O5 CS-45's 432 golden band rows and the shot rows' band keys; O6 the heard-from-afar listeners tied
to the band rule; O7 no gun in the town; O8 C5's grime and C6's wet rows at every drill start; O9 the gun's feel rows
on the pause page with their labels.

## Calibration

Head: stage-1-build dfcb2c029. Scratch copy: that head with stage-1-wip/B1 02f2ca9de merged locally (build/DECISIONS.md
taken from the head in the scratch merge), never pushed, built with build.mjs from the ready-made start (build
43b2b6de1ab9). Scratch drivers outside the commit enter B1's Pace drill (Labs, Walking and camera, Pace) and play it.
Plants outside the commit: a steady-aim bot in plain JavaScript (CS-46's 1.0-degree sway, 6.11.1's 0.5-degree aim
error and 0.25 s plus or minus 0.05 reaction, GUNFIGHT 5.1's torso circle and arm and leg strips), CS-45's band rule,
and synthetic gun and listener records.

| Oracle | Where | Seed | Value | Threshold | Red for what |
|---|---|---|---|---|---|
| all but O7 | head, no driver | both | "no driver at test/drivers/lab-range/targets.mjs" (and the others) | drivers present | no Gun range drivers |
| O1 | head, scratch drivers | 1990 | 8 runs (keys, route R) clean, Pace completed, route R applied complete (mark inside the play: start 26 steps, play to 799); the Labs panel lists the Gun range, no panel names it with its four drills | Gun range with Targets, Moving targets, Revolver and sawn-off, Heard from afar; done panel | no Gun range drills |
| O2 | head, scratch drivers | 1990 | no LEDGER.labBot read | 2,000 shots a case in the window | no steady-aim bot |
| O2 | plant, right | 1990 | arm at 3 m 56.5% (gap -7.6), legs at 8 m 37.1% (-10.0), body at 8 m 70.3% (-6.3), sawn-off hit 100.0% (0.0), kills 51.1% (+1.6); reaction 8,000 events, mean 0.250 s, least 0.200 s | -10 to +5 points; 1,000 events, mean 0.2 to 0.3 s, none under 0.15 s | legs at the edge (see below) |
| O2 | plant, right | 20261207 | arm 54.8% (-9.3), legs 37.0% (-10.1), body 70.5% (-5.9), hit 100.0%, kills 49.1% (-0.4) | as above | legs 0.1 point outside |
| O2 | plants, faults | both | sway 2.0: arm 32.0%, legs 20.8%, body 30.9% (all out); kills 30%: 31.4% (out); a reroll on the same seed: caught in all four cases; the bot on sway 1.2 against the row's 1.0: caught | as above | each fault its own red |
| O3 | head, scratch drivers | 1990 | 13 of 15 presses refused (the mouse); pulls heard: footsteps and nothing, no shot row, no click, no LEDGER.shotLog | shot x6, click, shot, click within 6 steps; shot log | no mouse, no gun |
| O3 | synthetic | none | right: passes; a seventh shot, a reload that loads nothing, sounds 12 steps late, a line ending after a glance: each red | as above | each fault its own red |
| O4 | head, scratch drivers | 1990 | every pad press accepted; no shot, no click, no shot log | as O3 | no gun by the pad |
| O5 | head | 1990 | no LEDGER.shotBand read; shot rows naming the band keys 0 of 2 | 432 of 432; 2 of 2 | no band rule; GF-SHOT-BANDS data owed |
| O5 | plant, right / night 1.5 / wall 0.2 | none | 432 of 432 / 324 of 432 / red | 432 of 432 | the plant's faults |
| O6 | head, scratch drivers | 1990 | LEDGER.labListeners missing | every listener tied, three bands, day and night, in and out, words shown | no listeners |
| O6 | synthetic | none | right: passes; a far listener who looks, a band the rule does not give: each red | as above | each fault its own red |
| O7 | head | 1990 | shoot and reload stage 3, lab_stage 1 (passes); walked to Mickey's door; Q, R and the pad's LT and RT accepted, no firearm sound, no shot line; 4 mouse presses refused | every press accepted, nothing heard or logged | the door's mouse alone; the rest a regression guard |
| O8 | head, scratch drivers | 1990 | grime: 754 pieces, none without grime or a macro row (drawn outside the root: town 75, a group 90, reported); no LEDGER.wet() | pieces above 0, none without; every lit material with a wet row | C6's wet() read alone (as at B6) |
| O9 | head, scratch drivers | 1990 | the Pace pause page: 6 source labels, none of draw, sway, reload | each named, each its own label | no gun feel rows |

Seed 20261207, every oracle on the head with the scratch drivers and the mended files (O2 asked for 200 shots): the
same reds on the same capabilities. O1: 8 runs (keys, route R) clean, no Gun range drills; O2: no LEDGER.labBot; O3:
13 of 15 presses refused (the mouse), no shot or click row, no shot log, no shot row in the Revolver and sawn-off
drill; O4: pad presses accepted, no shot or click; O5: no LEDGER.shotBand; O6: no listeners; O7: data and keyboard and
pad halves pass, 4 mouse presses refused; O8: 754 pieces, none without grime, no wet(); O9: none of draw, sway,
reload named. About 55 minutes for the seed on one browser.

## Open points for the advisor

- Route P and the gun. harness/perturb.mjs maps MouseRight to PadRB and MouseLeft to PadX (the fight's guard and
  strike); the verb book aims with LT held and fires with RT. A range drill driven by the verb book's mouse therefore
  becomes guard and strike under route P, and O1's P runs would fail on a right build. O1 plays route R by default;
  --route P runs on request only; O4 proves the gun by the pad meanwhile. Owed before B8 is checked: a verifier's
  harness amendment (audit line) giving perturb.mjs a gun context (MouseRight to PadLT held, MouseLeft to PadRT while
  aiming), or a ruling that route P is not B8's second route.
- O2's window, a reading. The Finish gives 6.11.1's allowance "where the simulator's bot had none" and lists these
  figures in that sentence; the simulator's gun_hit draws one spread a shot ("a player's aim, simulated as a bot's
  error") with no reaction time or separate aim error, so the oracles keep 6.11.1's first values for the bot and the
  window of 10 points below and 5 above. Read the other way the window is 5 points either side. Either way the
  plant shows CS-46's 1.0-degree sway with the bot's 0.5-degree aim error landing the legs at 8 m at about 10 points
  below 47.2%, on the allowance's edge (one seed just outside), so the builder will probably retune the sway rows
  (6.11.6: "or the sway rows are retuned and logged"); the oracle reads gun.sway_steady_deg from data/tune.json at run
  time, so a retuned row is followed.
- The door's mouse is B4's to wire as well (B4's opening found the same refusal); B8's O3 and O7 stay red until it is.
- O8's wet half reads C6's LEDGER.wet(), not yet built (C6 set aside for the look job): its red is not the B8
  builder's, as at B6.
- FINISH-1 section 6's "Gun range" row reads 63, 47 and 79% (older roundings, no allowance); the step block's 64.1,
  47.2 and 76.5 bind here. A B8 green below the older figures may meet that row again at the gate.
- The reload reading. One press of R loads one round and the next pull fires it ("each press a round", the cylinder
  showing spent and live); README names it as owed behaviour.

## What is owed

- Runs: no oracle has been seen to pass on a built range: there is no range, driver, mouse or gun. O2, O3, O5 and O6's
  verdicts were calibrated on plants and synthetic records; O1, O7, O8 and O9 on the head's own pages. The full run on
  both seeds with the builder's drivers, O2 at 2,000 shots, and route R (and P once the harness carries the gun) is
  owed to the verifier taking B8 in. On the cloud's software renderer a page opened and a drill played take 3 to 4
  minutes; a full run is some 40 pages, about two and a half hours on one browser.
- The reviewer's fixes (applied after the head runs of seed 1990): the reload wait raised to 3 s, the answer window 6
  steps, shots counted inside the pulls' windows, multi-segment shot lines allowed, the sawn-off's shot row checked in
  the Revolver and sawn-off drill, O5's rows narrowed to shot rows, a near listener behind a wall beyond 30 m allowed
  to stay in or look, O9's labels row by row, route P off by default. The head runs on seed 1990 came before them; the
  seed 20261207 run used the mended files and gave the same reds.

## Audit line for build/DECISIONS.md

B8 opened ahead of the build (opening job, 16 Dec 2026, claude-opus-5-5): nine oracles in test/oracles/B8/ from the B8
block, 6.11.6, 6.11.1, CS-23, CS-31, CS-45, CS-46, RT-10, 1.3.10, GUNFIGHT-RULES-2026-12.md 4 and 5, data/verbs.json
shoot and reload and SIM/results.json guns; calibrated on stage-1-build dfcb2c029 with stage-1-wip/B1 merged locally,
through scratch drivers in the Pace drill, and on plants of the steady-aim bot and CS-45's band rule; red for the
missing Gun range and its drivers, the door's missing mouse, the missing gun, shot rows, band rule, listeners, bot
and feel rows, and C6's wet() read; O7's data half and its keyboard and pad half pass on the head as regression
guards; O2's 10-point allowance is a reading of the Finish, open to the advisor; route P is off by default until the
harness maps the mouse to the gun's pad presses; mended once after a fresh reviewer; full runs owed at landing.
