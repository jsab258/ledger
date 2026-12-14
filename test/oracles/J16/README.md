# J16 oracles: the page keys in text boxes and sliders

Written for job J16, after the R14 review of J14's F5 mend; J16b added O3 and O4 and the prevented-key probe in
lib.mjs after the R15 review of J16; J16b fix round 1 added O5 (Home then PageDown in Settings) and the slider
unprevented checks in O1 and O2. J16c, per the advisor's ruling of 14 Dec 2026, made Home and End land on the
first and last item that does not own the page keys, changed J14-O5's expectations to match, and rewrote O5 as
the case Claude check 1 named: Home lands on a non-owning item and the next PageDown pages the panel without
changing the subtitle size select. All five are green on this branch (J16c) and each fails on J14's build
(8a52457a764c); O5 also fails on J16b's branch (3083d1a4a), where Home landed on the subSize select.

Run: `node test/oracles/J16/run.mjs DIST [--out RESULT.json] [--only O1,O2,O3,O4,O5]`

- O1, the title path (main.js): Settings opened from the title; the brightness slider keeps its native Home,
  End, PageUp and PageDown with the focus on the slider, and End then PageUp moves the panel focus to a different
  visible item.
- O2, the in-play modal path (player.js): the talk's own-words box keeps its native caret keys (Home to 0, End to
  the end, PageUp and PageDown leaving text and caret alone and not prevented); the pause menu's Settings slider
  and panel focus behave as in O1.
- O3, the title path's other controls (main.js), added by J16b for the R15 review: a text box and a text area
  (added by the oracle to the open Settings panel, since the title path has none of its own) and the real
  subtitle-size select. PageUp and PageDown must not be prevented, the focus must stay, and the text box and text
  area keep their text; the text box also keeps its caret at 4 in Chromium; the select may change its own shown
  choice (reported, not forbidden).
- O4, the in-play text area (player.js), added by J16b: the end screen's playtest text area (opened through the
  game's own end hook) keeps PageUp and PageDown unprevented, in focus, with its text unchanged (the typed text
  has no space because the in-play listener still prevents Space there; recorded in lane/REPORT.md).
- O5, added by J16b fix round 1 for the Claude check's MUST 1 and rewritten in J16c for the advisor's ruling of
  14 Dec 2026: Home goes to the first Settings item that does not own the page keys (index 3, the chatter
  checkbox, visible) and the following PageDown is taken by the panel, moving the focus to another non-owning
  item in sight, scrolling the panel, and leaving the subtitle size select unchanged. On J14's build O5 fails;
  it also fails on J16b's branch (3083d1a4a), where Home landed on the subSize select and the next PageDown
  changed that select; on J16c's branch it passes.
- `measure-target.mjs DIST` reports the title menu button height, width and gap at three window heights against
  the house floor, a11y-pc.json AX-028 ("Menu targets are at least 44 px at 1080p and not packed together").

Before J16's guard (J14's build, 8a52457a764c) O1 to O4 fail: the title slider's End jumps the focus to Back
(index 34 of 35) and leaves the value, the talk box's Home leaves the caret at 13 and its PageUp/PageDown are
prevented, and the text box, text area and select lose the focus to the panel on PageUp/PageDown with the key
prevented. O5 also fails there (Home lands on the subSize select, then PageDown is prevented and moves the focus
to the sensitivity slider at index 12, the select staying Standard). After it all five pass. On J16b's branch
O5 fails too (Home lands on the subSize select, then PageDown is not prevented and changes that select while
the focus stays); J16c's branch fixes that and all five pass. The numbers are in
lane/REPORT.md.
