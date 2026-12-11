status: done

What I did: read all fourteen stage 2 designs (D01 to D14) and their fourteen fresh reviews whole, stage 1's COVERAGE-1.csv for its form, the stage 2 Must-happen draft, data/schemas.json, and the five stage 2 research files (CUSTODY-DURATIONS-1990, WITNESS-CONTAMINATION, BEAT-KIT-AND-IMPERSONATION-1990, ARM-LEG-GUN-FIGURES, DUTY-AND-TRUST-IN-POLICE). Wrote the three files the brief asks for. All fourteen designs are covered in each.

What is next: the advisor (or Jafar) reads lane/OPEN-FOR-HIM.md for the 113 open story choices and For him items, then a stage 2 build plan can be cut from lane/COVERAGE-2-DRAFT.csv. The design-owed row (D15-PA1, police attention by place) needs its own design before a build row. lane/DATA-OWED.md lists the rows and the research still missing; no numbers were invented beyond the designs' own first values.

Files that matter:
- lane/COVERAGE-2-DRAFT.csv: 245 rows, the same 15 columns as COVERAGE-1.csv. 14 part rows, 66 mechanic rows, 150 proof rows (one per design Standard), 14 data rows, and the one "design owed" row for police attention by place (D15-PA1), naming D01, D02, D03, D05, D12 and D13.
- lane/DATA-OWED.md: every owed data row per design, in schemas.json's form, with its src (research file and line); the "research still needed" list at the end.
- lane/OPEN-FOR-HIM.md: every story choice and every "For him" item quoted with its design and section (113 bullets); nothing decided.

Checks run and results:
- The CSV parses with Python's csv: 15 columns in every row, 245 unique ids, every design D01 to D14 present, and the design-owed row present.
- No em dashes, en dashes or curly quotes in any of the three files (a character scan).
- Every DATA-OWED row names a src; where a number has no research, the row says so instead of inventing it.
- I did not touch the real build; no pushes, no web, no model APIs, no sub-agents. Nothing over 1 MB; no pictures were needed.
