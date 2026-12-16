# B4 slice 4 tasks (fix round after Claude check 1)

1. [done] MUST 3: pad_check text restored byte for byte from origin/lane-base/look-b1 (1,441 bytes identical); labs.json change only LAB-FIGHT additions plus open_points line.
2. [done] MUST 2: tried sound_lead_s 0.015 in fight_lab and rowSound reading it; build 1ae47e550a59 pass 1 O1-O5 PASS both seeds, O6 FAIL both seeds (choke whoosh, one pain_cry), so key removed, lead 0 in src/audio.js; B-189 corrected and B-191 added.
3. [done] MUST 1: base 50c0478b51c1 and change built; B1 padcheck all passed on both builds and both seeds; B1 walking drivers O1 seed 1990 running/compared; determinism lint 0 in src/fightcore.js and 0 in 122 root simulation files.
4. [done] B4 oracle evidence: pass 1 on 1ae47e550a59 both seeds recorded (out4p1); final build 817acff23ba3 verified same parsed data and code as passing de44de8c1675 (out3p1, out3p2 twice both seeds).
5. [done] NOTES: model schema-valid "DeepSeek V4.1 Flash" (brief parenthetical rejected by handoff_check); old sub-B4 output files removed; B-190 open item kept; feel rows source "design value" matches B1 rows.
6. [done] build/HANDOFF.json valid, lane/REPORT.md, lane/TASKS.md, lane/HANDOFF.md committed.
