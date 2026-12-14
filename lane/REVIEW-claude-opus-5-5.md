1. MUST, lane/frames/ (missing from DIFF.md). The brief requires before and after JPEGs of the office counter in lane/frames/. HANDOFF.md, TASKS.md item 4 and the REPORT.md "Change by file" and "Diff" sections all list four pictures there. DIFF.md, taken from where the branch left its base and covering lane/ paths, shows no file under lane/frames/. Fix: commit office-counter-before.jpg, office-counter-after.jpg, office-radio-close-before.jpg and office-radio-close-after.jpg (each under 500 KB) on the branch so they appear in the worker's own diff. Until then, the hand-off's claim that the pictures were placed stands unshown.

2. MUST, src/render/maptown.js, the `radioSet` hunk, `const OFF = /^radio_off$|switch/i.test(o.id + ' ' + (o.note || ''))`.
   - The id test can never match. The tested string is always the id followed by a space and the note, so `$` never falls right after `radio_off`.
   - The switch box is therefore chosen only by the word "switch" in the note. Any other radio whose note says "switched on" or "switchboard" also becomes a switch box.
   - Fix: test the id and the note separately, for example `const OFF = o.id === 'radio_off' || /\bswitch box\b/i.test(o.note || '')`.

3. NOTE, src/render/maptown.js, the `radioSet` hunk, `if (/radio set/i.test(o.note || '') || (room.id === 'mickeys_office' && o.id === 'radio'))`. Any radio in any room whose note contains "radio set" gets the taxi base station, with microphone and coiled lead. Key the base station on the office's radio id (or a data field) alone, not on loose note text.

4. NOTE, src/render/maptown.js, the domestic wireless branch.
   - Knob placement: knobs sit at `tx ± 0.045` with radius 0.017, where `tx = cw * 0.26`. For a cabinet narrower than about 0.26 m, the right knob overhangs the cabinet's side.
   - Tape deck: REPORT.md says the lockup's tape deck is also drawn this way, as a wooden wireless with a lit tuning scale. That shows something other than a tape deck.
   - Fix: clamp knob x to `cw / 2 - 0.02`, and either leave the tape deck as a plain dark box or give it its own simple model.

5. NOTE, src/render/maptown.js, the base station hunk.
   - Footprint: the base station is drawn at a fixed 0.40 m width, with the microphone base reaching to local x 0.273 and z 0.224. The object's footprint is only 0.4 by 0.3 m (half 0.2 by 0.15).
   - Risk: the microphone may overlap the radio_off switch box or overhang the desk edge.
   - Fix: check this in the after picture, and pull the microphone in to sit on the desk clear of the switch box if needed.
   - Comment: the comment "side vents on the north side" is wrong in a local frame; say "left side".

6. NOTE, lane/a4a-result.json, the `"keyframes"` entry (and no newline at end of file). The committed result carries a /tmp scratchpad path that means nothing to anyone else. Either drop the file, since REPORT.md already gives the results, or blank that path and add the final newline.

VERDICT: PARTLY: the build cannot take the work in until the before and after pictures are on the branch and the switch box test keys on the id; both are mendable in one fix round.

(Reviewed by claude-opus-5-5 through the Claude API.)
