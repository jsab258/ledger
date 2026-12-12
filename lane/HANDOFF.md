status: done

What I did: slice 2 closed the checks beside slice 1's four mends (no source was changed in this slice). Rebuilt
both sides: the mended build 8a52457a764c from lane-J14 and the build before the mends 24b1aa03c480 from
origin/stage-1-build, both with `node build.mjs --out SCRATCH/dist --ready-start /home/claude/ready-start`. Ran
A1's full suite on the mended build with LEDGER_NODE_MODULES set: 11 of 11 PASS, the determinism lint's acorn
path now clean ("0 in 122 simulation files"). Ran C5: 6 of 8 PASS; O6 and O8 fail only on a judge record owed
(C5_VERDICTS and C5_AX11_VERDICTS name verdicts a person has to give, absent here), and the same two fail the
same way on the build before the mends, so nothing the mends touch is in it. Measured frame time like for like on both builds: title and play medians 16.7 ms and p95 16.8 ms on both
to the tenth of a millisecond; no frame time changed. lane/REPORT.md carries every number.

What is next: nothing for J14; the brief's done line is met. The branch can go to the verifier. One thing for the
verifier, not a J14 fault: C5-O6 and C5-O8 stay red in any container without the two judge records; they need a
person's verdicts, named by those two variables.

Files that matter: lane/REPORT.md (per fault the cause, change, test, before and after, and the checks);
src/index.html, src/ui.js, src/main.js, src/player.js (the mends, slice 1); test/oracles/J14/run.mjs and o1, o2,
o3, o5 with lib.mjs.

Checks I ran and their results: J14 suite on 8a52457a764c PASS O1, O2, O3, O5; the same on 24b1aa03c480 FAIL
each. A1 11 of 11 PASS on 8a52457a764c with LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules. C5: O1,
O2, O3, O4, O5, O7 PASS; O6 and O8 FAIL only for the missing judge records, and the same two FAIL the same way
on 24b1aa03c480 with `--only O6,O8`. Frame time, before against after:
title 16.7 / 16.8 ms median / p95 on both (244 against 246 frames), play 16.7 / 16.8 ms on both (118 against
113 frames). No page error in any J14 or A1 run. One slip to report: slice 2's first background A1 run was
stopped by its 10 minute limit after O9, so O10 and O11 were run separately and passed; the full set is green.
