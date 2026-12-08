# The reading-only task (advisor 438, 8 Dec 2026)

Replaces the hourly LEDGER session while the PC has no work (advisor 437). It only reads the two weekly meters and writes one row on his page. Below: the settings, then the task's full text.

## Settings

- **Task:** ledger-daily-fresh-session (kept, so his page and the advisor still name it); description: "Every 2 hours at minute 7: read the two weekly usage meters and write one reading row on his page; nothing else (advisor 438)."
- **Times:** cron `7 */2 * * *` (00:07, 02:07, ... 22:07, local time, round the clock).
- **Model:** Haiku 5.5 (claude-haiku-5-5). Why: the run is one read-only call (get_usage) whose answer already holds both percentages as numbers, and one database write of a fixed sentence; no judgement, no code, no long reading. The cheapest model does that reliably; a larger one buys nothing. If a run ever writes a wrong or empty number, move it to Sonnet 5.5.
- **Folder:** C:\Users\Jafar\ledger-readings, an empty folder made for it (not ledger-local). Why: ledger-local's hooks (the gate before every prompt, the stop hook that refuses to end a turn while work remains, the 15-minute page-read reminders) and its CLAUDE.md and memory would load into every run; one of them would end the run before it reads, the others would cost far more than the reading itself.
- **Permission mode:** Auto, set at the PC (a task set from another device loses it).

## The task's text

```
Reading-only task (advisor 438). No repository, no order, no helpers, no other reads, no messages, no task list, no summary.

1. Call get_usage (the session-management tool) once. From plan.windows take percentUsed of "Weekly · all models" (N) and of "Weekly · Fable" (M). If the plan status is not "ok", or either window is missing, use "unread" for that number.
2. Run PowerShell `Get-Date -Format "yyyy-MM-dd HH:mm"` once for the Swiss time (never guess a time). Call it D and T (HH:MM).
3. Write one document with db_write, op "set", to the artifact 1VZHkCBAHdw8HBdNHrByL8 (https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8), path reports/<D>-<T without the colon>-reading, data:
   {"at": "<D>T<T>:00+01:00", "text": "Reading row. Allowance: N% at T; Fable: M% at T. Model: <the exact model id this run uses>."}
   If that path already exists, add "-2" to the id.
4. End. Do nothing else.
```
