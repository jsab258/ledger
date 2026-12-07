# Fight rows from footage: proposed values for tune.json (n07-3, advisor 430)

Written 7 Dec 2026 from READINGS-FISTS.md (its clips, time stamps, frame rates and evidence pictures). tune.json lives on lane-2026-11 (production/lane/blueprint/data/tune.json), the advisor's branch, which this session does not edit: the advisor applies these rows there. Each value stands on two games or is marked a lead, as QUESTIONS.md asks. Mafia is not used. Fresh review: F:/LedgerTools/gate/new/rows-fists-2026-12-07-review.json, pass with fixes, all taken 7 Dec. Status "working" for every row: first values from footage, for the stage 1 feel lab to tune by play.

## Rows that change

| Key | Now | Proposed | Basis |
|---|---|---|---|
| fight.jab_lands_s | 0.3 (band 0.25-0.40) | **0.22 (band 0.16-0.27)** | A quick blow (no reading can tell a jab from another quick blow at the clips' size), start of the movement to contact, in four games: RDR2 straight 0.17-0.25 and overhand about 0.20; Sleeping Dogs overhead about 0.25; GTA V about 0.16-0.24; The Last of Us Part II about 0.24-0.27 from the draw-back. Every reading sits at or under the old band's low end; GTA V's 0.16 is under it. RDR2's overhand sheet changes camera after 183.900, so its 0.20 may be a lower bound. ±1 frame (25-42 ms) each. The old band's floor was set for readability (C2): if the lab finds 0.22 unreadable, readability wins over the footage. |
| fight.heavy_lands_s | 0.7 (band 0.63-0.85) | **keep 0.7 as a design value; footage does not support it** | No game read shows a slow heavy blow: RDR2's overhand (0.20 s) and Sleeping Dogs' overhead (0.25 s) are as fast as a straight. A slow heavy is our choice for readability, not a measured value: mark basis "none", chosen. Charged blow, a lead (7 Dec 21:45, READINGS-FISTS, Sleeping Dogs' guide UvXYFveO6cY): the charge knee strike shows its glow about 0.77-0.80 s before contact, of which about 0.65 s is the player's hold and 0.10-0.15 s release to contact. It supports 0.7 only if the wind-up is a held charge the player chooses; as a fixed blow, footage still shows nothing as slow. One game: the row stays a design value. |

## New rows

| Key | Proposed | Basis |
|---|---|---|
| fight.reel_after_string_s | **0.9 (band 0.85-1.0)** | From the last blow of a short string to the man upright and acting: The Last of Us Part II about 0.85-0.9 (0.1 s sheet); RDR2 about 1.0 from a sheet with a cell every 0.3 s (coarse). Two games, the second coarse. Sleeping Dogs' 0.95 s is timed from the first contact, not the last blow, and the upright figure may be the player: not used. A single clean blow's reel: Kingdom Come II about 0.45-0.55 s from contact to guard (one blow, a lead, READINGS-FISTS F3); no row proposed until a second game. |
| fight.warning_before_blow_s | **0.55 (band 0.4-0.7)** | An enemy blow's on-screen warning to its arrival: Sleeping Dogs' red outline about 0.43-0.55 s (three warnings, two clips; two of them from IGN's pre-release build); Kingdom Come II's green shield 0.70 s to the frame, twice, nine more runs of 0.6-0.8 s. Two games. For LEDGER, which has no on-screen cue, read it as how long an enemy's blow must be readable from his body. |
| fight.windup_readable_s | **0.3 (lead)** | Kingdom Come II: the opponent's draw-back is readable for about the last 0.3-0.35 s before the fist arrives (one blow). One game: a lead. |
| fight.blow_to_ground_s | **0.6 (band 0.4-0.8), lead** | A felling blow's contact to the man on the ground: GTA V 0.4-0.5 and about 0.8 s (two falls; the second blow may be a kick); a third, a pistol-whip, about 0.5 s (Z4FtSVbDuF0 562.6, READINGS-GUNS.md, 7 Dec). One game: a lead. |
| fight.down_to_standing_s | **1.5 (band 1.2-1.9), lead** | RDR2 lying to standing about 1.2-1.9 s (partly hidden); GTA V one man starts up 0.8 s after landing, another stays down over 14 s. Whether a felled man rises is a design choice (both happen in one game); the row is the time when he does. |

## Rows footage did not reach

- fight.hitstop_jab_s, fight.hitstop_heavy_s, fight.hitstop_swing_s: Sleeping Dogs showed no whole-screen freeze of 50 ms or more over 10.75 s of fighting (its frame rate is a true 60, re-tested 7 Dec 20:21); Kingdom Come II showed no repeated frame round one blow (142.0-142.8 s) and a single one (17 ms) round another, at about the counter-blow's contact (180.858 s), which a one-frame hold and a dropped capture frame would both explain (READINGS-FISTS.md). Two games, no whole-screen hold of two frames (33 ms) or more; a hold on the fighters alone, with the camera moving, cannot be seen this way. Keep the current values, basis unchanged.
- fight.attackers_swing_at_once_max, fight.swings_apart_s: Sleeping Dogs' courtyard group fight (READINGS-FISTS F7, two leads, 7 Dec): one man trades blows at a time while one or two wait 2-4 m off, never two striking at once in 12 frames; at the one hand-off timed, about 1.0 s passes from the last blow on one man to the first on the next, the waiting man never opening. One game, leads only: keep both values; a second game would move swings_apart_s.
- fight.blow_starts_within_s: input to movement is not visible from outside. Keep.

## What a player will try here that is not designed yet

Hitting a man who is getting up (between landing and standing) and holding a blow back to bait the counter: neither has a row.
