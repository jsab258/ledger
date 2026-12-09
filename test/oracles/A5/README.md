# A5 oracles: Talking to Sheila

Written by the verifier opening A5 (run hb-20261209-1243-verify, 9 December 2026), from STAGE-1-PROMPT heading 5 A5
(Builds CS-25 3.6.1 5.2.4 5.2.9 5.6.1 5.6.2 5.6.3 6.1.2 6.7 RT-18 AX-01 AX-02 8.6.1 INV-30; Reads 6.5 6.6,
data/lines/, line-situations.json, build/pc/MEDIA.json; Proves S01's first talk; Finish; Routes P S R), the parts by
part.py, S01's "Does" and "Must happen" lines (production/lane/ONE-SHOT-PROMPT.md S01), BUILD-METHOD section 5's A5
row ("no key swallowed after it") and 4.13 (a voice line shows its subtitle alone until its file has come).
Read-only to the builder from "A5 tests red" on (BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the talk screen is a capability the build has not made. On the head, E beside Sheila
puts the game in a state with picksLine, cutScene and paused all true, but draws no talk panel, no suggested lines,
no subtitle and no prompt naming her, and Escape does not leave it.

Run: `node test/oracles/A5/run.mjs DIST [--out RESULT.json] [--route P|S|R|pick] [--seed N]`. Two seeds, 1990 and
20261207, on the stepped clock (60 logic steps a real second). One talk per seed is judged four ways (a5lib.mjs
judge), so the four verdicts always rest on the same run. --route is the verifier's second route at check 3
(harness/perturb.mjs: P pad for keys, S Save and Continue, R a reload; pick by seed): it is applied under the driver
only, inside the walk to Sheila (mark between steps 1,300 and 2,000, A4's window), untold. The oracle's own presses
(E, Enter, Escape, W) go to the game as they are.

## What the builder owes these oracles

- The driver: `test/drivers/S01/to-sheila.mjs`, `export default async function (door, { seed })`. It is handed the
  door after launch, at the title; it presses New game itself, brings Frank to Sheila wherever the town has her at
  that hour (on the head she is in Mickey's, space "mickeys") and returns with Frank standing at talking distance
  (within 2.5 m of her by the monitor channel, the same space) and the game in Frank's control. It speaks only by the
  door's calls, steers by cues, never by tick counts, and must not press E at Sheila: the oracle does that itself.
  It may reuse the frozen test/drivers/S01/walk.mjs.
- Sheila's record at LEDGER.G.people under the key 'sheila' (harness/monitor-paths.json people; x and z as map x and
  y), as on the head.
- A prompt drawn as a page element marked data-door="prompt" naming Sheila when Frank stands at her (1.6.8).
- The talk screen drawn as a page element marked data-door="panel" whose title or text names Sheila, holding the
  suggested lines and Leave as words a player can see; control() says picksLine true and movesFrank false while it
  is up.
- In talk, Enter says the highlighted suggested line (VERB-BOOK "in talk and menus Enter ... A says"); Escape leaves
  (the Finish line), and afterwards Escape pauses again as everywhere else (VERB-BOOK "Esc pauses").
- Every line said drawn as data-door="subtitle" with its speaker in data-door="speaker" (6.1.2: speaker's name on by
  default) and its words in data-door="line", at 16 px or more in the oracle's 1280 by 720 window (24 units at 1080p).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | the driver returns without error, the route (if any) applied; Frank within 2.5 m of Sheila, same space; a prompt naming Sheila; the oracle presses E: control() says picksLine and not movesFrank within 6 steps (100 ms); 30 steps on, a panel naming Sheila is drawn; no page error | A5 Finish "the use key at Sheila opens talk"; 1.6.8 (the prompt names what is ahead); S01 Must happen ("every door, stair and person he walks up to has a prompt"); 5.2.4 ("Frank stands about 1.5 m from a speaker", plus 1 m); 1.1.1 ER-INPUT-01 and 8.11.2 (100 ms is 6 steps) |
| O2 | the talk panel shows at least one of S01's greeting lines (data/lines/frank.json suggest.greet, the six texts copied into a5lib.mjs) and the word Leave; Frank moves at most 0.05 m over 90 steps while talk is up; no page error | A5 Finish "suggested lines carry S01's opening acts"; 6.7 ("suggested lines ... Leave always there"); S01 Does 4 (picks a suggested line, presses Leave) and Must happen ("Leave is always offered", "typing never moves Tom") |
| O3 | Escape: within 6 steps control() says not picksLine, movesFrank and not paused; 30 steps on no panel names Sheila; KeyW down moves Frank more than 0.005 m by the 6th step; after 60 still steps Escape pauses within 6 steps (then Escape again); FAULTS empty; no page error | A5 Finish "Escape leaves; no key swallowed afterwards"; BUILD-METHOD 5 A5 row; 1.1.1 ER-INPUT-01; VERB-BOOK "Esc pauses" |
| O4 | Enter in talk, then each step for 180 steps: a subtitle naming Frank (the line he said) and one naming Sheila (her reply) within 120 steps (2 s) of the Enter; no subtitle without a speaker; the smallest subtitle text 16 px or more; while build/pc/MEDIA.json marks none of Sheila's lines arrived (absent at the opening), the subtitle alone passes; once one has arrived, mix() must also carry a sound over the reply | A5 Finish "each line shows its subtitle, and is heard once its file has come"; 6.1.2 and AX-01 (never under 24 units, speaker's name on); AX-02 (a line with no audio yet shows as text, decision 63); 3.6.1, 5.6.3, 8.6.1 ("heard within 2 s or the written line plays"); BUILD-METHOD 4.13 |

S01's opening acts, the verifier's reading: the smallest reading of the Finish line that the sources fix is the
greeting (the approved suggested lines' suggest.greet, the act a talk opens with in S01 Does 4) and Leave (6.7 and S01
Must happen). The other talk acts are C3's (all ten on the menu), not A5's.

Not checked here, and why: the clock frozen in talk (RT-18) has no read on the door or monitor channel yet and is not
in A5's Finish line (it is C9's watch); the AI notice before the first talk is C3's Finish line; subtitle sizes at four
window sizes and the options of AX-02 are C-step layout checks; the voice played with its file is judged only once
MEDIA.json marks a file arrived.

## Red at the opening, and calibration (9 Dec, hb-20261209-1243-verify)

On stage-1-build's head (build 61725b1385a0, the ready-made start matching its manifest), both seeds: O1 to O4 red,
"no driver at test/drivers/S01/to-sheila.mjs".

With a scratch driver outside the commit (the frozen walk driver to Mickey's door, E, then Frank's record set 1.2 m
from Sheila by the page, not a driver), on the head:
- seeds 1990 and 20261207 alike (8,530 driver steps, Frank 1.71 m from Sheila in "mickeys", movedInTalk 0):
  O1 red on its prompt (none names Sheila) and its panel (none drawn); E's answer came at step 6 (picksLine true,
  movesFrank false, with cutScene and paused also true).
  O2 red: no panel, so no greeting and no Leave; Frank still in that state (0 m).
  O3 red: Escape left nothing (picksLine still true after it, paused still true), so W moved nothing; the pause test
  alone read true, because the game had never left its paused state, which is why O3 needs the leave first.
  O4 red: no subtitle in 180 steps after Enter; mix() carried 8 to 9 ambient sounds, not judged (no voice arrived).
The threshold of 6 steps for E and Escape is ER-INPUT-01's own; the head's E answered at the 6th step, on the line, so
a build that answers later than 100 ms fails by the rule itself, not by noise (the stepped clock gives the same count
on every run). The probes hear: on the same scratch run, seed 1990, with a prompt, a talk panel (title "Sheila Dunn", "Hello there.",
"Leave") and two subtitles (Frank, Sheila) planted as page elements with the harness's marks at 18 px, O1's prompt
and panel, O2's greeting and Leave and O4's two speakers and 18 px all read true; Escape still left nothing, so O3 stayed
red, as it must. Each red above comes from a missing capability (no prompt, panel, subtitle or leave), not from a
threshold; the panel, prompt and subtitle reads are the harness's frozen data-door marks, which the builder must
draw (harness/reads/reads.js), and A4's prompt passed through the same read.
