# Lifting the evening off its one crime: what it cost

Measured on 25 December 2026, in this scratch copy only. Rita's evening is unchanged; Mr Peart's window and Ada's can be put in as well. Nothing here has been seen by a player.

## 1. Before anything was touched

| Check | Before |
|---|---|
| other.py | holds (171 cases, 0 wrong) |
| pure, answers, words, live, never, clear, voices | hold |
| changes.mjs | fails: 12 answers that change nothing and should |
| hunt.mjs | fails: 1,119 of 3,791 lines never happen |
| bots.mjs | fails: 18 faults in 2,200 evenings |
| **cases.mjs** | **fails: 2,075 cases, 228 wrong** (208 typed sentences, and all 20 whole evenings) |
| **door.mjs** | **fails: 7 things on the list never said** (0 said that are not on it) |
| mends.mjs | fails in 7 of 61 |
| gate.mjs | fails: false answers let through and true ones refused (its first 40 are in `after/lift/checks-before.txt`) |

So 1,847 cases held, and those were the measure. The 20 whole evenings in `cases/evenings.json` were wrong before I began, so they could not guard anything. I made a stricter guard: 250 evenings by the ten kinds of player and the 20 recorded ones, everything the rules say and the whole state at the end, hashed (`after/lift/same.mjs`). It caught a fault the cases did not: Rita got a line in the Ledger she should not have, in 30 of the 270.

## 2. What changed

The place of a break-in is now a row in `data/facts.json` (`breakins.rows`): owner, window, what stands in it, what a hearer supposes was taken, whom the owner rings if not the police, when the glazier comes, which words belong to it. `rules/breakins.js` reads the rows. `begin(D, seed, { open: ['ritas', 'pearts', 'adas'] })` says where a window can be put in this evening; without it only Rita's can, as before.

| | Data | Rules |
|---|---|---|
| Second crime (Peart, the lifeboat tin) | 37 lines in 1 file, of which 2 are his row, 22 are Ledger lines for any place, the rest shared | 373 added, 245 removed, in 11 files (1 new, 59 lines). About 90 of each are Rita's scene at her boards, moved out so that any owner can stand in it |
| Third crime (Ada, her brass clock) | 3 lines | **0 to make it run.** Then 10 added and 8 removed in 4 files, for what reading it showed |

What the third still wanted in code, once read:

1. Giving Ada back her own clock ran into her written scene of minding Mickey's watch, and Rita's watch went to Ada. One line moved up.
2. Ada said "you put her window in" of her own window. An owner is now never given a line that says "her window" (3 lines).
3. She went on watching the street through a boarded window (1 line).
4. The marks "the watch is on Frank" and "the watch is gone" were being set for the clock and the tin, so the constable said "that's Mickey Suddaby's" over a lifeboat tin and Ron was handed the clock as his pawned watch. This was wrong in the second crime too and I had not seen it (5 lines).

The honest reading: a new row runs at once, and is wrong in small ways until somebody has read every line that comes out of it. I found those four by reading some four hundred of the lines that came out of 150 random evenings each, not by a check, and I did not read all of them.

Two or three windows in the same evening run without a fault (`after/lift/two.mjs`), and each is held apart by everybody. But people speak only of the last one, and "paid for the glass" and "owned up" are one mark for the whole evening.

## 3. Names in the rules

| | Before | After |
|---|---|---|
| A person named outright | 945 | 890 |
| A place named outright | 187 | 171 |
| Ties to the one crime (Rita's window, the watch as the thing taken, the one record of the deed) | 211 | 110, of which 28 are only old names on rules that now serve anybody |

What still names somebody, and why:

- **Who does what.** Each of the eleven has a scene of their own, a timetable and a way of telling: Ada's telephone, Peart's walk to the box, the lad's bike. That is nearly all of the 890. Only Ada and Peart can ring the police and sign; an owner who is neither (Brenda, say) would find her window and then do nothing until that is a row too.
- **The watch's own story** (about 30 places): Ron's ticket, buying it back, Darren's nine pounds, Danny wearing it, Sheila finding it in the tin, Ada minding it.
- **Rita's evening out**, Danny's telephone, Darren's brick at her window (about 50 places).

## 4. The lines that are missing

Of 3,791 written lines (his own choices not counted) 881 rest on the window.

| | Second (Peart) | Third (Ada) |
|---|---|---|
| Name Rita, her shop or the watch, and cannot be said | 167 | 109 |
| What Rita says at her own glass, which the new owner has not got | 101 lines in 26 beats | the same |
| Beats of the others left with nothing at all | 20 | 16 |
| Frank's own choices that name her or the watch | 17 of 139 | 17 of 139 |

(Ada loses fewer because "her window" is still true of hers.) Every beat by name: `after/lift/missing.txt`.

Where it is felt:

- **The owner.** Opening, owning up, giving it back, paying, part paying, owing, denying, blaming, helping with the board, goodbye. The rules do all of it; the owner has general words for a few and none for the rest.
- **"I'll tell Rita myself, before nine."** Both of Frank's lines for it name her, so the best way out with a witness is not offered at all. The rule for it works for any owner.
- **Danny.** Five or six of the things he comes about are Rita's window. For the others he comes about what was said on the rank.
- **Brenda** has 1 of her 6 ways of telling it left, **the constable** 6 (Peart) or 8 (Ada) of 14 at the door, **Sheila** 12 or 13 of 20 in the morning.
- **The count**: the glass he owes, and "Window, Welburn's. Mine."
- **Ron's ticket**: gone, and rightly.

I wrote 9 stand-ins (marked in both texts), and 22 Ledger lines that serve any place.

What holds without a new word: Ada's and Peart's talk at the door, the constable's knock and his return in the afternoon, "you've owned up!", Pauline on the radio, the blaming of Darren.

## 5. What was made by hand for Rita

1. **She goes out.** This is the largest thing. A careful man (elbow, coat, both windows over the road empty) is seen and known in 6 of 56 evenings at Rita's, in 42 of 42 at Peart's, and in 38 of 38 at Ada's, each time by the owner, who is a metre behind the glass. The hour of watching windows, the quiet way of doing it and "nobody saw" exist only because one shop stands empty from a quarter to six until five past eleven, and that is written into the code, not into a row. Wanted: a timetable for each person as data, and somebody else who goes out.
2. **"Only two people knew she was out."** Rita's guess, Danny's guess and the fare that starts it.
3. **The watch.** It has a reason to be stolen, somebody who pawned it, somebody who would buy it, and people who know it on sight. The tin and the clock have none of that: nobody wants them, buys them or recognises them. Wanted: for each thing, who would buy it, who knows it, who misses it.
4. **Danny looks after her window.** Without that he has no reason to come about a break-in.
5. **Rita does not hold with the police.** Peart and Ada do, and ring by the rule they already had. That worked without writing, and is a good difference: the constable comes for the owner.
6. **Darren's brick at her window**, and Ada pointing at it.
7. **Mending.** There was no mending in the rules, only boards and paying. For the new two a glazier comes at an hour given in the row. Rita's window is still boarded at the end, because the closed door list has no word for it.

## 6. Not done

- Typed words: "your window" and "the watch" are still read as Rita's. Not tried for the others.
- Live talk: the gate's claims and the briefs still say "the pawnshop window".
- The door list and the plain page have no word for the new windows, the tin or the clock. In each text about seven such moments stand in square brackets.
- `play.html` was not built again.
- Peart, whose own window it is, can still be talked into "leaving it while morning", as if it were a neighbour's.
- One fault in 150 random evenings, in both: the constable says he was given Frank's name for the window when he was given it for something else. It hangs on Ada ringing about a second matter, not on the place.

## 7. After

Every check was run on the changed rules and compared with what it printed before (`after/lift/checks-before.txt`): seven of the fourteen failed before and the same seven fail now, with the same output, as far as `all.mjs` prints it (40 lines each; cases, hunt and the 270 evenings compared in full). None got worse and none got better. The whole run takes about 25 minutes here, not four.

The 1,847 cases that held still hold and the same 228 are wrong, the same list. All 270 evenings come out identical.

## The evenings at large (150 random evenings for each place, a man who answers anything)

| | Rita | Peart | Ada |
|---|---|---|---|
| Window put in | 116 | 122 | 124 |
| Somebody rang that night | 111 | 119 | 114 |
| The owner rang | 0 | 82 | 106 |
| Signed for with his name | 112 | 122 | 116 |
| Hold it by the end, of eleven | 10.8 | 9.6 | 9.7 |
| Squared with the owner | 35 | 66 | 64 |

## To look again

`node after/lift/play.mjs pearts 3` prints `after/second.txt`, `adas 3` prints `after/third.txt`. `same.mjs` is the guard (its answer before is `same-before.txt`), `many.mjs` the random evenings, `careful.mjs` the careful man, `missing.mjs` the lines, `count.mjs` the names, `two.mjs` three windows in one evening.

**Time:** about 40 minutes, of which some 15 were waiting for the checks.
