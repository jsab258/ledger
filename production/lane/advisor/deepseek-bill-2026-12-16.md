# DeepSeek bill, 17 Nov to 16 Dec 2026 (his export of 16 Dec 13:46)

From his usage export (cost and amount files, one API key "ledger"; the files themselves are not stored here). Days are Zurich days. Every day's cost equals the tokens times DeepSeek's listed prices to the cent, so the export is the reference for the Flash test's measure 4.

| Day | Model | US$ | Requests | Cache hits (M) | Cache misses (M) | Output (M) |
|---|---|---|---|---|---|---|
| 8 Dec | deepseek-flash | 0.30 | 232 | 39.5 | 0.33 | 0.22 |
| 8 Dec | deepseek-v4-pro | 6.50 | 515 | 125.3 | 3.78 | 0.63 |
| 9 Dec | deepseek-flash | 1.18 | 818 | 194.7 | 0.89 | 0.46 |
| 10 Dec | deepseek-flash | 0.42 | 425 | 78.0 | 0.38 | 0.21 |
| 10 Dec | deepseek-v4-pro | 0.02 | 5 | 0.1 | 0.03 | 0.00 |
| 11 Dec | deepseek-flash | 6.10 | 5859 | 959.1 | 8.15 | 3.33 |
| 12 Dec | deepseek-flash | 3.66 | 4240 | 631.0 | 4.07 | 1.93 |
| 13 Dec | none | 0 | | | | |
| 14 Dec | deepseek-flash | 3.01 | 1998 | 264.6 | 5.61 | 1.78 |
| 15 Dec | deepseek-flash | 1.41 | 872 | 219.4 | 1.35 | 0.90 |
| 16 Dec, to about 13:45 | deepseek-flash | 3.64 | 1849 | 355.5 | 2.72 | 1.56 |

Totals: all US$26.24; Flash from 11 Dec US$17.81; the V4 Pro trial of 8 Dec US$6.50.

Prices billed (per million tokens, deepseek-flash): peak hit 0.006, miss 0.30, output 1.20; off-peak half of each; the same as flash_cost.py, which therefore prices each slice right. Peak (flash_cost.py, read 8 Dec): 01:00 to 04:00 and 06:00 to 10:00 UTC on weekdays, that is 02:00 to 05:00 and 07:00 to 11:00 in Zurich. On 16 Dec US$2.46 of the US$3.64 was billed at peak.

Against the books: on 16 Dec to 13:45 the lane booked US$6.86 and the build US$0.37. Of the lane's, US$2.75 is the night's excluded runs (the US$2.71 wall-clock estimate of lane-20261216-0245, whose real token cost is inside the bill's figure and cannot be split out by day). The remaining books (US$4.48) stand about US$0.84 above the bill less that night run's real cost; the per-slice prices are right, so the gap is in bookings without token counts.
