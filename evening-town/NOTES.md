# Notes for whoever goes on

24 December 2026. Branch town-evening-1, cut from stage-1-build. Read this, then REPORT.md (one page) and GAP.md (the table).
Nothing else needs reading again.

## Done

- The evening's four calls answered by our town: `adapter.mjs` and `rules.mjs`; its 2,076 cases: 244 before, 2,076 now.
- People meet before they tell. Who sees what, the witness, the constable, the suspicion, the money and Frank's own words
  follow one set of rules in the living town (src/game/pieces/folk.js) and in the compiled one (Folk.cs, Folk.h).
- Two fresh helpers broke it in 13 and 14 places, a third was stopped after five minutes to spare the week's allowance. The
  scripts it had written, run by me, showed six more. All are mended except the save's size and the car chase below, and
  most are kept as scenes in check/kinds.mjs.

## Comes next, in this order

1. A fresh look at the last change (src/game/wanted.js, `whileAway` in src/game/core.js, `whatFor` in src/game/law.js). It is the
   only part no helper has finished with: the last six mends there have been seen by nobody but me.
2. The save's size: 327,000 characters after eight busy weeks, the budget 200,000. By part: the compiled town 82,000 (half of
   it its people's memories as sentences), the Ledger 55,000, the living town's minds 46,000, where people stand 33,000,
   events 24,000, the old table of gossip by day 22,000 (kept for measuring only: the cheapest to cut), the log 13,000.
3. A verifier accepts the new harness/ready-start/one-sim.wasm and its line in harness/ready-start.json. They are changed
   here because the compiled town changed.
4. Carrying it into the driving game: REPORT.md, last part. Start with the two calls that exist (where people stand, what
   each is like), then its eyes, then the 1,500 lines that live only in the page.

## Known and left

- Loading in the middle of a car chase sets him down beside the cab. If it was standing he is caught, as he should be; if it
  was moving he is caught within three seconds, where playing on he might have got away.
- The driving game still uses the older ladder for sight. jobs.js has an older scene of the constable finding the bag.
- The page was run without a picture only; never the packaged game.

## Traps

- NEVER ask git for the size or the files of the first commit here (git log --stat, git show --stat, git ls-tree -l). The clone
  is shallow and sparse, and git fetches gigabytes to answer.
- The clone is sparse: a new folder needs `git sparse-checkout add` before its files are tracked.
- The push guard reads what is pushed from its input and waits for ever if there is none. Give it the refs, as git does.
- The checks need about 4 GB of memory at the wasm build. Do not run a browser beside it: things are killed without a word.
- After any change to a C# or C++ file: check/core.sh (ten minutes), the golden table made again with
  tools/port-golden-check.sh --accept, then the new wasm put into harness/ready-start and its fingerprint into the json.
- The C++ Rumor does not carry who told it. A golden row that asks for the teller can only be a C# row.
- The compiled town keeps some names for itself: a deed called `threat` is refused without a word, so it goes over as `act_threat`.
- Time passed for him (advanceTo) is not time played. Only the systems that say `whileAway` run then. A system that speaks to
  him must not say it.
- What a rule remembers outside G is lost in a save. Four old faults were that. check/long.mjs finds them.
- check/kinds.mjs answers for the screen, also in the constable's scene in src/police.js, by globalThis.TOWN_SCREEN.
- production/stranger-test is written over when StrangerTest runs: put it back with git checkout.

## The checks, all from the root of the clone

| | what | takes |
|---|---|---|
| node evening-town/check/gap.mjs | the evening's 2,076 cases (`--before` for the old town) | 20 s |
| node evening-town/check/kinds.mjs --show | 41 scenes played by the town's people | 1 min |
| node evening-town/check/long.mjs 3 8 | starts, weeks: no fault, and a save in the middle | 2 min |
| node evening-town/check/meet.mjs 50 | how far news gets, and that they were together | 5 min |
| node evening-town/check/folk.mjs, eyes.mjs, one-cast.mjs, numbers.mjs | the two halves agree | seconds |
| bash evening-town/check/core.sh | golden table, soak, core, save, port, wasm, bridge, breaker | 10 min |

They want esbuild in LEDGER_NODE_MODULES or in /home/claude/ready-start/node_modules; core.sh wants .NET 8 and wasi-sdk in
ONE_SIM_WORK (here /home/claude/town-work/osw).
