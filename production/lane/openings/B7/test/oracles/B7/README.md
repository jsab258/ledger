# B7 oracles: The stealth yard

Written by a verifier session opening B7 ahead of the build (16 December 2026, production/lane/openings/B7 on
lane-2026-11; the advisor lands it on stage-1-build under the build's lease), from STAGE-1-PROMPT heading 5 B7 as it
stands on stage-1-build (Builds 1.1.5 1.1.6 CS-28 1.4.1 1.6.11 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL verb:crouch
verb:hide verb:follow; Reads 6.11.5 CS-12 G12 1.4.2 1.4.3, data/verbs.json, src/game/foot.js "extend it, never a second
system", B6's perception sources; Proves lab-stealth: the glance, the foot tail; Finish; Routes P R), the parts by
part.py (1.1.5, 1.1.6, CS-28, 1.4.1, 1.6.11, 6.11.5, CS-12, G12 with its follow-up of item 10d, with CS-13, G14, 2.2.3
and 6.11.1 one hop out), COVERAGE-1.csv's B7 rows (driver folder test/drivers/lab-stealth/; lab twins "another seed,
pad for keys, Reset mid-drill"; the verb rows "twins of S05 off the path"), data/verbs.json (crouch, hide, follow),
data/tune.json (tail.*, foot.glance_real_seconds), FINISH-1 section 3 ("Every lab") and EARLIER-WORK.json (GAME-FOOT).
Read-only to the builder from "B7 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the build has not made this capability. On the head (stage-1-build with stage-1-wip/B1
merged) the Labs menu shows the Stealth yard as not built; there is no watcher's glance drill, no foot tail drill, no
tail or watcher log, no catch rung read and no foot-tail lab bot. Crouching already moves Frank at 1.156 m/s by key C
and pad B (the prototype's foot code), so O6's speed half is a regression guard on the head; its other halves are red.

Reuse: EARLIER-WORK.json serves B7 with GAME-FOOT (src/game/foot.js: hiding without a stealth mode, slow walking,
tails with a look-back rhythm and a doubt before made, running a man down), no floor, so check 8 has nothing to
compare. The block's Reads binds it: foot.js is extended, never a second system (the verifier's audit at green).

Run: `node test/oracles/B7/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs N]`.
Two seeds, 1990 and 20261207, on the stepped clock (60 logic steps a real second). The runs by keys (O1, O3, O5, O7,
O9) always play with no route; while the drill plays they read the drill's log every 6 logic steps and the picture
every 60, and every 6 for 1.5 s after the log shows a new look-back, glance or heard step. O1 adds both drills by the
stubbed pad (route P) and with a reload mid-drill (route R) on every seed; route R's mark and replay come from the same
drill's run by keys on that seed (B1's routeWindow, as amended for B1's flag B-183), and a play too short for a reload
is played by route P, the record saying so. --route P, R or pick limits those added runs to the verifier's second
route at check 3 (pick chooses P or R by seed parity, as B1's and B6's run.mjs do). O6 plays its own walk and crouch
by keys and by the pad (route P) on every seed. O5 and O8 read B6's lab bot, and O9 B6's scene judge, through
test/oracles/B6/b6lib.mjs as it stands, so an amendment of B6's windows carries here. --runs lowers the bot counts for
a scratch run only; a deciding run uses 100 (the tail) and 2,000 (B6's scenes) and fails at any other count.

Cost, measured at the opening on this machine: three tail bots of 100 runs (plain rule code) and the catch-rung grid
take about two minutes a seed; O6 about a minute a run. screen() reads the drawn frame and takes about a second, so a
drill by keys costs about a real second for each second played plus a few seconds for each logged turn. O8 is B6-O2's
whole cost (B6's README: under a minute a seed for plain rule code, 40 to 90 minutes if the bot steps the whole town).

## What the builder owes these oracles

- The Stealth yard's drill list (6.11.5) a panel marked data-door="panel" naming "Stealth yard" and its four drills,
  "Light and dark", "Noisy floors", "A watcher's glance" and "Foot tail" (the words light and dark, noisy floors,
  watcher's glance and foot tail, any case); the Labs menu a panel whose words carry Labs and Stealth yard. Each of
  B7's drills shows, when done, a panel naming the drill ("watcher's glance", "foot tail") and one of the words
  complete, completed, done or finished.
- One driver a drill in `test/drivers/lab-stealth/`: `glance.mjs` (A watcher's glance, LAB-STEALTH-GLANCE) and
  `foottail.mjs` (Foot tail, LAB-STEALTH-FOOTTAIL), each exporting `start(door, { seed })` (from the title, Labs, the
  Stealth yard and its drill, by keys, returning at the drill's start with Frank in control), `default(door, { seed })`
  (plays the drill whole by keys, returning once the done panel shows) and `RESET = { key, pad }`, as B1's and B6's
  drivers do. Drivers speak only through the door, navigate by cues, press only mapped keys.
- The glance drill (6.11.5 "repeat CS-12's simulator scenes: an approach from 12 m behind an unaware man"): one
  watcher, approached from behind, drawn in the picture for half the drill or more, and played long enough for one of
  his glances or more. A glance, a turn to a sound and the head turn before he knows Frank are each drawn as his head
  turning to look back at Frank, the man behind him: the harness's screen() sees his head face the camera behind Frank
  (facesCamera, within 60 degrees) from 0.25 s before its logged start to 0.6 s after. A glance that only looks aside
  is no glance here: CS-12's glance is the moment he can see Frank behind him.
- `LEDGER.watchers()` in the glance drill: `{ now_s, watchers: [{ glances: [{ start_s, end_s }], heard: [{ t_s,
  turned_s }], knew: [{ t_s, head_turn_s }] }] }`, seconds on the drill's own clock (now_s is that clock now): each
  glance's start and end; each footstep he heard (t_s), with turned_s, when he turned to it, only on a step that turned
  him (one heard while he is already turning carries none); each time he came to know Frank (1.4.1's identification)
  and when his head turned before it. The watcher looked at is the first in the list. A record may be added when its
  moment starts or when it ends; the oracle reads the log every 0.1 s.
- The foot tail drill: one target walking his routine with corners and a stop, Frank following, the target drawn in
  the picture for half the drill or more, played long enough for one look-back or more. A look-back is drawn as his
  head (and shoulders) turning to face Frank behind him (facesCamera, as above), and is in the log. Frank is found in
  the picture as the person drawn most often at one place on it (the camera follows him) and left out.
- `LEDGER.tail()` in the foot tail: `{ now_s, events: [...] }`, the target's log on the drill's own clock, events as
  below.
- The event record (the tail's log and each lab-bot run): `{ t, kind, ... }`, t in seconds; kind one of
  - `lookback`, with `cause` 'routine' (the 20 to 40 s rhythm), 'corner' or 'stop' (1.1.6 "and at every corner and
    stop"; then `place` names the corner or stop), and `doubt` (true while he is in doubt);
  - `sighting` (his look caught Frank at a rung), with `rung` (1 shape, 2 mark, 3 face, 4 recognised), `metres`,
    `place` (doorway, unlit_street, lamp or day: the light Frank stood in), `crouch`, `moving`, `backTurned`, `crowd`,
    `fresh` (G12 10d (1): after a corner, a junction, a stop, a place, or 2 game minutes out of sight) and `leg`;
  - `doubt` with `leg` and `shown` (how it showed: 'speed', 'route', 'shop' or 'watch'); the first in a leg is the
    doubt itself, any later one in the same leg a further showing;
  - `made` with `leg` (and `by: 'face_known'` only for a face he knows: never in the lab);
  - `lost_sight`; `regained` with `routine_place` true when Frank picked him up at the next place on his routine;
  - `leg_end` with `leg` (he reached the next place on his routine).
- `LEDGER.labBot({ lab: 'LAB-STEALTH', scene: 'foot_tail', bot, runs, seed })` for bot 'careful' (a careful player:
  keeps back, never closer than he must), 'close' (follows at 6 to 12 m in the open, inside mark range, so the ladder
  runs) and 'lagging' (drops back out of sight at corners and walks to the target's next routine place): runs the foot
  tail on the game's own rule code and 1/60 s step and answers `{ runs, endings: { kept, lost, doubted, made }, steps,
  runs_log: [{ seconds, ending, events }] }`, ending one of those four. The same seed gives the same answer.
- B6's `LEDGER.labBot` scenes' answers also carry `glances: { count, every_min_s, every_max_s, len_min_s, len_max_s }`
  (start to start and length over all runs) and `step_turns: { count, min_s, max_s }` (from a heard footstep to his
  turn, on the steps that turned him).
- `LEDGER.catchRung({ metres, place, crouch, moving, backTurned, crowd, cover })`: the one map's answer (G12) for a
  watcher looking at Frank: `{ rung, glance_s }`, rung 0 nothing to 4 recognised, glance_s how long the glance takes
  (judged only where he is caught).
  place is the light Frank stands in (doorway, unlit_street, lamp, day); cover true behind a van, stall or corner. It
  must agree with B6's `LEDGER.sightReach`: caught at all (rung above 0) exactly within sightReach({ light, crouch,
  moving }) for that light (the doorway's moving figure at the unlit street's 0.25).
- Crouch (verb:crouch, keys C, pad B; verbs.json "on foot") works in the walking lab's Pace drill as everywhere on
  foot; a crouched footstep is heard named `step.<surface>.<gait>` (B1's names) at half the walking step's reach.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | both of B7's drills, both seeds, by keys, by the stubbed pad (every press a pad press) and with a reload mid-drill: Labs and the Stealth yard with its four drills shown; Frank in control at the start; the done panel seen after the start; FAULTS empty; no driver or page error | B7 Finish "both drills whole by pad"; 6.11.5 (four drills); 6.11.1 Standard and Test B; Routes P R; FINISH-1 section 3 |
| O2 | the careful bot's 100 foot-tail runs a seed: every routine look-back 20 to 40 s after the one before (10 to 20 s while in doubt; 10 to 40 s over a gap in which a doubt began or ended), within one logic step; every run with a routine gap and 200 or more over the 100; the undoubted gaps spread (one in ten or more under 25 s and over 35 s); every other look-back at a named corner or stop; the steps reported cover the seconds played; 20 runs twice on one seed the same; the close bot's runs (O4's, the ones the ladder doubts) showing routine gaps in doubt, each 10 to 20 s, and its undoubted ones 20 to 40 s | B7 Finish; 6.11.5 S ("in 100 foot-tail runs the target looks back at gaps between 20 and 40 s") and its first values from the verb book's follow row; 1.1.6 ("about once every 20 to 40 s on foot and at every corner and stop"); G12 10d (2) (10 to 20 s in doubt); tune.json tail.look_back_min_s, tail.look_back_max_s |
| O3 | the foot tail by keys, both seeds: one look-back or more logged, each routine gap in O2's windows; the target drawn in half the samples or more, Frank left out; every logged look-back while he is drawn (one or more) seen as his head facing the camera from 0.25 s before its start to 0.6 s after; drawn turns with no logged look-back reported, not judged | B7 Finish; 1.4.1 ("The world shows who has noticed him in bodies: a head turns"); 1.1.6; 6.11.5 ("alertness reads in heads, posture and voice") |
| O4 | each tail bot's 100 runs a seed (careful, close, lagging): endings only kept, lost, doubted or made, no fail of any kind; leg by leg, the first doubt at the second fresh sighting at mark rung or better, within 1 s, and shown, and none missing; made at the third, within 1 s, after that leg's doubt, and none missing; every sighting's rung the map's own catchRung at its inputs; the close bot doubted and made at least once; the lagging bot losing him and picking him up at the next routine place at least once | 1.1.6 How it works, Standard and S ("made at the addendum's rule and never fails on a hidden distance"; "losing sight is not failing"); G12 10d (1), (2), (5); tune.json tail.hidden_distance_fail, tail.losing_sight_is_not_failing; verb:follow "doubt shows first"; G12 one map |
| O5 | the glance drill by keys, both seeds: one glance or more; between glances 6 to 20 s, start to start or end to start; each 1 to 2 s long; each turn 0.8 s after the heard footstep that turned him; each time he knew Frank his head turned at least 0.8 s before; the watcher drawn in half the samples or more; every logged glance, turn and head turn while he is drawn (one or more) seen as his head facing the camera from 0.25 s before to 0.6 s after; drawn turns with none logged reported. B6's lab bot, 2,000 runs a scene: glances 6 to 20 s start to start (or 7 to 22, the end-to-start reading) and 1 to 2 s long, turns 0.8 s after a step | 6.11.5 ("A calm man's routine glance comes every 6 to 20 s for 1 to 2 s, and he turns 0.8 s after a footstep inside his hearing"); LAB-STEALTH-GLANCE; 1.4.1 ER-EYES-03 (0.8 s of warning); CS-12 revision 1 |
| O6 | the oracle's own walk at Pace's start, both seeds, by keys and by the pad: walking 1.6 m/s and crouched 1.2 m/s (each within 0.05); the loudest crouched footstep 6.0 dB under the loudest walking one on the same surface (within 1 dB). catchRung: still in a doorway at most a shape beyond 8 m; moving through a doorway caught as on the unlit street; crouched in the dark beyond 4 m never caught more than upright and, where upright is caught there, less somewhere; under a lamp within 4 m crouch changes nothing; back turned never a face; behind cover nothing; a glance 0.35 s alone and 0.7 s in a crowd; caught at all exactly within the map's sightReach | 1.1.5 How it works and Standard; verb:crouch (C, B; "footsteps halved"); verb:hide ("as walk and crouch"); CS-28 ("a hiding place like a doorway"; COVERAGE-1.csv "behind a car or in a doorway"); SND-07 and 1.4.3 ER-SND-01 (1 dB); tune.json foot.glance_real_seconds; G12 |
| O7 | both of B7's drills by keys, both seeds: no panel or prompt while the drill plays (the pause page and the done panel aside) carries a meter or "hidden": the words hidden, detected, detection, visibility, awareness, suspicion, an alert, noise or stealth meter, bar or level, or a percentage (words only: a meter drawn as a picture is the keyframe review's) | 1.1.5 ("nothing on screen says 'hidden'"); CS-12 ("No meters"; Test S "no meter on screen"); 6.11.5 ("No meters") |
| O8 | B6-O2 as B6's b6lib.mjs judges it, both seeds: the careful bot's five scenes within B6's window of CS-12's figures, with B6's reaches tie, reaction times and control runs | B7 Finish "B6's shares still hold"; 6.11.5 Test B |
| O9 | at each of B7's drill starts, both seeds: look({ surfaces: true }) counts pieces and lists none without grime or a macro row; every lit material drawn is in wet().materials with a row in C6-O1's ranges (B6-O7's judgeScene as it stands) | B7 Finish "its lab's materials and props carry C5's grime (5.12.5) and C6's wet rows, checked over every drill start's drawn scene"; 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1 |

Where the windows come from. O2's 20 and 40 s are 1.1.6's, 6.11.5's and tune.json's; 10 to 20 in doubt is G12 10d
(2); one logic step is the log's own grain. No source says whether a corner or stop look-back restarts the 20 to 40 s
rhythm, so a routine gap after one passes by either reading (from the last look-back, or from the last routine one)
and counts in the spread by the reading that keeps it in its window; a gap over which a doubt began or ended passes at 10 to 40 s. No source says
whether 6.11.5's "every 6 to 20 s" runs from start to start (CS-12's simulator) or from end to start, so both pass.
The verifier's judgement, not a source's: O2's spread (one in ten under 25 and over 35 s; a uniform draw gives a
quarter each), one gap a run and 200 over the 100 runs, the close bot showing gaps wholly in doubt, O4's 1 s for a doubt
or made to show, O3's and O5's 0.25 s before and 0.6 s after between log and picture (the picture read every 0.1 s
then, a drawn head turning over a few frames), and half the samples drawn. O5's 1 to 2 and 0.8 s are 6.11.5's; its
0.8 s of warning is 1.4.1's. O6's 1.2 and 1.6 m/s are 1.1.5's, its 0.05 m/s a measuring margin over 3 s of held keys;
its 6.0 dB is half the reach with level following reach as amplitude (B6-O5's reading of SND-07), its 1 dB SND-07 Test
A's; 0.35 and 0.7 s are 1.1.5's and tune.json foot.glance_real_seconds.

Not checked here, and why: the Ledger line a tail and a casing end in (1.1.6 "within a game minute naming what was
learned", 1.6.11 "a cased place's hours appear in the Ledger and match the routines") needs the Ledger, which C4
builds; it is checked there and by S05's twins. The car tail (1.2.6) is C7b's by COVERAGE-1.csv. Across days (G12 10d
(3), four game days) and the shadowing deed (1.1.6's system pass) are stage 2 or town rules no lab drill reaches.
Hiding in a car boot or a vehicle's load space and a car search (CS-28, 1.1.5's follow-up) are stage 2 (1.1.5
follow-up "Stage 2"). "Crouching where nobody crouches is itself odd to anyone who sees it" (1.1.5) is read by the
town's watchers (C13, S05's twins). The H lines (1.1.5 "where would you stand to not be seen?", 1.1.6 "did losing him
feel fair?", 1.4.1's three questions eight times in ten) are his notes after B9. "A note survives a reload" (FINISH-1
"Every lab") is the Labs menu's one notes box, B1-O5's. "Whole means every branch" (heading 4): each drill is played by
its driver on keys, pad and a reload; the tail's branches (kept, doubted, made, lost and picked up) are played by the
three bots in O4, not by the drill's driver. That a corner or stop look-back comes at every corner and stop is not
checked: no log lists the corners passed. Reset mid-drill is a hidden twin, the gate's (O1 runs a reload, route R,
instead). "No rule used only in a lab" (6.11.1's reverse trace) and "extend foot.js, never a second system" are the
verifier's audit at green; O4's and O6's ties to the one map are their measurable part.

## Red at the opening, and calibration

See production/lane/openings/B7/OPENING.md for the table and the measured values.
