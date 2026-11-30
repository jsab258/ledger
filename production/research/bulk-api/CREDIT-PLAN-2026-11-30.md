# The API credit to its month's end: the plan (n30-5, 30 Nov 2026)

Built on: PLAN-2026-11-02.md (the first plan), tools/api_batch.py (text batches only, the day's ceiling checked before sending), production/api-spend.jsonl (US$12.98 logged this month by the 18:12 run's reading; ceiling about US$14 a day to about 11 Dec), the order of 30 Nov (n30-5: spent on n30-2 and the details catalogue, none left at expiry; waiting list 9).

The limit that shapes it: frames never reach the API (no downloads; pictures exist only as the session's screenshots), so the credit takes text work only. Footage stays on the allowance; the credit takes everything around it that is words.

| # | Job | Input (made by Sonnet readers as text files) | Model | Worst cost | When |
|---|---|---|---|---|---|
| 1 | n30-2 text side: timing and spread claims pulled from the written threads and articles on crowd reactions, foot chases, being seen and walking (each claim with its quote and link) | the readers' saved page texts under production/research/lane/measurements/text/ | Haiku 5.5, batch | about US$3 | Tue 1 Dec |
| 2 | Details catalogue, widened: every detail in the biggest written lists per game (seven games) as one row (what, system, trigger, mentions), then ranked by the catalogue's four tests | the same readers' saved list texts under production/research/lane/details-catalogue/text/ | Haiku 5.5 for rows, Sonnet 5.5 for the ranking, batch | about US$25 | Tue 1 to Thu 3 Dec |
| 3 | Blind judging of written scenes when the story pass asks for it (order section 3) | the story lane's scene texts | Sonnet 5.5 | about US$10 | on request |
| 4 | The rest before expiry: the claim check and the talk bench re-run on stage 1's build (the biggest steady use), else the speech bench's held questions again | the benches' existing sets | as each bench sets | the remainder | from Thu 3 Dec |

Rules kept: each run's worst case fits the day's ceiling (api_batch refuses otherwise); each day's spend one line in api-spend.jsonl; the key never printed; no bought credit. A job whose result is not used by an item is not run. Checked on Mon 7 Dec: spent against left, in the week's numbers.

Input state, 30 Nov 21:15: job 2's folder (production/research/lane/details-catalogue/text/, 22 lists over seven games, INDEX.md) holds the fetch tool's summaries, not verbatim text (two near full); TheGamer RDR2 10 of 25 and GamingBolt GTA V 1 of 15 partial; three pages unreached. Before job 2 runs, the biggest list per game is re-read in full by the built-in browser's page text (cheap, one call a page) and saved over its summary; rows from summaries only would undercount. Job 1's folder (measurements/text/) has no texts: the readers found almost no written timing claims (crowd-reaction-pointers, walk-speed-pointers), so job 1 is held as "a job whose result no item uses" unless new texts appear.
Update 21:22: all 22 list files re-saved verbatim by curl and a standard-library parser (32,584 words, 405 to 4,281 a file; TheGamer RDR2 still 10 of 25; two German); job 2's input is ready for Tue 1 Dec.
