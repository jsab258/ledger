# Review of a sample of old-question answers (for a fresh Claude reviewer)

DeepSeek V4.1 Flash judged about 2,200 old design questions about LEDGER (a 1990 British port-town crime game) against today's design, at about a second a question, and found nine in ten answered by a general rule. That is fast enough to doubt. You check a random sample.

In this folder: SAMPLE.csv (sixty rows: job, file, row, id, question, verdict, rule, answer, gap), BLUEPRINT-12-general-rules.md (the general rules G01 to G32 and the laws they rest on) and canon.md (outranks everything).

The verdicts mean: general (a law or general rule answers it with no special case), special (only a rule written for that very case answers it), partly (part of it is answered; the gap names what is missing), none, out of scope (canon or the scope rules rule it out), unclear.

For each row, from the rules text alone: does the cited rule exist and say what the answer claims? Is the verdict right? Where the answer rests on parts outside BLUEPRINT-12 (part numbers like 2.5.1), judge whether the general rule it also cites carries the answer; if it cites no general rule for a "general" verdict, that verdict is wrong.

Write, as Markdown: a table (row id, Flash's verdict, yours, agree yes or no, one line of why); then the patterns in the disagreements (too lenient, wrong rule, invented rule text, out of scope misused); then a line exactly of the form "AGREEMENT: N of M" (rows where you agree with the verdict), and three lines on whether the rest of Flash's answers can be trusted as they are. Your reply is saved as that report.
