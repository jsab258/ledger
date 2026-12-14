# Quay Run: changelog

## Round three, {{DATE}}

Round two made the car measurable and met all 28 targets of the "ordinary" set (telemetry digest 165dc939). Since then the direction changed: LEDGER is not a driving sim. Its cars should feel fun and easy first, the way open-world games that are not sims do it: more grip, quicker turn-in, shorter braking, forgiving slides. The 1990 character comes second, carried by the engine sound, the body sway, the look, and an ordinary hatch being slow next to a fast car. This round retunes the default car to a new "game" target set and finishes the camera, the sound and the sense of speed (part A), then adds the full driving prototype: on foot, traffic that reacts, damage stages and a police chase (part B).

Round two's test ground, drives D1 to D8, exports, tuning panel, controller support and determinism are kept. What carries over to the real game is still the behaviour the scripted drives measure, never these physics settings.

### Part A: what changed

- `FIRST_TARGETS` in src/targets.js has a third set, "game", and it is the default. "ordinary" and "fast" stay as reference sets. The results screen checks against the chosen set and shows the ordinary set beside it. The numbers are provisional and sit in one block, easy to swap whole.
- The default car is retuned until every number lands inside the game set: about a third more power (0 to 60 in about 11 s), sideways tyre grip up from 0.92 to 0.98 and lengthways from 0.96 to 1.43, wet grip up from 0.63 to 0.72 of dry, yaw inertia down from 1250 to 720 kg m2, the centre of mass down from 0.52 to 0.44 m, softer springs and anti-roll bars so the body still leans and dives, more steering lock (38.5 degrees), quicker steering, anti-lock on the brakes, and a handbrake that lets the rear tyres go in both directions.
- Automatic gearbox and the mild driver aids are the defaults, remembered unless the player changes them (G and K still switch). Mild aids are now three things: gentle traction control, anti-lock brakes (new), and a stability nudge that waits 1.5 s after the handbrake so a handbrake turn can finish.
- The scripted drives measure the car a player gets, so they now run with the mild aids. A switch on the Drives screen reruns them on the bare car; those numbers are in the tables below.
- Tyre model: a wheel that is locked while the road slides under it now grips the same in every direction (it is a block of rubber, not a rolling tyre). A new setting, handbrake drag, sets how much lengthways grip the rear tyres keep while the handbrake is held.
- Two faults found and fixed while tuning the handbrake turn. First, the car's own measure of how far it is sliding read zero when it slid exactly broadside, so the anti-lock took a sideways slide for straight-line braking and let the brakes off for a tenth of a second. Second, lengthways tyre slip was measured against speed along the wheel only; as a sliding car swung through broadside that measure froze and the tyres pushed the wrong way for a moment. It is now measured against the speed of the road under the tyre in any direction. For a rolling tyre the two are the same.
- Chase camera: it keeps out of walls, other cars and lamp posts with a margin, pulling in fast and easing back out; where its own lag would carry it through a corner of a building it follows less late instead. Look-behind on a button (B, or LB). Free look on the right stick, swinging back behind the car about 1.5 s after the stick is let go. The point it looks at follows the body's height only slowly and partly, so kerbs and bumps do not shake the view. It lags a turn slightly and looks a little into the corner. Field of view widens with speed to the game numbers. A light shake starts above 50 mph, and an impact gives a short jolt sized by the impact; one setting turns all shake off. D8 measures distance, height, lag and field of view as before.
- Sound, all made in the page, no outside files: the engine in three layers crossfaded by revs and load (idle, on throttle, off throttle with an overrun burble) from one firing-pulse train, about 28 Hz at idle up to about 210 Hz at the change-up point for a four-cylinder, with a short dip at each automatic gear change; tyre squeal that starts at 80 percent of the grip limit and rises with slip; road noise rising with speed with a wet hiss; wind; impact sounds in four sizes by impact speed (tap, thump, crunch, crunch with glass); separate volume settings for engine, tyres and world.
- Sense of speed without changing real speed: the wider view and the shake, wind and road noise, the camera's lag, and a little motion blur at the edges of the view that can be switched off. No speed lines or other arcade effects.
- Automatic gearbox: with the foot hard down a long way under the power it now goes down two gears at once instead of one at a time. Found on Hill Road (a 1 in 5 climb), where a car asked for power at 20 mph in third lost speed for over a second while it hunted. The published drives never reach that case, so their numbers and the digest are unchanged by it.
- "Save this page to play with a controller" on the menu saves the whole page as one file. Opened in Chrome or Edge, the saved copy sees a controller, which the Claude view does not allow. The Controls screen says which of the four cases applies: blocked in this view, waiting for a button press, in use, or connected in a layout that is not standard.

### Game targets the default car meets: {{MET_N}} of {{ALL_N}}

Automatic gearbox, mild driver aids, default settings. The last column is the bare car, with the aids off.

| Key | Measured | Result | Game target | Ordinary set, for reference | Aids off |
| --- | --- | --- | --- | --- | --- |
{{MET_ROWS}}

Pitch and roll keep their signs in the files (nose up positive, right side down positive); targets are checked by size.

### Game targets it does not meet: {{MISS_N}}

{{MISS}}

{{REF_LINE}}

{{NOAIDS}}

{{EDGES}}

{{CHARACTER}}

### What fought, and how it was chosen

1. Braking distance against the handbrake turn's stop. The game set wants 8 to 11 m from 30 mph, which caps straight-line braking at about 1.1 g, and it wants the handbrake turn to settle within 1.6 s, which needs about 1.2 g while the car slides. Chosen: the anti-lock holds each tyre at about three quarters of its grip (about 1.03 g on a dry road, and it leaves room to steer under full braking), while a locked, sliding tyre uses all of its grip. Side effects: a car thrown sideways with its wheels locked stops a little sooner than one braked in a straight line, and with the aids off the dry stops are about a tenth shorter.
2. Highest steady lateral grip against the same stop. Cornering grip may not pass 0.92 g, so sideways tyre grip stays at 0.98, yet the car has to slide to a stop sideways at about 1.2 g. Chosen: the locked-wheel rule. A rolling tyre grips 0.98 sideways; a locked one grips with its lengthways figure (1.43, less what the curve shape takes off once sliding) in whichever direction it slides.
3. Handbrake yaw against handbrake settle. A car that stops sooner has less time to come round, and in a turn the outer rear wheel carries the load, so its drag while locked holds the nose back. Chosen: the handbrake drag setting at 0.7 (the rear tyres keep 70 percent of their lengthways grip while the lever is held, and 29 percent sideways), and a low yaw inertia.
4. Visible lean and dive against staying on four wheels. With game levels of grip and the old centre of mass at 0.52 m, the sliding car went up on its two outer wheels and took about a tenth of a second longer to settle. Chosen: centre of mass down to 0.44 m with softer springs, which keep the lean and the dive inside their ranges.
5. Wet braking ratio against wet grip. The ratio of wet to dry braking distance wants 1.3 to 1.6. Because the anti-lock holds the same share of grip wet and dry, the ratio is simply one over the wet grip factor, so that factor is 0.72 and cannot rise much further without leaving the range.

### Measured, no target (nothing tuned toward these)

| Key | Measured | Result | Game target | Ordinary set, for reference | Aids off |
| --- | --- | --- | --- | --- | --- |
{{FREE_ROWS}}

{{SLALOM}}

{{ENTRY}}

## Part B: the full driving prototype

Everything here runs in the same 120 steps a second as the car, is the same on every run, and has an automatic test (test/partb.mjs for the simulation, test/r3b.mjs for the page).

### What was added

- On foot. A walking figure, third person only. Keys: W and S walk forward and step back, A and D turn, Shift runs. Controller: the left stick walks where it points as seen on screen, A runs. The camera follows the person the way it follows the car, closer and lower, and blends between the two while getting in or out.
- One button gets in and out (F or Enter; Y on a controller). On foot within about two metres of a front door: the last step to the door is walked for the player, then open, sit, close, drive. In the car and stopped: open, step out, close. The car is held on its brakes while its driver is out.
- From the wrong side: both ways were built. The default is slide across (in through the passenger door, over to the wheel), because it is quick and keeps the player moving; "Walk round" is a setting.
- The car has two real front doors now: panels cut out of the body shell and hung on hinges at their front edge, with the opening behind them. The driver in the seat is a separate piece, there only when someone is in the car.
- Traffic that reacts. Drivers keep left, stop at junctions and give way as before, and now also obey one set of traffic lights (added so that there is a red light to run), stop for a person in the road and sound the horn after about 3 s, brake and sound the horn when the player cuts in, swerve a little when braking alone will not avoid a slow crash, and pull in to the kerb and stop for a police car with its lights on.
- A car that is hit goes on to the same full physics as the player's car, then either collects itself and drives on, or stays where it stopped with hazard lights and smoke, by the damage it took.
- A car left standing in a lane (the player's with the player out of it, a wreck, a parked car shoved into the road) is gone round where there is room: drivers stop well back from it, wait until nothing is coming the other way, and pass on the other side. The police car on patrol does the same. Nobody pulls out while the player is standing in the road beside the driver's door, which in a right-hand-drive car parked on the left is the road side. Where parked cars narrow the road, and on the approach to the zebra crossing, nobody goes round: they queue.
- Nobody waits for ever. A driver who has not moved for a minute (a minute and a half near the player's car) with nobody there to see it gives up and is put down elsewhere in town, the way a crashed car already was. The police car on patrol follows the same rule. While the player is watching, they stay where they are.
- Damage in stages, decided by the closing speed at the first touch of an impact and counted in points, for every car on full physics. It shows on the player's car (dents, broken lamps, a hanging bumper, cracked glass, smoke) and is felt (steering pull, lost power, a car that will not go). R still repairs.
- One police car of a made-up town police: a white hatch with a plain blue band, the word POLICE and two blue roof lamps. No real force, crest, motto or colour scheme is copied. It is the player's car with the same settings.
- A chase: started by the test button or by reckless driving in its sight; it follows the path the player drove, tries to stay close, and gives a light nudge when it can. When the player comes past it the other way it turns round in the road. Besides "stopped beside it for 3 s" there are two more ways to be caught, which close the gaps in that rule: stopped in plain sight where the road does not reach, 6 s after the police car has stopped as near as it can get; and on foot, within 8 m of it for 3 s. It never drives at a person. On screen there is only a blue light at the edge of the view, on the side the police car is, while it can see the player. No map. The end of a chase is said in two words ("Caught" or "You got away"), which is there for testing and can go.
- Sound for all of it: other drivers' horns placed by distance and side, a siren, door, footsteps, other cars' crashes heard from a distance, and the player's own engine fading as they walk away from the car.

{{PARTB}}

### What fought in part B, and how it was chosen

1. "About 30 to 60 percent of speed lost" in a dent, against what a collision does. Square into a car of the same weight, half the speed goes by momentum alone, which is inside the range. A wall takes all of the closing speed, and a glancing hit takes about a fifth. Chosen: the collisions stay physical, the stage is decided by closing speed, and the table above shows all three cases.
2. A light nudge against never denting the player. Closing up gently takes several seconds of straight road at a steady speed, and a player who brakes turns a gentle touch into a dent. Chosen: the police car plans for the speed the player will be doing in a moment, closes the last metres at under 3 mph, and gives the nudge up when the player brakes. The cost: nudges are rare, most of all on a dry road where a quick driver is always speeding up or slowing down.
3. Staying close against running into the back of the player. The first version closed the gap as fast as a simple rule allowed and hit the player at up to 22 mph on a wet road. Chosen: it never closes faster than it could brake off again in the room it has, planning with a third of the braking the car can really do.
4. The same car against being possible to escape. With the same power and grip it is as fast as the player on the straights; if it also cornered and braked as hard, nobody would get away. Chosen: it takes bends at a little under half the grip and brakes early. Both numbers (CORNER_G and A_PLAN in src/police.js) were set against the demo driver, not by hand.
5. Pulling in for the police against being in its way. A driver who pulls in and stops is still in the police car's lane. Chosen: the police car goes past on the crown of the road, and oncoming drivers pull in as well.
6. Traffic lights a driver can see. Beside the stop line the poles stood round the corner of the buildings from the drivers they are for. Chosen: the poles stand at the building line, two metres before the stop line, and each lamp has a hood with cheeks so that the side street's lights do not show.
7. Going round a car left in the road against meeting someone head on. Rail traffic cannot reverse, so two drivers nose to nose in one lane stay there. Chosen: a driver goes round only when the other side is clear for 60 m and nobody is about to turn into it (the police car's route counts, from further off when its lights are on); once properly out it carries on, because a car cannot move sideways standing still; and the driver coming the other way holds back 14 m and leaves room beyond the obstruction as well. Drivers go 2.8 m out from the lane's line, which leaves a metre beside the car they pass. Where parked cars narrow the road, or the zebra crossing is ahead, nobody goes round at all.
8. Never jamming for ever against never cheating in view. Some knots cannot be untied by driving. Chosen: the give-up rule above, which only acts where the player cannot see it. The cost: a queue behind the player's own car, beside parked cars, stays for as long as the player looks at it.
9. The police car in tight places. Leaving it among traffic for hours (test/soakb.mjs), with a chase called every minute beside a car left in the road, found three faults, now fixed. It could not back off while its lane driver held the wheel: the lane driver asked for first gear every time the car asked for reverse, so it sat still. The test button could put it down at 18 mph on top of a junction, or in the path of a driver going round something. And a chase that ended out on the crown of the road left it wedged between the queue and the car. It now looks behind before backing, makes room behind a car it has stopped too close to (straight away in the pause after a chase, before a queue forms), waits for a gap like any other driver, and if it is already out beside the car it carries on round. In a chase it goes onto the other side of the road only when nothing is coming there, and near something it is steering round it looks along the line the car is really on, so its own corner is not swung into a driver who has pulled in for it.
10. A look ahead that measured along the car instead of along the road. "Is the other side clear" looked down a strip set by the way the car was pointing; a driver standing at a slight angle looked down the wrong strip and pulled out in front of the police car. It is measured along the lane now, and a car on the crown of the road counts as being in the way.

### Left running

Beyond the scripted checks, the town was left to itself for hours in Node (nothing drawn), to look for jams, wedged cars and camera faults. The numbers of the final build:

- Traffic alone (test/soak.mjs), 25 minutes: nobody stood still for more than 15 s.
- Traffic with the police car, a chase called every minute against a player who stays put (test/soakb.mjs), 15 minutes in each of six set-ups, 15 chases each:

| Where the player's car is | Road | Stops of 45 s or more | Longest stop, s | Drivers who gave up | Police car went round the car | Caught |
| --- | --- | --- | --- | --- | --- | --- |
| On the quay, off the lanes | damp | 0 | 20 | 0 | not in its way | 15 of 15 |
| On the quay, off the lanes | wet | 0 | 19 | 0 | not in its way | 15 of 15 |
| In a lane on an open street | dry | 0 | 19 | 0 | 6 times | 15 of 15 |
| In a lane on an open street | damp | 0 | 24 | 0 | 3 times | 15 of 15 |
| In a lane beside parked cars | dry | 31 | 90 | 13 | no room | 14 of 15 |
| In a lane just past the zebra crossing | dry | 25 | 90 | 12 | no room | 15 of 15 |

  In all six the police car never touched anything at 5 mph or more, was never damaged and never had to be put down elsewhere. The last two rows are the give-up rule doing its job: there is no room to go round, so drivers queue, and nobody waits longer than 90 s unseen.
- The camera (test/camsoak.mjs), 40 minutes of laps, 18 of them with the police car on the player's tail: never inside a wall, a car or a post, and no jump of more than 0.35 m in one step (the largest was 0.30 m).
- The demo driver on many routes (test/fuzz.mjs), two hours: one contact, at 3 mph, when it ran into the back of a car that stopped for the lights.

### What does not feel right yet

- Nobody has driven this tune by hand or played part B. Every number here comes from scripted drives and automatic checks. The feel, the sound by ear, a real controller and the frame rate on a real PC are still to be judged by a person.
- The low yaw inertia that the handbrake numbers ask for may feel darty on the keys at speed. The 60 mph lane change on the keys stays under control in the checks, but that is the first thing to try by hand.
- A sideways slide with locked wheels stops sooner than straight braking. That follows from the provisional numbers and may feel odd.
- The engine layers are synthesis, not recordings: correct in pitch and behaviour, plain in tone.
- Getting in and out: the timing is as asked, the look is plain. The figure is made of boxes, its hands do not reach the door, and it passes through the sill a little as it sits.
- The chase is all or nothing. While the police car can see the player, a steady driver does not shake it; once it has lost sight it rarely finds the player again, because its search is simple. The overall escape rate hides that split. This is the part most in need of a person's hands.
- "Caught" only ends the chase. Nothing follows from it; the police car moves off on patrol again a few seconds later.
- Traffic that is hit shows no dents, only hazard lights and smoke, and neither does the police car. A wrecked car stays where it stopped until the player is out of sight and 60 m away, so several wrecks at one junction can block it for a while.
- A person on foot cannot be hurt. Traffic stops for them, and a car that slides into them pushes them aside.
- A car left in a lane beside parked cars, or just before the zebra crossing, blocks that lane. Nobody goes round, nobody sounds a horn at an empty car, and the queue only clears when the player moves the car or stops looking. That is honest about the room there is, but it may look as if the traffic has stopped thinking.
- On foot the chase is thin. The police car comes by the road, stops level with the player and that is "Caught"; out of its sight for 20 s is "You got away". Nobody gets out of the police car.
- In heavy traffic the police car is patient to a fault: it waits for junctions to clear and for a gap before going round anything, which costs it seconds a player can use.
- The demo driver, which stands in for a player in the chase statistics and drives the frame-time laps, follows traffic too closely: in two hours of unattended laps it ran into the back of a car that stopped for the lights once, at 3 mph.

### Not in this round, as agreed

A full interior (the camera is third person only), weapons from the car, more than one police car at once, and new car models: the police car is the player's hatch in another livery, and traffic uses the four body styles it already had.

### What could not be done, and why

- No hand driving, no walking about by hand, no real controller and no listening. There is no person in the loop here, and the PC this chat is linked to is the LEDGER machine, which is not operated from here.
- No frame rate on a real PC. The build machine draws in software, which says nothing about a graphics card. "Measure frame time" in Settings measures it on the machine it runs on; its second lap now includes the police car chasing with its lights on.
- No chase statistics for a person. The demo driver stands in at three levels of pace. It never stops, never doubles back and is cautious on a wet road, so the table is a guide to the balance and no more.

### The published run

- Default settings, automatic gearbox, mild driver aids, target set "{{SET}}", {{FILES_N}} telemetry files, {{STEPS}} physics steps.
- Telemetry digest: {{DIGEST}}. Run all drives on the page with the default settings and the results screen shows the same digest if every row of every file is identical.
- Files: round3/results.json, round3/settings.json, round3/telemetry/<run>.csv, and this note. Round two's files stay under round2/.
