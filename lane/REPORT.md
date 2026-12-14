# J16b: the PageDown guard mended after the R15 Claude check

Builds: before = 8a52457a764c, built from origin/flash-lane/J14 (9d50bb677); J16's un-mended guard =
5ab96a0545ce, built from de08c22cf; after = 867723797b1a, this branch. All built with
`node build.mjs --out SCRATCH --ready-start /home/claude/ready-start`, exit 0. Every number is read from the
built page in Playwright through the J16 oracles.

## Task 1: page keys never land on a control that eats them

File: `src/ui.js`. Result: done.

The panel's PageUp and PageDown now choose their target from the panel items that do not own the page keys
(`items.filter((el) => !ownsPageKeys(el))`, falling back to the whole list if there is none). Home and End still
take the first and last item, as J14-O5 checks. The active control's own guard (return when the focused element
owns the keys) is unchanged, so a slider, select, text box or text area that has the focus keeps its native keys.

Choice: skipping owning controls, not focusing panel headings. Reason: the skip is a filter on the existing page
target list (the smallest change), while heading focus would mean making every `<h1>`/`<h2>` focusable in every
panel, adding focus styling and changing the arrow-key item order that J14-O5 counts (35 items). Evidence: with
the restored J14-O5 test, PageDown from item 11 of Settings lands at scrollTop 471 on a non-owning item and End
then lands on Back (index 34 of 35); on J16's un-mended build 5ab96a0545ce the same test fails, PageDown landing
on the sensitivity slider so End leaves its value at index 12 and Home cannot move it.

## Task 2: J14-O5 put back

File: `test/oracles/J14/o5-page-keys.mjs` restored to origin/flash-lane/J14's text (the J16 edits, the
`editable()` copy of `ownsPageKeys` and the ArrowDown loop, are gone; no diff against J14's file).

| build | J14-O5 |
|---|---|
| J16 un-mended 5ab96a0545ce | FAIL: PageDown lands on the slider; End index 12 (not 34), Home index 12 (not 0), PageUp index 12 |
| after 867723797b1a | PASS: PageDown moved and scrolled 0 to 471; End index 34 of 35 in sight; Home index 0 in sight; PageUp index 0 in sight |

## Task 3: the cases the R15 check named

Added `installKeyProbe`/`lastKey` in `test/oracles/J16/lib.mjs`: it records whether the game called
`preventDefault` on each PageUp/PageDown/Home/End press, so a text box that "looked unchanged" because the key
was prevented is told from one that kept the key. New `test/oracles/J16/o3-title-controls.mjs` (O3) and
`o4-end-textarea.mjs` (O4); O2 in `o2-play-page-keys.mjs` now also requires the talk box's PageUp and PageDown
to be unprevented; `run.mjs` runs O1 to O4; README updated.

- Text box (in-play talk box `#tin`), PageUp and PageDown: before prevented true, caret 4 stayed, focus stayed;
  after prevented false, caret 4, focus stayed, text unchanged. Fails before (prevented), passes after.
- Slider (brightness, title and pause Settings), PageUp and PageDown: before focus left the slider, PageUp
  onSlider false, PageDown value 1.00; after focus on slider, PageUp raised the value, PageDown lowered it, and
  the slider now keeps the keys unprevented. Fails before, passes after (O1 and O2).
- Select (Settings `subSize`), PageUp and PageDown: before prevented true, focus moved to `quality` and `sens`;
  after prevented false, focus stayed, PageUp changed Standard to Small and PageDown back to Large.
- Text area (title path, added by the oracle to the open Settings panel since the title has no text area of its
  own): before prevented true, focus moved to `liveTalk` and `volMusic`; after prevented false, focus stayed,
  text unchanged, caret moved natively (4 to 0, 0 to 12).
- Text area (in-play, real end-screen playtest box `data-pt="0"`, opened with the game's own end hook
  `G.hooks.end()`): before prevented true; after prevented false, focus stayed, text unchanged, caret moved
  natively (4 to 0, 0 to 12).
- Title screen's text box (added by the oracle to the open Settings panel on the title path, the only place a
  plain text box exists there): before prevented true, focus moved to `liveTalk` then `volMusic`; after
  prevented false, focus stayed, caret 4 stayed, text unchanged.

Both runs, whole suite:

Before (origin/flash-lane/J14, 8a52457a764c): FAIL O1, FAIL O2, FAIL O3, FAIL O4 (exit 1).
After (867723797b1a): PASS O1, PASS O2, PASS O3, PASS O4 (exit 0).

Observation for the next order, not part of this brief: in the end screen's text area the game's in-play key
listener still prevents Space (the typing return covers INPUT only), so a space cannot be typed there; left
untouched.

## Task 4: the oracles and quick checks

- J16 run on after: 4 of 4 PASS (O1, O2, O3, O4). On before: 0 of 4.
- J14 run on after: 4 of 4 PASS (O1, O2, O3, O5). O5 on J16's un-mended build: FAIL as shown above.
- A1's quick oracles on after, as the A1 README and J16 ran them (`LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules`,
  `--ready-start /home/claude/ready-start`, `--only O1,O2,O4,O5,O6,O8,O9,O10,O11`, leaving out the two week-long
  runs O3 and O7): 9 of 9 PASS. O5 determinism lint passed.
- The J16 and A1 READMEs name only their own run commands; the sparse copy has no `test/*.mjs`, so `npm test`
  could not be run from it. J14 has no README in the repository.

## git diff --stat against origin/stage-1-build

`git diff --cached --stat origin/stage-1-build` (this slice's staged files against the stage-1 base; includes
J14's and J16's earlier oracles because the branch starts from J16's branch):

```
 build/briefs/verify.md                  |   2 +-
 lane/BASE-HANDOFF.md                    |  26 ++++++
 lane/HANDOFF.md                         |  28 ++++++
 lane/REPORT.md                          | 102 ++++++++++++++++++++++
 lane/STATE.json                         |  25 ++++++
 lane/TASKS.md                           |  10 +++
 lane/drivers/check-css.mjs              |   5 ++
 lane/drivers/lib.mjs                    |  75 ++++++++++++++++
 lane/drivers/measure-settings.mjs       |  40 +++++++++
 lane/drivers/measure-settings2.mjs      |  37 ++++++++
 lane/drivers/measure-settings3.mjs      |  17 ++++
 lane/drivers/measure-settings4.mjs      |  17 ++++
 lane/drivers/measure-talk.mjs           |  43 +++++++++
 lane/drivers/measure.mjs                |  33 +++++++
 lane/drivers/phase.mjs                  |   7 ++
 lane/drivers/settings-factor.mjs        |  17 ++++
 lane/drivers/try-css.mjs                |  18 ++++
 lane/drivers/try-talk.mjs               |  21 +++++
 lane/frames/01-j14-talk-640.jpg         | Bin 0 -> 29645 bytes
 lane/frames/02-j14-talk-1280.jpg        | Bin 0 -> 93409 bytes
 src/index.html                          |  14 ++-
 src/main.js                             |   9 +-
 src/player.js                           |   9 +-
 src/ui.js                               |  35 ++++++++
 test/oracles/J14/lib.mjs                |  25 ++++++
 test/oracles/J14/o1-title-fits.mjs      |  46 ++++++++++
 test/oracles/J14/o2-talk-words.mjs      |  60 +++++++++++++
 test/oracles/J14/o3-small-window.mjs    |  99 ++++++++++++++++++
 test/oracles/J14/o5-page-keys.mjs       |  68 +++++++++++++++
 test/oracles/J14/run.mjs                |  36 ++++++++
 test/oracles/J16/README.md              |  26 ++++++
 test/oracles/J16/lib.mjs                |  40 +++++++++
 test/oracles/J16/measure-target.mjs     |  55 ++++++++++++
 test/oracles/J16/o1-title-page-keys.mjs | 100 ++++++++++++++++++++++
 test/oracles/J16/o2-play-page-keys.mjs  | 149 ++++++++++++++++++++++++++++++++
 test/oracles/J16/o3-title-controls.mjs  |  89 +++++++++++++++++++
 test/oracles/J16/o4-end-textarea.mjs    |  54 ++++++++++
 test/oracles/J16/run.mjs                |  37 +++++++
 38 files changed, 1467 insertions(+), 7 deletions(-)
```

This slice's own changes: `src/ui.js` (the page-target skip), `test/oracles/J14/o5-page-keys.mjs` (restored to
J14's text), `test/oracles/J16/lib.mjs` (key probe), `test/oracles/J16/o2-play-page-keys.mjs` (unprevented
checks), `test/oracles/J16/o3-title-controls.mjs` and `o4-end-textarea.mjs` (new), `test/oracles/J16/run.mjs`
(O3, O4 registered), `test/oracles/J16/README.md`, `lane/REPORT.md`, `lane/TASKS.md`.
