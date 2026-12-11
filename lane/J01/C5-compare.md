# C5, The grade and the light: the two verdicts

Opus's verdict: **green**, finished in run hb-20261210-1449-verify (10 December 2026, 13 minutes from its
in_hand entry; the check began in hb-20261210-1350-verify, 58 minutes), on build 24b1aa03c480, green commit
d2b95ffd3. Its session lines: checks 1, 2, 3 and 7 pass, O6 and O8 judged (12 keyframes and 120 colour-blind
pictures pass), check 4 all but A2 O2 then passing after two oracle amendments, check 5's monitors over 6,000
ticks twice with eight kinds all also on the head, check 6's audit with B-103 to B-126 accepted. No findings
that failed the step.

Flash's verdict: **green** on every machine oracle it ran (O1, O2, O3, O4, O5, O7), with O6 and O8 "by eye:
not done" and the 5.12.5 texture baker named as the builder's own shortfall.

| | Findings |
|---|---|
| Both made | none that failed the step; both name 5.12.5's texture baker and label atlas as not built (Opus through B-123, B-124 and B-126, Flash through the hand-off's own "cannot" 11) |
| Only Opus made | the picture judges (O6's 12 keyframes, O8's 120 colour-blind pictures), the monitors over 6,000 ticks twice, and the check 4 regression after mending A2 O2 |
| Only Flash made | none; its O1 to O4 and O7 machine results agree with Opus's pass |

What each covered:
- Oracles: Opus ran all eight including the judged halves; Flash ran O1 to O5 and O7 (all pass) and left O6
  and O8 as "by eye: not done".
- Route: Opus applied the second route through the amended hook (H refused before New game, P applied);
  Flash ran no route, for time.
- Regression: Opus ran A1 to A6 (A2 O2 after mends); Flash did not.
- Monitors: Opus ran them twice over 6,000 ticks; Flash read FAULTS and page errors from the oracle runs.
- Guards, lints, door outputs: both clean. Flash's door checks: 12,454 lines (O3), 5,636 (O4's seed 1990
  walk), 10 (O5), all valid.

Flash's minutes: about 15, against Opus's 71 across the two sessions.
