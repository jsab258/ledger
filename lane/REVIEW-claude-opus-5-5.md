1. **MUST.** In J33-sweep.md, findings C25-2, C27-1, C29-1, C31-1 and C32-1 give paths with no root: `src/game/crime.js`, `src/game/life.js`, `src/game/jobsx.js`.
   - The tests each finding names drive the prototype's code at `tools/lane/prototype/project/src/game/`. "The game's src/game/..." therefore reads as the prototype's tree.
   - Three "What the block should add" lines then give orders on that code: C29 "extends src/game/life.js's placeHappenings", C31 "extends src/game/jobsx.js's minding", and C32 says "the old holdupMay gate in src/game/crime.js must be removed". These tell a builder to extend or edit the prototype instead of porting to the build.
   - None of these paths was checked with `git cat-file`.
   - Fix: write every such path in full from the repository root and check it exists at HEAD. Where the code is the prototype's, reword the line to "port from" (C29, C31) or "do not copy the gate" (C32), not "extend" or "remove".

2. **NOTE.** J33-entries.json SIGHTING-ID and J33-sweep.md C26-1 do not match.
   - The sweep's earlier work lists `ue-probe/Source/LedgerProbe/Private/Perception.cpp`, but the entry's `where` leaves it out.
   - C26-1's "should add" line names Sighting.h but not Perception.h, while the entry has both.
   - Fix: add Perception.cpp to the entry (after checking it exists) and name the same file set in the sweep line.

3. **NOTE.** J33-entries.json D03-LINES and J33-sweep.md C30-1 point to `data/lines/frank.json`.
   - That file is game data the builder already reads, and C21's block already names it, so it is not hidden earlier work.
   - Fix: either downgrade C30-1 to worth a look and drop the entry, or keep it and say plainly that its value is pointing C30 at the `decision.s1.night_lodger` situation.

VERDICT: PARTLY. The sweep and entries are complete and the counts are true, but the build should not take the work in until the rootless `src/game/...` paths are made exact and the extend or remove instructions are corrected.

(Reviewed by claude-opus-5-5 through the Claude API.)
