Built on, read 30 Nov: PASS-LINE-2026-11-30.md and RESULT-STAGE-A-2026-11-30.md (this folder), the motion module's README (F:/LedgerTools/tool-dev/motionsmith/README.md), Tom's BUILD-NOTE (F:/LedgerTools/bodies/standard-2026-11-16/tom/). Confirms: stage A's three clips are usable motion. Adds: P5 and P6 measured; a retarget route off NVIDIA exists (Blender, our own script).

# kimodo.cpp clips on Tom: stage B result (n30-3, 30 Nov 2026, evening)

**P5 passes; P6's raw bars fail on the floor for all three and on sliding for two, and the module's clean-up then passes every physics bar; two clips fail the "ends standing" check on the motion itself.** Method researched: the usual offline retarget (per bone a fixed offset from the source bone's frame to the target's, rest poses matched by swinging each limb bone onto the target's direction; spine, neck and head keep the target's rest curve; pelvis moved by the leg-length ratio, 1.0855). No ready AMD retargeter exists (KIMODO-CPP-NOTES, question 6), so this is our own route; reference none found in KCD2, GTA V or RDR2 (studied from outside only).

| # | Line | p3 walk, stop, look, walk on | p2 crouch, unclip, stand | p1b kneel, search, stand |
|---|---|---|---|---|
| P5 | Onto Tom, no flipped or twisted limb | **Pass** (no turn over 90 degrees between frames; no knee or elbow bent the wrong way) | **Pass** | **Pass** |
| P6 raw | Foot slide 3 cm or less while planted | Pass (2.22 / 2.80 cm) | **Fail** (right 17.06 cm) | **Fail** (right 6.17 cm) |
| P6 raw | Floor within 2 cm | **Fail** (4.15 cm below) | **Fail** (4.51 cm) | Pass (1.32 cm) |
| P6 after | Module's bars: slide 1 cm, floor 0.5 cm, toes 3 degrees | **Pass** (0.04 / 0.03 cm, 0.00 cm, 0.21 deg) | **Pass** (0.01 cm, 0.41 cm, 0.02 deg) | **Pass** (0.04 / 0.02 cm, 0.00 cm, 0.06 deg; standing knees 4.0 deg) |
| P6 after | Ends in the asked pose | none asked (walks on) | **Fail**: still crouched at the end (pelvis 28 cm low, knees 74-122 deg) | **Fail** on lean only: trunk 35 deg (limit 25); height and knees pass |

Faults by eye (Tom sheets and films): the raw kneel and crouch push the shin into the floor (the floor numbers above); p2 only starts to rise in its last frames (5 s is too short for the prompt, or the model is slow to stand: a generation fault, the same on any card); p1b ends bent forward. No limb flips, no foot pointing backwards, no broken hand.

Not done, and why: Tom after the clean-up as a film. The module's cleaned FBX carries a rest pose unlike Tom's in Blender, so moving it onto the skinned Tom by rest offsets leaned him backwards; set aside after two tries (rest-offset transfer, then the same by world rotations), not a third. The module's own films show before and after on its figure instead. The same question (does its FBX land right in Unreal) is what its ue_check round trip is for, held with Unreal (his 21 Nov ruling).

What hundreds would take: each clip took 14 s to make (stage A), about 5 s to retarget and about 3 s to clean; a few hundred clips are about an hour of machine time on the RX 6700, plus the look by eye, which is the real cost: about 1 in 3 prompts needed a rewording in stage A, and 2 of 3 clips here failed their end pose.

## Evidence

F:/LedgerTools/tool-dev/runs/kimodo-amd-2026-11-30/stageb/ (retarget.py, films.py, compose.py, anim.py; per clip the Tom FBX, checks.json, sheet, raw Tom film, before/after film, motionsmith.log); the module's jobs in F:/LedgerTools/tool-dev/motionsmith/jobs/n30-3/ and its output in jobs/out/n30-3_*; his page's three animated pictures (production/approvals/needs-you/pictures/motion-*-2026-11-30.webp, not in git).
