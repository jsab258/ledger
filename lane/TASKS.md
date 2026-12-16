# SB6 slice 3 tasks (B6 Sight and sound)

1. Read slice 2 hand-off, oracle README and OPENING; restore oracle copy for running. (done)
2. Build the final dist to /home/claude/dist-SB6 and record its build id. CHECK: build 99462ba9a688, same as slice 2, exit 0. (done)
3. Run O1 Light and dark route R on both seeds (two parallel workers with b6lib playDrill and judgeWhole). CHECK: PASS both seeds (seed 1990 steps 2666 mark 619 applied complete true 0 faults; seed 20261207 steps 2336 mark 1709 applied complete true 0 faults). (done)
4. Run O6 machine half and judged frames on both seeds (b6lib playDrill lightdark keys + judgeCue, cue_judged frames left in scratch dirs). CHECK: machine PASS both seeds; frames kept at doorway, unlit street, lamp; judged half reports judge owed. (running)
5. Run O3, O4 via run.mjs; O5, O7 and O1 keys from fresh key plays on the final build both seeds; O2 botRuns both seeds. CHECK: O2 PASS both seeds; O3 PASS both seeds (run.mjs); O4 PASS both seeds (run.mjs); O1 keys PASS; O5 PASS (4.5 dB, 4.3 dB vs want 4.5); O7 PASS. (done)
6. Update lane/REPORT.md, build/HANDOFF.json, lane/HANDOFF.md, commit. (pending)
