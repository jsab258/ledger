# B8b Armed men and cover: opened ahead of the build

Opened 16 December 2026 (about 10:50 to 11:20 Swiss time) by the opening job (OPENING-BRIEF.md, STEP = B8b; his pick
A of 16 Dec 10:49: the remaining B steps opened in parallel), the work of build/briefs/verify.md "Open a step" with its
oracles written here instead of to stage-1-build. Model: claude-opus-5-5. B8 (the player's gun) was opened at the same
time in another session: B8b's oracles are written from B8b's own block and are red for everything B8 has not built
yet. The advisor lands test/oracles/B8b/ from this folder on stage-1-build under the build's lease, commits "B8b tests
red" and adds the audit line below to build/DECISIONS.md.

## The ready-made start

Read (the 13 art files of the prototype's page, one Artifact read) and assembled with ready_start.py: "ready-made start
matches its manifest" (exit 0).

## The mark

"first, Fable": checked and right. Armed men who choose by will with the gun terms, cover read by material, pinning by
fear and giving up at gunpoint are a capability the build has not made. On the head the Labs menu (B1, not yet green)
lists the Gun range as not built; no source file reads data/cover.json's rows (only the data bundle,
src/game/spine_files.js, names the file); cover.json has no prop_kinds; data/sounds.json has none of the 13 cover rows;
tune gun.aim_time_s is null. Reuse: EARLIER-WORK.json names B8b only in its sweep list; no entry serves it, so check 8
has no floor.

The block read is stage-1-build's (amended 16 Dec 01:13 with the props, prop_kinds, sounds and grime clauses);
lane-2026-11's copy of STAGE-1-PROMPT.md still has the shorter Finish line.

## The oracles

Ten, in test/oracles/B8b/ (README.md names each one's source line, the builder's debts and the measured values):
O1 the three drills whole by keys, pad and a reload; O2 CS-37 at 90 degrees, 15 cases, 2,000 shots a share; O3 the
angle rule, birdshot and the gap under the car; O4 the shot log lines and no class figure in code; O5 every prop a
cover kind (data only); O6 the 13 cover sounds; O7 CS-36 (cover before the second shot, never shown while pointed at,
200 fights: raise, bands, tells, nobody shooting from the open); O8 CS-39 (pinned 4.8 s, up within 1.5 s, the
flinch, the warning shot); O9 CS-42 (200 hold-ups under 1 in 10 fired, the threat table, downed men, loose guns); O10
C5's grime and C6's wet rows at every drill start.

## Calibration

Head: stage-1-build dfcb2c02. Scratch copy: that head with stage-1-wip/B1 merged locally, never pushed (build
43b2b6de1ab9), the ready-made start. Every run is red; the bot counts can only be seen on synthetic answers until a
lab exists, so the judges were also run outside the commit on an honest rule drawn from cover.json with a seeded
source, and on planted faults.

| Oracle | Seed | Value | Threshold | Red for what |
|---|---|---|---|---|
| O1, O2, O3, O7 to O10 | both | no driver | drivers at test/drivers/lab-range/cover.mjs, armed.mjs, holdup.mjs | no range drills, no lab bot |
| O4 | both | no src file but the data bundle names cover.json; none reads revolver_through; no class figure on a through line | a rule reading the rows | the cover rule missing |
| O5 | none | no prop_kinds; 1,596 of 1,596 map props without a class; no B8b decision line | every prop a class or no cover | prop_kinds missing |
| O6 | 1990 | 0 of 13 rows in sounds.json; 0 of 13 names heard | 13 rows, 13 heard | the cover sounds missing |
| O7 | both | tune gun.aim_time_s null | a number above 0 | the aim-settle time owed |
| O2 honest | 1990 / 20261207 | plate 0.302 / 0.316; car door 0.749 / 0.7485; sheet 0.9545 / 0.955; windscreen 0.81 / 0.8015; heavy timber 0.4885 / 0.4925; packed 45 cm 0.5175 / 0.498; zero cases 0 of 2,000 | within 0.05 of 0.3, 0.75, 0.95, 0.8, 0.5, 0.5 | passes |
| O2 noise | 2,000 seeds | at 200 shots, 8 to 17% of honest seeds outside 5 points for p 0.3 to 0.8; at 2,000 shots, 0 of 2,000, widest gap 0.040 | 5 points | why every share runs at 2,000 |
| O2 planted | both | car door at 0.68; masonry leaking 1 in 200 | as above | both caught |
| O3 honest | 1990 / 20261207 | car door at 20 degrees 0.392 / 0.3875 | within 0.05 of 0.375 and of half the measured 90-degree rate | passes; a hit on the body under the car caught |
| O7 honest | both | 10 of 10 in cover first; 0 of 10 shown while pointed at; 200 fights clean | 9 of 10; 0; all | passes but for the null aim row; a late cover, a peek and an early raise caught |
| O8 honest | 1990 / 20261207 | down 5 s after the last miss; fires 0.9 s after the target shows; flinch 1.5 for 59 steps; warning 0.814 against 0.6125 and 0.8005 against 0.5985 | 4.8 s; 1.5 s; 1.5 for 1 s; more often | passes; a man up 3 s after being pinned caught |
| O9 honest | 1990 / 20261207 | fired 7 and 12 of 200; lone folds 0.675 / 0.674; two 0.1305 / 0.1175 | under 20; within 0.05 of 0.673 and 0.123 | passes; a lone fold of 0.6 caught on both seeds; a firing rate of 12% caught on one seed of two |

## What is owed

- Runs: every oracle but O5 needs the range and its drivers; none has been seen to pass on a game. The full run on both
  seeds with real drivers and the lab bot is owed to the verifier taking B8b in (about 25 minutes if the bot steps only
  the lab's rule code). O1's added routes were run red on both seeds (P and R, every drill).
- The lab bot's interface (LEDGER.labBot with lab 'LAB-RANGE') is named here from B8b's block alone. B8's opening, made
  at the same time, may name its own bot calls and shot record for the range: the advisor reconciles the two on
  landing (same entry, scene names that do not clash; B8b's scenes are cover, armed_lone, armed_keepdown,
  armed_fights, downed, loose_gun, loose_gun_frank, pinned, pinned_quiet, flinch, warning, holdup, threat), and the
  drivers' file names (cover.mjs, armed.mjs, holdup.mjs) were chosen not to clash with B8's.
- The hold-up's "under 1 in 10" is judged at the Test's own 200 runs: a true firing rate near 10 to 12% passes on some
  seeds. Kept as the Test sets it.
- tune gun.aim_time_s must be a design value small enough for CS-39's 1.5 s (README).

## The fresh reviewer

A fresh subagent read the oracles against the step block and the sources and made 15 findings (2 must-fix); it found
every figure in the code right. Fixed once: O4's figure scan limited to lines about shots getting through (a sign's
roughness tagged board failed it) and the read required from a file other than the data bundle; a line with no cover
(class none, the gap under the car) may have no layers; no thickness asked of a car's zone, and the zone checked; every
bot call from the drill's Reset state, every cover shot at a whole target; the leg words widened to CS-31's leg zone and
feet; the warning shot moved to the hold-up drill; a downed man must fire at least once at press, each ground shot a
snap shot; missing fields no longer pass (shown, pointed, fear_adds, raise_s on every shot); the bands, fear and flinch
read from their tune rows; the aim time's upper bound stated; the threat's menace named as Frank's; the 20 degree check
against both readings; the figure pattern built without its leading nought; a stopped shot's harm null and a 5 degree
shot glanced; Frank's lab bot taking a dropped gun added. Kept: none.

## The audit line for build/DECISIONS.md

B8b tests red (opened ahead by the opening job, 16 Dec 2026, claude-opus-5-5): ten oracles from B8b's block (CS-36,
CS-37, CS-39, CS-42 and their follow-ups, the props and sounds clauses, the grime and wet rows), red on dfcb2c02 with
stage-1-wip/B1 merged for the missing range drivers, cover rule, prop_kinds, 13 cover sound rows and aim time; every
share run at 2,000 (CS-37's 200 and the warning shot's 200 raised, measured noise 8 to 17% at 200 against 0 at
2,000); judges calibrated on synthetic honest and planted answers; the lab bot's interface to reconcile with B8's on
landing.
