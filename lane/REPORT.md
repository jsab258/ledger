# J16: the PageDown fix made safe for text boxes and sliders

Build 5ab96a0545ce (branch lane-J16, from J14's mended branch; `node build.mjs --out SCRATCH/after
--ready-start /home/claude/ready-start`, exit 0). The build before the guard is 8a52457a764c, built from
9d50bb677 (this branch before J16's commits) with the same command. Every number below is read from the built
page in Playwright.

## The fault

R14's review of J14 (`git show origin/flash-lane/R14:lane/REVIEW.md`) found that the F5 mend in `src/ui.js`
took Home, End, PageUp and PageDown from text boxes and probably sliders. The page-key block in the panel had no
typing guard, `src/main.js` prevented the four keys on every target while a title box was open, and
`src/player.js` whitelisted them past its typing return and then prevented their browser action. In a text box
the caret stayed where it was; on a slider the value stayed and the focus jumped to the panel's last or first
item. The in-play modal path (player.js) had no test.

## The change

- `src/ui.js`: `ownsPageKeys(el)` is true for a text box (every input type except checkbox, radio, button,
  submit, reset and image), a text area, a select, or anything editable. The panel's page-key block returns
  before moving the focus when the active element owns the keys.
- `src/main.js` (the title path): a page key whose target or active element owns the keys returns before
  `preventDefault` and before `uiKey`, so the browser's own action stands.
- `src/player.js` (the in-play path): the same guard at the top of the keydown listener, before the typing
  return and the `preventDefault`. Checkboxes, radios and buttons keep the panel's page-key navigation.

## The tests

`test/oracles/J16/run.mjs DIST` runs two oracles, each in its own process.

### J16-O1: the title path (main.js)

Open the title, click Settings. With the brightness slider focused:

| key | before (8a52457a764c) | after (5ab96a0545ce) |
|---|---|---|
| End | focus jumped to Back (index 34 of 35), value stayed 1.00 | focus stayed on the slider, value 1.40 (max) |
| Home | focus jumped to the first item (subSize, index 0) | focus stayed on the slider, value 0.70 (min) |
| PageUp from 1.05 | focus off the slider, value unchanged | focus on the slider, value 1.10 |
| PageDown from 1.05 | focus on the slider again, value 1.00 | focus on the slider, value 1.05 |

PageUp after End: with a checkbox focused, End put the focus on the last item (index 34 of 35, in sight);
PageUp then moved it to index 23 (`liveTalk`), also in sight. Before and after agree on this part; the before
build's O5 only pressed PageUp from the first item, where a no-op passed, which is why this check is added.

Before: FAIL (the slider's `End` step alone fails: `onSlider` false, index 34). After: PASS.

### J16-O2: the in-play modal path (player.js)

Walk to Sheila with the frozen S01 driver, press E to open the talk, type "Meridian 1990" in the own-words box.

| key | before | after |
|---|---|---|
| Home | caret stayed at 13 | caret moved to 0 |
| End | caret stayed at 13 | caret moved to 13 (the end) |
| PageUp with caret at 4 | caret 4, text unchanged | caret 4, text unchanged |
| PageDown with caret at 4 | caret 4, text unchanged | caret 4, text unchanged |

The text stayed "Meridian 1990" throughout, and the focus stayed in `#tin` after every key.

Then leave the talk (Esc), open the pause menu (Esc) and its Settings. The brightness slider behaves as on the
title path: before, End moved the focus to Back and left the value at 1.00; after, End set the value to 1.40
with the focus on the slider, Home set it to 0.70, PageUp raised 1.05 to 1.10, PageDown lowered it to 1.05.
End then PageUp moved the panel focus from index 34 to index 23, in sight.

Before: FAIL (the text box's Home leaves the caret at 13; the slider's End leaves the focus off the slider).
After: PASS.

## The button hit target (R14's F2 question)

The house floor is `production/lane/design-proof/sources/a11y-pc.json` AX-028 (Game Accessibility Guidelines
basic): "Menu targets are at least 44 px at 1080p and not packed together." Measured on the built title with
`test/oracles/J16/measure-target.mjs` at 1280 wide:

| window height | menu button height | width (smallest) | gap between buttons | meets 44 px |
|---|---|---|---|---|
| 720 | 41.2 px | 250 px | 4 px | no, 2.8 px short |
| 800 | 41.2 px | 250 px | 4 px | no, 2.8 px short |
| 900 | 51.2 px | 250 px | 8 px | yes |
| 1080 | 51.2 px | 250 px | 8 px | yes |

The 4 px vertical padding of J14's short-window block gives 24 px text at 1.3 line height plus 8 px padding and
a border: 41.2 px tall, not the review's estimate of 36. Width and the 900 px window meet the floor; the short
windows do not. This is a measured shortfall, not a new fault: meeting 44 px at 720 would make the title scroll
(or need a further design change), and J14-O1 requires the title not to scroll at exactly 720. The number is
reported for the verifier's decision.

## Checks

- J16 on the after build: PASS O1, O2. On the before build (8a52457a764c): FAIL O1, O2, for the reasons above.
- J14 on the after build: PASS O1, O2, O3, O5. J14-O5 needed one test change because PageDown now lands on the
  sensitivity slider, which keeps its own End; the test steps off an editable control with one ArrowDown before
  its End/Home/PageUp checks. The mended behaviour it tests is unchanged; its full sequence passes (PageDown
  moved the focus, End index 34 of 35, Home index 0, PageUp index 0).
- A1 on the after build, as J14 ran it (`LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules`, `--ready-start
  /home/claude/ready-start`): 11 of 11 PASS (O1, O2, O3, O4, O5, O6, O7, O8, O9, O10, O11); O5's determinism
  lint reads "0 in 122 simulation files".
- C5 on the after build, as J14 ran it: 6 of 8 PASS (O1, O2, O3, O4, O5, O7). O6 (the grey-day rubric) and O8
  (cues under three colour-blind simulations) FAIL only on "judge owed": the records C5_VERDICTS and
  C5_AX11_VERDICTS need a person's verdicts and do not exist in this container. Their own numbers are gathered
  (O6: six keyframes a seed, near-black 0.0076 to 0.1545; O8: 40 frames, every cue listed), the same two as J14
  reported on the mended and the pre-mend builds.

## Files changed

- `src/ui.js` (the guard helper and the panel's page-key check)
- `src/main.js` (the title's page-key guard)
- `src/player.js` (the in-play page-key guard)
- `test/oracles/J16/lib.mjs`, `run.mjs`, `o1-title-page-keys.mjs`, `o2-play-page-keys.mjs`,
  `measure-target.mjs` (new)
- `test/oracles/J14/o5-page-keys.mjs` (steps off an editable control before its End/Home/PageUp checks)
