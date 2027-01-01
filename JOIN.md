# JOIN: how the guns get into LEDGER

The yard is a room to try things in. What should go into the game is the way a gun behaves, the way people answer it, and the sounds. This paper says what to copy, how to call it, and what must be new in the game.

## What to copy

| Folder | What is in it | Needs |
|---|---|---|
| `guns/guns.json` | every number, with the unit in its name or in the note beside it | nothing |
| `guns/sim/` | the rules, 60 steps a second, without a picture and without three.js | `guns/body/`, `src/` |
| `guns/body/` | drawing, aiming, kick, loading, crouching, running, wounds and falls, feet that stand, laid over the walking man | `src/` (the walking man by code) |
| `guns/view/` | guns, hands with joints, shoes, clothes, holes, glass, smoke, dusk | three.js r180, `yard/view/heap.js`, `yard/view/surfaces.js` |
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

A man in this is a few numbers: `nerve` (0 to 1), a gun and its rounds, a friend or none, and a voice. Everything else follows: whether he gives up at gunpoint, runs or reaches for his own; whether he goes round the side; when he has had enough. The weights stand in `guns.json`: `will` (what makes him firm), `fright` (what frightens him, and for how long), `held` (a gun on him before his own is up), `plans` (what he does next), `len` (the man alone with a bag). Bystanders and the constable are the same man with other lists (`street.js`).

- **Shouts are true.** Each sentence has a rule that is asked again in the moment it is spoken (`TRUE` in `gunmen.js`). New sentences belong in `lines.js` with such a rule.
- **What goes into the town's memory** (all of it stands in `g.log`): who was threatened and by whom, who gave up, who was let go, who was hit and by which gun, how many shots the street heard, who telephoned, who saw Frank's face with a gun in his hand. The man at gunpoint already remembers here: the second time he is quicker, for better or worse.

## What must be new in the game

1. A gun is drawn, carried and put away in 1.5 seconds. Somebody sees it. That moment is a crime of its own, before any shot.
2. One held button to aim, one to fire, one to load round by round, and four short sentences while aiming (`ref/BUTTONS.md`; on the pad I added the four directions of the cross for the sentences).
3. A shot in a street: windows light up, people run, stand still or telephone; after 34 to 50 seconds the law can be heard. In the yard this is `guns/sim/street.js`, with the constable who carries no gun.
4. Rounds are counted one by one and are rare. There is no number on the screen: one opens the gun and looks.

## What was changed against the rules we started from

| What we started with (`RULES.md`, `COVER.md`, `RANGE.md`, `ROWS.md`, or a first guess where they are silent) | What a hand (or 300 fights) showed | Now |
|---|---|---|
| The barrel falls back in 0.1 s (`ROWS.md`) | No weight at all | 0.36 s; and a second quick shot is less sure than the first |
| One number for a man's will | Brave men ran and cowards stood, both by chance | Two: how firm he is (falls with wounds, lost friends, empty guns) and how frightened (rises with shots and shouts, wears off) |
| A threat always counts the same | Shouting "Drop it!" five times won every fight | Each shout counts 0.8 of the one before; less from afar, less against a man behind cover with his own gun up. He says why he refuses |
| Two men together give up 12 times in 100 | Right, once the other tricks were shut (for some hours it stood at 7) | 13 in 100. A man whose friend cannot see Frank: 50 in 100. A man just hit gives in more readily (0.32 on the scale) |
| A shot in the air frightens like a near miss | Firing at the sky won | Half as much |
| A hit in the body puts a man down | One lucky ball ended the story | A ball in the side lets him keep his feet once; he drops his gun half the time. Frank's first hit in the body does not put him down, a hit in the head does |
| Men shoot as well at the tenth shot as at the first | One good corner won every time | They get their eye in on whoever stays on one spot, and say so. Whoever moves is rid of it |
| Men come at once, from anywhere | Nobody could say where from | They talk first. The gate is chained and they break it with two blows; one comes there, the other by the quay door |
| They walk in and look | Who waited with his gun on the gate won 90 in 100 | The first man looks round the pier. If a gun waits for him he stays outside, shouts it, and his friend comes from the side |
| They fire as soon as they see | "Why was I shot?" | Nobody fires before he has shouted or been shot at |
| Whoever is hit is shot again | Two hits within a second and no say in it | Who has hit Frank stops for a breath. If Frank has no gun up he is told to raise his hands. Hurt and with empty hands in the street, he may be let go |
| They count to six and come | Right, and it stays. But they were still afraid | Six counted shots also take away most of their fear |
| Who runs at them is an easy mark | Running always lost | A man with a gun who runs straight at them frightens them |
| They know Frank has a gun as soon as he has it in his hand | "He's got a gun!" about a gun behind a brick wall | They know it when they can see the gun, or the hand, or it is raised. Whoever ducks so that nobody sees his hands is asked once to show them; then they take no chances |
| Whoever has no gun up is shot all the same | A man who stood still with empty hands was shot | Nobody fires at empty hands that keep still. One walks up to him and takes hold of him |
| Slow counts as still | Whoever strolled off at half a walk got away 95 times in 100, between two drawn guns | Who has moved 0.7 m after "Stand still, Frank!" is run after and taken hold of |
| A shot before they are there is nobody's business | One shot into the sky at once, then wait for the police: won every time | They hear it in the motor, say so, and come with their guns up. The police's clock starts when they are in the yard |
| Any cover will do | A man safe in the street ran in through the gate across Frank's gun, and waiting behind the low wall won 95 in 100 | The wall beside the gate is cover for whoever is still outside. He comes in when his friend is firing, or after 12 seconds |
| A shot heard is placed a few steps wrong | They took a shot in the yard for one in the street, and ran after nobody | A few steps wrong, but never on the wrong side of a wall |
| They tell each other where he is | Frank ran and could not know what they knew | They call out where he is running to, before he is there. A man on his own has nobody to call to: he talks to Frank |
| They ask nothing and shoot a man in whose hand nobody has seen a gun | "Why did he shoot? I had nothing" | "Hands!" first, then 1.4 seconds to do it |
| A voice at a man's back is only words | He strolled on, with a gun three steps behind him | He stops where he stands, and his nerve decides: about every third gives up |
| Behind cover one is safe as long as one likes | Two corners won 9 in 10 | After 8 to 16 seconds on the same spot, gun up, they have found him with their eye. Whoever moves starts afresh |
| It always begins alike | Eleven seconds, the same each time | From the second fight on, half the time their motor stands there already and they are 2.2 seconds sooner |
| The sentences stand in a list that changes | "Go" lay on another key each time | Each sentence keeps its number |
| The way out is a point in the street | A street that stopped at nothing | The whole breadth of the street |
| A man at gunpoint waits for ever | He did, for five minutes | After 35 to 50 seconds without a word he goes, running or slowly, by his nerve |
| The law comes after minutes | Nobody ever met it | Bells after 34 to 50 seconds, in two steps: far, then near. Then everybody goes |
| A shot scatters them | Terry dived for cover inside the yard and left the gate free: one shot from behind the white car, then out, got away 79 times in 80 | At the shot he takes his cover at the gate post, where the way out stays in his sight (`post` in `guns.json`) |
| The eye sits behind Frank, and a wall pushes it towards him | He vanished when he aimed: a stump of an arm in the middle of the picture, a hand in the air | One place behind the right shoulder, always. What is in the way there is left out of the picture, never Frank |

Added, because play asked for it: a man who is covered before his own gun is up stands still ("held") and goes for it only when Frank looks away; men turn round at steps behind them; they stay out of a known sawn-off's reach; one asks to help the other off, and that truce holds; men who run get into their motor; whoever walks away is called back once.

## The picture while he aims

- **The eye** stands 0.36 m to the right of his shoulder, 0.10 m above it and 1.05 m behind it, with a long lens (38 degrees, 35 when he is steady, 56 while he walks freely). He stands square, both hands on the gun, his body a little to the left of it. So head, shoulder and arm fill the left third, the arm leads to the gun, and the man he means stands free in the middle. The numbers are in `guns.json` (`aim`); change one and look at `node play/aimsheet.mjs out.jpg all`.
- **Nothing of him is ever thinned out.** What stands between the eye and his back is left out instead (`openWall` in `view/show.js`): a crate, a car, a leaf of the gate goes as a whole, a long wall loses only the piece that is in the way. Four clipping planes do it. They are always there and lie far off when nothing is in the way, so no shader is made in the middle of a fight. What must never be left out carries `userData.keep`: ground, water, sky.
- **While he walks** only what really hides him goes; a wall that runs along his side stays. The shed (`SHED`) counts as one thing for a man outside it, with its roof and lamp. The open leaf of the quay door (`QUAYLEAF`) stops nobody but can hide him, so it is on the list too.
- **When he is down** the eye goes back half a metre and looks down at him.
- **Words** stand above the head of the speaker, never on the middle of the picture while he aims. The four sentences fade while a man stands behind them.
- **One case stays tight:** a wall close at his right elbow. There the eye comes nearer, over his head, and he stands low in the middle of the picture, still whole.
- **Elbows:** `m.tight` (how far the gun is drawn in before a wall) and `m.ledge` (the top of what he aims over) tell the body where the elbows may go.

## Hands and feet

- `view/handmesh.js` makes the skin of one hand by itself at the start, with every joint of every finger. A grip is a name and a row of angles (`pistol`, `support`, `fore`, `pinch`, `press`, `open`); a program closed each finger round the real gun until it touched. `SEAT` in `body/person.js` says where the wrist lies against each gun: a new gun needs one new seat.
- `plant()` in `body/person.js` keeps a foot that stands where it stands, whatever the body above it does. He makes a small step when a foot is too far from its place.
- `view/shoes.js` and `view/clothes.js`: shoes, turn-ups and cloth, all by code.

## What it costs

Measured on a machine without a graphics card, so the picture itself could not be timed:

- one step of the fight, with bodies, smoke and sound events: 0.5 to 0.8 ms of the 16.7 ms that one picture may take;
- a whole picture costs the processor 2 to 5 ms (95 in 100 under 8.7, the worst of 600 took 17.0; `play/pace_guns.mjs`); what the graphics card needs is not in this;
- 127 draw calls, 202 thousand triangles, 77 textures;
- 56 files, 7.3 MB, of which the voices are 5.6 MB.

If a picture takes longer than 18.6 ms, the page draws it coarser by itself until it does not.
