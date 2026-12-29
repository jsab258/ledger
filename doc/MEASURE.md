### Each joint over a stride: share of the stride that lies between the lowest and the highest real person (and how far outside at worst). Walking: one leg a person. Running: only three people were recorded, so both legs of each count

| | slow 0.9 m/s (15+10 people) | ordinary 1.28 m/s (13+51 people) | fast 1.6 m/s (5+16 people) | run 3.6 m/s (3+0 people) |
|---|---|---|---|---|
| thigh | 100 % | 100 % | 100 % | 97 % (0.2°) |
| knee | 98 % (0.5°) | 100 % | 100 % | 98 % (0.8°) |
| ankle | 100 % | 100 % | 100 % | 100 % |
| sole | 100 % | 100 % | 100 % | 94 % (0.8°) |
| upper arm | 100 % | 100 % | 100 % | 100 % |
| elbow | 100 % | 100 % | 100 % | 100 % |
| pelvis turns | 100 % | 100 % | 100 % | 100 % |
| pelvis nods | 100 % | 100 % | 100 % | 100 % |
| pelvis tilts | 100 % | 100 % | 99 % (0.0°) | 100 % |
| chest turns | 100 % | 100 % | 100 % | 100 % |
| chest tilts | 100 % | 100 % | 100 % | 100 % |
| trunk leans | 100 % | 100 % | 100 % | 100 % |
| head nods | 100 % | 100 % | 100 % | 100 % |
| up and down | 100 % | 100 % | 99 % (0.0 cm) | 100 % |
| side to side | 100 % | 100 % | 100 % | 100 % |

All joints together: slow 100 %, ordinary 100 %, fast 100 %, run 99 %.

### Slide of a planted foot (heel, ball, toe, from touching to leaving), centimetres: 95 of 100 below / worst; and the least height of the foot in the air

| | anybody | Frank | Ron | Rita | in the air, at least |
|---|---|---|---|---|---|
| slow | 0.29 / 0.47 | 0.33 / 0.53 | 0.39 / 0.58 | 0.29 / 0.42 | -0.0 |
| walk | 0.36 / 0.54 | 0.41 / 0.60 | 0.36 / 0.58 | 0.35 / 0.53 | -0.3 |
| fast | 0.40 / 0.53 | 0.43 / 0.55 | 0.38 / 0.54 | 0.38 / 0.48 | -0.3 |
| jog | 0.20 / 0.20 | 0.20 / 0.20 | 0.19 / 0.20 | 0.18 / 0.19 | 2.8 |
| run | 0.17 / 0.18 | 0.17 / 0.18 | 0.17 / 0.18 | 0.15 / 0.17 | 6.6 |
| start | 0.26 / 0.52 | 0.26 / 0.54 | 0.26 / 0.55 | 0.22 / 0.47 | -0.6 |
| start into a run | 0.09 / 0.45 | 0.10 / 0.46 | 0.11 / 0.41 | 0.08 / 0.39 | -0.8 |
| stop | 0.47 / 0.66 | 0.36 / 0.60 | 0.58 / 0.79 | 0.33 / 0.61 | -0.3 |
| stop out of a run | 0.30 / 0.50 | 0.26 / 0.34 | 0.52 / 0.71 | 0.27 / 0.36 | 0.2 |
| quarter turn | 0.38 / 0.63 | 0.38 / 0.69 | 0.45 / 0.77 | 0.36 / 0.60 | -0.9 |
| half turn | 0.41 / 0.74 | 0.36 / 0.51 | 0.50 / 0.87 | 0.38 / 0.68 | -0.9 |
| quarter turn on the spot | 0.30 / 0.36 | 0.39 / 0.42 | 0.39 / 0.64 | 0.22 / 0.27 | 0.3 |
| half turn on the spot | 0.34 / 0.41 | 0.31 / 0.60 | 0.32 / 0.93 | 0.25 / 0.47 | 0.3 |
| standing | 0.00 / 0.02 | 0.01 / 0.02 | 0.01 / 0.02 | 0.01 / 0.02 | - |

### How long it takes, seconds

| | real people | the code |
|---|---|---|
| start | 0.55 to 1.55, middle 0.75 | 0.97 to 1.25, middle 1.03 |
| stop | 0.50 to 1.45, middle 0.90 | 0.70 to 1.08, middle 0.91 |
| quarter turn walking | 0.82 to 1.65, middle 1.18 | 0.90 to 1.10, middle 1.00 |
| half turn walking | 1.75 to 2.50, middle 2.02 | 1.88 to 1.97, middle 1.95 |

### Pad to body, thousandths of a second (until any part of him has moved 1 cm or turned 2 degrees from what he would have done)

| | mean | worst of 12 | what moves first |
|---|---|---|---|
| standing, walk off | 65 | 67 | neck |
| standing, turn round | 47 | 50 | head |
| walking, turn left | 31 | 50 | neck |
| walking, turn back | 31 | 50 | neck |
| walking, stop | 63 | 67 | neck |
| walking, run | 17 | 17 | armL |
| running, stop | 18 | 33 | toeL |
| running, turn | 17 | 17 | thighL |

### Cost of a person, thousandths of a second a picture

standing 0.0404, walking 0.0583, turning 0.0582, running 0.058

On the page's whole round, with door, gate, kerbs, twelve steps, run and turns (4440 steps, each the middle of nine times; `tools/cost.mjs`):

| | mean | 99 of 100 steps below | the dearest step | steps over 0.3 |
|---|---|---|---|---|
| frank | 0.07 | 0.13 | 0.295 | 0 |
| ron | 0.07 | 0.127 | 0.265 | 0 |
| rita | 0.069 | 0.123 | 0.27 | 0 |

By the clock, with the browser's own clearing up in between, 15 to 20 of the 4440 steps come out over 0.3.
