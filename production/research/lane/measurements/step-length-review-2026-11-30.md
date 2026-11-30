# Review: step length sources and proposed first value (2026-11-30)

Built on, read 30 Nov: step-length-sources-2026-11-30.md and the sources it links.

Verdict: PASS WITH FIXES.

Checked directly (Europe PMC full text fetched 2026-11-30): Murtagh 2021 table values (men speed 1.37, men cadence 113.69, women 121.88, usual 116.65, the "121.88 vs 121.88" typo) and Schantz 2022 (0.820 and 0.795 m, 116 and 123 steps/min) match the notes. Not re-checked: Yishun, Lordall, Bohannon, Tudor-Locke, Qatar (internal consistency only).

1. Quotes and step vs stride: correct. Murtagh cadence is in steps/min, but the paper gives no definition (the notes say so). Lordall is stride and is correctly kept apart; halved it gives about 0.80 m (0.89 x 1.79 m / 2), which agrees with Schantz.
2. Arithmetic: right. 113.69/60 = 1.895; 1.37/1.895 = 0.723 m. At 2.0 steps/s: 0.72 gives 1.44 m/s and 0.82 gives 1.64 m/s.
3. Derivation: weak as a central value. The men's speed (4029 people) and men's cadence (285 people, 45 groups) come from different study sets, so a ratio of means is not a measured step length. Murtagh includes older samples (one UK study has mean age 70.5), which pulls both low. Schantz is the only direct step-length measure (adults, real streets), and Lordall and Bohannon (1.43 / 1.895 = 0.75) point to 0.75 to 0.80. The 0.72 value is the low end, not the middle.
4. Mark unverified: Schantz step definition (inferred); Bohannon figures (secondary table); Schantz is Stockholm, 2022, not Britain 1990; Murtagh men's speed and cadence are from different groups.

Fixes: state the target as 0.72 to 0.82 m with 0.78 m as the middle, or keep 0.72 and label it "derived, low end, different samples". Note that 2.0 steps/s is above the sources' men's cadence (114 to 116), so the speed it gives (1.44 to 1.64 m/s) is brisk. Measure in Unreal before fixing.
