# R14 review of the four screen-fault mends (J14)

I read the diff and REPORT.md only; I did not run the build. The mends for F1, F2 and F3 are sound. The F5 mend takes Home, End, PageUp and PageDown away from text boxes and probably from sliders, and no test covers that.

## F1: title foot blurb cut off at 1280 by 720

**Cause and size of change.** The change is at the cause: a fixed, centred flex column with no scroll box. `overflow-y:auto` with `justify-content:safe center` is the right fix for the unreachable content. The old `justify-content:center` line is kept as a fallback, which is correct.

The `@media (max-height:800px)` block is a second, design-level change. It tightens cover padding, menu gap, button padding and blurb margin so the title fits without scrolling at 720. That is reasonable, but it is more than the scroll fix needs.

**Side effects.**
- No font sizes change, so the type floor holds.
- The button padding drops to 4px vertical, giving roughly 36 px tall buttons (357 px for 9 items with 4 px gaps). That is a smaller hit target on every window up to 800 px tall, and the REPORT does not check it against any house target minimum. Please confirm.
- The fit is exact (scrollH 720 = clientH 720), with no slack. Any larger text setting or font fallback now scrolls instead of fitting. That is a safe failure, but the "fits" claim is brittle.
- `#title` is now a scroll container, so the absolutely positioned "Read the menus aloud?" button (width ≥1240) anchors to the container's first screen and scrolls with the content. It does not overlap at 1280 by 720: the foot box spans 570 to 695 and the offer box 632 to 704, but they are horizontally apart. Short windows at 1240–1300 wide were not tried.
- Heights of 801–828 px are not tightened, but they now scroll rather than clip, so they are reachable.

**Test (O1).** It fails on the fault (cover top -54.7, foot bottom 774.7) and passes on the mend. It checks rects and that the title does not scroll. It is checked only at 1280 by 720.

## F2: own-words label clipped

**Change.** `flex:1 1 100%` on `#talk .inrow input` gives the input its own row. It is at the cause (a shared flex row), minimal, and scoped to `#talk`. The 506 px content width against a 460.5 px label is real.

**Problems.**
- The CSS comment says the label is drawn whole "at any window width". That is not true. Below roughly 500 px of viewport width the content width falls under 460 px and the label clips again. Only 1280 was tested.
- The mend adds a row to the talk panel. Together with the F3 height cap (680 px at 720), the panel may now scroll in the default window. The REPORT never gives the 1280 by 720 panel height.

**Test (O2).** It really fails before (460.5 in 329) and passes after. Asserting the exact label text blocks the "shorten the words" cheat. The canvas measurement uses the computed font. It does not check that Say, Leave and Report still lie inside the panel after wrapping.

## F3: 640 by 360

**Title.** This is fixed by the F1 scroll, as the REPORT says. The click at (320, 20.4) really starts the game (`cutScene` true), which is a good end-to-end check.

**Talk.** `max-height:calc(100vh - 40px);overflow-y:auto` is at the cause and small.

**Concerns.**
- `100vh` overstates the visible height on mobile browsers.
- `#dialog` shares the same positioning and is not capped. This is acceptable if the finding named only the talk.
- After a new reply arrives the scroll position is not managed, which was not examined.

**Test (O3).** It fails on the fault, but it is weaker than it looks.
- Both title and talk checks use programmatic `scrollIntoView` and `scrollTop = …`, which work even on `overflow:hidden`. A mend that made the panels unscrollable by a user would still pass. Nothing asserts computed `overflow-y` or a real wheel or key scroll.
- The talk is opened at 1280 by 720 and then resized, rather than opened at 640 by 360.

## F5: page keys in panels

This is the problem fault. The mend is a reasonable idea (move focus and view together), but it is broader than the finding and it regresses text entry.

**Text boxes lose Home, End, PageUp and PageDown.**
- `player.js` used to return early when the target was an INPUT, so these keys fell through to the browser. They are now whitelisted, routed to `ui.key`, and `preventDefault`ed when `ui.modal` is set.
- `main.js` does the same: `inInput` is already in the `preventDefault` condition, and the page keys now go to `uiKey`.
- The new `ui.js` block has no `!typing` guard, unlike the Space/E branch beside it. In the own-words box, the name field or any other text input, Home and End now throw focus to the first or last panel item instead of moving the caret. That contradicts the existing comment in `main.js`: "Typing in a box is left alone."
- Range and select controls are likely hit too. Home and End are their native min/max keys. O5's own item list includes `input` and `select`, so such controls plausibly sit in Settings.
- Whether the text box or the slider case bites depends on what lives in the panels, which I could not see. The code path is plain, though.

**Smaller issues.**
- Home focuses the first item with `scrollIntoView({block:'nearest'})`, so any heading or intro text above that item stays hidden. It does not scroll to the top.
- The visibility test in `ui.js` uses the border-box rect, while the test uses `clientHeight`.

**Test (O5).**
- It does fail on the fault, because End left the focus off the last item.
- It enters Settings from the title, so it exercises the `main.js` path only. The `player.js` in-play modal change is untested.
- The PageUp check (index 0 after Home) is satisfied by a no-op.
- No test covers typing in an input or a slider.

## Other points

- The test files say "read-only to the builder", yet the same model wrote both the tests and the mends. The tests are therefore not independent evidence.
- The REPORT calls the media query a "`max-height:800px` block" and cites branch lane-J14, while the diff names flash-lane/J14. These are trivial naming mismatches.
- A1 passes 11/11. C5 O6 and O8 fail on "judge owed", the same as before the mends, so they are not the mends' fault. Still, C5 is not fully green.
- No test covers the other screens or window sizes between 640 by 360 and 1280 by 720.

VERDICT: PARTLY — F1, F2 and F3 can go in (after checking the button hit-target size), but the build should not take the branch as it stands because the F5 mend steals Home, End, PageUp and PageDown from text boxes and probably sliders. Guard it with `!typing`, or by the focused control's type, and add a test for that.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
