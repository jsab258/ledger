# J26 report: the cab office's radio sets

## Cause

In `src/render/maptown.js`, every room object of kind `radio` was drawn by the generic furniture path as one box
with `faceTex('radio')` on every face: a dark canvas with four cream circles, drawn on the two near-cube objects on
Mickey's desk (0.4 by 0.3 by 0.24 m and 0.2 by 0.2 by 0.24 m). Each face showed four round pips in a square, so the
two sets read as dice, against the canon content rule.

## Change by file

- `src/render/maptown.js`: removed the pip face (`faceTex('radio')` and the generic radio entry in `LOOKS`). Added
  `radioSet`, built in a local front-facing frame and turned to face the room's front. The office's main set
  (`radio`) is a 1990 taxi base station: wide grey painted-metal cabinet on a dark riser, black inset panel, slatted
  speaker grille with frame, backlit amber signal meter with scale ticks and needle, channel dial ring, knob, scale
  arc and pointer, three knobs with marks, two toggle switches, badge, red and amber pilot lamps, side vents, and a
  desk microphone (base with red press button, metal stem, collar, bevelled capsule head with slatted grille face) on
  a short coiled lead (a helical tube from a panel plug to the microphone base). `radio_off` is the same set's
  matching grey switch box (plinth, cabinet, black panel and trim, circular toggle plate, bat-handle lever, red
  lamp, two buttons). Other `radio` objects (the domestic wireless sets and the lockup's tape deck) are wooden
  cabinets with a slatted cloth speaker grille, lit tuning scale with ticks and pointer, and two knobs. New unlit
  lamp and meter materials sit on `M`; all cabinets and trim use the existing grimed material rows.
- `test/builder/j26_radio_not_dice.mjs`: new check. It opens the built game, reads the meshes in Mickey's office
  radio corner from `window.LEDGER.scene`, fails if any radio mesh carries a canvas texture with three or more bright
  round blobs (the old pips), checks the cabinet is at least 1.8 times as wide as tall and that the grille, dial,
  knobs, switches, meter, desk microphone, coiled lead and switch box are drawn.
- `test/builder/j26_look.mjs`: fixed-camera picture probe for the office counter and radio close views, with the
  stepped-clock blank-frame retry and a non-blank JPEG write.
- `lane/frames/office-counter-before.jpg`, `office-counter-after.jpg`, `office-radio-close-before.jpg`,
  `office-radio-close-after.jpg`: before and after pictures from the same fixed cameras (JPEG, 77 to 84 KB each).
- `lane/a4a-result.json`: the full A4a oracle result written by `run.mjs`.

## Test runs

Before, on the stage-1-build baseline (build 8830b4f22def, the review 6 build), node
`test/builder/j26_radio_not_dice.mjs DIST`:

```
{"test":"J26 radio not dice","pass":false,"checks":{"no_pip_texture":false,"cabinet_wider_than_tall":false,"speaker_grille":false,"channel_dial":false,"knobs":false,"switches":false,"meter_or_lit_strip":false,"microphone":false,"coiled_lead":false,"switch_box":false,"parts_found":1},"failed":["no_pip_texture","cabinet_wider_than_tall","speaker_grille","channel_dial","knobs","switches","meter_or_lit_strip","microphone","coiled_lead","switch_box"],"pips":[{"name":"things radio","blobs":4}],"parts":1}
failed checks: no_pip_texture, cabinet_wider_than_tall, speaker_grille, channel_dial, knobs, switches, meter_or_lit_strip, microphone, coiled_lead, switch_box; names: things radio
exit=1
```

After, on this branch (build 97bc6cd3fb2c):

```
{"test":"J26 radio not dice","pass":true,"checks":{"no_pip_texture":true,"cabinet_wider_than_tall":true,"speaker_grille":true,"channel_dial":true,"knobs":true,"switches":true,"meter_or_lit_strip":true,"microphone":true,"coiled_lead":true,"switch_box":true,"parts_found":38},"failed":[],"pips":[],"parts":38}
exit=0
```

(The runs used `NODE_PATH=/opt/node-tools/node_modules` so the harness could find Playwright.)

## Oracles

`node test/oracles/A4a/run.mjs DIST --out lane/a4a-result.json` on this branch, both seeds 1990 and 20261207:

- A4a-O1 places on their plots: pass (all 19 places share 1 on both seeds).
- A4a-O2 doors whitelisted: pass (50 drawn, 28 owed, 0 missing on both seeds).
- A4a-O3 fixed-camera keyframes: false, with the only miss `judge owed: no verdicts record (A4A_VERDICTS)`, as
  its README says for a builder run; no machine screen failed (6 frames each seed, worst near black 0.1544, luma
  spread 33.55 or more). The judge's record belongs to the verifier.
- A4a-O4 no black frame: pass (worst near black 0.1547 and 0.1543 against 0.9).

Extra check: `test/builder/c5_grime_list.mjs DIST` passed on the new build with 655 pieces, none without grime bake
or macro row.

## Diff

```
git diff --stat origin/stage-1-build...HEAD
 lane/HANDOFF.md                           |  20 ++
 lane/REPORT.md                            |  83 +++++++
 lane/TASKS.md                             |   7 +
 lane/a4a-result.json                      | 349 ++++++++++++++++++++++++++++++
 lane/frames/office-counter-after.jpg      | Bin 0 -> 78111 bytes
 lane/frames/office-counter-before.jpg     | Bin 0 -> 77500 bytes
 lane/frames/office-radio-close-after.jpg  | Bin 0 -> 84197 bytes
 lane/frames/office-radio-close-before.jpg | Bin 0 -> 82941 bytes
 src/render/maptown.js                     | 172 +++++++++++++--
 test/builder/j26_look.mjs                 |  47 ++++
 test/builder/j26_radio_not_dice.mjs       | 135 ++++++++++++
 11 files changed, 799 insertions(+), 14 deletions(-)
```
