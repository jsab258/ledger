# Fist feel readings from footage (n07-3, advisor 430), started 7 December 2026

Same rules as READINGS-GUNS.md: clip, true frame rate, frames counted, method; one game is a lead, a figure needs two games or a named lead.

## Sleeping Dogs, martial arts club bouts (PC)

Clip: https://www.youtube.com/watch?v=zXBdiGVFKtQ "Sleeping Dogs - All Martial Arts Clubs: PC Combat Gameplay [4K/60FPS]" (MK, 1,177 s; formats 2160p60 to 1080p60, read from the player's format list). Read 7 Dec 2026.

- **Void (7 Dec 20:21): a true 60 fps.** Seeking to the middle of each frame, 45 steps over 266.0-266.75 s are all different; the 1-in-3 pattern below was the pane's edge seeks (READINGS-GUNS.md, "Frame-rate test correction"). The hit-stop reading below still holds as "no run of extra repeats", now at 17 ms a frame. Former text: **True content rate: about 40 fps.** A frame-change scan at 1/60 s from 265.0 to 275.75 s found exactly 5 repeated frames in every 15 (diff under 0.3 of 255), evenly spread: the game was recorded near 40 fps and the upload repeats frames to 60. Time resolution in this clip is therefore 25 ms, not 16.7 ms.
- **Hit-stop (F2), lead:** over about 10.75 s of a continuous courtyard fight with blows landing (265 to 275.75 s; the picture at 270 s shows a man struck mid-air), no run of two or more extra repeated frames appeared: no whole-screen freeze of 50 ms or more. Either Sleeping Dogs' hit-stop is shorter than one content frame (25 ms), or it freezes only the fighters while the camera keeps moving, which a whole-screen change scan cannot see. Next: the same scan on a box round the two fighters, with the camera still.
- Method fault found: a contact sheet started at about 275.7 s while the scan still ran fought it for the video's position (both seek); the scan's rows from 275.7 to 295 s (two long 'freezes' of 57 and 21 frames at 278.8 and 283.5 s, likely the sheet's seeks and a black cell) are void. Run one page script at a time.

- **Reel under a string of blows (F3), lead:** sheets 268.900 to 270.200 s (cropped to the fighters; evidence 268.900-269.350-contact-sheet.png and 269.400-270.200-reel-sheet.jpg in F:/LedgerTools/game-inputs/footage/zXBdiGVFKtQ/): the man is upright at 268.900 and bent by a blow at 269.000 (first contact between, about 268.95 s); a grab-and-kick string follows (269.200 to 269.350); he reels back and is upright and squared again at about 269.950: about 0.95 s from first contact to recovery under several blows. Not a single heavy blow's reel: a cleaner single-blow sample is still needed for F3's light and heavy rows.

- **One-on-one by the wall, 366-372 s (read 7 Dec 18:35-18:45; camera still, high three-quarter view):** coarse sheet 366.0-371.5 (0.5 s), then sheets at 1/20 s cropped to the two fighters (8 cells of 400x450 px, page script big). Content frames are 25 ms, so each time below is good to about ±25 ms.
  - **F1, an overhead blow (elbow or hammer fist; the type cannot be told at this size), lead:** the player's arm is low at 368.000, rising at 368.075, fully raised 368.125-368.225, and on the man's head at 368.275 (his head jerks aside by 368.325). About **0.25 s from the arm's first rise to contact**, of which the last 0.05-0.1 s is the fall.
  - **Clinch and knee, lead:** the player holds the man's head down 369.7-370.1 (clinch), turns him 370.2, and drives a knee in at 370.3-370.4; the man is doubled at 370.5 and down by 371.5: about **1.0-1.3 s from the knee to the floor**. A grapple string, not F3's single-blow reel.
  - Not a jab, a hook or a plain heavy punch: Sleeping Dogs' club fights lean on clinches and kicks; F1's jab and hook want a boxing-led game (RDR2, GTA V, KCD2) next.

## RDR2, fist-fighting tutorial (PC)

Clip: https://www.youtube.com/watch?v=1X2k6UdJah4 "Melee Fighting Mechanics | Part 1 | Fist Fighting Tutorial | Red Dead Redemption 2 | PC" (ScarletRosePlays, 229 s, 1080p at 24 fps from the player's format list: about 42 ms a frame; the maker says Red Dead Online and story mode may differ). Read 7 Dec 2026, 18:25-18:30. The punch part is a bout on a pier, 32-42 s, side view, camera still; the on-screen key picture ("F") is an editing overlay, not a live input display, so the press is not timed from it.

- **F1, a straight punch, lead:** sheets 39.500-40.417 and 40.330-41.247 (1/12 s, cropped; evidence 39.500-40.417-punch-sheet.jpg in F:/LedgerTools/game-inputs/footage/1X2k6UdJah4/): the arm is back at guard at 40.083, rising at 40.167, extended to the man's face at 40.250-40.333. About **0.17-0.25 s from the arm leaving guard to contact**. The punch before it stays extended 39.50-39.75 and is back at guard by 40.00 (about 0.25 s out, 0.25 s back).
- After 40.4 the two trade in a clinch: no clean single-blow reel here (F3 still owed).
- **F1 across two games, leads:** RDR2's punch (0.17-0.25 s) and Sleeping Dogs' overhead blow (about 0.25 s) agree on **about 0.2-0.25 s from the start of the movement to contact**. Both one clip each, one blow each: a lead row, not yet a figure. Beside FEEL-TARGETS-MELEE-2026-11-18.md (C2): its jab band is 0.25 to 0.40 s start to contact; both readings sit at or just under its low end, and its own floor note says a jab under about 0.25 s cannot be read by the man receiving it. A light blow at about 0.2-0.25 s in two games suggests the band's low end, not its middle; the hook and heavy bands are not yet read.

## Sleeping Dogs, IGN combat walkthrough (pre-release, Xbox 360)

Clip: https://www.youtube.com/watch?v=TgiBiJoaQXo "Sleeping Dogs - Combat Walkthrough" (IGN, 202 s, 720p at 30 fps from the player's format list; the producer talks over a pre-release build, so the release game may differ). Read 7 Dec 2026, 18:38-18:41. Method: a red-pixel scan of the whole frame (R>170, G<60, B<60, at 320x180) every 0.5 s over 15-130 s, then every frame (1/29.97 s) over the three peaks, then sheets cropped to the fighters. 114 s is a red outline on a dumpster (a place to throw a man), not a warning.

- **F5, the counter warning, lead:** at 60 s the enemy's counter button flashes at 60.10 and he is outlined red from 60.13 (red count 64 to 135) while he draws his right arm back; the red holds to 60.63 and drops at 60.67, when the player catches the arm (sheet 59.900-61.001-warning-sheet.jpg): **about 0.55 s from the warning to the counter**, and the window lasts at least that long, since the counter ended it. At 88 s a second enemy is outlined from 88.47 to 88.90 (sharp on and off) as he raises both arms: **about 0.43 s of warning** (88.367-89.101-warning-sheet.jpg; whether that blow landed or was countered cannot be told from the frames). One game, one build, two warnings: the warning shows for **about 0.4-0.55 s** before the blow or the counter. Evidence in F:/LedgerTools/game-inputs/footage/TgiBiJoaQXo/.
- Beside the fist readings: the warning (0.4-0.55 s) is about twice the light blow's start-to-contact (0.17-0.25 s, RDR2 and Sleeping Dogs), so the game slows or lengthens the warned blow's wind-up to make a readable window; the wind-up itself (F4) is what the red marks here.

## RDR2, fist fights (PS4)

Clip: https://www.youtube.com/watch?v=l0RO0PoRZ4w "RED DEAD REDEMPTION 2 - Fist Fights with HARDEST Guys Gameplay RDR 2 PS4" (Demented Warrior, 224 s, 1080p at 30 fps from the player's format list; edited between fights). Read 7 Dec 2026, 18:41-18:44. Evidence in F:/LedgerTools/game-inputs/footage/l0RO0PoRZ4w/.

- **F1, a wide overhand (heavy) blow, lead:** field fight, camera nearly still, side view (sheet 183.700-184.434 at 1/15 s, cropped): the striker's left arm is at guard at 183.900, leaves it at 183.967, is raised high at 184.033, swings over at 184.100 and lands on the head at about 184.167. **About 0.20 s (6 frames, ±1) from leaving guard to contact**: no slower than RDR2's straight punch (0.17-0.25 s). The struck man's head moves on the contact frame; he stays bent under it to 184.434, then a clinch, grab and knee follow (sheet 182.500-185.800, 184.6-185.2), and he reels back bent at 185.5 and is upright moving away by 185.8: about 1.0 s from the knee to upright, again under a string, not one blow.
- **F6, down and up, weak lead:** by the wall (sheets 80.500-84.900 and 81.400-83.600): a camera change at about 81.8 hides the fall; a man lies on the boards at 82.2-82.6, sits up at about 82.9, is rising at 83.2 and standing by 83.4 to 84.1, fighting again by 84.5. **About 1.2-1.9 s from lying to standing**, partly hidden behind the player; the time from blow to ground not seen.
- Not used: GTA IV "Drawn-Out Fist Fight" (https://www.youtube.com/watch?v=VkHNeHbOb18, 480p at 30 fps): coarse sheet 4-56 s is a night chase, dark and distant; no blow readable. Set aside.

## GTA V, Franklin street fight

Clip: https://www.youtube.com/watch?v=JRpfOfqLDNw "GTA V - Franklin vs. Ballas (Fist Fight)" (Fatal Steven, 104 s, 720p at 25 fps from the player's format list: 40 ms a frame; daylight, third person, camera following). Read 7 Dec 2026, 18:45-18:46. Evidence in F:/LedgerTools/game-inputs/footage/JRpfOfqLDNw/.

- **F1, lead:** Franklin closes 12.72-13.04, his arm is drawn back at about 13.20 and lands on the man's head at about 13.36-13.44 (sheet 12.720-13.600 at 1/12.5 s): **about 0.16-0.24 s from the swing to contact** (±40 ms). A third game at about 0.2 s.
- **F6, knock-down, lead:** the struck man folds at 13.52, is tipping over at 13.60 and lies flat at 14.24 (sheet 13.600-15.360): **about 0.8 s from contact to flat on the ground**. He is still lying at 28.5 s (sheet 12.000-28.500), over 14 s later, and is not seen to rise in the clip: this man, knocked down by one blow, stays down (out of the fight).
- **F6, a second knock-down, lead (read 19:12):** another man is struck at about 19.1-19.2 s, is falling back at 19.4 and on the ground at 19.6 (**about 0.4-0.5 s, contact to ground**); he props on an elbow at 19.8-20.2 and is on hands and knees by 20.4, **starting up about 0.8 s after landing**, when Franklin strikes him again (sheet 18.800-21.000). So GTA V does not keep every felled man down: the first stayed down, the second began to rise at once.

## Sleeping Dogs, container-yard crowd fight (Pauleh)

Clip: https://www.youtube.com/watch?v=bPF0IZgr5nI "Sleeping Dogs Melee Combat" (Pauleh, 947 s, 1080p at 30 fps from the player's format list; dark yard, close and swinging camera). Read 7 Dec 2026, 18:48-18:54. Method as the IGN clip: red scan every 0.5 s over 400-945 s, then every frame over the strongest rows. Evidence in F:/LedgerTools/game-inputs/footage/bPF0IZgr5nI/.

- **F5, a third warning, lead:** an attacker is outlined red from 709.40 or earlier (the camera does not show him at 709.30) to 709.90, and the outline is gone at 709.93 as his arm swings (sheet 709.300-710.400): **at least 0.5 s of warning**, agreeing with the IGN clip's 0.43 and 0.55 s. 633.00 s is a single red frame (a flash, not a warning); 569.4-572.4 is a low steady count (red objects in the yard), not read.
- F7 (how many swing at once), not read: the scan counts red pixels and cannot tell one outline from two. Ten or so warning moments over 545 s of crowd fighting, none seen overlapping on the two sheets looked at: a hint that one man swings at a time, no more.

## The Last of Us Part II, Abby's fists (PS4/PS5)

Clip: https://www.youtube.com/watch?v=uQChl6MqJ2g "The Last of Us 2 - Real Girl use Fists - Abby fight Gameplay" (Horse Strike, 61 s, 720p at 30 fps from the player's format list; frames distinct, not repeated). Read 7 Dec 2026, 19:22-19:27, frame by frame (k/30 s) on sheets. Evidence in F:/LedgerTools/game-inputs/footage/uQChl6MqJ2g/. An earlier try on zz3HupHkc2k (Ellie, 60 fps) found weapon melee (a plank) against an armed man, not fists: set aside.

- **F1 start to contact, about 0.24-0.27 s:** Abby's right hand draws back from 24.749-24.783, is forward by 24.916 and at the man's face at 25.016-25.049; his head snaps back at 25.083 (one blow, ±1 frame = 33 ms). Counting from the draw-back, the wind-up is inside this figure.
- **F3 reel under a string, about 0.85-0.9 s:** after that blow (the last of a short string) he staggers hunched until about 25.85 and is upright, stepping in, by 25.95 (0.1 s sheet). His swing back starts about 26.1 (arm drawn wide at 26.116-26.249), but the camera swings at 26.283 and its contact is not readable.

## Kingdom Come: Deliverance II, unarmed master strikes (PC)

Clip: https://www.youtube.com/watch?v=TJeDZyIeB30 "Kingdom Come Deliverance 2: Unarmed Master Strikes Are OP!" (Griff Gaming, 206 s, 1080p at 60 fps from the player's format list; first person, with the game's combat star on the opponent). Read 7 Dec 2026, 19:28-19:34. Method: a green-pixel scan of the screen's centre every 0.1 s over 140-206 s (the star's shield turns green while an enemy blow is coming), then every frame (1/60 s) at the cue's start and end, cropped round the star. Evidence in F:/LedgerTools/game-inputs/footage/TJeDZyIeB30/.

- **F5 warning before a blow, 0.70 s, twice to the frame:** the star turns green at 141.442 (not at 141.408) and stays green to 142.142; at 142.158 it turns blue as the opponent's fist reaches the camera. Again green from 179.767 (not 179.733) to 180.433, blue with the fist at 180.467. The scan found nine further green runs of about 0.6-0.8 s (±0.1 s) in the same fights (144.8, 147.1, 159.5, 167.6, 175.4, 185.2, 192.1 s and others): the cue's length looks fixed.
- **F4 wind-up, lead:** in the first blow the opponent's right shoulder drops with the arm drawn back from about 141.8 (one sheet every 3 frames, 141.808-142.158) and the arm comes through from about 142.06 to the camera at 142.158: the body's own wind-up is readable for about the last 0.3-0.35 s; the green cue gives about twice that.
- **F2 hit-stop, lead (read 7 Dec 20:27-20:30, mid-frame seeks at 1/60 s, whole frame at 320 x 180):** 142.025-142.792 s round the first blow (arrival 142.158): 47 steps, none repeated. 180.325-181.092 s round the second (arrival 180.467): one repeated frame, at 180.858, where the player's counter reaches the man (sheet 180.708-181.075 every 2 frames, evidence 180.708-181.075-counter-sheet.jpg in F:/LedgerTools/game-inputs/footage/TJeDZyIeB30/). A one-frame hold at contact or a dropped capture frame; one instance cannot tell which. No whole-screen hold of two frames or more.
- The cue runs to the blow's arrival; where inside it a master strike is accepted is not visible from outside (the game's own window, not measured).

## Where the fist readings stand (7 Dec, 19:34)

- **F1 start to contact: about 0.2-0.27 s in four games** (RDR2 straight 0.17-0.25 and overhand about 0.20; Sleeping Dogs overhead about 0.25; GTA V about 0.16-0.24; The Last of Us Part II about 0.24-0.27 counted from the draw-back, 7 Dec 19:27). The overhand is not slower than the straight in RDR2. Each is one blow per clip: three games make it a figure by QUESTIONS.md's rule (two games or a named lead), with ±1 frame (25-42 ms) each. Beside FEEL-TARGETS-MELEE (jab 0.25-0.40 s), all sit at or under the band's low end.
- **F5 warning before a blow: 0.4-0.7 s in two games:** Sleeping Dogs' red outline about 0.43-0.55 s (three warnings, two clips); Kingdom Come II's green shield 0.70 s to the frame, twice, with nine more runs of about 0.6-0.8 s. A figure by QUESTIONS.md's rule; RDR2 and GTA V show no such cue.
- **F6 down and up:** RDR2 about 1.2-1.9 s lying to standing (weak, partly hidden); GTA V one man stays down over 14 s, another starts up about 0.8 s after landing; contact to ground 0.4-0.8 s (GTA V, two falls). Whether a felled man stays down varies even within one game: a design choice, not one number.
- **F3 reel:** only under strings (The Last of Us Part II about 0.85-0.9 s and RDR2 about 1.0 s, coarse, from last blow to upright; Sleeping Dogs' 0.95 s runs from the first contact and is not comparable: review 7 Dec); a clean single-blow reel still owed.

## Still to read

F1 (jab, hook, heavy to contact), F3 (reel), F4 (wind-up), F5 (counter window: Sleeping Dogs shows a red warning before an enemy blow, the clearest cue to time), F6 (down and up), F7 (how many swing at once); second games KCD2, RDR2, GTA IV, The Last of Us Part II from FISTS-SOURCES-2026-12-07.md.
