1. **MUST, src/main.js hook and src/stealth.js, and build/DECISIONS.md B-186.** B-186 says the one sight and sound map follows CS-12 "for the lab and the town". The diff changes no town watcher, town perception or town footstep code. The new reads (`hook.lightOnFrank`, `hook.noiseReach`, `hook.sightReach`) are hooks for the oracle, and `noiseR` is set only inside the lab branch of `logic()`. Fix: either wire the town's watchers and `tomTarget` to the same `sightReach` and `noiseReach` in this change, or change B-186 to say the map is lab-only and that the town is not yet on it.

2. **MUST, src/stealth.js `labBot`, `hear()`, and build/DECISIONS.md B-188.** `hear()` hard-codes `hour: 3`, so the day scene (12:00) judges loud ground by the night reach. The map's own `noiseReach` returns 0 at noon (2.2.4), so the bot and the map disagree in the one scene where it matters. This breaks the "one rule" that B-186 and G12 require, and B-188 admits it. Fix: pass the scene's hour into `hear()`. If the day share then leaves its window, record that as an open question for the verifier. Do not write the exception in as decided.

3. **MUST, src/main.js, the `wetRow` hunk in the look hook.** The old `wetRow: under && u.wetRow ? ... : null` becomes a fallback to `lookWetRow(...)` for every material, outside the lab. That changes what `look` reports for the whole town, and no decision line covers it. Fix: keep the fallback to labs only, or add a decision line naming its source and show the town's look is unchanged.

4. **MUST, lane/REPORT.md diff stat and the commit.** The worker's stat lists `lane/HANDOFF.md`, `lane/STATE.json` and `lane/TASKS.md` (16 files, 968 insertions). None is on the brief's allowed paths, and only `lane/REPORT.md` is required. The diff given here shows 13 files and 866 insertions, so those three files are in the commit but not in the reviewed diff. Fix: take them out of the commit and restate the stat.

5. **MUST, build/HANDOFF.json `"model"`.** The brief requires `"DeepSeek V4.1 Flash (deepseek-flash)"`. The hand-off has `"DeepSeek V4.1 Flash"`. Fix: use the exact string.

6. **MUST, build/HANDOFF.json `next_action` and `working_note` ("every other oracle and half passes twice on both seeds").** Route P for both drills and Noisy floors route R are cited only from slice 2. Slice 3 does not re-run them. O1 keys, O2, O5, O6 machine half and O7 were run through `b6lib` in parallel workers, not through `test/oracles/B6/run.mjs`. Only O3 and O4 went through `run.mjs`. Fix: re-run those two drills on both seeds, and run `run.mjs` (or state in the hand-off which checks were library calls), so the "twice" claim is backed.

7. **NOTE, src/stealth.js `noiseReach` and data/labs.json `stealth.surface_noise`.** Any surface not listed (tarmac, setts, boards, lino) returns 0, so footsteps there are silent in the lab's own map. This is not in the decision lines. Fix: add a sourced row for each surface id the lab can reach, or write the silence down as a decision with its source.

8. **NOTE, data/labs.json `stealth.perception.constants` and src/stealth.js `PERCEPTION`.** B-186 says this port is unused by the map and kept only for the audit. It still ships in the player's build. Fix: move the golden port and its constants to test/ or leave them out of the build, if the oracle can read them from there.

9. **NOTE, src/main.js `hook.look`, `turnDrawn = ''`.** The diff does not show `turnDrawn` being declared in this file. If it is not, the hook throws on `lightCue`. Fix: confirm the binding exists, or name the one it refers to.

10. **NOTE, src/render/look.js `lookSwitch`.** The two `lightCue` lines overlap, and the second one is a convoluted fallback. Fix: keep one line, e.g. `if (o && typeof o === 'object' && 'lightCue' in o) LIGHT_CUE = o.lightCue !== false;`.

11. **NOTE, test/drivers/lab-stealth/lightdark.mjs and noisyfloor.mjs, the done regex `/\b(complete|completed|done|finished)\b/`.** Any panel text containing "done" or "finished" ends the drill early. Fix: match the done panel's exact wording from data/labs.json (`"done": "complete"`).

VERDICT: PARTLY (MUST findings a fix round can mend). The build cannot take the work in until the town's sight and sound map, the bot's day hearing, the look fallback, the out-of-scope lane files, the hand-off model string and the "passes twice" claim are fixed.

(Reviewed by claude-haiku-5-5 through the Claude API.)
