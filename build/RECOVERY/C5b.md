# C5b recovery brief: the third and last attempt

Written 15 Dec 2026 by hb-20261215-0040-verify after the second failed verification (BUILD-METHOD 4.5, the escalation). For the builder of attempt 3 and the session that writes its slice brief. Where this brief and the step block differ, the block wins.

## The two failures

- Attempt 1 (hb-20261214-1944-verify, 19:55, build f9bd58ba5328): C5b-O5 red on the grey day at both seeds, spread 0.1671 and 0.1665 under 0.1767, structure 0.1035 and 0.1061 under 0.1156. Everything else machine-checked passed.
- Attempt 2 (hb-20261215-0040-verify, build 5a6ad15a8ec4): C5b-O5 red on the grey day at both seeds, structure 0.1126 under 0.1156, identical at both seeds and in the builder's two runs. Grey spread now passes (0.1668 of 0.1609 after B-158's ruling); bright structure 0.1682 of 0.1271; set-off from the sky 0.18 and 0.15 of 0.08. The builder reports C5b O1, O4, O6, C5's O1 to O5 and O7, A1 O2 and O10, A4-O4 and A4a-O1 passing on that build. O2 and O3 owe judges' records (O3 only the five cars').

Both attempts failed on the same one measure: the far band's structure at Quay Street from the quay in the grey day.

## The failing oracle checked against its source

C5b-O5's grey structure line (1.25 times F01's 0.0925, so 0.1156) rests on the Finish line "the far street and quay fade into flat haze with a thin middle distance" and decision 46. Checked this session:
- On a scratch copy of build 5a6ad15a8ec4 with the post chain's exposure doubled (F01's own level, a stop above the pin), structure reads 0.1153: still under the bar. So the shortfall is not the exposure, and B-167's arithmetic (a pin-scaled bar of 0.1126) does not hold: by the measured stop (0.1126 to 0.1153, 1.024) the pin-scaled bar would be 0.1129, still above the game.
- The same scratch copy confirms B-158's spread ruling: a stop moves the band's spread 0.1668 to 0.1823 (1.093, against the 1.099 used; the ruled bar would be 0.1617 by this figure, and the game's 0.1668 passes either way).
- The line is kept unchanged. 1.25 is the advisor's first value, unmeasured against a good frame (README, Calibration); changing it is the advisor's, not a verifier's.

## The branch

stage-1-wip/C5b now holds stage-1-build's game: every file attempt 2 changed outside build/ was restored to stage-1-build's head by one commit (93bee3e87), as the method asks. Attempt 2's work is in the history and may be reused, file by file, with `git show 60a738964:PATH` (the last checkpoint of attempt 2; 5a6ad15a8ec4 is its build). Reuse what passed; do not restore it blind.

What attempt 2 proved worth keeping (each has its decision line on stage-1-wip/C5b's build/DECISIONS.md):
- One record: rain streaks and gulls placed from seeds in data, every drawn frame timed by the game clock on the stepped clock (B-164). Without it O5 moved by 0.004 between runs (B-161 to B-163). Take this first.
- The eye measured the same way at every stand (B-149, B-151 to B-153, B-155).
- The cars ported from the driving study's car into src/render/parkedcars.js (B-159, B-160), as his words of 14 Dec 22:08 ask; each still owes its judge's record at its model hash.
- The Old Basin, the bridge and the far road as true pieces, gable windows (B-156, B-157); the colour rows that pass O4 (B-140, B-146, B-148); the bright spell and its sun (B-141, B-142, B-145); rain as 5.12.4's instanced streaks (B-165, B-166).
- Weighed and worth nothing to the band (do not repeat): a second gable sash, more boats, a painted sign hidden behind Mickey's block, the street's mirror in the wet ground from the quay stand.

## Where attempt 3 must earn the structure

The band (columns 0.53 to 0.74, rows 0.07 above to 0.06 below the horizon, 8 by 8 pixel blocks) holds the far end of Quay Street and the quay past Mickey's gable: Metcalfe's west gable and roof (left quarter), the shop fronts to 241 m in steep view, the road and bridge to the fish dock, the quay's clutter, the trawlers and the sea, and above them the sheds, silo, crane and coaster. Structure is the mean absolute Laplacian of the block grid: it rises with true detail at block scale (window and door openings, signs, rooflines and chimneys against the sky, mooring clutter, lit and shaded faces), not with tone. Attempt 2 reached 0.1126 with the rain giving 0.0028 of it; about 0.003 more is wanted at both seeds, with a margin.

The builder's own candidates, none yet built: render with its texture, stains and stone dressings on F01's five rendered fronts (B-150; without them a gable reads as one pale slab); the far shop fronts' lettering and fascias from data (37 sign props still have no words); the Old Basin's quay walls; F01's authored dock and skyline detail where the data's beyond list allows; the brick tile at 1,024 px. Never re-tone, never touch the exposure (his ruling of 29 Oct), never place content for the measure (B-137).

## Limits

Third and last attempt: up to four slices, never past twice the planned hours. If it fails, the step is set aside in build/DECISIONS.md with what fails; C6 waits for C5b's green, so a block and a row to his page follow (order_check.py).
