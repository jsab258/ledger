# Writing rows

One row of data makes one finished movement of one person, or of two people who touch each other. A row is a small JSON object. You need nothing else; the machine finds the movement by itself.

```json
{ "act": "give",
  "who":  { "height": 1.86, "hand": "right", "pose": "stand" },
  "whom": { "height": 1.62, "hand": "left",  "pose": "stand" },
  "thing": "money", "will": 0.4, "force": 0.5, "seed": 3 }
```

## The fields

| field | what it says | allowed |
|---|---|---|
| `act` | what is done | the words in the table below |
| `who` | the one who does it | `height` 1.45 to 2.05 (metres), `hand` left / right / both, `pose` stand / sit, and if you like `girth` 0.85 (thin) to 1.35 (stout) |
| `whom` | the other person, if there is one | the same; `pose` can also be `floor` (sits on the ground) where the table says so |
| `thing` | the thing in hand, or the heavy thing that is moved | words below |
| `from`, `to` | from where, to where: a place in the room, or a spot on the other's body | words below |
| `side` | from which side the one who acts stands to the other (`left` and `right` are the touched person's own left and right) | front, behind, left, right (only push, grab, hold, strike; leave it out and the machine takes the natural side; a spot on the front of the body asked from behind is reached from the side, and the neck of somebody a tenth taller always from beside) |
| `will` | -1 to 1: how willing the one who is acted on is (or, alone, how gladly it is done) | default 0 |
| `force` | 0 to 1: how strongly and quickly | default 0.5 |
| `seed` | any whole number: another number gives another take of the same row | default 1 |

## The acts

**One person alone**

| act | needs | what you get |
|---|---|---|
| `place` | `thing`, `to` = a place | the thing is held in the hand and put down there |
| `pick` | `thing`, `from` = a place | the thing is picked up from there |
| `carry` | `thing`, `from`, `to` = two places | picked up, carried some steps, put down |
| `sit` | `to` = a seat | sits down |
| `rise` | `from` = a seat | gets up |
| `reach` | `to` = door, wall, window, table, desk, counter, shelf, high shelf | reaches out and lays the hand there |
| `knock` | `to` = door, wall, window, table, counter | knocks; with `force` above 0.55 bangs with the fist |
| `push` | `thing` = something heavy | pushes it along |
| `pull` | `thing` = something heavy | drags it along, walking backwards |

**Two people who touch**

| act | needs | what you get |
|---|---|---|
| `give` | `whom`, `thing` | hands the thing over (one of the two may sit) |
| `take` | `whom`, `thing` | takes the thing out of the other's hand; `will` below -0.3: the other does not let go, they tug at it until it is torn away (both standing) |
| `place` | `whom`, small `thing`, `to` = pocket, back pocket, coat | slips the thing into the other's pocket or coat |
| `pick` | `whom`, small `thing`, `from` = pocket, back pocket, coat | takes the thing out of the other's pocket or coat; from the back pocket it is stolen |
| `push` | `whom`, `to` = chest, shoulder, shoulder front, back, belly | shoves the other with both hands, who staggers |
| `pull` | `whom`, `from` = hand, wrist, forearm, elbow, arm, collar, shoulder | drags the other along by it; `will` below 0: the other resists |
| `lead` | `whom`, `from` = hand, wrist, forearm, elbow, arm | walks off and takes the other along by it |
| `grab` | `whom`, `to` = hand, wrist, forearm, elbow, arm, shoulder, collar, neck, throat, hair, back | seizes the other there; who.hand `both`: with both hands |
| `hold` | `whom`, `to` = shoulder, arm, back, hand, cheek, neck, chest, knee | lays a hand there and leaves it: to comfort, to calm, to hold somebody back |
| `help` | `whom` with pose sit or floor, `from` = hand, wrist, forearm, elbow, arm | helps the other up |
| `strike` | `whom`, `to` = jaw, cheek, belly, chest, back, side, arm, shoulder, neck, ear | hits the other there; cheek and ear with the open hand, the rest with the fist |

`whom` may sit or be on the floor for grab and hold, may sit for strike, give and take. Everybody else stands. Whoever helps by the arm or elbow comes from beside, by the hand or wrist from the front.

## The words

- **Places:** floor, low shelf, chair, bench, low table, desk, table, counter, shelf, high shelf
- **Seats:** chair, stool, bench, sofa, low table, box
- **Things:** money, note, cash, envelope, letter, paper, papers, document, map, photo, card, ticket, newspaper, passport, book, ledger, wallet, packet, parcel, bag, keys, key, ring, pen, cloth, bandage, can, tin, cup, mug, jar, bowl, torch, phone, hammer, wrench, stick, cosh, crowbar, knife, gun, pistol, radio, box, crate, small box, case, suitcase, briefcase, toolbox, bucket, basket, sack, tray, coat, stool
- **Heavy things (push, pull alone):** cabinet, chest, trolley, fridge, wardrobe, safe, bin, sofa
- **Small things (into and out of pockets):** money, note, cash, envelope, letter, photo, card, ticket, passport, book, wallet, keys, key, ring, pen, cloth, and the like

## Check your rows

Put them into a file as a JSON list, `[ {…}, {…} ]`, and run

```
node tools/rows.mjs myrows.json
```

It says for every row whether it can be made and, if not, in words what is wrong and what would be possible instead. A row whose words are right can still be refused when it asks for something a body cannot do (a small person and a heavy box on the high shelf; nothing over ten kilos goes higher than four fifths of the person's height).

## Good to know

- Say what the question needs and leave the rest out. If the game's question names a word that is not in the lists, take the nearest one (a bribe is `money`, a pay packet an `envelope`, a till drawer the `counter`).
- Vary heights, hands, will and force as the question suggests them. They change the whole body, not only the arm.
