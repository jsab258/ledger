# J09b: old design questions, part 2, judged against today's design

Questions: QUESTIONS.csv rows 501 to 996 (496 rows, every row in the share). Answers: lane/ANSWERS.csv, one row each, in file order.

## Counts by verdict

| Verdict | Rows |
|---|---|
| general | 464 |
| partly | 10 |
| out of scope | 22 |
| special | 0 |
| none | 0 |
| unclear | 0 |

## Missing general mechanisms, largest first

Each mechanism below is absent from today's design. Each would answer one question in this share; the counts are equal, so the order is by how central the mechanism is to the rules it touches.

1. A trail joined from many small found things (1: N-EXP29). The things rule gives each find its owner and its facts; no rule joins the facts into one person's movements.
2. Precedence at a table or in a room (1: N-BUS46). The gathering rule says who comes; who sits where is not written.
3. What a picked lock leaves behind (1: N-STE01). Locks have keys, force and a taught skill; a picked lock has no state or trace of its own.
4. Listening on a shared telephone line (1: N-STE17). A recording machine is a record where one exists; an extension or shared line is not covered.
5. What Frank reads at a distance through optics (1: N-STE47). The sight map sets watchers' bands; Frank's own reading of a dial through binoculars is not set.
6. Holding a live conversation while the player reads (1: N-ACC19). The Ledger and the pause stop the town; a conversation has no standing pause.
7. Asking a speaker to repeat himself without the ask reading as doubt (1: N-ACC20). The one ask rule covers requests; a bare repeat is not written.
8. A driving assist that keeps the car on the road (1: N-ACC26). Assists are input, pace and presentation only, by the assist rule's own test.
9. A second arrest or joined charges for one deed (1: W-Q048). The case reads each deed and charge; a repeat arrest for one deed is not written.
10. Standing by where one is in a room (1: B-45). Dress, role and post are read; the head of a room against its back is not.

## Out of scope, by the line that excludes it

- Places beyond the map, G21 and his decision 19: the library and its card index (N-EXP30), the cemetery (N-EXP31), the far side of the estuary (N-EXP48), the town hall and records office (N-STE31), Ellis's home and the station's interior (W-Q062), and, with the farmhouse, the early gun (T-FN27).
- The bank has no walked interior, Q21, and the bank alone has CCTV, his decision 10: the skylight and deposit boxes (N-EXP44), the bank job (W-Q211).
- The school stands closed with nobody in it, 4.10 and canon: the night caretaker (N-EXP33).
- No swimming, OUT-08 and his decision 19: the sunken boat (N-EXP41), swimming under the jetty (T-FN09).
- Three weathers and no fog, R21: the fog night (N-BUS51), sea fog (B-35).
- Boats and buses are scenery, RULINGS 23 Sep: the bus tail and the bus fight (N-STE15, T-FN28).
- The Infirmary is off the map, G21 and decision 19: the porter's trolley (N-STE37).
- No listening devices, his decision 25: the planted bug (N-STE48).
- Nothing shows what others know or think, G24: the feelings icon (N-ACC38).
- Frank's voice is his own, 3.6.8: a machine voice for him (N-ACC45).
- Every animal is safe, combat/RULINGS-TO-REVISIT and 4.11: killing a dog or pigeon (W-Q199).
- Gossip never grows above what was seen, RULINGS 30 Sep: a shove becoming a hospital case (B-08).
- Burns and scalds are out, combat/RULINGS-TO-REVISIT: the chip pan (T-FN25).
- Guns are rare and late, canon: the early shotgun (T-FN27).

## Standard used

A row is general when a law or a general rule (G01 to G32, with their follow-ups) decides the outcome for the situation as put, even where a working value is a first value still to run. Content the blueprint still owes (a line, a prop, a room, a table row) is noted in the answer but not counted as a gap: the question is how the game answers, not whether every prop exists yet. A row is partly when a general mechanism the question needs is absent, and the gap names that mechanism rather than the case. Out of scope is used only where canon, his rulings or the scope rules exclude the premise itself. The old row's verdict, parts and proposal were used as pointers only; each row was judged against the design as it stands (BLUEPRINT.md, BLUEPRINT-12, the place list and places.json, and the parts a rule cited).
