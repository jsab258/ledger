status: done

What I did: fix round 1 after the Claude check. Added J16-O5 (Home then PageDown on Settings: Home must not
land on a control that owns the page keys, and PageDown must leave the subSize select unchanged while moving
the focus) to test/oracles/J16 and its run.mjs; it fails on J14's build (Home lands on the subSize select), on
J16 un-mended (5ab96a0545ce) and on this branch (same trap). Kept Home at index 0 because the restored J14-O5
requires index 0 and may not be softened; the Home trap is therefore open and flagged in lane/REPORT.md for
the verifier, not decided here. Updated the src/ui.js comment to name that conflict. Added unprevented-key
checks to the slider steps of J16-O1 and O2 (NOTE 7), corrected O3's select wording and Chromium caret comment
(NOTE 4) and O4's header on why its text has no space (NOTE 5). Regenerated the diff stat after the last edit;
build/briefs/verify.md comes from J14's branch base, not from J16 or this slice.

What is next: the verifier's ruling on the Home conflict (amend J14-O5's Home and PageUp index 0 checks and
let Home skip owning controls, or accept Home landing on the select); nothing else for J16b.

Files that matter: lane/REPORT.md (one line per task, before and after runs for every case, the conflict
options, real diff stat); src/ui.js (comment only in this round; the PageUp/PageDown skip is slice 1's);
test/oracles/J16/o5-home-pagedown.mjs (new), o1-title-page-keys.mjs and o2-play-page-keys.mjs (slider keys),
o3-title-controls.mjs, o4-end-textarea.mjs, lib.mjs (slice 1 key probe), run.mjs and README.md;
test/oracles/J14/o5-page-keys.mjs (restored J14 text, no diff).

Checks I ran and their results: builds before 8a52457a764c (origin/flash-lane/J14), J16 un-mended 5ab96a0545ce
(de08c22cf) and after 867723797b1a (this branch), exit 0. J16 suite on after: PASS O1, O2, O3, O4, FAIL O5
(flagged conflict), exit 1. J16 suite on before J14: FAIL O1 to O5, exit 1. J14 suite on after: PASS O1, O2,
O3, O5, exit 0. J14-O5 on J16 un-mended: FAIL (End/Home/PageUp index 12). A1 quick oracles on after: 9 of 9
PASS; A1-O3 and O7 not run (long runs outside the quick set); npm test not runnable in this sparse copy.
