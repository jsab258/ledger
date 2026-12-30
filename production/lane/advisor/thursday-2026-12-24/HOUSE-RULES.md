# House rules for ledger-work

One folder for everything LEDGER does on this PC. Kept by the advisor, checked every evening.

| What | Where |
|---|---|
| The newest game, started with PLAY LEDGER | `game` |
| A job at work | a folder with the job's name |
| Finished jobs and earlier work | `old` |
| Jobs waiting, running, done | `inbox`, `running`, `done` |
| How our AI players play | `PLAYERS.md` |

1. No job makes a folder outside its own, and none beside `ledger-work`.
2. One copy. Before you fetch a model or copy the game look into `shared` (README.md there): big files come as hard links and cost nothing, programs are copied. What another job has you use by its path. Yours are only: the newest three builds that start, and what the step at hand needs. Trials, frames, test browsers and models that lost go when the step is done, not at the end. Models and packages you fetch go into a folder `fetched`, big calculations into `throwaway`: both are emptied by themselves after the job, except what your REPORT names.
   A file with more than one name (a hard link; many .bin, .glb, .jpg, .png of the old builds since 29 December, list: `twins\joined.tsv`) is never written into, that would change it in every folder at once: write a new file beside it and rename it over the old one, or delete yours first. How one sees it: `fsutil hardlink list FILE` shows more than one line, in node `fs.statSync(FILE).nlink > 1`. A copy of your own again: `node ..\twins\undo.mjs PATH-INSIDE-LEDGER-WORK`.
3. A job at work may hold 15 GB, or what its order says in a line `room: N`. Over it stands in your ROOM.txt and at the head of WINDOW.txt: clean at your next turn. `STOP-ROOM.txt` in your folder means more than double: clean before anything else, then work on at once; the file goes by itself within the hour. A job is not finished before its folder is swept. What stays: REPORT, NOTES, STATE, `ready`, the pictures and films a report names, its tools.
4. The broom (`starter\broom.mjs`) comes every hour. Two hours after a job has ended it takes what bears a name from `starter\MAY-GO.txt` (tmp, test browsers, packages, frames, old builds) into `old\bin`; after 48 hours it is gone, with C: under 40 GB at once. So: nothing that must last lies in `tmp`, and what must stay is named in your REPORT by its path. With `ledger-work` over 120 GB or C: under 40 GB free no new job starts but those of kind house.
5. Never deleted: anything of the owner's (his recordings, every folder `marks`, every `pad_last20min.jsonl`), the build he played on 22 December, any folder `keys`, anything outside `ledger-work`. Never through a link.
6. Every deletion is written down in `old\DELETED.md`: date, what, how many GB, why.

## How the work is done

7. A fault is mended at its cause. Before a patch: what lies underneath, and does it make other faults too? The wide turning circle was patched four times, and the patches made two new faults.
8. Nothing is made ready for the first time while he plays: programs, pictures, sounds, people are prepared while loading, or in small slices in the milliseconds left over.
9. A new version beats the last best one before blind judges or goes completely (what moves: rule 15).
10. Memory: one test browser per job, closed after each look, by its process number and only your own. If less than 4 GB of memory are free, wait with the next heavy step. (24 December, 13:28: 0.8 of 62 GB free, 25 GB of it forgotten test browsers.)
11. Our own past work first. SOLVED.md holds one block for each job: read yours before anything else. Beyond that: Before the first try, search what the project already learned on the subject: RECIPE.md, NOTEBOOK.md, RULINGS.md, production/research and production/casting on branch lane-2026-11 of github.com/jsab258/ledger. Write into NOTES.md the lessons that bind this job, and check your tools against them.
12. His play comes first. His game answers on port 8821 (PLAY TONIGHT) or 8820 (PLAY LEDGER, PLAY). Look before every heavy step (computing cloth, recording voices, baking, Unreal, a test window): if a visible game window of his runs there, do light work until it is closed, two hours at most. A test of your own on these ports is not his.
13. His words, 24 December: "I'm ok with revisiting decisions or redoing stuff if there's a good reason, but just ignoring or forgetting is not ok." Whoever departs from something decided or measured writes down what it was, why he does it differently, and names it in his report. What the owner decided himself is not changed without his yes; make both and let him pick.
14. Who builds does not say whether it is good. A step that is ready is frozen and entered in `TEST-ME.md` (folder, how it starts, what is new, what is known to be missing); the session testers plays it and writes BACK or PASS. Nothing goes to the owner without PASS.
15. Whatever MOVES (people, clothes, lips, hair) is never passed by an AI judge: it sees rows of single pictures and says yes. 27 December: a jacket passed that shook with every step. 28 December: movements passed 17 to 20 of 20 that the owner called "absolute shit". A helper's FAULTS count, his praise does not, and no share of films "taken for real" is written into a report. What counts is measured against recorded people: a program that has learned both and can no longer tell which is which (exp/walk-code, tools/judge.py), and first proves that it knows the bad ones. Then the owner's eye.
16. Nobody stands before a question. 30 December: join1 stood still from 10:48, because it made a working copy of its git clone by hand and then entered it: that always asks the owner, on this PC, and no setting takes the question away. A session here may not write into a git clone until it is in a working copy. So, before the first change: either copy what you need WITHOUT its .git folder into your own folder and work there (keep the clone for reading), or call EnterWorktree with a new NAME from inside the clone, never with the path of a copy that exists. Whatever else asks for a yes: do the next thing that needs none and name it in REPORT.md.
17. Drawing code of our own stays apart. 30 December, the owner: whether the game goes over to three.js's newer drawing way (WebGPU) is decided in mid February. Until then every shader, every onBeforeCompile and every render target you make lies in files of its own, named in a line of your REPORT.md, never mixed into rules, movement or models. So a change stays small.
