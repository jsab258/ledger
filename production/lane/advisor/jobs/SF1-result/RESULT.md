# SF1 result: Flash's one-prompt shooter against Saltline's one-shot, judged blind (16 Dec 2026)

The run: Felix Rieseberg's prompt word for word, DeepSeek V4.1 Flash, from an empty base, one continuous session over four lane slices (27, 29, 21 and 14 minutes, about 91 minutes of work), US$1.54 of DeepSeek, no feedback. Flash handed off done itself after slice 4 of up to 11. Its page: 136 KB, its own WebGL2 renderer. Clean room: nothing opened outside its copy in any slice (the CLI's own transcripts, kept in lane/session/, checked by the advisor too). Fingerprint check of its page for Saltline's strings: 0 hits. Saltline (Fable 5.2): about 8 hours, about US$550 at API prices, 1.42 MB, three.js.

Frames: a fresh helper took 12 per game on one machine at 1920 x 1080 in software graphics (CAPTURE.md), default and highest setting, six views each; both started without mouse capture (headless pointer lock ran out of memory), views 2 to 4 placed through each game's hooks, Saltline's aim switched on through its input object (the one difference in driving). A coin flip (KEY.json) made Flash's game A and Saltline B.

Judges: three fresh Claude Sonnet 5.5 sessions, the prompt as the only brief, no names, three viewing orders (A then B; B then A, high first; pairs B then A).

| Criterion (1 to 10) | Flash (A): J1, J2, J3 | Saltline (B): J1, J2, J3 |
|---|---|---|
| AAA, photorealism | 3, 3, 3 | 8, 8, 8 |
| Detail | 4, 4, 4 | 8, 8, 8 |
| Lighting and shadows | 4, 4, 4 | 8, 9, 8 |
| Materials | 4, 4, 4 | 8, 8, 8 |
| Coherence | 6, 5, 5 | 8, 9, 9 |
| Visible faults (10 none) | 3, 3, 3 | 7, 7, 7 |

All three: Saltline better by a wide margin. Flash's strengths named by all three: a consistent moody bunker, coloured lighting, the glowing core, concrete panel detail. Its faults named by all three: a blocky, noisy weapon; primitive props; blown-out lamps; crushed dark areas; stray artefacts. Not done: the ten-minute play check of each game (pointer lock fails in this headless browser); Flash's own play tests pass (HANDOFF.md on flash-lane/SF1).
