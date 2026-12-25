# How others got both width and depth (step 3, 25 December 2026)

Pages opened on 25 December through the web reader unless marked; the reader condenses, so figures are its wording. "Holds" = my reading of whether it carries over to a game like LEDGER.

## A. Software made by AI that became wide and deep

| Project | What it is, size | How width came | How depth came | What went wrong | Holds for a game? |
|---|---|---|---|---|---|
| Bun, Zig to Rust (Anthropic, May 2026) | 535,000 lines, 1,448 files, 64 agents, 11 days, about $165,000 | rules written first, three files as a pilot, then one loop for every file: maker, two critics who see only the change, fixer | it already existed: a million old checks judged every behaviour | the pilot of three did not show the trouble of scale; agents trod on each other in git within two minutes; 19 faults reached users | the loop yes, for things of one kind. The judge no: nobody has a finished LEDGER to compare with |
| C compiler (Anthropic, Feb 2026) | 100,000 lines, 16 agents, 2,000 sessions, two weeks, under $20,000 | many failing tests, each its own job | an existing compiler as judge; when one big thing blocked all agents it was cut up with that judge's help | near the end each new feature often broke old ones, until a stricter gate stopped such changes; code weak | the gate yes |
| vinext (Cloudflare, Feb 2026) | 94 of 100 of a web framework's surface, one man, one week, about $1,100, 800 sessions | the framework's own tests as a list | two hours of architecture first, standing parts reused | some answers confidently wrong, the man had to steer | reuse and architecture first: yes |
| OpenAI's internal product (five months) | about a million lines, three to seven engineers | building blocks first, then harder things out of them | order of layers and naming held by machine checks whose message says how to mend; quality marks per area | a fifth of the time went into cleaning by hand until small cleaning jobs ran all the time | yes |
| Kitchen Loop (arXiv 2603.25697) | 1,094 changes, 13,000 checks, two products | everything the product claims stands in a table: feature x place x kind of use | tests: 30 of 100 single things, 50 combinations, 20 edges; "composition grows faster than the features"; an AI uses it like a customer; a weak fresh one judges from a sealed card | says itself: not where quality is taste or truth cannot be checked | the table and the combinations yes, for the town's rules; no for feel |
| StrongDM (2026) | a permission product, three people | copies of the outside services to test against | scenarios kept from the builder; success is a share of runs, not a green tick | about $1,000 a day each by their own advice; no outside proof | scenarios kept from the builder: yes |
| Wandero, second version (2026) | 300,000 lines, five engineers, three weeks, $35,000 | module borders and conventions written before | a year of real use of the first version was the specification | first version: 15 hand-wired agents and special cases, "complexity instead of compounding", thrown away; first week of the second nearly lost | yes, both halves |
| Refactoring of 717,000 lines (arXiv 2608.12440) | three days, $2,430 | - | 14 rounds of checking the written plan against the real code, then 17 rounds of code against the plan; 85 of 201 faults were found in the plan, before any code | one case, told by its maker | yes: check a plan against the real code first |
| Cursor's browser (Jan 2026) | over a million lines in a week, up to 2,000 agents | a tree of planners, each worker one small job | none: it draws pages | first three set-ups failed (locks, rounds that wait, one agent with all roles); outside review: maintainability 1.3 of 5 | the warning |
| SkyWalking (March 2026) | 77,000 lines, five weeks, a grown project | - | old and new engine run side by side on 1,290 expressions | tests alone were not enough: the model set expected values to match wrong behaviour | side by side yes, where we replace one of our rule sets by the other |

Survey of the whole field (arXiv 2612.21569, December 2026): the same model solves 69 of 100 tasks on clean ground and 49 on top of its own earlier work; success of whole features falls from 63 at the first stage to 29 at the end; an earlier error is missed about 95 of 100 times in later stages; rules in a prompt are broken in 14 to 50 of 100 runs, rules held by a program in none of 104; tidying after each finished part helps most, one tidying at the end hardly; parallel agents on one code base clash in 20 to 42 of 100 pairs, disjoint work given out beforehand raises clean joins from one case to nine of nine.

## B. Games

| Game | What it shows | Source |
|---|---|---|
| Codex Mortis (one man, Claude Code, nine months, Steam) | the only AI-made game found with real width: 200 spells, 31 heroes, 14 levels, very good reviews from players. "The codebase outgrew the agent's context, so the foundation was rebuilt" on parts-as-data; people found about 100 faults; his sentence: the AI was "a good programmer and a poor architect". Its depth is small: spells and heroes are rows of one table, nobody remembers | nativefirst.ai |
| Aiden's Revenge, Courier Quest, Grumbulus, Saltline and others | narrow and good in hours or days; a bot that plays all twelve stages stood in for a tester | nativefirst.ai |
| RimWorld (Tynan Sylvester, "The Simulation Dream") | depth is what reaches the player's head. "The whole value of a game is in the mental model of itself it projects into the player's mind." Simulate only what the wanted stories need, reuse what is there before adding a variable, put complexity where life, money and belonging are at stake; a village where everything touches everything is a hairball nobody can read; cheap flavour that feeds nothing back is allowed; "skip it" is always an option | gamedeveloper.com |
| Breath of the Wild | few rules that hold everywhere and combine, instead of one solution a place; one exception and players stop trusting them; tried first in a flat 2D copy without the picture | thumbsticks.com, saschb2b.github.io |
| The Sims | the people are simple, the things are clever: each object carries what one can do with it and what it gives; new things bring new behaviour without touching the people's code; that is how add-ons were cheap | blueagate.vercel.app |
| Shadows of Doubt (one man, almost seven years) | nearest to LEDGER: a town of simulated people, crimes, evidence. Praised for clever ways through; blamed: "the city breathes but does not live", the same talk from everybody, the same note twice, people forget an attack moments later, talk plays no part, it stutters with 600 people | wireframe.raspberrypi.com, pcgamer.com |
| Kingdom Come: Deliverance II (100 growing to 250 people, about six years) | one tool of their own holds quests, chance meetings and what people react to, as data that is checked at every save; the real game is played by a program on a farm almost without a stop, in the real places; a separate test yard, tried in the first game, "didn't work well"; most work went into things made for single quests | perforce.com |
| Skyrim | seven kits, ten people, over 400 dungeon cells; each kit proved in grey for weeks before it was multiplied; repeated detail (one rock, one tapestry) tires players sooner than repeated walls | gamedeveloper.com |

## C. London, New York and their kind

| Place | What was done | What it lacks |
|---|---|---|
| Manhattan by bike (Tukrel of Anthropic, 21 Dec, over 100 agents) | public records for 59,689 buildings, streets, 143,964 trees, 670 docks, packed into 94 files of 1,024 m; 17 house styles; where the record is silent the game guesses by a fixed seed; very small jobs, one agent for trees only; a robot cyclist made by the agents rode about looking for places to get stuck, others mended them | people weak by his own word; wall colour known for a quarter of the houses; one player stuck in spite of the robot; nobody remembers anything |
| London by bike (Altan Tutar, 23 Dec; seen by us 24 Dec) | about a day, 250 and more helpers, over $1,000; good shop fronts | doll-like people; a local says the streets are not true |
| San Francisco, Seoul (23 Dec) | 23.7 h, 69 helpers, $1,260; 28 h, 36 helpers | cars touch houses; stiff faces |
| Squirrel game (Zambrini, 23 Dec; his link of 12:31, post and replies read) | first a film in 3D code until the look is right, then the same scene made playable | one wood, several hundred MB, no people; "making the core loop actually fun past the first minute is still the hard part" |

Their width is one kind of thing, many times, from a table somebody else had filled in. Nothing in them depends on anything else in them. That is why a hundred helpers did not get in each other's way.

## D. What is common to those that got both

1. A foundation with borders before the mass (vinext, OpenAI, Wandero 2, Codex Mortis after its rebuild, KCD2's tool). Those that began with the mass threw it away or are stuck (Wandero 1, Cursor, Codex Mortis before).
2. Width is data poured through few, proven makers. It is cheap exactly as far as the pieces do not touch each other.
3. Depth is few rules that hold everywhere and meet each other. It grows by combinations, so it is proved by combinations, not by single tests.
4. A judge the maker cannot bend: an older engine, scenarios he has not seen, a player who does not know him.
5. Nothing new may break what stood; held by a gate, not by a request.
6. Tidying as it goes.
7. The real thing is played all the time, in the real place, by a program.

## E. What does not carry over
- We have no older LEDGER to compare with. Our nearest: the blueprint's own numbers, two rule sets that can be run against each other, 2,076 cases, his recorded evenings.
- "Good" is taste for looks, feel, words and fun. No gate measures it; only players and he do. Kitchen Loop warns against its own method there.
- Nobody shown here has put depth and looks together with AI. Whatever we choose is untried in that point.
- Their budgets: Bun about 22 of our doubled weeks, vinext about a seventh of one (one point is 75 units, a unit about a dollar at list price).
