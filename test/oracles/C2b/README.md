# C2b oracles: The Hook's sound

Written by the verifier session opening C2b (hb-20261222-1506-verify, 22 December 2026) from STAGE-1-PROMPT heading 5 C2b
(Builds 5.5.3 5.5.4 5.5.7 SND-TV-WALLS SND-KEYSCENE-PASS 2.1.6 SND-34 SND-35 8.4.1; Proves S01's sounds; Routes H N P),
the parts by part.py, SOUND-PLAN SND-01 to 04, 16, 17, 24, 26, 31, 33 to 35, data/sounds.json, data/timetables.json and
the four key scenes stage 1 plays. Read-only to the builder from "C2b tests red" on (BUILD-METHOD 4.4).

Mark: first, checked and right. On the head every sound of the street, the rooms and the clock reaches mix() as
"unnamed", the reverb never changes at a door as a room, there is no television, no timetable horn, no word at the
screen's edge (the assist writes a bracketed subtitle), no date in talk and no ducking under a line.

Run: `node test/oracles/C2b/run.mjs DIST [--seed N] [--only O1,O4] [--out RESULT.json]`. Two seeds, 1990 and 20261207, on
the stepped clock, one browser at a time for a deciding run. `node test/oracles/C2b/selftest.mjs` proves the judges.

| Oracle | What passes |
|---|---|
| O1 | the right one of the 12 street mixes at each state and weather; rain, gutter, wind and water at the quay; each room kind's own tone, none in the street; every placed sound heard at its place and not beyond its distance; the noon bell; the Sunday bells on Sunday and not on Tuesday |
| O2 | the horn's minutes equal the departures on all 49 days, and three stretches listened to minute by minute: Tuesday 14:08 to 14:48, Tuesday 22:52 to 23:08, Sunday 13:38 to 14:18. One or two blasts at 23:00 both pass: 2.1.6 says two, SND-35 one |
| O3 | at 21:00 a television heard 1.5 m from the wall of two lit homes, not heard on the quay, and off at 23:45 |
| O4 | through Mickey's door and back: the wet level takes at least 0.5 s, reaches the office's 0.14, and never moves a third of its change inside 0.05 s |
| O5 | on the landing in rain and in the office: the bed at least 6 dB under the line in every read, and back within 3 dB after it |
| O6 | every cue in cues.json has a row with a recipe, its file in the build, or `"owed": true` |
| O7 | each day to Christmas Day: the date, weekday, and weeks (12 November to 11 December) or days (from 12 December); no line in data/lines typed with a date; no word doubled in a date line; people say them in talk, never the same date line twice in one real hour |
| O8 | each of the four words at the edge with the assist on, nothing with it off |

## What the builder owes these oracles

- Every source named with its data/sounds.json id (`source.ledgerSound`), the street bed as `bed_mixes`, a spoken line as
  `voice.` and its speaker.
- `LEDGER.hookSounds()`: what the sound rules have playing at the listener now, `[{ id, mix?, owed? }]`; for bed_mixes,
  `mix` is the data's mix id. The same list the sound code plays from, never a second one: O1 checks it against mix().
- `LEDGER.hookPlaces()`: the placed sounds, `[{ id, x, y, within_m, owner }]`, map frame.
- `LEDGER.hornMinutes(day)`: the whole minutes of day `day` (0 is Monday 15 October) at which the horn sounds, from the
  function that sounds it.
- `LEDGER.litHomes()`: map.json plot ids of the lived-in homes with a lit window now.
- One shared reverb, and the one gain that sets the room's wet level marked `gain.ledgerReverbWet = true`, within two
  connections of the ConvolverNode. O4 puts a steady 1 into it and records what comes out on the audio thread.
- `LEDGER.playLine({ who, samples, rate })`: plays a line's samples (a Float32Array, one channel) by the very road an
  arrived voice file takes. No voice file has arrived, so the oracle brings its own stand-in.
- `LEDGER.dateLine({ day, situation })` for date_today, weekday_hook and christmas_runup: `{ template, tokens, text }`,
  the line as written with its tokens, the four tokens filled from the clock, and the line as said. Lines come from
  data/lines, or from data/lines/builder-owed.json at seven words or fewer; the builder writes no story line.
- Sound shown: each word an element marked `data-door="soundshown"`, wholly inside the outer band of the frame (a quarter
  at the sides, 15% above and below; the harness's first value). `LEDGER.sound().make(name)` also makes `car_pass`.
- Owed sounds: no recording of the cloud week is in the repository and none can be fetched, so a row that has only files
  is marked `"owed": true`, or gains a recipe. An owed row still shows in hookSounds() with `owed: true`.

## The second route (check 3)

C2b proves S01's sounds, so its second route is S01's frozen walk (test/drivers/S01/walk.mjs) by harness/perturb.mjs, with
the street's mix, water and rain named in mix() along it. H and P are valid. N is refused by the harness: S01's window
ends at 18:05 and the lamps are full at about 19:04 (review 20), so pick again; the night is O1's and O3's.

## Not covered here, and why

- The milk float, paper round, passing cars and crowd murmurs follow vehicles and people that C1 and C7b build.
- SND-34 (six reaction voices) and SND-31's word check need his PC's files. SND-37 is stage 2's day.
- 8.4.1's follow-up, every sound with its side, is wider than this Finish. SND-24's sliders are AX-04's, already built.
- "No audible jump" and "at the screen's edge" have no figure in the sources; both first values are the harness's.
- Scene 03 has the last boat sail at twenty to eleven; the timetable's last departures are 22:00 and 23:00. The timetable
  is the Finish's own word, so O2 follows it. For the advisor.

## Calibration (22 December 2026, on build 1feb2c5d21db, stage-1-build's head)

Head: all eight red, O1 to O5, O7 and O8 on the missing capability, O6 on the cues with no row or with files not there.
A planted stand-in for the whole capability (an init script, `C2B_PLANT`, never in the repository) passes O1 to O5, O7 and
O8; the results of the planted faults are in build/STATE.json's opening entry. Measured on the plant: O4's planted 0.6 s fade reads
0.587 s and its worst share in 0.05 s 0.071 against a limit of 0.333; O5's gap 25 to 34 dB against 6.
The first O4 read the gain from the page: a drawing held the page for seconds and a jump could hide in the gap, so it was
replaced before the opening by the audio thread's own record.

## Amended 22 December 2026 by hb-20261222-1745-verify (attempt 1's check; audit line in build/DECISIONS.md)

O1 was wrong in three places, and blind in three. Wrong:
- It wanted every sound 150 ms without a break. The office clock's tick is 12 ms and a dropped fish box 60 to 200 ms, so
  an honest one could never pass; mix() itself samples between drawings and can miss a tick. A row whose longest layer is
  under 300 ms is now heard on the audio thread (wet-init.js), as O4's reverb is.
- It listened for Tuesday's silence straight after it had set Sunday's bell going for 30 s. Tuesday now comes first.
- It set the clock back between the quay's places, so a sound due at a later minute stayed silent. The clock now goes on.

Blind, and now read (first values, the harness's; the judges in judges.mjs, proved in selftest.mjs):
- A tick is a tick: such a short sound stands above -60 dB for some of the time and never for more than half of it.
- A placed one-shot (loop false) is not struck again before twice its row's length_s has passed, over 10 s of play. Play
  runs 60 steps a second and a step is half a game second, so 5 game seconds are a sixth of a second to the player.
- Twelve mixes, not one bed under twelve names: where est_lufs_integrated sets two mixes 2 dB or more apart, the bed
  heard moves the same way by at least a third of it.
- The tea stall keeps its row's hours, 22:00 to 06:00: it is not in the list at 11:00.
- The Hook heard is the named one: at the quay, in rain and dry, what sounds unnamed is under what sounds by name.

Rows keep their own lengths: a recipe stretched to suit the reader is a fault. O7 still reads only dateLine; that people
say these lines in talk (2.1.6, "people mention the date") is read at check 6 until an oracle plays it (played since attempt
2's check, below).

Calibration of the amended O1 (both seeds). Attempt 1's build 29f21cb3bebb fails it with the same 9 misses each time: mixes
1 dB or less apart where the data sets 3 to 6, unnamed -17.6 dB over named -33.4 in rain, the clock sounding 100% of the
time, crane 58 and fish boxes 180 strikes in 10 s, the tea stall at 11:00. A scratch copy of that build with those faults
mended (never committed), and every old unnamed loop, gull and horn silenced or named, passes it. Its clock sounds 0.2 to 0.3% of the time: one block of 6 ms in a second is enough.
Clock jumps made by these oracles sometimes answer one tick with "Cannot read properties of undefined (reading 'id')"; the
build before C2b does the same, so it is no fault of this step.

## Amended again 22 December 2026 by hb-20261222-1944-verify (attempt 2's check; audit line in build/DECISIONS.md)

O7 was blind in two places, and attempt 2 passed it with both faults on the screen.
- It checked that a line was its template with the tokens filled, never that the line reads: "It is the the fifteenth
  today." passed. A doubled word in any day's line now fails.
- It never heard anybody talk. It now greets six people on the first afternoon (one of them twice) and six in week five,
  in the written talk, and reads what they answer. Somebody says a date line on each day talked (2.1.6, "people mention
  the date"); a person gives at most one a day (2.1.6); the same date line is never heard twice in one real hour, by
  whoever (3.6.3, "No shared street line is heard twice in one real hour anywhere"; an hour of play is 1,800 game
  minutes); everybody greeted answers. Talk is opened by the test hook, as the other oracles put Frank at a place.
Not read here: the share of Christmas lines (one in four, one in two) and "a shared line once a week per street"; both
stay with check 6.

Calibration, both seeds. Attempt 2's build 1cdf2853951b fails: all 72 days doubled, and the same line said by two or
three of the six. A scratch copy with those two mended (three lines, never committed; build 32487d519be4) passes. On the
build before the step the six people's lines are all different. selftest.mjs 54 of 54.

## Audit at the green (22 December 2026, hb-20261222-2112-verify, Claude Opus 5.6)

- B-271 to B-273 stand, as accepted at attempt 1's check. B-275 stands with B-285, which mends the one thing excepted.
- B-274 and B-276, overturned at attempt 2's check, are replaced by B-284: accepted. It holds every shared small-talk line,
  not the date lines alone, to 3.6.3's hour. That goes past the recovery brief and is what 3.6.3 rules.
- B-285 accepted, measured again here: the cold store plant -45.1 dB at the edge of its range, -36.1 walked to, -35.8 put
  beside. B-286 accepted: no level, length or hour changed.
- The story's memory gains `heard.at` and `heard.dates` with no save bump: the converter is outside the builder's paths
  (B-256), a save without them reads as nothing heard, and A6 continues the older saves on this build.
- Carried, named in the hand-off and not silent. 8.4.1's sides: the word always stands at the left edge, where the part's
  follow-up of 1 December, stage 1, wants the side the sound comes from and more sounds than the four; the Finish asks the
  four. SND-34's six voices wait for his PC's files. The street has four shared small-talk lines for everybody (3.6.4 owes
  more), so with the hour kept people run out sooner and close the talk. A straight question about the date gets no
  straight answer. The 97 recorded sounds have no road into the build yet (the advisor's to settle).
