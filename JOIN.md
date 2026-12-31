# JOIN: how the guns get into LEDGER

The yard is a room to try things in. What should go into the game is the way a gun behaves, the way people answer it, and the sounds. This paper says what to copy, how to call it, and what must be new in the game.

## What to copy

| Folder | What is in it | Needs |
|---|---|---|
| `guns/guns.json` | every number, with the unit in its name or in the note beside it | nothing |
| `guns/sim/` | the rules, 60 steps a second, without a picture and without three.js | `guns/body/`, `src/` |
| `guns/body/` | drawing, aiming, kick, loading, crouching, running, wounds and falls, laid over the walking man | `src/` (the walking man by code) |
| `guns/view/` | guns, clothes, holes, glass, smoke, dusk | three.js r180, `yard/view/heap.js`, `yard/view/surfaces.js` |
| `guns/sound/` | shots, casings, hits, the echo, and the voices (`voice.mp3`, `voice.json`) | nothing |

No package and no build step. **Never copy** `ref/`, `page/walks.json` or `tools/`: they hold or read recordings that may not be sold on, and nothing needs them.

## How to call it

```js
import { Game } from './guns/sim/game.js';
const g = new Game({ seed: 7, scene: 'fight' });   // or 'range', 'menace', 'shot'
g.step({ f: 1, r: 0, dyaw: 0, dpitch: 0, run: true, aim: false, fire: false });   // one sixtieth of a second
```

- **Hands go in:** walk, turn, run, aim, fire, crouch, use, draw, swap, load, and `say` (1 to 4). A pad, a mouse and a program all fill in the same few fields. The same seed and the same hands always give the same run, so a whole fight can be kept as a list of buttons (about 10 KB) and played again.
- **What happened comes out:** `g.ev` is what is seen and heard in this step (shot, hit, say, noise). `g.log` is the memory of the whole scene: who fired at whom, from where, who saw it, who gave up and why. The words on the end page are made from `g.log` alone, so they cannot say anything that did not happen.
- **People** are `g.frank` and `g.men`. Each has a place, a way he looks, a gun with its rounds, and 25 joints in `P` and `Q` for whatever body the game draws.

## What a place needs

A place is a list of upright boxes, each with a class: brick, wood, tin, car, glass, sandbag and so on. The class decides what a bullet does there, how it looks and how it sounds (`guns.json`, `hard`). From the same list the program works out by itself:

- where a man can hide, from whom, and whether he can shoot from there (`cover.js`; nothing is marked by hand);
- the ways round things (`geom.js`);
- the echo: which walls throw the bang back, how late and how loud (`sound/`).

So any street of the game can hold a gunfight as soon as its walls are known as boxes. Doors and gates need two states, shut and open. Exits need a place and a name.

## People

A man in this is a few numbers: `nerve` (0 to 1), a gun and its rounds, a friend or none, and a voice. Everything else follows: whether he gives up at gunpoint, runs or reaches for his own; whether he goes round the side; when he has had enough. Bystanders and the constable are the same man with other lists (`street.js`).

- **Shouts are true.** Each sentence has a rule that is asked again in the moment it is spoken (`TRUE` in `gunmen.js`). New sentences belong in `lines.js` with such a rule.
- **What goes into the town's memory** (all of it stands in `g.log`): who was threatened and by whom, who gave up, who was let go, who was hit and by which gun, how many shots the street heard, who telephoned, who saw Frank's face with a gun in his hand. The man at gunpoint already remembers here: the second time he is quicker, for better or worse.

## What must be new in the game

1. A gun is drawn, carried and put away in 1.5 seconds. Somebody sees it. That moment is a crime of its own, before any shot.
2. One held button to aim, one to fire, one to load round by round, and four short sentences while aiming (`ref/BUTTONS.md`; on the pad I added the four directions of the cross for the sentences).
3. A shot in a street: windows light up, people run, stand still or telephone; after 34 to 50 seconds the law can be heard. In the yard this is `guns/sim/street.js`, with the constable who carries no gun.
4. Rounds are counted one by one and are rare. There is no number on the screen: one opens the gun and looks.

## What was changed against the rules we started from

@@CHANGES@@

## What it costs

@@COSTS@@
