# Adding a new kind of deed

This page is all you need. You write one row and four short forms of words, and run a few commands. No rule file has to be opened.
Work in this folder (`town`). Only `node` is needed. What the commands write goes into `out/`, which nobody keeps.

A **deed** is something somebody does to somebody else: a theft, a break-in, a beating, a fire. What the rules do with a deed they read out of
its row, not out of its name (a few make deeds of their own, such as the threat that lies in an answer, and know those by name; yours needs
none of that): what it is aimed at, when it can be done, how it is done, what it brings, how grave it is. From that they work out who
sees it, who is hurt by it, what that person does next, what the police make of it and what the goods bring.

## Step 1: one row in `data/deeds.json`

Add a line to `rows` (keep one row on one line, and mind the comma). An example that is already there:

```json
{ "id": "radio", "aim": "car", "when": "dark", "how": "slip", "mins": 4, "sev": 0.3, "lvl": 1, "quiet": 0.72, "noise": 8, "gain": { "thing": "a car wireless", "worth": [2500, 6000] }, "want": "money", "every": 5 },
```

These must be there:

| Field | What it says | It can be |
|---|---|---|
| `id` | the name of the kind, one word in small letters | new, not used by another row |
| `aim` | what it is done to | `shop` a place with a till and an owner; `home` somebody's house; `store` a shed, yard, warehouse or quay; `person` somebody met; `car` a parked car with an owner (ten people have one); `base` a rival's door |
| `when` | the hour it can be done | `open` the shop is open; `shut` it is shut and evening; `night` 22:00 to 05:00; `dawn` 05:00 to 08:00; `landing` 22:00 to 01:30; `dark` after dark; `empty` nobody is at home; `crowd` between 07:00 and 23:30 with people about; `alone` in the dark, outdoors, nobody near; `any` always |
| `how` | how it is done | `slip` nobody is meant to notice: the hand in the pocket, the thing off the counter; `trick` talk somebody into it to his face: he only finds out hours later (see below); `break` get in and search (needs `ways`); `front` stand before them and demand it: whoever does not give way is fought, and Frank can lose; `fight` go for them at once; `hand` damage something; `burn`; `drive` take it away on wheels; `carry` a load by night; `shoot` |
| `mins` | minutes it takes | radio 4, till 12, store 25 |
| `sev` | how grave the town thinks it, 0 to 1 | shoplifting 0.2, radio 0.3, break-in 0.5, robbery 0.8, killing 1 |
| `lvl` | how the law files it | 1 petty, 2 crime, 3 grave |
| `want` | what the one who is hurt wants for it | `money`, `thing` (his own goods back), `blood`, `law`, `pride`, `ground` |
| `every` | days before Frank would do the same kind again | 2 to 20; a hold-up 7, a trick 12 |

A **trick** (`"how": "trick"`, with `aim` `person`) is only tried on somebody who does not know the one who does it, and never on anybody who
has had it done to him or has heard of it. The greedy bite; whoever minds the law seldom does. If it comes off, nobody has noticed anything:
the one it was done to finds out between one and twenty hours later, and only then is there a matter. If it fails, he knows the face at once.

These are only there when they are needed:

| Field | What it says |
|---|---|
| `ways` | for `break`: how one gets in, out of `back`, `bar` (needs a crowbar), `glass`, `pick` (needs picks), `roof` |
| `only` | only places of these kinds, for `shop` and `store`. With `aim` `shop` any kind of place that has an owner: `pawnbroker`, `coin_shop`, `second_hand_shop`, `caff`, `chip_shop`, `barber`, `snooker_hall`, `launderette`, `stall`, `boarding_house`, `allotments`, `pigeon_loft`, `boxing_club`, `cab_rank`, `chapel` ... With `aim` `store` one of: `warehouse`, `cold_store`, `scrap_yard`, `garage`, `ship_chandler`, `gate`, `dock`, `landing`, `chapel`, `ruin` (these last five are only used when `only` names them) |
| `gain` | what it brings, in pence. Any of: `"till": 0.4` (that share of the till), `"purse": [500, 3500]` (cash off the person, least and most), `"cash": [2000, 6000]` (cash from somebody who pays for it), `"thing": "a car wireless", "worth": [2500, 6000]` (goods to be sold; a buyer gives about a third, and any buyer takes anything: nobody can use the goods himself), `"weekly": [1000, 2500]` (they pay every week) |
| `loss` | what the damage costs the other, in pence, when nothing is taken |
| `quiet` | 0 to 1: how little there is to notice (0.55 in the open, 0.8 well hidden; 0.4 when left out) |
| `noise` | how many metres it can be heard by day (a wireless pulled out 8, a car started 20, glass 45) |
| `open` | `true`: nobody near can miss it |
| `mask`, `arm` | `true`: he covers his face; he carries something to hit with. `"arm": "gun"`: only with a gun |
| `fear` | how much it frightens the one it is done to, 0 to 1 |
| `load` | `true`: there is something heavy to carry off, and people notice a man with a load |
| `keeps` | `true`: when he is noticed at a `slip`, he still gets away with it |
| `spite` | `true`: only done to somebody he has a quarrel with |
| `says` | `true`: he says who he is, so the other knows it even if he had never seen him |
| `rung` | how far the firm must have come: 2 a third car, 3 five cars, 4 the whole Hook. Left out: from the first day |

## Step 2: the words, in `data/tell.json`

Under `"deeds"` add one line with the same `id` and four forms. Plain, short, no spoken lines:

```json
"radio": {"did":"{by} took the wireless out of {on's} car","noun":"the wireless out of {on's} car","now":"{who} takes the wireless out of {to's} car at {at}.","fail":"{who} is in {to's} car at {at} with the wireless half out when somebody takes hold of him."},
```

- `did`: somebody did it, told later. No full stop. `noun`: what it is called afterwards. No full stop. "On Thursday night" is added by itself.
- `now`: it happens and comes off. `fail`: it goes wrong. Both are whole sentences with a full stop.
- The town uses `did` and `noun` **also when it went wrong**, and in the mouths of people who only heard of it. So choose words that are true either way: "tried a brick on", not "sold a brick to".
- `{on}` becomes "him" or "her" when the one it was done to is being spoken of already. Use it only where "him" would be right: "tried it on {on}", never "the box {on} bought". `{on's}` becomes "his" or "her". The same goes for `{to}` and `{to's}`.
- For a `trick` you may add a fifth form, `later`: what it is like when he finds out; `{who}` is he. Without it the town says that he finds out what was done to him.
- In `did` and `noun`: `{by}` who did it, `{on}` and `{on's}` whom it was done to, `{at}` where.
- In `now` and `fail`: `{who}` who does it, `{to}` and `{to's}` whom, `{at}` where, `{pence:gbp}` the cash it brought, `{worth:gbp}` what the goods are worth, `{thing}` the goods, `{way~ways}` how he got in, `{to.he}`, `{to.him}`, `{to.his}` for the other one a second time. What may be missing goes in square brackets with its words: `[ and {pence:gbp}]`.

## Step 3: is the row sound?

```
node check/data.mjs
```

It names every mistake in plain words. When all is well it only prints four lines about the size of the town.

## Step 4: see it happen

```
node check/kind.mjs <id>
```

Less than half a minute. Thirty lives of 49 days are played by five unlike Franks. It says how often the deed was open to each, how often it was
done, seen, came to a name, ended in a cell, and what the hurt ones did about it. Then come the first that came off and the first that went
wrong, each with the command that shows it in its day: `node run.mjs <life> <which Frank> <first day> <last day>`. Run **both** and read
what comes of the deed over the next three days: most faults sit in the one that went wrong. Other numbers show other lives. A day is told from morning
to the small hours, so a deed at 02:00 stands at the end of the day before. Three days are a hundred lines about everybody: search them for the name of
the one it was done to, and for a word out of your `noun`. A court sits up to three weeks later.

What the counts mean: **seen by somebody** is an eye that saw it or the one it was done to feeling it; **came to a name** is everybody who has learned since that it was
him, from a mark, a button, a buyer, a slip of the tongue, so it can be more than were there; **matters against him** is how often somebody hurt by it set out to do
something about it; **others did it** is everybody but Frank.

**Never done, or never open?**
- Never open: `when` and `aim` do not meet (a `shop` at `night` is `shut`), `only` names a kind of place without an owner, `rung` is too high, or it is `spite` and he has no quarrel. Homes stand `empty` mostly by day.
- Open and never done: it brings too little for its risk. Risk grows as `quiet` falls; `sev` and a `front`, `fight` or `shoot` weigh on most men. Raise the gain or `quiet`, or lower `sev`.
- Done all the time (more than about once in ten days by one Frank): raise `every`.

## Step 5: may others do it too?

If other people should also do it, add the `id` to somebody's `rows` in `data/rivals.json` under `loose` (the light-fingered of the town), or to
the `rows` inside `own` in `data/crew.json` (what Frank's men do on their own account). The three firms have their own lists, `trades` in
`data/rivals.json`. Pick whoever already has rows like yours. Nothing else is needed, but every number of step 4 moves with it: run step 4 once more, and
look at "others did it".

## Step 6: has anything broken?

```
node lives.mjs 3 5
node check/truth.mjs 4 5
node check/told.mjs 3 5
node check/names.mjs
```

All of them should end well: every life without a crash, every life without a fault, no kind of entry without a line, 0 found by name. If one of
them does not, it names the life and the day and gives the command to read it. A line that is not yours can be hit too, because your deed has sent
the lives another way: then say so, and leave it to whoever keeps the town.

## What you get without doing anything

Who sees it by light, distance and weather, and by the noise it makes; who hears of it and from whom; the matter of the one who was hurt, moved
by his temper and by what he wants; a report, a statement, an arrest; a mark left behind; goods that can be sold, found again and traced; a line
in the paper, the gravest first; the page of the person in the Ledger; and the save.

## When a row cannot say it

What no row can say today: that the one it is done to has something to hide himself; that it takes two hours of the same day, or two places; that
it is only done to one certain person. Before you give up, look whether `trick`, `front` or `only` comes close enough.

Only then open a rule file. A new way of doing (`how`) is one more case in `act` in `rules/deeds.js`; a new answer of the hurt one is a row in
`data/moves.json` and, if it is a new act, one function in `rules/matters.js` under the same name as its `op`. Every entry in the record must
name its causes (`b`), and nobody may act on what he does not hold; `check/truth.mjs` finds it if he does.

---

# Adding a scene instead of a deed

A **scene** is somebody who comes to Frank with something: one page, two or three answers. It is one row in a data file, and no rule has to be
opened. Which file says who comes: `small` in `data/threads.json` (anybody, over a small thing), `rows` there (a story over several weeks),
`data/near.json` (the one who stands by him), `data/moods.json` (a street that has made up its mind about him). They are all built alike:

```
{ "id": "ladder", "n": "the ladder", "w": 1,
  "who": { "age": [60, 99], "regard": 0.1 },
  "s": { "1": { "how": "comes", "h": [560, 1200],
    "t": "{who} wants the gutter seen to before the winter, and there is nobody left in the house who may go up a ladder.",
    "o": [
      { "id": "go up", "l": "go up the ladder", "g": "a small danger; the wood is old", "f": { "mins": 40, "warm": 0.05, "hurt": 0.05, "tag": "kind" },
        "do": [["like", 0.05]], "try": { "base": 0.8 },
        "win": { "t": "It was a tennis ball. {who} keeps it.", "do": [["like", 0.04]] },
        "lose": { "t": "The third rung gives. He comes down with the gutter in his hand.", "do": [["hurtme", 1]] } },
      { "id": "no time", "l": "say that he has no time today", "g": "nothing to fear", "f": { "tag": "cold" }, "do": [["like", -0.03]],
        "t": "{who} says that it has waited since the summer." } ] } } }
```

- `who` says who may come, by what they are like and never by name: `age`, `regard` (how he stands with them), `law`, `nerve`, `greed`, `grudge`,
  `mouth` (each a span from 0 to 1), `shop`, `poor`, `driver`, `hook` (lives on the Hook), `near` (metres from the office).
- `how`: `comes`, `rings`, `radio`, `rides` (in the cab; then `rider` stands in the row), `foot` (at night, at the kerb). `h` is the span of the day in
  minutes from midnight. `t` starts with `{who}`; the way they come up to him is put before it by itself. Nobody speaks: tell what is wanted.
- An answer: `l` is what a player reads, without a full stop; `g` the danger, in words; `f.mins`, `f.gain` (pence; a cost is below zero) and `f.tag` (`kind`, `lawful`, `cold`,
  `careful`, `violent`, `spite` and so on: it tells the robots who would choose it; `f.wrong: 1` marks a crime). `try.base` is how often it goes well.
- `do`: `["like", 0.05]`, `["cost", 500]`, `["get", 300]`, `["found", 900]` (money he comes upon), `["hurtme", 1]`, `["street", 0.03]`. The rest stand in `effects` in
  `rules/threads.js`.
- `"to": "2"` in an answer leads to a second stage `"2"` some days later: that is all a story is.
- `t` says what happens now. What shows only later goes into `"after": { "d": 3, "h": 610, "t": "The gutter still holds." }` beside it (`d` days on, or
  `"wd": 4` for the next Friday; `h` the minute of the day): it is told when that day comes, with a word on the choice it goes back to.

Then: `node check/told.mjs 3 5` (no word is missing), `node check/hand.mjs 2 7` (no hole in the page), `node check/names.mjs`. To see it come, look for
its `id` in some lives: `node run.mjs 5 honest | grep "tennis ball"`.
