# R15 review of the PageDown guard (J16)

I read the diff, REPORT.md and the earlier REVIEW.md. I did not run the build or the oracles. Every "before" and "after" number below is the REPORT's own claim, checked only for whether the test logic could produce it.

## 1. Is every editable control left alone?

**For the controls the code names, yes, on both paths.**

- `ownsPageKeys` covers contenteditable elements, textarea, select, and every input type except checkbox, radio, button, submit, reset and image. Range sliders, text, number and search boxes are therefore included. Checkboxes and buttons keep the panel's page keys, which is right.
- `main.js` (title path): the guard sits after the key whitelist and before the `preventDefault` and `uiKey` line. A page key on an owning control returns before the browser's action is blocked.
- `player.js` (in-play path): the guard is the first statement of the listener, and it runs before the typing return and before the `preventDefault` list. It applies only when `ui.modal` is set.
- It checks both `e.target` and `document.activeElement`, so a key delivered to the body while a box holds focus is also covered.
- Outside `ui.modal`, the old typing return is unchanged and never blocked these keys.

**What I cannot confirm from the diff:**

- Only three listeners are guarded. Any other handler that sees these keys (a ledger or end-screen handler, a capture listener on `#book`) is not in the diff, and I cannot say none exists.
- Custom ARIA widgets (`role=slider`, `role=textbox`, `role=listbox`) on non-input elements are not covered. I don't know whether the game has any.
- The `ui.js` guard (`ownsPageKeys(document.activeElement)` in the page-key block) is effectively unreachable for owning controls from these two callers, because both return earlier. It is harmless defence, but no test can show it matters.
- Modifier combinations are untouched. On non-owning controls, Alt+Home and Ctrl+End are still prevented. This is old behaviour, not a regression.

## 2. Do the tests fail on the old fault and pass on the fix?

**They do fail on the fault in the cases that matter.**

- **O1 and O2 slider:** with the slider focused, End must set the value to max and keep focus on the slider. The old code moved focus to the last item and left the value alone, so this fails before. Home, PageUp and PageDown are asserted the same way. Real key presses go through the real listeners.
- **O2 text box:** Home must put the caret at 0 and End at the end of "Meridian 1990". The old code left it at 13, so this discriminates.
- **PageUp after End:** this check is a guard against the new guard being too broad. It passes before and after, as the REPORT admits. It only asserts "a different, visible index", so a PageUp that jumped to item 0 would also pass.

**They could still pass while parts of the fault remain:**

- **Text-box PageUp and PageDown are not tested.** The assertions (still on `#tin`, value unchanged) hold whether or not the key was prevented, because a single-line input does nothing with these keys. The REPORT's table shows identical before and after columns. Nothing checks `defaultPrevented`, and no textarea is used, which is where these keys matter.
- **No test for select, textarea or contenteditable.** Deleting those branches from `ownsPageKeys` would leave everything green.
- **No test for a text box on the title path.** O1 covers only the slider. The title guard is shared code, so this is inference, not evidence.
- **The test predicate copies the implementation.** J14-O5's new `editable()` repeats `ownsPageKeys`, so the two cannot disagree.
- **Independence:** the README calls the oracles read-only, but the same model wrote the fix and the tests.

## 3. Anything else wrong

1. **PageDown can now trap the user on a slider, and J14-O5 was bent to hide it.**
   - The REPORT says PageDown from the first item now lands on the sensitivity slider. Once focus is there, the next PageDown or PageUp changes the setting and the panel stops paging. End and Home do the same.
   - A keyboard user paging through Settings, the panel F5 was about, silently changes a setting and cannot page past it. Arrow keys still leave the slider.
   - Instead of addressing this, O5 now steps off the slider with ArrowDown (a loop of up to 4, though the REPORT says "one"). That keeps O5 green without testing the real sequence. Either panel paging should land on a non-owning item, or this should be accepted and written down.
2. **O5's PageUp check is still the no-op the earlier review flagged** (index 0 after Home). The new PageUp-after-End check partly covers it.
3. **Target-size claim is shaky.** AX-028 is stated "at 1080p", where the REPORT measures 51.2 px and passes. Calling 41.2 px at 720 and 800 "2.8 px short" applies a 1080p figure to smaller windows. It is not a new fault, but "not packed together" at a 4 px gap is a separate open question. `measure-target.mjs` always reports pass, so it is a measurement, not an oracle.
4. **Housekeeping:**
   - `J16/lib.mjs` is a copy of J14's with the "written for job J14" header and a `j14` default tag.
   - The REPORT's "before" numbers for PageUp and PageDown (1.00 after setting 1.05) are odd and unexplained, but they concern the old build only.
   - I did not check the build hashes against the branch.

VERDICT: PARTLY — the guard is correct for text boxes, sliders and the other named controls on both paths and the key tests really fail on the old fault, but PageDown in Settings now lands on a slider and then changes its value instead of paging (hidden by an edited O5), and the PageUp/PageDown, select, textarea and title-text-box cases are untested, so settle the slider behaviour before taking the branch in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
