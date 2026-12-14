1. MUST. `test/builder/j24_save_room.mjs`, the checks "the stored save holds Sheila in the map room as she stood" and "once Frank is out, Sheila is back...". The test passes whether or not `mapBack` survives the save. If the save drops it, `unstandRoom` takes the new `else` branch and `placeNow(P)` puts her at her routine's work spot. That is the same record she had at the door (mickeys, work, not moving, no route), so `near` and `sameRecord` both hold. The reported pass therefore does not prove the done-line item "the fault gone at its cause". The claim in `lane/REPORT.md` that packPeople and unpackPeople carry `mapBack` is also shown by nothing in the diff. Fix:
   - In the stored-save check, also require `savedSh.mapBack` to be present, with `space` equal to `before.space` and `x`, `z` within 0.05 of `before.x`, `before.y`.
   - After Continue and before leaving, require `(await recOf(g)).hasMapBack === true`.
   - Run the test again on both builds and put the new results in `lane/REPORT.md` and `lane/HANDOFF.md`.

2. MUST. Scope: `src/game/mapstand.js`, the `import { placeNow }` line and the `else { placeNow(P); }` branch in `unstandRoom`; `src/routines.js`, the `export` on `placeNow`. The brief did not ask for saves made before the fix to be handled, and no test covers that path. It is also a different rule from "put back as they stood": `placeNow` goes by the routine and can set `gone`. And it is what hides the cause fix in finding 1. Fix: take out the import and the `else` branch, and put `src/routines.js` back as it was so it leaves the diff. Name older saves as an open question in the hand-off, and strike the fallback lines from `lane/REPORT.md` and `lane/HANDOFF.md`.

3. NOTE. `src/game/mapstand.js`, `standInRoom`, `route: P.route` inside `mapBack`. The test only covers `route` null. Check how packPeople treats a person's own `route`. If it is dropped or rebuilt on load, `mapBack.route` now goes through the save raw and comes back as a plain copy. Treat it the same way as `P.route`, or say in the report why it is safe.

4. NOTE. `src/game/mapstand.js`, `standInRoom`, `if (!P.mapBack)`. Anyone reaching this line has `P.space === r.place`, so is in the town's frame, and the guard can only keep a stale `mapBack`. Now that it is saved, a stale one outlives the session. Writing `mapBack` without the guard is safer.

VERDICT: PARTLY. The build cannot take the work in until the test proves `mapBack` travels in the save and the unasked fallback with its `routines.js` export is taken out; one fix round can mend both.

(Reviewed by claude-fable-5-2 through the Claude API.)
