# B5 oracles: The fight ring

Written by the session opening B5 ahead of the build (production/lane/openings/B5, 16 December 2026; the opening
brief production/lane/openings/OPENING-BRIEF.md, verify.md's "Open a step"), mended once after its fresh reviewer,
from STAGE-1-PROMPT heading 5 B5 as it stands on stage-1-build (Builds 1.3.8 1.3.12 CS-29 CS-30 RT-11 FIT-P17 FIT-P18
CS-04 CS-09 CS-11 6.11.4 LAB-RING-FISTS LAB-RING-1V1 LAB-RING-2V1 LAB-RING-RON LAB-RING-KNIFE LAB-RING-TAKEDOWN CS-06
1.3.6; Reads CS-03, build/notes/SCOUT-fight-ring.md (not come: built from the blueprint alone), blueprint/combat/SIM,
tools/lane/melee_drills.py, the prototype's melee3.mjs and melee4.mjs; Proves lab-fight; Finish; Routes P R), the parts
by part.py, COVERAGE-1.csv's B5 rows (oracle folder test/oracles/B5/, driver folder test/drivers/lab-fight/, twins "of
S08 off the path" and the lab twins "another seed, pad for keys, Reset mid-drill"), 6.11.1, data/verbs.json's strike,
guard and grab rows, SIM/results.json and combat_sim.py, and EARLIER-WORK.json's MELEE-DRILLS and MELEE-DRIVERS
entries. Read-only to the builder from "B5 tests red" on (BUILD-METHOD 4.4). B4's oracles (test/oracles/B4/) stand
beside these: B5 reads B4's fight record (FIGHT_LOG) and adds the ring's drills.

Mark: first, scout, Fable. Checked: the ring's drills, the lab bots, two men on Frank, Ron, a knife man, wind and the
temper are capabilities the build has not made. The scout note has not come, so the blueprint alone. Reuse:
EARLIER-WORK.json serves B5 with MELEE-DRILLS (melee_drills.py's event format, which these oracles read) and
MELEE-DRIVERS (the prototype's melee3.mjs and melee4.mjs, two on one included), neither with a floor, so check 8 has
nothing to compare.

Run: `node test/oracles/B5/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O3] [--runs
N]`. Two seeds, 1990 and 20261207, on the stepped clock (60 logic steps a real second). O1 plays each drill by keys
against a careful opponent, by the stubbed pad (route P) against a wild one, and with a reload mid-drill (route R,
its window from the key run of the same drill and seed, as B1's routeWindow) against a careful one
(harness/perturb.mjs, under the driver, untold). Where the oracle plays a drill itself it starts from Reset and presses
the verb book's pad buttons on fixed logic steps. --runs lowers O3's count for a scratch run only. One browser at a
time (two at once ran out of memory here).

## What the builder owes these oracles

- The Fight ring built in the Labs menu (6.11.1): a panel marked data-door="panel" whose words carry Labs and Fight
  ring; the ring's drill list a panel naming "Fight ring" and its six drills as 6.11.4 names them, each drill's words
  shown as whole words (any case): "Fists, guard, slip and counter", "One on one", "Two on one", "Two on two, with
  Ron", "A knife", "A takedown from behind". B4's scenes may stay listed beside them. The opponent's temper offered
  as a panel naming careful and wild (6.11.4). Each drill shows, when done, a panel carrying the drill's words and one
  of the words complete, completed, done or finished, after a fight in the record (a blow of Frank's landing and a man
  down, out, yielding or running; in the takedown a man down or out). No panel or prompt shown while a drill is played
  says health, stamina, HP, meter, wind bar or lock-on (6.11.4 "No lock-on, no meters and no health bars"; the drawn
  picture itself is the review's and gate's keyframes).
- One driver a drill in `test/drivers/lab-fight/` (beside B4's one.mjs, behind.mjs and ladder.mjs): `ring-fists.mjs`,
  `ring-1v1.mjs`, `ring-2v1.mjs`, `ring-ron.mjs`, `ring-knife.mjs`, `ring-takedown.mjs`. Each exports:
  - `start(door, { seed, temper })`: from the title, Labs, the Fight ring, the drill with the opponent's temper
    `temper` ('careful' or 'wild'), by keys, returning at the drill's start with Frank in control (control() says
    movesFrank). It presses no fight control.
  - `default(door, { seed, temper })`: plays the drill whole, by keys and mouse (the verb book's), returning once the
    done panel shows.
  - `RESET = { key, pad }`: the door control names of Reset on the keyboard and on the pad, the game's own bindings
    from data (6.11.1 "one press on the pad and one key"). Reset puts Frank back at the drill's start within 6 steps.
    See OPENING.md: B1's first values (R and Y) meet the fight's own buttons in the ring.
  Drivers speak only through the door, navigate by cues, never tick counts, press only mapped keys (heading 2).
- The drills' men at the start, all within 8 m of Frank: Fists and One on one one foe; Two on one two foes; Two on two
  two foes and Ron as Frank's ally (fighters() id "ron"); A knife one foe carrying a knife row; A takedown from behind
  one unaware foe, in CS-13's scene (6.11.4: an unlit street, wet cobbles).
- The fight's record at `LEDGER.F.tele`, as B4's README owes it (melee_drills.py's format), with: every man's
  hit_start (actor his fighters() id), its hit_contact, block or miss naming the man struck in target, and
  `recovery_end` (melee_drills.py "the attacker can act again") for every action of Frank's (actor player).
- `LEDGER.fighters()`: every man of the fight now, `[{ id, frank, side, kind, capacity, weapon, wind, condition,
  state, emptied, aware }]`: frank true and side 'frank' for Frank; side 'ally' (Ron) or 'foe'; kind a fighterKinds()
  kind; weapon a weapons() id or 'fists'; wind 0 to 1; state one of CS-04's fresh, hurt, beaten, down, out, dying,
  dead, or emptied; emptied true while his hands are down under 0.18; aware false for a man who has not noticed
  Frank. A read for the harness, never drawn (RT-11 "States are shown only in the body").
- `LEDGER.labDrill()`: the drill now, `{ id, temper, hour, light, surface, wet }` (light the rule's light value 0 to 1,
  1.4.2's; surface one of CS-12's dry_flags, wet_cobbles, gravel, metal_deck).
- `LEDGER.labBot({ lab: 'LAB-FIGHT', drill, bot, temper, runs, seed, reaction, first, record })`: runs the lab bot
  (`bot` 'careful' or 'masher', 6.11.1's careful and masher bots, the two player styles CS-11 measures) against the
  drill's men with the opponent's `temper`, `runs` times from `seed`, on the game's own fight code and 1/60 s logic
  step. Each run draws its men as the drill's results.json row did (combat_sim.py run_fights): each foe's kind
  uniformly from boxer, brawler, big and wiry (the knife drill: knife), his nerve uniformly in his kind's range, the
  temper's nerve_shift added; Ron a boxer with nerve at least 0.6. It answers `{ runs, endings, steps, perRun,
  reactions: { count, mean_s, min_s, max_s, source }, foes: { yielded, fled, begged }, swings: { min_gap_s },
  kinds_drawn, temper: { name, nerve_shift, dials: { greed, mouth, law, grudge } } }`:
  - endings for a fight drill `{ won, lost, escaped, stopped, no_result }` (won and lost between the men in the ring;
    escaped Frank ran), for the takedown `{ out, ... }` (out the man put out by the choke; other endings by name);
  - steps the logic steps the runs played; perRun the first 20 runs' `{ ending, steps }`;
  - reactions every reaction the bot made, source exactly "first value 6.11.1" (0.25 s careful, 0.20 s masher, plus
    or minus 0.05 s drawn from the seed) or "combat_sim react" (combat_sim.py react(): 0.85 minus 0.55 times the
    style's defence, plus 0.15 when hurt past 0.4); the takedown takes the first values (the simulator's approach had
    none); reaction 0 is the control run;
  - foes the men who yielded, fled or begged over the runs; swings.min_gap_s the least time between two different men
    starting blows at the same man over the runs; kinds_drawn the count of men drawn by kind;
  - temper the opponent's temper as set: CS-09's dials besides nerve (0 to 1) and the shift on the drawn nerve
    (-0.5 to 0.5), careful and wild set differently.
  The same seed gives the same endings. `{ runs: 1, first: k, record: true }` plays run k of that seed alone and
  writes its events into `LEDGER.F.tele` as the fight does, its endings the same as perRun[k].
- `LEDGER.fighterKinds()`: the kinds' data rows, `[{ kind, capacity, ..., src }]`, at least boxer, brawler, big,
  knife, wiry. `LEDGER.weapons()`: the weapons' data rows, each with id (snake_case words), name, src and CS-06's
  fields `kind, force, windup_s, reach_m, wind_cost, breaks_after, hides, menace, noise, evidence` (breaks_after null
  for never); at least one knife row of kind edge, carried by the knife drill's man.
- Each drill's start draws the ring's scene with C5's grime (LEDGER.look({ surfaces: true }) lists none without grime
  or a macro row) and every lit material drawn listed in `LEDGER.wet().materials` with its 5.12.1 wet row (C6's read),
  as B6's O7 owes it.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | each of the six drills, both seeds: by keys (careful opponent), by the stubbed pad (wild) and with a reload mid-drill (careful): Labs and the Fight ring with its six drills listed; careful and wild offered; Frank in control at the start; the drill's men as it names them, within 8 m (by keys; the takedown's man unaware in an unlit street on wet cobbles); a fight in the record, then the done panel; no meter or lock-on words while played; FAULTS empty; no driver or page error | B5 Finish "the six drills whole by pad"; 6.11.4 (drills, tempers, CS-13's scene, no meters); 6.11.1 Standard and Test B; Routes P R |
| O2 | each drill, both seeds: Reset shown; Reset by pad, a fixed 10 s pad script; Reset by key, the same script: Frank at the drill's start within 0.05 m after each Reset (6 steps), the same bodies every 30 steps and the same fight record | 6.11.1 (Reset; S "the first 10 s of state compared"); lab twins "Reset mid-drill" |
| O3 | each drill, each bot, both tempers, 2,000 runs, both seeds: the decided share over both tempers within its results.json row's window (careful: 1v1 and fists 95.4%, two on one 39.6%, Ron 94.7%, knife 60.1%, the choke's out share 86.9%; masher: 1v1 and fists 13.4%; 5 points above, 10 below; the masher's two on one under 10%); the masher on Ron, the knife and the takedown logged, not judged; the endings add to 2,000; the runs step at least 5 s each on average; 200 runs twice give the same endings; the men drawn as the row's (each kind 25% within 5 points; the knife drill all knife men); three runs replayed into the record agree with perRun (ending, length within 2 steps, Frank and the men acting); reaction times from one of the two sources (the takedown the first values), 1,000 events or more, mean in its band (first values: careful 0.2 to 0.3 s, masher 0.19 to 0.3 s; the simulator's: careful 0.466 to 0.636 s, masher 0.719 to 0.889 s), none under 0.15 s; a 500-run control at reaction 0 a drill, logged; the two on one's share of all fights logged beside FIT-P18's 15 to 35% | B5 Finish; 6.11.4 Standard and Test B; CS-11 Test B; 1.3.8 Standard; 6.11.1 (lab bots); SIM/results.json and combat_sim.py |
| O4 | each drill: the careful and the wild opponent set by CS-09's dials (greed, mouth, law, grudge 0 to 1) and a nerve shift (-0.5 to 0.5), the two set differently; One on one's yield and run shares logged beside results.json's 27% and 12% (a lead) | 6.11.4 ("a careful or a wild opponent, read from temper as in the town (CS-09)"); CS-09; 1.3.8 |
| O5 | Two on one, both seeds, from Reset, one jab then 30 s of the oracle's guard: both foes swing at least twice, every blow names the man struck, and never two men's blows at one man start under 0.4 s apart. Two on two, 20 s of guard: Ron (id "ron") the one ally, at least one of his blows lands on a foe; the foes' blows at one man 0.4 s apart. The bots' runs of both drills: swings.min_gap_s 0.4 s or more | CS-03; CS-11; 1.3.8; DECIDES-CHECK (ER-FIGHT-02) |
| O6 | One on one, both seeds, from Reset, fighters() every step: a jab costs 0.12 and a heavy 0.20 (within 0.015); in the first of four tries with no blow on Frank, a second hands down returns 0.12 (within 0.02) and a second with the guard up 0.24 (within 0.03); mashing to under 0.18 empties him by the end of the blow in hand plus 2 steps, for at least 1.5 s; Frank's capacity 12, the man's his kind's; the states CS-04's words | CS-04; RT-11 |
| O7 | fighterKinds(): the five kinds with 1.3.12's capacities and a src; weapons(): every row with CS-06's fields and a src, a knife row of kind edge, menace, force and breaks as 1.3.8, RT-11 and 1.3.6 give for any row whose id carries those words, nothing of drink in ids or names; the knife drill's man carries the knife row | 1.3.12; FIT-P17; CS-06; 1.3.6; 1.3.8; RT-11 |
| O8 | One on one, both seeds, four passes each from Reset: the heavy's end E read from recovery_end; a jab 5 steps before E starts one blow from E - 1 to E + 6 steps; jabs 20, 15 and 12 steps before E start nothing; jabs 5 and 3 steps before E start one blow | CS-30 ("one action is held, never a queue, and a press 0.1 s early counts") |
| O9 | at each drill's start, both seeds: look({ surfaces: true }) counts pieces and lists none without grime or a macro row; every lit material drawn in wet().materials with a wet row in C6-O1's ranges (judged on the start's own errors) | B5 Finish; 6.11.1 "Lab grime and wet-row measure"; 5.12.5; 5.12.1 |

Where the windows come from. O3: the Finish gives 5 points, "or within 6.11.1's stated allowance where the
simulator's bot had none", and puts its examples (two on one, the masher, the choke) inside that clause. The
simulator's Frank reads a wind-up by a fixed reaction (combat_sim.py react(), a guard threshold) but has no delay on
his own acts and no aim error, which 6.11.1 names together; so every drill takes 6.11.1's 10 points below and the
Finish's 5 above, and the masher's two on one is judged as the Finish words it, under 10%. The judged share pools the
two opponent tempers (equal runs) as results.json's men are drawn across the kinds and their nerve, neither careful
nor wild; each temper's own share is logged beside it (OPENING.md asks the advisor to confirm). "Decided" is
results.json's own: won over won, lost and escaped. 6.11.1's S band for reactions is 0.2 to 0.3 s; the masher's own
first value, 0.20 s, sits on its floor, so its mean may be 0.01 under it (the oracle's mend); the simulator's values
cannot meet that band at all, so they are judged against their own formula with 0.01 s of slack (OPENING.md). The
kinds' 5 points: a share of four kinds over 2,000 to 4,000 men wanders about 1 point. O4: the yield and run shares are
a lead, since results.json counts them over all its fights, 22% of which a bystander or the police cut short, and the
ring has neither. O5's 0.4 s is CS-03's, per man struck, with one logic step of tolerance. O6's tolerances are the
harness's (a step's regain is 0.002); its regain is read only in a try with no blow on Frank in the record, since a
blow on the guard drains wind (CS-02); emptied is allowed until the end of the blow in hand, as the simulator gasps at
the man's next choice. O8's steps: 5 steps is 0.083 s, inside "0.1 s early"; 12 is 0.2 s, outside it; a held blow
starts from one step before E to 6 steps after.

Not checked here, and why: "no rule used only in a lab" (6.11.1's reverse trace) is the verifier's audit at green;
CS-29's lines and CS-30's other lines are golden rows of the town's stages (S: golden rows), none reachable in the ring
but the held press; "no two fights in a row with the same mix" (1.3.12, FIT-P17) is the town's job data (S: the job
data), a drill fixing its own scene; the masher's 1.5 degrees of aim error is the gun range's (6.11.6); 1.3.8's three
on one and bystanders have no drill in the ring; FIT-P18's 15 to 35% of all fights is logged, not judged: in the ring
nearly every fight is decided, so 39.6% of decided fights sits above it (OPENING.md); CS-04's and RT-11's "who was
winning?" and 6.11.4's H question ("did you see the blow coming?") are human checks; the fight's look is the
keyframes'. The same end at 30, 60 and 144 frames a second is the stepped clock's (A1).

## Red at the opening, and calibration (16 Dec, the opening job)

The table is in production/lane/openings/B5/OPENING.md. On stage-1-build's head with B1's last checkpoint merged
locally, never pushed, both seeds, with the ready-made start: every oracle red, "no driver at
test/drivers/lab-fight/ring-fists.mjs" (and the other five).
