# SC6 slice 5 report

Status: continue. The bright spell is moved out of the tone map's shoulder: look.spell_exposure 2.15 to 1.15, look.spell_sky_gain 0.9 to 1.78, look.spell_sky_light_share 1.6 to 1.72, the spell's wet-ground mirror lift back to 1 (effects.js uSkyMir), and a new look.spell_saturation 1.1 (F01's bright saturation) applied in effects.js. Official C6-O3 passes on both seeds on build a534fcc4d8b9 (landing 1.291, Quay Street from the quay 0.861, Mickey's front 0.801, thin). The bright frames are darker and have more contrast (landing mean 130.6 against 153.7; Mickey's front 102.1 against 131.0) but remain brighter and flatter than F01's (108.2 and 86.5). The grey and rain frames are unchanged this slice: trials of the rain film's lift, giveback, roughness and lod, and a stronger grey key, were reverted as they did not improve contrast.

## Tests
- C6-O3 official run.mjs --only O3, build a534fcc4d8b9, both seeds identical: landing shadeShare 0.574, grey 0.4048, spell 0.5227, ratio 1.291; quay_street_from_quay 0.490, 0.5248, 0.4520, ratio 0.861; mickeys_front 0.119, 0.6053, 0.4850, ratio 0.801; mickeys_yard 0.095 (under the 0.10 count, not read). PASS.
- C6-O1 and C6-O2 official run.mjs --only O1,O2 on build a534fcc4d8b9: see below (run launched at 11:58, result recorded before wrap-up).
- C6-O5, C6-O7 and earlier steps' tests: not rerun this slice; code paths they read (mirror probe and coat wetness, wet rows) are unchanged. Slice 3 reported O1, O2, O3, O5 passing both seeds; slice 2 O7 on the no-render copy.
- C6-O4, C6-O6: not run (O6 needs the verifier judge record; O4 slow here).
- python3 harness/data_validator.py --data data: 0 failures in 292 files.
- node build.mjs --out /home/claude/dist-SC6: built, build a534fcc4d8b9.
- Frames retaken on the final build, seed 1990, saved as 1600x900 JPEG under 500 KB: test/builder/SC6/game-{landing-grey,landing-bright,landing-rain,mickeys_front-grey,mickeys_front-bright}.jpg beside fable-*.jpg.

## Frame luma statistics (display 0 to 255)
- landing-grey: game mean 103.1, std 38.8, p5 35, p50 97, p95 163; F01 mean 101.7, std 45.7, p5 34, p50 96, p95 174.
- landing-rain: game mean 103.3, std 36.9, p5 35, p50 99, p95 161 (F01 grey is its rain profile: same figures as above).
- landing-bright: game mean 130.6, std 47.3, p5 50, p50 133, p95 195; F01 mean 108.2, std 52.9, p5 26, p50 108, p95 192 (slice 4: game mean 153.7, std 40.2, p5 72, p50 160, p95 202).
- mickeys_front-grey: game mean 95.7, std 43.1, p5 25, p50 89, p95 167; F01 mean 85.1, std 43.6, p5 28, p50 75, p95 169.
- mickeys_front-bright: game mean 102.1, std 42.4, p5 34, p50 102, p95 189; F01 mean 86.5, std 58.2, p5 14, p50 72, p95 188 (slice 4: game mean 131.0, std 44.3, p5 53, p50 128, p95 214).

## Trials that were reverted
- Grey/rain film: look.rain_film lift 1.9 to 2.7, giveback 0.07 to 0.12, roughness 0.16 to 0.10, lod 1.2 to 0.6; frame contrast fell (landing-rain std 33.1 against 36.9; p95 151 against 161). Roughness and lod alone showed no measurable change. Reverted to slice 4 values.
- Grey key: look.grey_key [200, 25, 0.8, 1.25, 0.85]; frame stats barely moved (mickeys grey std 42.5 against 43.2). Reverted.
- A ground-only SKY_R variant multiplying the sky dome reflection by uSkyMir was tried and removed.

## What is next
1. Bright spell: still brighter and less contrasty than F01's frames (means 130.6 and 102.1 against 108.2 and 86.5; F01's p5 14 to 26 against the game's 34 to 50). A grade contrast lift in a spell, or a stronger cloud-shade contrast, with sky_gain kept above the O3 margin, is the next lever.
2. Grey day and rain landing deck and setts still give back little sky beside F01's; Mickey's front flags still read pale and dry-looking with weak shadows. The rain film's lift alone did not raise contrast; the mirror's reflected sky is flat grey and the film's roughness and lod changes had no measurable effect, so check whether the film branch is active on the deck and setts before tuning further.
3. Run C6-O4, O6 and the earlier steps' tests when the look is final.
