# The Astra trial, 21 Dec 2026: a video judge against a picture judge

His picks of 18 Dec (use 1: a judge that watches the AI tester's runs; use 2: measuring reference games from footage; Astra only, from Monday's reset). Material in ledger-reading, folder astra-trial-2026-12-21 (clips, prompt, tools, both judges' answers, the blind scores, the truth set and keys).

## Method

- 17 clips, 96 s of play in all, made from the AI tester's recorded runs by replaying them through the game and photographing the screen at 10 frames a second (5 in the town): 8 from build dbcf9c758fbb (17 Dec, before job 2's fixes: the cab sinking, the camera inside a building, Frank inside a lamp post, a camera jump, no exit from the cab), 4 from build 5e6597ead00f (before B3b: wrong button names, words overlapping, no entry on a slope, and a drill's reset as a trap), 5 from B3b's green build d3e10c0d4e6c (thought clean).
- One prompt for both judges (PROMPT.txt). Astra (gpt-6.3-astra, hosted video_read) got each MP4; Claude (Opus 5.5, a fresh session per clip) got the same clip's pictures at 5 a second, named by time.
- A fresh Opus scorer per clip, blind to which judge was which (X and Y shuffled per clip), scored the known faults (caught within one second either side, or missed) and checked every other item against the frames: real, false or unsure. It was given which input device was in use when, which the judges were not.

## Results

| | Astra | Claude |
|---|---|---|
| Known faults caught (27) | 21 | 22 |
| Known faults a judge could see (22) | 21 | 22 |
| Other faults found, real | 28 | 40 |
| Other items, false alarms | 13 | 28 |
| Other items, unsure | 10 | 21 |
| Share of its extra items that were real | 55% | 45% |
| Time per clip | about 20 s | 1 to 2 min |
| Cost | US$1.89 of OpenAI credit (186k input, 10k output tokens) | about 2M tokens of his Claude allowance |

- Both caught the moving faults: the sinking cab, the camera inside a building, Frank inside a lamp post, the camera jump. Astra missed one placeholder slab Claude saw.
- Five known faults no judge could see: no exit from the cab twice and no entry on the slope (nothing on screen shows a press doing nothing without knowing the press), and two "words overlapping" the tester's text check found but no frame shows (likely a fault in the tester's check). These stay the machine checks' job.
- The "clean" B3b clips were not clean to either judge: both found the same real faults there (trousers through the coat, walking on the spot at a door, Frank popping out of the cab with no animation, the stale Get out prompt, the black shadow slab, the run cycle gliding). They go on the fix list.
- Most false alarms on both sides were keyboard key names shown after a keyboard press: the prompt told both judges the player was on the pad. The next prompt gives the judge the input log.

## Reading

Close on what matters most (moving faults): a tie. Claude finds more extra faults and raises more false alarms; Astra is faster and costs about US$0.02 a second of play and none of his Claude allowance. The cheap layered use: Astra screens every recorded run; a Claude session confirms only what Astra flags, with the input log, before anything reaches a fix list.

## Footage measurement (use 2), the plan

Start where a number already exists: FEEL-REFS-2026-12-17 (GTA V footage measured by Claude from frames: camera distance and height, field of view, walking and running speed, car speeds and the time to reach them). Astra measures the same footage blind; agreement within the earlier numbers' own spread passes it. Then new measures only Astra's video reading can give cheaply (camera lag and settle times, animation blends, reaction times of people in the street). Videos are fetched on his PC (the cloud cannot reach the video sites), kept only while in use and deleted once their numbers are recorded (his ruling of 18 Dec).
