# J14: the four small screen faults, mended with a test each

Build 8a52457a764c (branch lane-J14, from stage-1-build; `node build.mjs --out SCRATCH/dist --ready-start
/home/claude/ready-start`, exit 0). All pictures and numbers are from the built page in Playwright at the
window named. The tests are test/oracles/J14/o1, o2, o3 and o5, run as `node test/oracles/J14/run.mjs DIST`.

## F1: the title's foot blurb cut off at 1280 by 720

- Cause: the title is a fixed, centred column whose vertical spacing is tuned for a taller page. At 24 px
  text its content was 829 px tall in a 720 px window (cover top -54.7, foot blurb bottom 774.7), the flex
  box overflowed both edges, and there was no scroll box, so the last lines of the blurb could not be
  reached.
- Change (src/index.html): the title column now scrolls from the top (`overflow-y:auto`,
  `justify-content:safe center`, so it stays centred when it fits and starts at the top when it does not),
  and a `max-height:800px` block tightens the cover's padding, the menu's gap and margin, the buttons'
  vertical padding and the blurb's margin. Type sizes are untouched: nothing goes under the house floor.
- Test: J14-O1 at 1280 by 720: the cover, every `#tmenu` item, the read-aloud box and the whole foot blurb
  lie inside the window, and the title does not scroll.
- Before: FAIL, cover top -54.7, foot bottom 774.7, title content 775 vs 720. After: PASS, cover 25.3 to
  196.5, menu 204.5 to 562, foot 570 to 694.7, read-aloud box 631.6 to 704, content 720 = window.

## F2: the talk's "Say something in your own words" label clipped

- Cause: the own-words input shared one row with Say, Leave and Report a line. At the house floor its
  placeholder is 460.5 px wide, but the input had only 329 px of content, so the browser clipped it to
  "Say something in your ow".
- Change (src/index.html): the input takes its own row (`flex:1 1 100%`), the buttons wrap beneath it. At
  1280 the box now has 506 px of content for a 460.5 px label.
- Test: J14-O2: walk to Sheila with the frozen driver, press E, then measure the placeholder with the
  input's computed font on a canvas; it must be no wider than the content width, the label must be the full
  words, and the box must sit inside the talk panel.
- Before: FAIL, text 460.5 in 329 (clipped by 131.5). After: PASS, text 460.5 in 506.

## F3: at 640 by 360 the title runs off both edges and the talk's top is above the window

- Cause: the same title column, with no scroll box, put New game at y -44.3 (its centre -18.7, so a mouse
  cannot click it) and Quit and the read-aloud box below 360. The talk is a fixed panel bottom-anchored at
  20 px with no height limit: at 640 by 360 it was 654.8 px tall with its top at -314.8, and no part of
  it could scroll.
- Change: the title scroll (F1) also makes every item reachable from the top at any size; the talk gets
  `max-height:calc(100vh - 40px);overflow-y:auto`, so it stops at the window's edge and scrolls inside
  itself.
- Test: J14-O3 at 640 by 360: every title item is scrolled into the window and found whole; the mouse
  clicks New game's centre and the ferry starts (door control cutScene true); with a talk open at this
  size the panel lies inside the window, and its speaker line and its own-words box are each scrolled into
  sight.
- Before: FAIL, New game, Credits, Quit and the read-aloud box unreachable, foot blurb below 360, New game
  refused at y -18.7; talk panel top -314.8. After: PASS, all nine items and the blurb reachable, click at
  (320, 20.4) starts the game, talk panel 20 to 340 with its inside scrollable.
- Note: a 640 by 360 window cannot hold nine 24 px items, the cover and the blurb at once, and a page
  cannot resize its own window. The title therefore scrolls from the top rather than fitting: every item
  can be seen, focused and clicked, which is the harm the finding names.

## F5: PageDown in Settings moves the view away from the focused control; Home and End do nothing

- Cause: the panel's key handling knew Up, Down, Tab, Enter, Space and E but not PageDown, PageUp, Home or
  End. The browser scrolled the panel's own box alone, leaving the focus where it was, and Home and End
  were not the game's at all.
- Change: src/ui.js now handles the four page keys in every panel: PageDown moves the focus to the first
  item below the visible box, PageUp to the last above it, Home to the first item, End to the last, each
  scrolled into sight. src/main.js (the title) and src/player.js (play) pass the keys through and stop
  the browser's own scroll.
- Test: J14-O5: launch, open Settings, walk the focus down 12 times, then press PageDown, End, Home,
  PageUp with real key events; after each, the focused control must be fully inside the box's visible
  area; PageDown must move the focus (or leave both alone), End must reach the last item, Home the first.
- Before: FAIL, End left the focus off the box (active top 10.1 against a box top of 14; in a longer
  run, -730.9) and Home left the focus where it was. After: PASS, PageDown focus moves (scroll 0 to 429),
  End reaches the last item (index 34 of 35) in sight, Home the first (index 0), PageUp stays on it.

## Checks

- J14 suite on the mended build: `node test/oracles/J14/run.mjs SCRATCH/dist` PASS O1, O2, O3, O5.
- The same four on the build before the mends (24b1aa03c480): FAIL each, with the numbers above.
- A1: O1, O4, O6, O7, O8 and O2 pass on the mended build. O5 (determinism lint) failed only because the
  run had no acorn on the path it searches; with `LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules`
  it exits 0 ("0 in 122 simulation files"). O3 (the game week), O9, O10 and O11 were still running at the
  slice's wrap-up and are the first thing slice 2 finishes.
- C5 not run yet; it is slice 2's next check.
- Frame times: no step, render or draw code was touched; all four mends are stylesheet rules and key
  handling. A1-O2's tick budget passed on the mended build. A like-for-like before-and-after frame time
  was not measured before wrap-up; it is owed with C5 in slice 2.

## Files changed

- src/index.html (title scroll and short-window spacing, talk height and scroll, own-words row)
- src/ui.js (the four page keys in panels)
- src/main.js (the title passes page keys and stops their default)
- src/player.js (play passes page keys and stops their default)
- test/oracles/J14/lib.mjs, o1-title-fits.mjs, o2-talk-words.mjs, o3-small-window.mjs, o5-page-keys.mjs, run.mjs
