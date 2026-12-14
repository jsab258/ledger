# J16c: the page keys finished with the advisor's ruling on Home

Builds: before = origin/flash-lane/J16b (3083d1a4a), built into the scratchpad with bundle id 867723797b1a;
after = this branch (lane-J16c), built the same way with bundle id 4196634f66a9. Both built with
`node build.mjs --out SCRATCH --ready-start /home/claude/ready-start`, exit 0. Oracles read the built page in
Playwright; the results below are from those runs.

## Task 1: Home and End follow the ruling

File: `src/ui.js` (panel page-key block in `key`). Result: done. All four page keys now choose their target from
`items.filter((el) => !ownsPageKeys(el))`, the same list for PageUp, PageDown, Home and End; Home takes the first
item in it and End the last. If every item owns the page keys the list is empty and the function returns true
without moving focus, as the ruling says. This block is the one path every panel and menu the page keys move
through uses, so the settings panel and every other panel take the rule. The old Home/End shortfall note was
replaced by the ruling note. `src/main.js` and `src/player.js` still leave the page keys to a focused owning
control as before.

## Task 2: J14-O5 changed as the ruling says

File: `test/oracles/J14/o5-page-keys.mjs`. Result: done. The Home and End expectations move from index 0 and
the last item to the first and last item that does not own the page keys (PageUp's index 0 expectation is the
same first non-owning item, since PageUp from the top stays on it); the oracle's own measured first non-owning
item in Settings is index 3 and the last is index 34. The header comment cites the advisor's ruling of 14 Dec
2026 and says this is the advisor's change to the test, not a softening. No step or sequence was added or
removed.

- Before (J16b build 867723797b1a): J14-O5 FAIL; Home index 0 (not 3), PageUp index 0 (not 3), End index 34 of
  35 in sight, PageDown moved focus and scrolled 0 to 471.
- After (build 4196634f66a9): J14-O5 PASS; PageDown moved focus and scrolled 0 to 471, End index 34 in sight,
  Home index 3 (firstFree 3) in sight, PageUp index 3 in sight.

## Task 3: the named case, Home then PageDown

Files: `test/oracles/J16/o5-home-pagedown.mjs` (rewritten), `test/oracles/J16/README.md` (O5 text and summary
updated), `test/oracles/J16/lib.mjs` (key probe from J16b, unchanged). Result: done. The case presses Home on the
Settings panel, then PageDown, and asserts Home lands on the first non-owning item in sight, PageDown is taken
by the panel (prevented true), moves focus to another non-owning item in sight, scrolls the panel, and leaves the
subtitle size select unchanged. It also checks the ruling's second sentence: with the panel's items replaced by
a slider, a text box and a select (all owning) and no focus in the book, Home and End leave focus on the page
body.

- Before (J16b build 867723797b1a): FAIL. Home landed on the subSize select (index 0, owning, visible); the
  following PageDown was not prevented, focus stayed on the select, and the select changed Standard to Large.
  In the all-owning menu Home and End moved focus into an INPUT inside the book.
- After (build 4196634f66a9): PASS. Home landed on chatterSubs (index 3, checkbox, non-owning, visible);
  PageDown was prevented true, moved focus to invertY (index 13, checkbox, non-owning, visible), scrolled the
  panel 0 to 471, and the subtitle size select stayed Standard. In the all-owning menu Home and End left focus on
  BODY.

## Task 4: oracles run

- J16 on before (J16b 867723797b1a): PASS O1, PASS O2, PASS O3, PASS O4, FAIL O5, exit 1.
- J16 on after (4196634f66a9): PASS O1, PASS O2, PASS O3, PASS O4, PASS O5, exit 0.
- J14 on before (J16b 867723797b1a): PASS O1, PASS O2, PASS O3, FAIL O5, exit 1 (O5 fails because the changed
  test expects the ruling's non-owning landing and J16b's Home is still index 0).
- J14 on after (4196634f66a9): PASS O1, PASS O2, PASS O3, PASS O5, exit 0.
- J16b's new cases O3 (title path controls) and O4 (end-screen text area) pass on both builds.

## git diff --stat origin/stage-1-build...HEAD

(three dots: this branch's own change from the merge-base)

```
 lane/BASE-HANDOFF.md                    |  28 ++++++
 lane/CRITIQUE.md                        |  18 ++++
 lane/HANDOFF.md                         |  20 +++++
 lane/REPORT.md                          | 104 +++++++++++++++++++++
 lane/STATE.json                         |  74 +++++++++++++++
 lane/TASKS.md                           |   8 ++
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
 src/ui.js                               |  37 ++++++++
 test/oracles/J14/lib.mjs                |  25 ++++++
 test/oracles/J14/o1-title-fits.mjs      |  46 ++++++++++
 test/oracles/J14/o2-talk-words.mjs      |  60 +++++++++++++
 test/oracles/J14/o3-small-window.mjs    |  99 ++++++++++++++++++++
 test/oracles/J14/o5-page-keys.mjs       |  86 ++++++++++++++++++
 test/oracles/J14/run.mjs                |  36 ++++++++
 test/oracles/J16/README.md              |  43 +++++++++
 test/oracles/J16/lib.mjs                |  40 +++++++++
 test/oracles/J16/measure-target.mjs     |  55 ++++++++++++
 test/oracles/J16/o1-title-page-keys.mjs | 106 ++++++++++++++++++++++
 test/oracles/J16/o2-play-page-keys.mjs  | 154 ++++++++++++++++++++++++++++++++
 test/oracles/J16/o3-title-controls.mjs  |  94 +++++++++++++++++++
 test/oracles/J16/o4-end-textarea.mjs    |  56 ++++++++++++
 test/oracles/J16/o5-home-pagedown.mjs   | 104 +++++++++++++++++++++
 test/oracles/J16/run.mjs                |  38 ++++++++
 39 files changed, 1687 insertions(+), 6 deletions(-)
```
