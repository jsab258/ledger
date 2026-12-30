# Gun feel readings from footage (n07-3), started 7 December 2026

Each reading: clip, frame rate (from the player's own format list, getPlayerResponse adaptiveFormats), the frames counted, the method. One game alone is a lead; a figure needs two games or a named lead (QUESTIONS.md). Evidence pictures in F:/LedgerTools/game-inputs/footage/<video id>/ (outside git).

## Method (17:40)

The pane plays no video while hidden, so playback-based frame rates and audio cannot be used. Instead a page script (gunScan, written this session from frame_sheet.js's scanRed) seeks frame by frame (1/29.97 s) over a box round the gun and logs the mean brightness change between frames; a one-frame spike, more than twice both neighbours and at least 10 levels, marks a candidate shot. Candidates are checked by eye on a 12-frame sheet. The colour test for a muzzle flash failed on a sunlit pier (sky and planks pass it); the change spike works because the recoil throws the muzzle up in one frame.

## GTA V, heavy revolver, single player

Clip: https://www.youtube.com/watch?v=ano3pm-zUZI "Grand Theft Auto 5 Single Player Heavy revolver" (Eric Phan, 43 s, 1280x720 at 29.97 fps; third person, daylight, the pier; uncut from about 5 s to 38 s). Read 7 Dec 2026.

- Candidate shots (change spikes), 5 to 38 s: 5.167, 6.068, 7.069, 7.669, 10.305, 10.772, 12.074, 12.708, 13.342, 14.009, 17.446, 18.213, 18.814, 20.349, 25.420, 27.656, 32.761, 33.095, 33.328, 33.629, 34.096, 34.563, 34.696, 37.032, 37.599 s. Not all checked.
- Checked by eye (sheet 33.062 to 34.596, evidence 33.062-34.596-recoil-sheet.jpg): the muzzle is thrown up on the spike frame and the next (33.095 and 33.128; 34.096 and 34.129; 34.563 and 34.596) and is back down by the third frame (33.596 shows it down before the 33.629 shot).
- **Rate of fire (G5), lead:** the fastest checked run 33.095, 34.096 and 34.563 with 33.629 between: shots about 0.47 to 0.53 s apart, about 2 shots a second. The player's own pace may limit it: a lead until a second clip or game shows the same cap.
- **Recoil and return (G4), lead:** muzzle up for 2 frames (about 0.07 s), back at aim by the third (under 0.1 s). The climb's angle is not read (third-person camera, no reticle in view).

## RDR2, sawn-off shotgun, Saint Denis shootout

Clip: https://www.youtube.com/watch?v=HmRCUHcsHuY "Red Dead Redemption 2 - Saint Denis - Sawed Off Shotgun Shootout ($1,500 Bounty Rampage)" (Slasherspike, 826 s, 1080p at 30 fps). Read 7 Dec 2026.

- Flash scan (pixels brighter than 235 in the centre box, 0.2-0.8 by 0.15-0.85 of the frame, at quarter size; a spike over 200 and three times the frame before), 60 to 120 s: candidate shots at 63.233, 66.300, 76.100, 77.633, 82.300, 84.633, 85.900, 105.000, 113.400, 119.200 s. Checked by eye (63.200-66.700-sheet.png in F:/LedgerTools/game-inputs/footage/HmRCUHcsHuY/): 63.233 is a close-up camera on a shot (the view cuts at about 63.6 s, so this stretch is not one uncut camera); 66.300 is the player's shot, its flash whiting the frame for two frames (66.300 and 66.333), gone by 66.700. The rest unchecked: next, sheets round 76.1 to 85.9 s for the two-shot gap and the reload (G5, G6).
- Sheets 75.900-77.737 (1/6 s), 77.9-82.3 (0.4 s) and 80.300-82.137 (1/6 s), 7 Dec 18:20: shots at about 76.07 (flash at the gun, over the shoulder) and 77.57 s (a fireball in front), 1.5 s apart; the camera then turns first person and from about 81.6 s two sawn-offs are in view, one in each hand (RDR2's dual wield), with the screen dimmed 81.135-81.469 (a hit or the slowed aim). **Not usable for G5 or G6:** with two guns the two shots may come from different guns, and the reload cannot be told from the swing of two guns in first person. 82.3 s is another shot. A clip of one sawn-off, third person, is needed: the reload compilation d1qg-j5zYds next.

## RDR Online, sawn-off and LeMat revolver test (the maker's own timings)

Clip: https://www.youtube.com/watch?v=Rm_L4CUm_A0 "Sawed off shotgun and LeMat revolver shotgun in rdr 2 online" (PVP Cat, 778 s, 1080p at 30 fps from the player's format list; third person; its description says it tests damage and fire rate). Read 7 Dec 2026, 18:15-18:40. The reload compilation d1qg-j5zYds ("all weapon reload animations") is no longer on YouTube: unreachable.

- The maker's overlays: "2.4S/5 SHOTS SEMI-AUTO" over the LeMat revolver (its stat panel, in Russian, reads "Revolver Le Ma[t]") from about 84 s; "0.37S/2 SHOTS" over the sawn-off from about 102 s; a "1.9" at 115-119 s with no label read (audio not heard: the hidden pane plays nothing).
- Checked: a frame-change scan at 1/30 s over 80-112 s and 121-150 s (scan fs, change spikes and bright-pixel counts) found only edit cuts (weapon wheel in and out, scene changes: 82.167, 82.367, 82.567 s by eye on sheet 82.100-82.833) and three bright frames (127.333, 132.700, 134.000 s); 132.7 and 134.0 are the weapon wheel by eye. The film is cut too often for the maker's timings to be counted from it. **Method not stated: leads only.**
- **G5 revolver, second lead:** LeMat in revolver mode 5 shots in 2.4 s, about 0.5-0.6 s a shot (2.4 s over 4 or 5 gaps), close to GTA V's heavy revolver (0.47-0.53 s, frame-counted above). Two games agree on about 2 shots a second, both leads.
- **G5 sawn-off, lead:** both barrels in 0.37 s (the maker's figure). GTA Online's double barrel "55 RPM observed" (gta.wiki, GUNS-SOURCES) is a cycle with reloads, about 1.1 s a shot: a different measure, not a second reading of the same thing.
- Tries on reading RDR2's sawn-off reload (G6): 2 (Saint Denis, two guns in first person; this clip, cut). No third on RDR2 sawn-off footage; G6's next reading is GTA IV The Lost and Damned (nLSCCCPvf2A), another game's row.

## GTA IV The Lost and Damned, sawn-off shotgun demonstration

Clip: https://www.youtube.com/watch?v=U_Ugcts2INQ "Sawn off shotgun TLaD" (whoeveriam0iam14222, 35 s, 1080p at 30 fps from the player's format list; the picture repeats frames, so the game's own rate is lower, about 15-20 fps, unverified: about 50 ms a step). Third person, daylight, one gun; a camera change at about 17 s to a close view, likely the game's replay editor (its speed taken as normal, unverified). Read 7 Dec 2026, 18:57-19:01. Evidence in F:/LedgerTools/game-inputs/footage/U_Ugcts2INQ/.

- **G6, reload (two shells), lead:** the gun is level to 18.833, starts down at 18.900, the barrels drop open at about 18.97 (sheet 18.633-20.967); a hand fetches and loads shells 19.67-20.33; the gun is still open at 20.766, closing at 20.833-20.900 and level at 20.966 (sheet 18.000-21.666). **About 2.1 s from leaving aim to back at aim, about 1.9 s open, as filmed.** **Set aside as a figure (19:06):** the same reload in live play below takes about 0.9 s, and this film's many repeated frames fit a half-speed replay; halved it would be about 1.05 s, agreeing with the live reading. Speed unverified: this clip gives no reload time on its own.
- Shots: a frame-change scan over the muzzle (0.2-16.8 s) found two shots, 2.90 and 14.03 s, far apart; no two-shot gap (G5) in this clip.

## GTA IV The Lost and Damned, sawn-off only, live play

Clip: https://www.youtube.com/watch?v=FOFZ-n1Uj6Q "GTA IV TLaD: 6 stars (Sawed off only)" (Knyaz Iaroslav, 202 s, 1080p at 60 fps from the player's format list; about 40% of frames repeat in a 1/60 s scan, so the game ran below 60, unverified; uncut on the coarse sheet, over-the-shoulder camera, daylight streets). Read 7 Dec 2026, 19:02-19:06. Evidence in F:/LedgerTools/game-inputs/footage/FOFZ-n1Uj6Q/.

- **G6, reload in a fight, lead:** after the shot at 90.72 s the gun is at the chest to 91.47, broken open and pointing down 91.60-92.13, coming up at 92.27, aimed 92.40-92.53, firing at 92.67 (sheet 91.200-92.666 at 1/7.5 s): **about 0.8-0.9 s from leaving aim to aimed again, about 1.95 s shot to shot with the reload between.** One reload read; GTA IV only.
- **G5, shot to shot, lead with a fault named:** a 1/60 s bright-pixel scan over the gun (86.4-93.0 s) found four flashes, 86.60, 88.78, 90.72 and 92.67 s: 1.9-2.2 s apart, each gap holding a lowered gun or a run (sheets 86.750-88.584 and 88.767-92.433). The gap is the player's pace with a reload in it, not the gun's fastest double.
- **G5, the two barrels, lead (read 19:07-19:10):** the same scan at 1/30 s over 100-118.8 s (stopped there) found flash pairs; on the sheet 102.700-106.333 shots at 102.867 and 103.700 s with the gun held at aim between (103.20-103.53): **about 0.83 s from the first barrel to the second** in this player's hands, then 1.83 s to the next shot at 105.533 with the reload between. The pair at 105.53/106.33 is not a pair: no flash at the muzzle at 106.333. One pair, one player, one game: the gun's fastest possible double is not shown, only that this player took 0.83 s. Beside the RDR Online maker's overlay (2 shots in 0.37 s), GTA IV's live pace is more than twice as slow.

- **G8 hit reactions, lead (read 19:43-19:45):** two men hit in the body at a few metres. 86.608: flash at the man; he is thrown off his feet (in the air 86.758-86.908), lands about 86.96-87.01 and lies still from 87.16 (crop sheet every 3 frames, 86.608-87.358): **about 0.35-0.4 s from the shot to the ground, no stagger, stays down.** 88.825: flash at a man beside the van; he folds down 88.89-89.16 and lies at 89.29-89.49 (sheet every 4 frames): **about 0.45-0.5 s to the ground, stays down.** The sawn-off at that range ends a man at once in GTA IV; no limb hit read.

## RDR2, Cattleman revolver, quick draw from the hip (PC)

Clip: https://www.youtube.com/watch?v=t80m6wkc0IQ "Shootout At Evening with Cattleman Revolver at RDR2, Quick Draw, No Deadeye" (CounterrShot Gaming, a 37 s short, 1080x1920 cut from a landscape picture, 60 fps in the player's format list; many frames repeat in pairs, so the game itself ran nearer 30: ±33 ms). Read 7 Dec 2026, 19:38-19:43. Evidence in F:/LedgerTools/game-inputs/footage/t80m6wkc0IQ/.

- **G1 draw, lead:** the hand is at the holster with the gun unseen at 24.175, when the lock-on ring first shows on the man (not at 24.142: the aim press); the gun is in the hand at the hip by 24.242 and the first flash is at 24.308-24.333 (frame sheets every 2 frames, cropped round the hand). **About 0.13-0.16 s from the aim press to the first shot, fired from the hip**, with no raise to the eye. One draw, one game.
- After it an orange flame shows at the hand in most frames to 25.03 (an orange-pixel scan found peaks at 24.33, 24.63, 24.78 and 25.02 s) but the frames do not separate shots from one long flame or the camp fire behind: no rate of fire read here.

## GTA V, revolver reloads in first person (every pistol's reload)

Clip: https://www.youtube.com/watch?v=RfuEJzT2JhE "All Pistol Reload Animations in Grand Theft Auto V & Online" (Sh1ft0r, a 69 s short, 1080x1080 at 60 fps in the player's format list; first person, one reload per weapon, weapon name on screen, cut between weapons). Read 7 Dec 2026, 19:46-19:49, sheets at 0.5, 0.2 and 0.05-0.1 s. Evidence in F:/LedgerTools/game-inputs/footage/RfuEJzT2JhE/.

- **G6 revolver reload, lead (one game):** Heavy Revolver: at rest 48.40, tilting 48.45, cylinder out and empties falling 48.55-49.0, speed-loaded and swung back, at rest again 50.70: **about 2.25 s**. Double-Action Revolver: at rest 54.00, tilting by 54.20, back at rest by 56.3-56.4: **about 2.2-2.3 s**. Both from a full emptying with a loader; neither shows whether a reload can be cut short. The Navy Revolver (a loading-gate gun, 56.9 s on) is longer and not read.

## RDR2, Cattleman revolver reload, standing (VMfAzZ7LP1M, read 7 Dec 20:04)

- Source: https://www.youtube.com/watch?v=VMfAzZ7LP1M, a 12 s vertical comparison; the top half is GTA VI trailer footage (not a game anyone can play: not read), the bottom half RDR2 on a jetty, out of a fight. Evidence: F:/LedgerTools/game-inputs/footage/VMfAzZ7LP1M/ (crop sheets 0.40-4.60 and 2.50-3.60).
- **G6 revolver reload, second game, lead:** at rest 0.6; the gun out of the holster at 0.7, raised and tipped at 0.8, empties out with the muzzle up 0.9-1.0; loaded muzzle down through the gate one round at a time to 3.3; swung up at 3.4 and held ready at 3.5: **about 2.6-2.7 s from raise to ready, as filmed.** Speed: seeking at the middle of each 1/60 s frame, all 39 steps over 1.5-2.15 s differ (no repeated frame), so the clip shows no sign of a slow (a first test seeking on frame edges showed every third frame repeated: that pattern is the pane's seeking, see below). Out of a fight, a full six from empty; the later close-up (9.2 s on) is an edited replay, not read.
- With GTA V's 2.2-2.3 s (two revolvers, speed-loader), **the full revolver reload sits at about 2.2-2.7 s on two games** (RDR2 longer: a loading gate, one round at a time).

## Frame-rate test correction (7 Dec 20:10-20:13)

- Seeking with `currentTime += 1/60` lands on frame edges and shows every third frame "repeated" even on live 60 fps play (GTA V Z4FtSVbDuF0 at 562.3 s: 1 in 3 zero changes); seeking to (n + 0.5)/60 shows every frame different there (one genuine game repeat in 26). **Test frame rates only with mid-frame seeks.** Re-tested 20:21 with mid-frame seeks: **Sleeping Dogs (zXBdiGVFKtQ, 266.0-266.75 s) is a true 60 fps, no repeated frame in 45**, so READINGS-FISTS' 'about 40 fps' is void; **U_Ugcts2INQ at its own 30 fps shows every frame different over 19.0-19.67 s**, so its 'repeats frames' and 'slowed replay' verdicts are withdrawn and its 2.1 s reload stands as a reading that disagrees with live play (cause not known). FOFZ-n1Uj6Q's 'about 40% of frames repeat' also came from 1/60 edge seeks and is unconfirmed (not re-tested).

## GTA V, Mr. Philips mission, first person (Z4FtSVbDuF0, PC 1080p 60 fps, read 7 Dec 20:10-20:13)

- Source: https://www.youtube.com/watch?v=Z4FtSVbDuF0 (gold-medal guide, live play, every frame different by the mid-frame test). Evidence: F:/LedgerTools/game-inputs/footage/Z4FtSVbDuF0/.
- **Melee blow at arm's length (fists' fight.blow_to_ground_s, a third GTA V fall, still one game), lead:** an armed man runs in to arm's length (561.6-562.4); Trevor swings the pistol at his head, the swing in view from 562.50; the head snaps back at 562.60 (contact about 562.55-562.60); he reels with arms flung 562.6-562.8, sinks with hands to his face 562.9-563.1 and is on the ground at about 563.1, the camera turning away at 563.2 (crop sheet 562.40-563.50 every 0.1 s). **About 0.5 s from the blow to the ground; a pistol-whip, so a weapon blow, not a bare fist.** One blow.
- **G8 hit reaction, second game, lead:** pump shotgun at about 15-20 m (judged by eye), a man walking in the open: the flash at 520.71; blood round his chest 520.76-520.91 while he stays upright and staggers; he buckles 521.06-521.11, is low at 521.16 and on the ground about 521.2 as the camera swings away (crop sheets 520.61-521.71 every 0.1 s and 520.71-521.26 every 0.05 s). **About 0.5 s from the shot to the ground, with about 0.3 s of upright stagger first**; not seen after 521.3. With GTA IV's 0.35-0.5 s at a few metres (no stagger), a body hit from a shotgun downs a man in about 0.35-0.5 s on two games; the stagger appears at the longer range only (one hit each: leads).
- The rifle fights in Blitz Play (Zv_D8dGJBH8) are at long range: no hit reaction readable. A brightness flash scan over 508-527 s failed in the desert sun (median 1,589 bright pixels a frame): use the change test outdoors, as the method says.

## G1 draw, a second game: set aside (7 Dec 20:40)

- Sleeping Dogs' guns are picked up from enemies, not drawn from a holster, and GTA V and IV bring a gun out from the weapon wheel: neither shows a holster draw to time. Only RDR2's quick draw is read (a lead). ROWS-GUNS.md keeps gun.draw_s at the spec's 1.5 s, which no game figure would change, so a second draw reading is not pursued.

## Still to read

Draw (G1) and aim settle (G2) need a clip that shows the button or the moment the gun leaves the holster; reload (G6), the empty click (G7), hit reactions (G8). Second games: RDR2 (the Cattleman showcase -bPqec0Wkzw is 30 fps, first person and night in its shooting part: poor), Sleeping Dogs, GTA IV. Fists: FISTS-SOURCES-2026-12-07.md's clips, Sleeping Dogs' 60 fps one first.
