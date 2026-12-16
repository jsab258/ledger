status: continue
Slice 1 of at most 6 for B6 Sight and sound (build a30f80451a57 / 9b44e1ed0714 family; final build a6cecbca1c7c).

What I did:
- Added the B6 sight and sound map to data/labs.json (stealth block: lights, noise reach ratios, sight reach CS-12, bot values, Perception.h constants) and marked the Stealth yard built with its two drills (Light and dark, Noisy floors).
- Wrote src/stealth.js: noiseReach, sightReach, labLightAt/labSurfaceAt, the Perception.h port (1766/1766 golden rows agree), and labBot (careful bot on the 1/60 s step, reaction 0.25 s plus or minus 0.05 s per glance in the log; CS-12 shares).
- Added the Stealth yard menu and drills in src/labs.js/src/main.js, light and noise overrides in the lab step, LEDGER.lightOnFrank/noiseReach/sightReach/labBot reads, look({ lightCue }) switch (src/render/look.js, src/render/effects.js), default wet row for unpatched materials in LEDGER.wet(), and the two drivers test/drivers/lab-stealth/{lightdark,noisyfloor}.mjs.
- Wrote B-186 (town code Perception.h against CS-12; CS-12's sight model used, O3 decision-line branch), B-187 (drill scenes and durations) and B-188 (bot reaction semantics).

What is next:
- O2/O3/O4 now pass both seeds on build a6cecbca1c7c (seed 20261207: O2 out 99.6, 85.3, 16.3, 6.0, 23.7%; O3 decision line; O4 all ok). Run O1, O5, O6 and O7; fix anything red. O1 route R needs the drills to last past mark+600 (seed 20261207 mark 1709, restore 2309 ticks): fast checks show lightdark enforces ~2486 ticks and noisyfloor ~2486 ticks by cues, not yet confirmed under the oracle.
- Check O5 deck step sound and levels in the real oracle run.
- Check O6 machine and judged halves; the corner cue uses the existing AX-11 post-chain term with fx.light snapped per step on the stepped clock.
- Consider trimming the 33 s stand-and-listen in Noisy floors (chore for the player) once the route R window allows.

Files that matter: src/stealth.js, src/labs.js, src/main.js, src/render/look.js, src/render/effects.js, src/audio.js, data/labs.json, test/drivers/lab-stealth/, build/DECISIONS.md (B-186 to B-188).

Checks run:
- node build.mjs --out /home/claude/dist-SB6: built ledger.js 8257 KB build a6cecbca1c7c.
- B6-O2 seed 1990 (2000 runs, build b1b544ebe693): PASS; out shares 99.0, 85.0, 16.3, 6.9, 22.4% (figures 99.8, 86.8, 18.7, 6.4, 25.2); 16,745 reaction events, mean 0.250 s, least 0.200 s; reaches tie to the map.
- B6-O3 seed 1990: PASS on the decision-line branch (no LEDGER.perception; B-186 found); scratch port agreed with 1766 of 1766 golden rows and 2.2.3's six figures.
- B6-O4 seed 1990: PASS (3.6 m dry flags; 1.25 wet; 1.7 gravel; 2.1 metal; 0.5 crouch, slow, rain; 0 noon).
- Quick no-render driver checks: lightdark completes by cues with light values 0.12, 0.25, 0.7 and a complete panel; noisyfloor completes with a complete panel.
- Scene probe at Light and dark start: look({ surfaces: true }) 220 pieces, none without grime or a macro row; wet() 195 materials, 0 without a wet row.
- Light cue probe at the doorway: lightOnFrank 0.12, look({ lightCue: false }) answers false, corner darkening 0.378 (0.024 on vs 0.038 off), centre unchanged 0.132.
- Seed 20261207 on final build a6cecbca1c7c: O2 PASS (out 99.6, 85.3, 16.3, 6.0, 23.7% of 2,000; 16,557 reaction events, mean 0.250 s, least 0.200 s), O3 PASS (decision line), O4 PASS.
- Noisy floors step-level probe on build b8d3aeb3b2f0 (after mapping data/sounds.json surface ids to CS-12 surfaces in noiseReach): step.surf_wet.gait_walk -29.8 dB, step.surf_iron.gait_walk -25.5 dB, gap 4.3 dB (owed 3 dB or more, within 1 dB of 4.5).
- Not yet run by the oracle: O1, O5, O6, O7 (software rendering very slow in this session; full O1/O6 runs exceeded the slice clock).
