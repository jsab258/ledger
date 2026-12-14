# J16 oracles: the page keys in text boxes and sliders

Written for job J16, after the R14 review of J14's F5 mend. Read-only once the checks are green.

Run: `node test/oracles/J16/run.mjs DIST [--out RESULT.json] [--only O1,O2]`

- O1, the title path (main.js): Settings opened from the title; the brightness slider keeps its native Home,
  End, PageUp and PageDown with the focus on the slider, and End then PageUp moves the panel focus to a different
  visible item.
- O2, the in-play modal path (player.js): the talk's own-words box keeps its native caret keys (Home to 0, End to
  the end, PageUp and PageDown leaving text and caret alone); the pause menu's Settings slider and panel focus
  behave as in O1.
- `measure-target.mjs DIST` reports the title menu button height, width and gap at three window heights against
  the house floor, a11y-pc.json AX-028 ("Menu targets are at least 44 px at 1080p and not packed together").

Before the guard both oracles fail: the title slider's End jumps the focus to Back (index 34 of 35) and leaves
the value, and the talk box's Home leaves the caret at 13. After it both pass. The numbers are in lane/REPORT.md.
