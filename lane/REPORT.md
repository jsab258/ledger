# J16b: the PageDown guard mended after the Claude check (slice 3, fix round 2)

Builds: before = 8a52457a764c, built from origin/flash-lane/J14 (9d50bb677); J16's un-mended guard =
5ab96a0545ce, built from de08c22cf; after = 867723797b1a, built from this branch (the source is slice 1's
code plus this round's comment-only edit in src/ui.js). All built with
`node build.mjs --out SCRATCH --ready-start /home/claude/ready-start`, exit 0. Every number is read from the
built page in Playwright through the J16 oracles.

## Fix round 2: the Claude check 2's points

1. MUST 1, status. The hand-off is `status: continue`, blocked on the verifier's Home ruling: task 1 is done
   for PageUp and PageDown but open for Home, because J14-O5 (restored, not to be softened) requires Home to
   land on index 0, the `subSize` select, which keeps its page keys. No Home filter was added to `src/ui.js`,
   as the check directs. The ruling is between (a) Home skips owning controls and J14-O5's Home and PageUp
   expectations move to index 3 (`chatterSubs`), or (b) accept the Home trap and record it.
2. MUST 2, diff stat. Regenerated with three dots, `git diff --stat origin/stage-1-build...HEAD`, after the last
   edit; the real output is pasted below. `build/briefs/verify.md` is not in it: that file belongs to
   stage-1-build since the merge-base, not to this branch.
3. NOTE 3, the J14-O5 PageUp pass. After Home, focus is on the `subSize` select, `ownsPageKeys` returns early,
   the key goes to the select and focus never moves, so "PageUp index 0 in sight" is a product of the Home trap,
   not evidence that PageUp pages. The real PageUp evidence is J14-O5's PageDown then End then PageUp sequence
   (index 34 then PageUp moves) and the PageUp steps in J16-O1 and O2.
4. NOTE 4, README. `test/oracles/J16/README.md` now says O5 is expected to fail until the Home ruling is made,
   so the red result on this branch is not read as a regression.

## Fix round 1: the Claude check's points

1. MUST 1, Home in Settings. Added `test/oracles/J16/o5-home-pagedown.mjs` (J16-O5): Home on Settings must
   land on a control that does not own the page keys, then PageDown must leave the `subSize` select unchanged
   and move the focus to another visible item. It fails on J14's build (Home lands on `subSize`, an owning
   select), on J16 un-mended (Home lands there and PageDown changes it Standard to Large with focus still on
   it) and on this branch (same as J16 un-mended). Home stays at index 0 because restored J14-O5 requires
   `seq.Home.index === 0` and may not be softened, so this check's Home trap is open here and flagged for the
   verifier, not decided by this slice. Options for the verifier: (a) amend J14-O5's Home and PageUp
   expectations to the first non-owning item (Settings index 3, `chatterSubs`), then change `src/ui.js`'s
   `targets` filter to cover Home as well (`code === 'PageUp' || code === 'PageDown' || code === 'Home'`);
   or (b) accept Home landing on the select and record it. The `src/ui.js` comment now names this conflict; no
   behaviour changed in this round.
2. MUST 2, diff stat. Regenerated after the last edit, from the committed tree; pasted in full below.
3. MUST 3, `build/briefs/verify.md`. The 2-line difference against `origin/stage-1-build` is inherited from
   the J14 branch base: J14 forked before advisor commit fcf703bac on stage-1-build (which rewrote the
   tracker paragraph), and neither J16 nor this slice touched the file (`git diff origin/flash-lane/J14..J16`
   is empty for it). It is not this slice's change and is outside the allowed paths, so it was not reverted.
4. NOTE 4, O3. Its header now says the text box and text area keep their text, the select may change its own
   choice (reported, not forbidden, matching `selectOk`), and a comment notes that the text box's
   `selStart === 4` after PageUp/PageDown rests on Chromium treating those keys as non-moving in a single-line
   input. README wording matches.
5. NOTE 5, O4. Its header now says why the typed text has no space (`Meridian1990`): the in-play key listener
   still prevents Space in the end-screen text area, a real defect kept as an observation for the next order.
6. NOTE 6, Task 4. O3 and O7 are now listed as not run with their reason, and `npm test` has its own result
   line and reason below.
7. NOTE 7, slider keys. J16-O1 and J16-O2 now install the key probe before the slider steps and require each
   slider Home, End, PageUp and PageDown to be unprevented for its own key (`lastKey`). Both pass on after and
   fail on J14's build (all four prevented there).

## Task 1: page keys never land on a control that eats them

File: `src/ui.js`. Result: done for PageUp and PageDown; open for Home, blocked pending the verifier's ruling
(not done, see MUST 1 above).

The panel's PageUp and PageDown choose their target from the panel items that do not own the page keys
(`items.filter((el) => !ownsPageKeys(el))`, falling back to the whole list if none). The active control's own
guard (return when the focused element owns the keys) is unchanged from J16, so a slider, select, text box or
text area that has the focus keeps its native keys. Choice: skipping owning controls, not focusing headings,
because it is a filter on the existing page-target list (smallest change), while heading focus would mean
making headings focusable in every panel and changing the arrow-key item order J14-O5 counts (35 items).
Evidence: J14-O5 on after PASS (PageDown scroll 0 to 471, End index 34 of 35 in sight, Home index 0, PageUp
index 0; the PageUp pass sits on the Home trap and does not show PageUp paging, see NOTE 3 in fix round 2); on
J16 un-mended 5ab96a0545ce FAIL (PageDown lands on the sensitivity slider, End/Home/PageUp stay
at index 12). J16-O5 Home-then-PageDown result: J14 FAIL (homeSafe false, pageOk true: PageDown prevented,
focus moved to `sens`, select stayed Standard), J16 un-mended FAIL (both false: PageDown unprevented, select
Standard to Large, focus stayed on it), after FAIL (both false, same as J16 un-mended); conflict as above.

## Task 2: J14-O5 put back

File: `test/oracles/J14/o5-page-keys.mjs`, restored to origin/flash-lane/J14's exact text (no diff against
J14; no ArrowDown step, no copied `editable()`). Result: PASS on after with no step added for the slider.

| build | J14-O5 |
|---|---|
| J16 un-mended 5ab96a0545ce | FAIL: PageDown lands on the slider; End index 12 (not 34), Home index 12 (not 0), PageUp index 12 |
| after 867723797b1a | PASS: PageDown moved and scrolled 0 to 471; End index 34 of 35 in sight; Home index 0 in sight; PageUp index 0 in sight (this PageUp pass comes from the Home trap, see NOTE 3, and is not evidence that PageUp pages) |

## Task 3: the cases the R15 check named (and the check's Home case)

Files: `test/oracles/J16/lib.mjs` (`installKeyProbe`/`lastKey` recording `defaultPrevented`),
`o1-title-page-keys.mjs`, `o2-play-page-keys.mjs`, `o3-title-controls.mjs` (new in slice 1),
`o4-end-textarea.mjs` (new in slice 1), `o5-home-pagedown.mjs` (new in this round), `run.mjs`, `README.md`.

Before = J14's build 8a52457a764c; after = this branch 867723797b1a. Whole J16 suite: before FAIL O1, O2, O3,
O4, O5 (exit 1); after PASS O1, O2, O3, O4 and FAIL O5 (exit 1; the flagged conflict, not a task 3 case).

- Text box (in-play talk box `#tin`), PageUp and PageDown, O2. Before: prevented true for both, caret 4
  stayed, text and focus unchanged; Home/End left caret 13 (fault). After: prevented false for both, caret 4,
  text `Meridian 1990` unchanged, focus on `#tin`; Home caret 0, End caret 13; PASS.
- Slider (brightness, title O1 and pause-settings O2), PageUp and PageDown, Home and End. Before: focus left
  the slider on End/Home/PageUp, values none there, PageDown value 1.00, all four keys prevented true. After:
  focus stayed on slider; End 1.4 (max), Home 0.7 (min); from mid 1.05 PageUp 1.10 and PageDown 1.05; all
  four keys unprevented false and code matching; PASS on both O1 and O2.
- Select (Settings `subSize`), PageUp and PageDown, O3. Before: prevented true, focus moved to `quality` on
  PageUp and `sens` on PageDown. After: prevented false, focus stayed on `subSize`, value changed by the
  control itself Standard to Large on PageDown (reported, not forbidden); PASS.
- Text area (title path, added by the oracle to the open Settings panel since the title has no text area of
  its own), PageUp and PageDown, O3. Before: prevented true, focus moved to `liveTalk` then `volMusic`, text
  unchanged. After: prevented false, focus stayed on `j16b-area`, text `Meridian1990` unchanged; PASS.
- Text area (in-play, real end-screen playtest box `data-pt="0"`, opened with the game's own end hook
  `G.hooks.end()`), PageUp and PageDown, O4. Before: prevented true both, focus stayed, text unchanged,
  caret 4. After: prevented false both, focus stayed, text unchanged, caret moved natively 4 to 0 (PageUp)
  and 0 to 12 (PageDown); PASS.
- Title screen's text box (added by the oracle to the open Settings panel on the title path, the only place a
  plain text box exists there), PageUp and PageDown, O3. Before: prevented true, focus moved to `liveTalk`
  then `volMusic`. After: prevented false, focus stayed on `j16b-text`, caret 4, text `Meridian1990`
  unchanged; PASS.
- Home then PageDown in Settings, O5 (this round's MUST 1 case). Before (J14): FAIL, Home lands on `subSize`
  select (index 0, owns keys), PageDown prevented and focus moves to `sens` (index 12), select stays
  Standard; J16 un-mended 5ab96a0545ce: FAIL, Home on select, PageDown unprevented moves select Standard to
  Large and focus stays; after: FAIL, same as J16 un-mended (conflict flagged above).

Observation for the next order, not part of this brief: in the end screen's text area the game's in-play key
listener still prevents Space (the typing return covers INPUT only), so a space cannot be typed there; left
untouched, and O4's header says why its text has no space.

## Task 4: the oracles and quick checks

- J16 run on after: PASS O1, PASS O2, PASS O3, PASS O4, FAIL O5 (flagged conflict), exit 1.
- J16 run on before (J14 8a52457a764c): FAIL O1, FAIL O2, FAIL O3, FAIL O4, FAIL O5, exit 1.
- J14 run on after: PASS O1, PASS O2, PASS O3, PASS O5, exit 0.
- J14-O5 on J16's un-mended build 5ab96a0545ce: FAIL, as in the Task 2 table.
- A1 quick oracles on after, as the A1 README and J16 ran them (`LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules`,
  `--ready-start /home/claude/ready-start`, `--only O1,O2,O4,O5,O6,O8,O9,O10,O11`): 9 of 9 PASS (O1, O5, O8,
  O4, O6, O2, O9, O10, O11); O5 determinism lint passed.
- A1-O3: not run. One game week (1,209,600 steps) twice from one seed: the first of the two long runs
  outside the quick set.
- A1-O7: not run. Save at two game hours, play one hour, restore, play the same hour: the second long run
  outside the quick set.
- `npm test`: not run. Not runnable in this sparse worktree: `package.json`'s chain needs `test/*.mjs`
  (same_week.mjs, week.mjs, arrivals.mjs and the rest), which are not in the sparse copy (only test/drivers,
  test/oracles and test/builder are present). The J16 and A1 READMEs name only their own run commands; J14 has
  no README in the repository.

## git diff --stat origin/stage-1-build...HEAD

(regenerated after the last edit in fix round 2)

```
 lane/BASE-HANDOFF.md                    |  28 +++++
 lane/CRITIQUE.md                        |  18 ++++
 lane/HANDOFF.md                         |  26 +++++
 lane/REPORT.md                          | 186 ++++++++++++++++++++++++++++++++
 lane/STATE.json                         |  42 ++++++++
 lane/TASKS.md                           |   8 ++
 lane/drivers/check-css.mjs              |   5 +
 lane/drivers/lib.mjs                    |  75 +++++++++++++
 lane/drivers/measure-settings.mjs       |  40 +++++++
 lane/drivers/measure-settings2.mjs      |  37 +++++++
 lane/drivers/measure-settings3.mjs      |  17 +++
 lane/drivers/measure-settings4.mjs      |  17 +++
 lane/drivers/measure-talk.mjs           |  43 ++++++++
 lane/drivers/measure.mjs                |  33 ++++++
 lane/drivers/phase.mjs                  |   7 ++
 lane/drivers/settings-factor.mjs        |  17 +++
 lane/drivers/try-css.mjs                |  18 ++++
 lane/drivers/try-talk.mjs               |  21 ++++
 lane/frames/01-j14-talk-640.jpg         | Bin 0 -> 29645 bytes
 lane/frames/02-j14-talk-1280.jpg        | Bin 0 -> 93409 bytes
 src/index.html                          |  14 ++-
 src/main.js                             |   9 +-
 src/player.js                           |   9 +-
 src/ui.js                               |  37 +++++++
 test/oracles/J14/lib.mjs                |  25 +++++
 test/oracles/J14/o1-title-fits.mjs      |  46 ++++++++
 test/oracles/J14/o2-talk-words.mjs      |  60 +++++++++++
 test/oracles/J14/o3-small-window.mjs    |  99 +++++++++++++++++
 test/oracles/J14/o5-page-keys.mjs       |  68 ++++++++++++
 test/oracles/J14/run.mjs                |  36 +++++++
 test/oracles/J16/README.md              |  36 +++++++
 test/oracles/J16/lib.mjs                |  40 +++++++
 test/oracles/J16/measure-target.mjs     |  55 ++++++++++
 test/oracles/J16/o1-title-page-keys.mjs | 106 ++++++++++++++++++
 test/oracles/J16/o2-play-page-keys.mjs  | 154 ++++++++++++++++++++++++++
 test/oracles/J16/o3-title-controls.mjs  |  94 ++++++++++++++++
 test/oracles/J16/o4-end-textarea.mjs    |  56 ++++++++++
 test/oracles/J16/o5-home-pagedown.mjs   |  75 +++++++++++++
 test/oracles/J16/run.mjs                |  38 +++++++
 39 files changed, 1689 insertions(+), 6 deletions(-)
```
