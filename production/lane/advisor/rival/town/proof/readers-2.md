# The second round: fresh readers

## The draw (written down on 29 December 2026, 16:18, before anybody had read a line)

Always the ordinary Frank, as in the first round. `h(x)` is the first eight digits of `sha1(x)`. Life = `h('town2|reader|N|life')` mod 99, plus 1; first day =
`h('town2|reader|N|day')` mod 44, plus 1, and the two days after it; `h('town2|reader|N|first')` mod 2: 1 means that the new town stands first.

| reader | life | days | stands first |
|---|---|---|---|
| 1 | 30 | 4 to 6 | the new town |
| 2 | 54 | 4 to 6 | the new town |
| 3 | 67 | 25 to 27 | the old town |

The same life and the same days out of both towns: `TOWN=old node run.mjs <life> ordinary <from> <to>` and `node run.mjs <life> ordinary <from> <to>`.
