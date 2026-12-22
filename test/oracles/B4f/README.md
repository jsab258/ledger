# B4f oracles: The labs mended from his own play

Written by the verifier opening B4f (run hb-20261222-1023-verify, 22 December 2026) from STAGE-1-PROMPT heading 5 B4f: its
Finish (1) to (7) and its Routes (P R, by pad and by keys). Each oracle takes its expected value from its own line there.
Read-only to the builder from "B4f tests red" on (BUILD-METHOD 4.4).

Mark: first, Opus. Checked: the step mends B1, B2 and B3 (share 0, no coverage row of its own). Reuse: EARLIER-WORK.json
has no entry for B4f; the measures come from the frozen tester (harness/playtest), brought in on the same day.

Run: `node test/oracles/B4f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O3]`. Two seeds, 1990 and 20261207, on
the stepped clock; at most three games at once (B4F_AT_ONCE); about 8 minutes a seed on the cloud's software renderer. No
driver is owed: the oracles play by pad and by keys themselves and press what the screen names. Every command that runs
it clears the keys first (the verifier's brief).

| Id | Checks | Finish line |
|---|---|---|
| O1 | on foot in the yard, by pad and by keys, twice: held (L3, Shift) he runs, over 1.4 times his walk; let go, he is back to his walk within 0.4 s | (1) |
| O2 | by pad and by keys: the box taken by the prompt, then drawn by his body with both hands within 0.12 m of it, standing and over two seconds' walk; a prompt offers to put it down, its control does, and it can be taken again; every kind the code lets him carry (bag, box today) is drawn when carried | (2) |
| O3 | the tester's walkThrough sweep, everything drawn standing 0.35 to 2.5 m that the game lets him stand inside, finds nothing in the yard (6 m beyond its sides) or within 12 m of each walking drill's start | (3) |
| O4 | getting out, by pad and by keys, on film at true speed, read 20 times a second for 3 s: his head is drawn in every frame, never goes further than 0.35 m in one (7 m/s, faster than he runs), moves in at least 8 of them, and the Get out prompt is on screen in none once he is out | (4), its machine half |
| O5 | by pad, twice: one step after Settings opens a row of it is lit; the hold that makes a strike a heavy is read from a data row (src/rules.js), not a number in the code | (5) |
| O6 | by pad and by keys, in the ring's One on one and on the street, once it has come to blows: prompts with their controls for strike, heavy, guard, slip and grab; with Settings' "Show control prompts" off, none | (6) |
| O7 | after a wreck he walks over 1 m in at least three of eight ways; driven to eight points of the compass the cab never runs out of drawn ground or drops 0.8 m in a tenth of a second, and nowhere he can walk to from the yard leads onto nothing (a guard); Quay edge driven flat out into what stands ahead does not say complete (Corners, Handbrake and Fare stop left undone are guards); the Ledger's pages never say Tom | (7) |

The harness's own windows, not criteria of the step: 0.12 m for a hand on the box; 0.35 m and 8 frames for a man seen
moving; the compass's 22 s and the search's 220 m; the state set through the game's test hook in O2's kinds and O6's man
in the street, as B3b's route does.

## Judged from film, not by a number here

The Finish wants the lab filmed and judged by a fresh session before the step is green. At check the verifier runs two
fresh players on the Driving yard, the walking lab and the Fight ring (`harness/playtest/play.py`), told nothing, and
reads their reports against these lines of the Finish: his trousers through his coat; the hard black slab of shadow under
the cab (review 20's finding 2 against B2: it is fixed to the body, sinks through the ground when the tail squats and
comes back when he brakes, so its mend is the slab itself, not only its edge); the getting out itself; his arms and walk
suited to the box; the fight's controls as they look. His planted foot's slip is measured first, on the harness clock at
every logic step, and only what the measure shows is mended: film from before 22 December showed legs at a sixth of their
speed and proves nothing (harness/playtest/truespeed.test.mjs). Two players also said "Chase" and "Wet and dry" are done
for driving straight on; their cues ask for no more than that, so no oracle fails them: what they should ask is the
driving run's (his own, on his PC).

## Red on the head

Both seeds, 22 December 2026, stage-1-build's head (B4 green; build 1feb2c5d21db), the ready-made start. The two seeds read
the same but where the table says; no faults, no page errors. The last column says why each red is the missing thing itself.

| Oracle | Wants | Measured, both seeds | The probe hears |
|---|---|---|---|
| O1 | back to a walk within 0.4 s | pad: 5.5 m/s held, still 5.5 two seconds after L3 is let go, and the next hold turns it off; keys: 0.02 s, pass | the same reading passes on Shift |
| O2 | the box drawn, a hand each side, put down | taken by the prompt; carried and nothing drawn in five readings of five, by pad and by keys; no prompt to put it down | the holdall is seen in his hand by the same reading |
| O3 | 0 | the yard 3 (a low wall's end at 25, 38; the yard gate; the barrier's cope); round the drills 6, 9, 9, 9 and 8, two parked cars behind Mickey's among them | the walls that do stop him are not listed |
| O4 | no more than 0.35 m a frame, 8 frames moving, no stale prompt | one jump of 1.98 m, 1 frame moving, the prompt up for 2 frames more, by pad and by keys | his head is read in 61 frames of 61 |
| O5 | lit one step after opening; no bare number | nothing lit, both openings; 320 in src/rules.js | one press of the D-pad later the same reading finds the lit row |
| O6 | five controls named | none, in the ring and on the street, by pad and by keys, the fight on | the same reading lists Talk and Front up a moment before |
| O7 | three ways open; ground everywhere; no complete; no Tom | after a wreck 0 m in all eight ways; driven north-east the ground ends at x 143.5, y 241.3 after 17.4 s; Quay edge says complete after a wreck; the Ledger says Tom three times on its first pages | seven other ways keep their ground; three drills left undone do not say complete; 15,087 square metres are reached on foot, none onto nothing |

His planted foot's slip (harness/playtest/footslip.mjs, the same build, seed 1990): slow walk 3.0 cm in the middle case and
3.6 at worst; walk 2.2 and 4.1 cm; 5 to 7 hundredths of his speed. So walking has no slide to mend. The run's plants are
too short to read at 20 frames a second; the film judges it.

## Rulings

22 December 2026, verifier hb-20261222-1221-verify, on the builder's two flags (attempt 1, slice 1). Both upheld; no oracle's
criterion changes, only what plays it.

- B-282 (B1-O2, Pace by route P): harness/perturb.mjs now holds L3 from Shift's press to its release. It clicked it at each,
  from the verb book's old line ("a click toggles running"); his word of 21 Dec 2026 (B4f Finish 1) makes it a hold.
  harness/playtest/lib/checklist.mjs does the same. The harness's own test follows (ALL PASS). On a build without B4f's
  mend a hold reads as one click, so route P's running drills are good only with it.
- B-283 (B3-O6, both sides): the frozen test/drivers/lab-driving/farestop.mjs sides() now walks him from the driver's door round
  the tail to the cab's left and gets him in there, steering by the prompts for the boot and for getting in. He used to be put out
  on the left. The criterion stands: an entry from each side, each in 1.5 to 2.5 s. This also times the entry from the
  left, which the builder had not run.

B3f's and B3b's frozen copy of the tester (test/oracles/B3f/pt) still clicks L3 to run; whoever runs those oracles after B4f
is green amends it the same way.

Seen on the builder's last build (e6db28eca04b): B3-O6 passes on both seeds by keys and by pad (from the right 120 steps, from the
left 122, out in 60); B1-O2 passes on both seeds, every drill by keys and by pad.
