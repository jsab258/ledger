1. **MUST**: `J32-entries.json`, entries `J32-STORY-DRIVERS` and `J32-ONESHOT-STORIES`.
   - Both list C12 in `serves`, but no C12 finding cites the story drivers or ONE-SHOT-PROMPT.md. The sweep summary line 1 also leaves C12 out of "all story steps".
   - `J32-ONESHOT-STORIES` also serves C13, C14, C15 and C19. Those sections cite only NEW-STORIES N05, S05.mjs and S06.mjs, never ONE-SHOT-PROMPT.md.
   - A serve with no finding would make reuse_check demand that the block name unrelated work.
   - Fix: remove C12 from both entries, and remove C13, C14, C15 and C19 from `J32-ONESHOT-STORIES`. Alternatively, add a finding in each of those sections that justifies the serve.

2. **MUST**: `J32-entries.json`, entry `J32-PROTO-RESULTS`.
   - Its `serves` is only C19, but sure finding C20-4 names gossip_before.json and gossip_after.json as earlier work for C20.
   - As written, C20's block would never be held to name them.
   - Fix: add "C20" to its `serves`.

3. **NOTE**: `J32-entries.json`, entry `J32-NEW-STORIES`.
   - Its "what" names only N01 and N05.
   - It serves C18 because of N03 (finding C18-2).
   - Fix: add N03 (Lee's £15 three ways) to the sentence.

4. **NOTE**: some files cited by sure or likely findings are in no entry for that step.
   - src/game/way.js (C16-5).
   - ledger/Assets/Scripts/Core/Suspecting.cs for C18 (C18-3; its only entry, `J32-CORE-GOSSIP`, serves C19 alone).
   - production/lane/blueprint/data/tools/wave2/check_wave2.py (C19-5).
   - tools/lane/one-sim/wasm/engines_agree.py (C12-1).
   - Fix: add each to the matching entry's `where`, or drop it from the finding.

5. **NOTE**: `J32-sweep.md`, finding C19-4, "Must make" line.
   - It begins with the leftover draft fragment "N05? no;".
   - Fix: delete the fragment.

6. **NOTE**: `J32-sweep.md`, finding C20-2.
   - The text "production/lane/ONE-SHOT-PROMPT.md section S06 (lines 151 to ?)" leaves the line range unfinished.
   - Fix: give the end line or drop the range.

7. **NOTE**: `J32-sweep.md`, finding C19-5, "Named by the block?" line.
   - It says routines.json is not in C19's Reads, then says the block names routines.json.
   - Fix: say only that data/ties.json and build_ties.py are not named.

VERDICT: PARTLY. The sweep itself is sound and the build can take it in once the entries' `serves` lists match the findings (points 1 and 2).

(Reviewed by claude-opus-5-5 through the Claude API.)
