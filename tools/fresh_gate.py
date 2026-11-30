#!/usr/bin/env python3
"""MAY THIS HOURLY RUN START LEDGER'S WORK? The first thing each run of the hourly fresh-session task does.

    python tools/fresh_gate.py            # one line: GO, WAIT or REHEARSAL GO/WAIT, and why
    python tools/fresh_gate.py --selftest

WHY, 4 November 2026 (his ruling A2): "Replace the chaining with a recurring scheduled task, hourly from 05:15 to
00:45, permission mode Auto. Each run first checks the handover file and session activity, and starts work only when
the last session has stopped and no LEDGER session has been active for 15 minutes; otherwise it ends at once, having
read nothing else." The chaining of 3 November failed at 09:38 that morning: a scheduled run may not start another.

WHAT IT CHECKS, cheaply, before the run reads anything: the Swiss time (round the clock since 9 Nov; only the night walk, 01:40 until its report or 03:30, holds a run);
the handover's "**Started:**" and "**Stopped:**" lines (the last session has stopped when Stopped is later); the
project's own activity: the newest real turn (a user or assistant line with its timestamp) in any of the project's
session logs and their helpers' logs, this run's own log left out (CLAUDE_CODE_SESSION_ID). A session that died
without its Stopped line, or ended its turn idle without one: when Started is later but no turn has been written for
30 minutes, the last session is taken as stopped, and GO says so, for the handover; when a background job of its own
still runs, GO names it, and the new session leaves the card alone until it ends and picks up its result (the
advisor's message 68, 9 November: a 120-minute wait for such a job left nobody working while a clip rendered).

30 MINUTES, NOT 120 (9 November, the advisor's message 64): his pasted message at about 15:31 resumed an old session,
which worked a turn and ended it idle with no Stopped line and no goal loop; the 16:40 and 17:21 starts waited on it
and nothing ran from about 16:00 to 18:15. A job of its own is a background command whose start ("backgroundTaskId")
is in the newest session's log and whose finish ("<task-id>") is not; helpers' turns already count as activity.

THREE MINUTES AFTER A WRITTEN STOP (5 November, his yes on his page): a session that stopped just before the quarter
past made the next run stand aside for an hour, his answers waiting up to about 75 minutes. Stopped later than Started
means the old session has declared itself finished, so 3 quiet minutes are enough; 15 stay when it has not.
EIGHTEEN SECONDS SINCE 12 NOVEMBER (the advisor's "eff", production/research/token-audit/HANDOVER-START-2026-11-12.md): the task
allows one run at a time, so the quarter-hour run that falls inside a working session is held and starts 30 to 50 s
after that session ends (17:23:41 after 17:22:53, 19:34:43 after 19:34:12); with 3 minutes it read WAIT and the next
session began at the following quarter, about 15 minutes lost per handover. The held run's start itself shows the old
run has ended; 18 s keeps out a turn still being written.

WHY NOT A FILE'S TIME OR THE APP'S SESSION LIST (4 November, his message at 13:38): the 12:15 run stood aside because
the app listed an idle "Ledger Builder" session under remote control as active three minutes before (its
lastActivityAt moves without any turn); the 13:15 run stood aside because the app had appended bookkeeping lines
(artifact-autoreact-ledger, untimed) to two idle old logs fourteen minutes before, which moved their file times.
Neither was work. So only timed turns count, and the app's list is not consulted.

A RUN THAT ENDED AT WAIT IS NOT ACTIVITY (7 November, the advisor's message 20): Windows restarted the PC at 00:14 and
killed the 23:22 session before it wrote Stopped. Every hourly run after that ended at WAIT, and the next run counted
its few turns as a session's, so the idle time never passed about 60 minutes, DEAD_MIN was never reached, and nothing
started until he cleared it by hand, about 10:45. So a short log whose gate line says WAIT is left out. A log that went
on working after it, or any bigger one, still counts.

A WAITING SESSION IS NOT A STOPPED ONE; A SCRIPT'S RUN IS NOT A SESSION (17 November, two faults in one night;
F:/LedgerTools/tool-dev/reports/START-CHECK-GAPS-2026-11-17.md). At 01:07 the session started 00:22 had written no turn
for 32 minutes because it was waiting on a background command of its own (started 00:28, reported finished 01:19, after
which it worked on); the gate looked for jobs only in the newest turn's log (another session's) and, with no Stopped
line, took 30 quiet minutes as stopped: GO, and two sessions ran until 01:40. From 01:40 nobody worked, but at 02:22
the night walk's own `claude -p` reviewer (the walk's eyes, 02:12 to 02:13) counted as a session's turn, and at 02:37
the idle time was under 30 again: the next session began at 02:52. So now: a background command started and not
reported finished (nor ended by TaskStop, whose result names it in "task_id") in ANY counted log, a helper's
included, whose log wrote a turn in the last DEAD_JOB_MIN minutes, holds a session that has not written Stopped
(WAIT, never "taken as stopped"); and a log a script's `claude -p` wrote
(its "entrypoint" is "sdk-cli") is not activity: a session waiting on such a helper waits inside a tool call or on a
background command of its own, which already counts.

THE REHEARSAL (his message of 4 November: test the take-over itself, not only standing aside): while
production/handover/takeover-rehearsal.json exists and has not expired, the gate decides from the rehearsal's
handover instead and leaves out the logs it names (the working session standing in for the stopped one); its line
then begins REHEARSAL, and the task's prompt says what a rehearsal run does. The production session writes the file
and deletes it afterwards.
"""
import datetime
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HANDOVER = os.path.join(ROOT, "production", "handover", "HANDOVER.md")
REHEARSAL = os.path.join(ROOT, "production", "handover", "takeover-rehearsal.json")
LOGS = os.path.join(os.path.expanduser("~"), ".claude", "projects", "C--Users-Jafar-ledger-local")
QUIET_MIN = 15
QUIET_STOPPED_MIN = 0.3  # 18 s (advisor 'eff', 12 Nov; HANDOVER-START note): was 3
DEAD_MIN = 30
DEAD_JOB_MIN = 120  # the cheap file-time shortcut below (x2); since 17 Nov also how long a pending job holds
JOB_START = re.compile(rb'"backgroundTaskId": ?"([A-Za-z0-9]+)"')
JOB_DONE = re.compile(rb'<task-id>([A-Za-z0-9]+)</task-id>')
ENTRY = re.compile(rb'"entrypoint": ?"([A-Za-z0-9_-]+)"')
JOB_STOPPED = re.compile(rb'"task_id": ?"([A-Za-z0-9]+)", ?"task_type"')  # TaskStop's result: ended, no <task-id> line
OWN_RUN_MIN = 10
TAIL = 1 << 20
WALK_HOLD_FROM, WALK_HOLD_UNTIL = 1 * 60 + 40, 3 * 60 + 30
NIGHTLY = os.path.join(ROOT, "production", "playtest", "nightly")
STAMP = re.compile(r"(\d{4}-\d\d-\d\d) (\d\d:\d\d)")
TURNS = (b'"type":"user"', b'"type":"assistant"')
WAIT_RUN_TURNS = 12
WAIT_RUN_BYTES = 4 << 20


def line_time(text, key):
    for line in text.splitlines():
        if line.startswith("**%s:**" % key):
            m = STAMP.search(line)
            return datetime.datetime.strptime(m.group(1) + " " + m.group(2), "%Y-%m-%d %H:%M") if m else None
    return None


def last_turn(path, size_cap=64 << 20):
    """The newest timed user or assistant line in a log, as a UTC timestamp, read from the end; None if none."""
    size = os.path.getsize(path)
    with open(path, "rb") as fh:
        end, block = size, TAIL
        while end > 0 and size - end < size_cap:
            start = max(0, end - block)
            fh.seek(start)
            lines = fh.read(end - start).split(b"\n")
            if start > 0:
                lines = lines[1:]
            for raw in reversed(lines):
                if not any(t in raw.replace(b" ", b"") for t in TURNS):
                    continue
                try:
                    d = json.loads(raw)
                except ValueError:
                    continue
                if d.get("type") in ("user", "assistant") and d.get("timestamp"):
                    return datetime.datetime.strptime(d["timestamp"][:19], "%Y-%m-%dT%H:%M:%S").replace(
                        tzinfo=datetime.timezone.utc).timestamp()
            end = start
    return None


def ended_at_wait(path):
    """True for an hourly run that stood aside: a short log, its gate's line WAIT. Anything longer did real work."""
    if os.path.getsize(path) > WAIT_RUN_BYTES:
        return False
    turns, waited = 0, False
    with open(path, "rb") as fh:
        for raw in fh:
            if not any(t in raw.replace(b" ", b"") for t in TURNS):
                continue
            try:
                d = json.loads(raw)
            except ValueError:
                continue
            if d.get("type") not in ("user", "assistant"):
                continue
            turns += 1
            if turns > WAIT_RUN_TURNS:
                return False
            content = (d.get("message") or {}).get("content")
            for b in content if isinstance(content, list) else ():
                if isinstance(b, dict) and b.get("type") == "tool_result":
                    c = b.get("content")
                    text = c if isinstance(c, str) else " ".join(x.get("text", "") for x in c or () if isinstance(x, dict))
                    if text.startswith(("WAIT ", "REHEARSAL WAIT")):
                        waited = True
    return waited


def pending_jobs(path, cap=16 << 20):
    """Background commands started in a log and not reported finished or stopped there (read from its last 16 MB)."""
    with open(path, "rb") as fh:
        fh.seek(max(0, os.path.getsize(path) - cap))
        data = fh.read()
    return set(JOB_START.findall(data)) - set(JOB_DONE.findall(data)) - set(JOB_STOPPED.findall(data))


def script_run(path, head=1 << 16):
    """True for a log a script's `claude -p` wrote (entrypoint sdk-cli: the night walk's eyes, a Blender helper)."""
    try:
        with open(path, "rb") as fh:
            m = ENTRY.search(fh.read(head))
    except OSError:
        return False
    return bool(m) and m.group(1) == b"sdk-cli"


# RUNS THE PROMPT HOOK ENDED (the advisor's "eff", 15 Nov; tools/gate_prompt_hook.py): a WAIT run blocked before the
# model leaves a log with the block message but no gate line of its own; its id in gate-blocked.jsonl keeps it from
# counting as activity, as ended_at_wait does for runs the model ended.
BLOCKED_RUNS = os.path.join(ROOT, "production", "handover", "gate-blocked.jsonl")


def blocked_runs(path=BLOCKED_RUNS, cap=1 << 20):
    try:
        with open(path, "rb") as fh:
            fh.seek(max(0, os.path.getsize(path) - cap))
            rows = fh.read().decode("utf-8", "replace").splitlines()
    except OSError:
        return set()
    out = set()
    for r in rows:
        try:
            d = json.loads(r)
        except ValueError:
            continue
        if isinstance(d, dict) and d.get("blocked") and d.get("session"):
            out.add(d["session"])
    return out


# A STOPPED SESSION'S HELPERS ARE NOT A LIVE SESSION (advisor 251, 19 Nov): the 15:10 session wrote Stopped with six
# Fable helpers still working; their turns, seconds apart, read as a live session and every hourly run from 15:21 to
# 16:36 waited (90 minutes, four advisor rows unread). With stopped_ts (the handover's Stopped time), a helper's turns
# count only while its parent session wrote a turn of its own after that time (a parent woken by a helper's report is
# live again and holds the gate as before).
def last_turn_minutes(now_ts, logs=LOGS, leave_out=(), own=None, with_log=False, with_jobs=False, stopped_ts=None):
    """Minutes since the project's newest real turn, this run's own log, those named left out and scripts' runs
    left out; with_log also gives the main session log that turn belongs to (a helper's turn gives its parent's log);
    with_jobs instead gives the main log of the newest log, main or helper, that holds a pending background command
    and wrote a turn in the last DEAD_JOB_MIN minutes (17 Nov), else None."""
    paths = glob.glob(os.path.join(logs, "*.jsonl")) + glob.glob(os.path.join(logs, "*", "subagents", "*.jsonl"))
    newest, newest_log = None, None
    job_t, job_log = None, None
    blocked = blocked_runs()
    parent_turn = {}
    for p in paths:
        sid = os.path.basename(p)[:-6] if os.path.dirname(p) == logs else os.path.basename(os.path.dirname(os.path.dirname(p)))
        if sid in leave_out or (own and sid == own):
            continue
        if stopped_ts is not None and os.path.dirname(p) != logs:
            if sid not in parent_turn:
                main_log = os.path.join(logs, sid + ".jsonl")
                parent_turn[sid] = last_turn(main_log) if os.path.isfile(main_log) else None
            if parent_turn[sid] is None or parent_turn[sid] < stopped_ts:
                continue
        if not own and os.path.dirname(p) == logs and now_ts - os.path.getctime(p) < OWN_RUN_MIN * 60:
            continue
        if os.path.dirname(p) == logs and (sid in blocked or ended_at_wait(p) or script_run(p)):
            continue
        if now_ts - os.path.getmtime(p) > DEAD_JOB_MIN * 60 * 2:
            t = os.path.getmtime(p)  # no turn is newer than the file; reading old giants would cost seconds
        else:
            t = last_turn(p)
        if t is not None and (newest is None or t > newest):
            newest, newest_log = t, os.path.join(logs, sid + ".jsonl")
        if with_jobs and t is not None and now_ts - t < DEAD_JOB_MIN * 60 and (job_t is None or t > job_t) \
                and pending_jobs(p):
            job_t, job_log = t, os.path.join(logs, sid + ".jsonl")
    minutes = None if newest is None else (now_ts - newest) / 60
    if with_jobs:
        return minutes, job_log
    return (minutes, newest_log) if with_log else minutes


# FAR AHEAD OF THE LINE, NO SESSION (the advisor's message 114, 12 Nov): from 20:50 to 00:37 on 11 Nov sixteen
# quarter-hour runs started a session only to read the page, find the week more than 6 points ahead, write a row and
# stop, US$0.40 to 1.40 each. A clean stop with the last reading (tools/pace_line.py, pace-state.json) over the limit (+25 since advisor 414) now
# waits here, free, until the line catches up (90 points in 162 hours, about 0.56 an hour), but never more than
# AHEAD_MAX_WAIT_MIN after the stop: the gate cannot see his page, so his answers wait at most that long.
# A priority item or a card or processor job of his ("priority_waiting": true in pace-state.json) always goes.
# THE PRIORITY MARK (the advisor's message 126, 12 Nov): pace_line.py rewrites pace-state.json at every reading, so
# the flag there was never set, and his three tools and the C: survey waited from 20:33 to 22:37. A session that
# stops while a priority item of his is open writes production/handover/priority-open.json
# (`python tools/fresh_gate.py --priority-open "ids"`); while it exists the pace hold is skipped; the session that
# finishes or sets aside the last one clears it (`--priority-done`). Helpers and other work stay held as before.
# 30 MINUTES, NOT 120 (his typed message in the chat, 13 Nov about 14:12; the advisor's messages 134, 135, 141): the
# 09:14 session stopped with nothing of his open, and his three asks (advisor rows 131 at 09:31, 132, 133) waited
# unread until 11:22. His word: if the gate can reliably see an unacknowledged advisor row, start whenever one
# exists; if it cannot, end the hold 30 minutes after a clean stop. It cannot: the advisor channel lives in his
# page's database, which only Claude's own tool reads under his sign-in; a script has no way in without his token,
# and nothing may use that. So the hold now ends at most 30 minutes after the stop, and an unread row waits no longer.
PACE_STATE = os.path.join(ROOT, "production", "handover", "pace-state.json")
PRIORITY_MARK = os.path.join(ROOT, "production", "handover", "priority-open.json")
AHEAD_LIMIT = 25.0  # his ruling of 30 Nov 17:12 (advisor 414): the line plus 25, was 6
LINE_PER_HOUR = 90.0 / 162.0
AHEAD_MAX_WAIT_MIN = 30
# A STATED QUIET SPELL (advisor 160, 14 November; production/research/token-audit/QUIET-STARTS-2026-11-14.md): between
# spaced rounds a session started about every 45 minutes, found nothing due and stopped, US$1.3 to 1.9 each, 17 times
# that day. A handover line "**Next due:** YYYY-MM-DD HH:MM" now says when work is next due: after a clean stop no
# session starts before it, except one page check each QUIET_CHECK_MIN minutes (his taps and the advisor's rows are
# still read within about an hour; the schedule's quarter makes 55 land at 55 to 70). The priority mark overrides it.
QUIET_CHECK_MIN = 55
# ONLY A STATED SPELL HOLDS (advisor 'eff', 16 November 19:44; production/research/token-audit/IDLE-GAPS-2026-11-16.md):
# every handover that day wrote its hourly row's time as "**Next due:**", so every clean stop read as a quiet spell and
# held the next start up to 55 minutes (about 4 of the day's 5.5 idle hours). A Next due line now holds only when the
# line itself says "quiet" (a spell the session meant); the hourly row's time goes on "**Row due:**", which never holds.
QUIET_WORD = "quiet"


def stated_quiet_due(text):
    """The Next due time when that line states a quiet spell (the word 'quiet' on it), else None."""
    for line in text.splitlines():
        if line.startswith("**Next due:**") and QUIET_WORD in line.lower():
            return line_time(line, "Next due")
    return None
# A FULL HOLD (advisors 306, 307, 22 November; his words 12:41): at the week's stop even the 55-minute page checks
# spend about US$2.3 each, so a handover line "**Hold until:** YYYY-MM-DD HH:MM" holds every start after a clean
# stop until that time, with no page check. Written only when he or the advisor orders a hold.


def stated_hold(text):
    """The Hold until time, else None."""
    for line in text.splitlines():
        if line.startswith("**Hold until:**"):
            return line_time(line, "Hold until")
    return None
# THE RUN'S MODEL (advisor 162, 14 November; his words at 21:11: "can't happen again"): every session of 14 Nov ran
# on Fable against RULINGS 8 and 10 Nov (Opus for the session), about twice the dollars per step, and nothing checked
# it for a day. The task's model is set in the app, outside the session; a read-only search of the app's folders
# (Roaming/Claude, Local/Claude, its package folder) found the task's name only in the app's logs, never in a
# settings file a script can read. But every run's log names the model of each of its turns, so the gate reads it
# there, free: this run's own log when its first turn is already written, else the newest other run's. On the wrong
# model a quiet spell's page check does not start (only work already due does), and every GO says so, for the
# session's first row and his page's item.
SESSION_MODEL = "claude-opus-5-5"
MODEL_HEAD = 4 << 20


def log_model(path, head=MODEL_HEAD):
    """The model of a log's first assistant turn (read from its first 4 MB), or None."""
    try:
        with open(path, "rb") as fh:
            for raw in fh.read(head).split(b"\n"):
                if b'"model"' not in raw or b'"assistant"' not in raw:
                    continue
                try:
                    d = json.loads(raw)
                except ValueError:
                    continue
                m = (d.get("message") or {}).get("model")
                if d.get("type") == "assistant" and isinstance(m, str) and m.startswith("claude-"):
                    return m
    except OSError:
        pass
    return None


def run_model(logs=LOGS, own=None):
    """The model this task's runs use: this run's own log first, else the newest main logs, newest first."""
    paths = sorted(glob.glob(os.path.join(logs, "*.jsonl")), key=os.path.getmtime, reverse=True)
    mine = [p for p in paths if own and os.path.basename(p)[:-6] == own]
    for p in mine + [p for p in paths if p not in mine][:8]:
        m = log_model(p)
        if m:
            return m
    return None


def model_wrong(model):
    return bool(model) and not model.startswith(SESSION_MODEL)


def read_pace(path=PACE_STATE, mark=PRIORITY_MARK):
    try:
        with open(path, encoding="utf-8") as fh:
            p = json.load(fh)
        return {"at": datetime.datetime.strptime(p["at"], "%Y-%m-%d %H:%M"), "ahead": float(p["ahead"]),
                "priority": bool(p.get("priority_waiting")) or os.path.isfile(mark)}
    except (OSError, ValueError, KeyError, TypeError):
        return None


def set_mark(ids, mark=PRIORITY_MARK):
    with open(mark, "w", encoding="utf-8") as fh:
        json.dump({"at": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"), "open": ids}, fh)


def clear_mark(mark=PRIORITY_MARK):
    if os.path.isfile(mark):
        os.remove(mark)


def ahead_wait_until(now, stopped, pace):
    """The time a cleanly stopped session's successor may start when the week is far ahead, else None."""
    if not pace or pace["priority"] or pace["ahead"] <= AHEAD_LIMIT or pace["at"] < stopped - datetime.timedelta(hours=3):
        return None
    rate = LINE_PER_HOUR
    try:  # the double week's steeper line, when his tap has switched it on (production/week-shape.json)
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import pace_line
        if pace_line.double_for(pace["at"], pace_line.read_shape()):
            rate = pace_line.line_per_hour(pace["at"])
    except Exception:
        pass
    caught = pace["at"] + datetime.timedelta(hours=(pace["ahead"] - AHEAD_LIMIT) / rate)
    until = min(caught, stopped + datetime.timedelta(minutes=AHEAD_MAX_WAIT_MIN))
    return until if now < until else None


def decide(now, text, idle_min, walk_reported=False, job_running=False, pace=None, model=None):
    line = decide_base(now, text, idle_min, walk_reported, job_running, pace, model)
    if line.startswith("GO") and model_wrong(model):
        line += ("; MODEL WRONG: this run is on %s, not Opus 5.5 (RULINGS 8 Nov; advisor 162): only work already due; "
                 "say so first in the row; his page's item with the fix must be open" % model)
    return line


def decide_base(now, text, idle_min, walk_reported=False, job_running=False, pace=None, model=None):
    hm = now.hour * 60 + now.minute
    # ROUND THE CLOCK, standing (his ruling of 9 November, RULINGS "the night: round the clock: only Unreal work and
    # heavy local jobs pause for the night's build and walk; none stops"; the advisor's message 92, 11 November: the
    # one-week branch that ended 9 Nov 13:00 brought the old 00:45 to 05:10 pause back). Only the tester's walk stands
    # everyone aside: the app's window takes the front from a working session and the walk then sends no keys
    # (3 November, 07:20); a walk that lost its keys passes nothing. Its report, or 03:30, ends the wait.
    if WALK_HOLD_FROM <= hm < WALK_HOLD_UNTIL and not walk_reported:
        return "WAIT the night's walk has not reported: nothing runs beside it"
    started, stopped = line_time(text, "Started"), line_time(text, "Stopped")
    if started is None or stopped is None:
        return "WAIT the handover has no Started or Stopped line: a session must set them"
    quiet = QUIET_STOPPED_MIN if stopped >= started else QUIET_MIN
    if idle_min is not None and idle_min < quiet:
        return "WAIT a session wrote a turn %.1f minutes ago (under %s)" % (idle_min, quiet)
    job = "; a background job of the last session still runs: leave the card alone until it ends, then take its result" \
        if job_running else ""
    if stopped >= started and not job_running:
        until = ahead_wait_until(now, stopped, pace)
        if until is not None:
            return "WAIT the week was %+.1f points ahead at %s: no session until %s (advisor 114; at most %d min " \
                   "after the stop, his word 13 Nov)" % (pace["ahead"], pace["at"].strftime("%H:%M"),
                                                         until.strftime("%H:%M"), AHEAD_MAX_WAIT_MIN)
    hold = stated_hold(text)
    if stopped >= started and not job_running and hold is not None and now < hold:
        return "WAIT a full hold until %s (advisors 306, 307): no session, no page check" % hold.strftime("%d %b %H:%M")
    due = stated_quiet_due(text)
    if stopped >= started and not job_running and due is not None and not (pace and pace["priority"]):
        until = min(due, stopped + datetime.timedelta(minutes=QUIET_CHECK_MIN))
        if now < due and model_wrong(model):
            return "WAIT a stated quiet spell on the wrong model (%s, not Opus 5.5): no page check, no session until work is due at %s (advisor 162)" % (model, due.strftime("%d %b %H:%M"))
        if now < until:
            return "WAIT a stated quiet spell: work is next due at %s; no session until %s (advisor 160: a page check each %d minutes)" % (due.strftime("%d %b %H:%M"), until.strftime("%H:%M"), QUIET_CHECK_MIN)
    if stopped >= started:
        return "GO the last session stopped at %s; no turn written for %s minutes%s" % (
            stopped.strftime("%H:%M"), "?" if idle_min is None else "%d" % int(idle_min), job)
    if job_running:  # a session waiting on its own background command is working, however quiet (17 Nov)
        return "WAIT the last session (started %s) has not stopped: a background command it started still runs " \
               "(17 Nov: one session at a time)" % started.strftime("%d %b %H:%M")
    if idle_min is not None and idle_min >= DEAD_MIN:
        return "GO the last session (started %s) set no Stopped line but no turn has been written for %d minutes: " \
               "taken as stopped; say so in the handover" % (started.strftime("%d %b %H:%M"), int(idle_min))
    return "WAIT the last session (started %s) has not stopped" % started.strftime("%d %b %H:%M")


def rehearsal(now):
    """The rehearsal's settings while its file exists and has not expired, else None."""
    if not os.path.isfile(REHEARSAL):
        return None
    r = json.load(open(REHEARSAL, encoding="utf-8"))
    if now > datetime.datetime.strptime(r["expires"], "%Y-%m-%d %H:%M"):
        return None
    return r


BACKUP_DUE_HOURS = 20        # advisor 203 (his message 16:34, 17 Nov): no Windows task for the backup
BACKUP_LOCK = os.path.join(ROOT, "production", "handover", "backup-start.lock")   # gitignored
BACKUP_LOCK_MIN = 180        # a run started by the gate is not started again for three hours
UNREAL_HOLD_FROM, UNREAL_HOLD_UNTIL = 1 * 60 + 15, 4 * 60 + 30   # the night's build and walk
BUSY_NAMES = ("unrealeditor", "ledgerprobe", "build.bat", "ubt", "unrealbuildtool")
BUSY_CMDS = ("regression_gate.py",)   # a Kiln gate bands its seconds: no copying beside it


def backup_should_start(now, hours, busy, lock_age_min):
    """THE BACKUP STARTED BY THIS GATE (advisor 203, 17 Nov: his hands only when nothing else can; the backup
    schedule needed his PC visit, so the 15-minute gate starts it instead). Start when the last good backup is
    more than 20 hours old (or there is none), outside the night's Unreal window, with no Unreal or Kiln gate
    running, and no start of its own in the last three hours. The post-commit hook stays the second chance and
    backup-to-dropbox.py --stale (26 h) the alert. Returns (start?, why)."""
    mins = now.hour * 60 + now.minute
    if hours is not None and hours <= BACKUP_DUE_HOURS:
        return False, "backup fresh (%.1f h)" % hours
    if UNREAL_HOLD_FROM <= mins < UNREAL_HOLD_UNTIL:
        return False, "backup due, held for the night's build and walk"
    if busy:
        return False, "backup due, held: %s running" % busy
    if lock_age_min is not None and lock_age_min < BACKUP_LOCK_MIN:
        return False, "backup due, started %d min ago" % lock_age_min
    return True, "backup started (last good %s)" % ("none" if hours is None else "%.1f h ago" % hours)


def busy_job():
    """The first Unreal or Kiln-gate process running, by name or command line; '' when none (or unreadable)."""
    import subprocess
    try:
        out = subprocess.run(["powershell", "-NoProfile", "-Command",
                              "Get-CimInstance Win32_Process | % { $_.Name + ' ' + $_.CommandLine }"],
                             capture_output=True, text=True, timeout=60).stdout.lower()
    except Exception:
        return "process list unreadable"
    for ln in out.splitlines():
        name = ln.split(" ", 1)[0]
        if any(name.startswith(b) for b in BUSY_NAMES) or any(c in ln for c in BUSY_CMDS):
            return name
    return ""


def maybe_start_backup(now):
    """Reads the backup's log, decides, and starts tools/backup-to-dropbox.py --log detached; returns the reason."""
    import subprocess
    try:
        sys.path.insert(0, os.path.join(ROOT, "tools"))
        import importlib
        b = importlib.import_module("backup-to-dropbox")
        log = b.log_path()
        lines = open(log, encoding="utf-8").read().splitlines() if os.path.exists(log) else []
        hours = b.stale(lines, now)[1]
    except Exception as e:
        return "backup check failed (%s)" % type(e).__name__
    if hours is not None and hours <= BACKUP_DUE_HOURS:
        return "backup fresh (%.1f h)" % hours
    lock_age = (now.timestamp() - os.path.getmtime(BACKUP_LOCK)) / 60 if os.path.isfile(BACKUP_LOCK) else None
    start, why = backup_should_start(now, hours, busy_job(), lock_age)
    if start:
        open(BACKUP_LOCK, "w").write(now.isoformat())
        flags = 0x00000008 | 0x00000200 | 0x08000000   # detached, own group, no window
        subprocess.Popen([sys.executable, os.path.join(ROOT, "tools", "backup-to-dropbox.py"), "--log"], cwd=ROOT,
                         stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                         creationflags=flags, close_fds=True)
    return why


def selftest():
    import tempfile
    h = "**Started:** 2026-11-04 08:43 (x)\n**Stopped:** 2026-11-04 09:38 (y)\n"
    r = "**Started:** 2026-11-04 11:00 (x)\n**Stopped:** 2026-11-04 09:38 (y)\n"
    d = datetime.datetime(2026, 11, 4, 12, 15)
    hs = "**Started:** 2026-11-04 10:00 (x)\n**Stopped:** 2026-11-04 12:15 (y)\n"   # stopped just now

    def pace_at(at, ahead, priority=False):
        return {"at": at, "ahead": ahead, "priority": priority}
    cases = [
        ("stopped and quiet: GO", decide(d, h, 40), "GO"),
        ("stopped, a turn 10 s ago: WAIT", decide(d, h, 0.17), "WAIT"),
        ("stopped, a turn 30 s ago: GO (the held run starts 30 to 50 s after the stop)", decide(d, h, 0.5), "GO"),
        ("not stopped, a turn 5 min ago: WAIT, 15", decide(d, r, 5), "WAIT a session wrote"),
        ("not stopped, a turn 14.6 min ago: WAIT, 15", decide(d, r, 14.6), "WAIT a session wrote"),
        ("running: WAIT", decide(d, r, 20), "WAIT"),
        ("died without Stopped, quiet 3 h: GO", decide(d, r, 180), "GO"),
        ("ended its turn idle, no Stopped, quiet 29 min: WAIT", decide(d, r, 29), "WAIT"),
        ("ended its turn idle, no Stopped, quiet 30 min: GO", decide(d, r, 30), "GO"),
        ("no Stopped, quiet 29 min, its own job running: WAIT", decide(d, r, 29, job_running=True), "WAIT"),
        ("no Stopped, quiet 30 min, its own job running: WAIT (17 Nov; was GO, advisor 68)", decide(d, r, 30, job_running=True), "WAIT the last session"),
        ("no Stopped, quiet 3 h, a job held: still WAIT (the hold's age limit is in the logs' reading)", decide(d, r, 180, job_running=True), "WAIT the last session"),
        ("that WAIT names the running command", "%s" % ("background command" in decide(d, r, 30, job_running=True)), "True"),
        ("stopped, its job still running: GO naming it", decide(d, h, 40, job_running=True), "GO the last session stopped"),
        ("until Monday, 00:50: GO", decide(datetime.datetime(2026, 11, 7, 0, 50), h, 400), "GO"),
        ("until Monday, the walk not reported, 02:15: WAIT", decide(datetime.datetime(2026, 11, 7, 2, 15), h, 400), "WAIT the night's walk"),
        ("until Monday, the walk reported, 02:45: GO", decide(datetime.datetime(2026, 11, 7, 2, 45), h, 400, True), "GO"),
        ("until Monday, no report by 03:30: GO", decide(datetime.datetime(2026, 11, 7, 3, 30), h, 400), "GO"),
        ("after Monday's 13:00, the night, walk reported: GO (advisor 92)", decide(datetime.datetime(2026, 11, 10, 2, 15), h, 400, True), "GO"),
        ("after Monday's 13:00, the walk not reported, 02:15: WAIT", decide(datetime.datetime(2026, 11, 10, 2, 15), h, 400), "WAIT the night's walk"),
        ("after Monday's 13:00, 00:15 still works: GO", decide(datetime.datetime(2026, 11, 10, 0, 15), h, 40), "GO"),
        ("no lines: WAIT", decide(d, "nothing", 40), "WAIT"),
        ("far ahead after a clean stop: WAIT (advisor 114)", decide(d, hs, 40, pace=pace_at(d, 27)), "WAIT the week was"),
        ("25 ahead: GO", decide(d, hs, 40, pace=pace_at(d, 25)), "GO"),
        ("far ahead, his priority waiting: GO", decide(d, hs, 40, pace=pace_at(d, 28, True)), "GO"),
        ("far ahead, a job running: GO", decide(d, hs, 40, job_running=True, pace=pace_at(d, 28)), "GO"),
        ("far ahead, not stopped: the old rules", decide(d, r, 5, pace=pace_at(d, 28)), "WAIT a session wrote"),
        ("far ahead, 29 min after the stop: WAIT (his 13 Nov cap)", decide(d + datetime.timedelta(minutes=29), hs, 29, pace=pace_at(d, 31)), "WAIT the week was"),
        ("far ahead, 30 min after the stop: GO (his 13 Nov cap, not 120)", decide(d + datetime.timedelta(minutes=30), hs, 30, pace=pace_at(d, 31)), "GO"),
        ("far ahead, 2 h after the stop: GO", decide(d + datetime.timedelta(hours=2), hs, 160, pace=pace_at(d, 31)), "GO"),
        ("the WAIT names the 30-minute cap", "%s" % ("at most 30 min" in decide(d, hs, 40, pace=pace_at(d, 31))), "True"),
        ("25.1 ahead: WAIT before the line catches up (10 min of 10.8)", decide(d + datetime.timedelta(minutes=10), hs, 10, pace=pace_at(d, 25.1)), "WAIT the week was"),
        ("25.1 ahead: GO once it has (11 min), before the cap", decide(d + datetime.timedelta(minutes=11), hs, 11, pace=pace_at(d, 25.1)), "GO"),
        ("26 ahead (1.8 h to catch up): WAIT at 20 min", decide(d + datetime.timedelta(minutes=20), hs, 20, pace=pace_at(d, 26)), "WAIT the week was"),
        ("26 ahead: GO at the cap, 30 min, long before the line", decide(d + datetime.timedelta(minutes=30), hs, 30, pace=pace_at(d, 26)), "GO"),
        ("an old reading (over 3 h before the stop): GO", decide(d, hs, 40, pace=pace_at(d - datetime.timedelta(hours=5), 28)), "GO"),
    ]
    # The project's own activity, from logs made here: an idle log the app keeps appending untimed bookkeeping to
    # (13:15's fault) must not count; a real turn must; this run's own log and a left-out log must not.
    tmp = tempfile.mkdtemp(prefix="fresh_gate_")
    now_ts = datetime.datetime(2026, 11, 4, 12, 21, tzinfo=datetime.timezone.utc).timestamp()

    def log(name, turn_utc, untimed=0, sub=False):
        p = os.path.join(tmp, name, "subagents", "agent-x.jsonl") if sub else os.path.join(tmp, name + ".jsonl")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(json.dumps({"type": "user", "timestamp": turn_utc + ".000Z", "message": {"content": "x"}}) + "\n")
            fh.write(json.dumps({"type": "assistant", "timestamp": turn_utc + ".500Z", "message": {"content": []}}) + "\n")
            for _ in range(untimed):
                fh.write(json.dumps({"type": "artifact-autoreact-ledger", "v": 1, "artifacts": {}}) + "\n")
        os.utime(p, (now_ts - 60, now_ts - 60))
        return p

    log("idle-builder", "2026-11-04T09:04:12", untimed=5)
    m1 = last_turn_minutes(now_ts, tmp, own="none-such")
    log("own-run", "2026-11-04T12:20:00")
    m2 = last_turn_minutes(now_ts, tmp, own="own-run")
    log("standing-in", "2026-11-04T12:19:00")
    m3 = last_turn_minutes(now_ts, tmp, leave_out=("standing-in",), own="own-run")
    m4 = last_turn_minutes(now_ts, tmp, own="own-run")
    log("helper", "2026-11-04T12:18:00", sub=True)
    m5 = last_turn_minutes(now_ts, tmp, leave_out=("standing-in",), own="own-run")
    # Advisor 251: a stopped parent's helper does not hold the gate; a parent awake after the stop does.
    tmp4 = tempfile.mkdtemp(prefix="fresh_gate_stopped_")
    def log4(name, turn_utc, sub=False):
        p = os.path.join(tmp4, name, "subagents", "agent-x.jsonl") if sub else os.path.join(tmp4, name + ".jsonl")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(json.dumps({"type": "user", "timestamp": turn_utc + ".000Z", "message": {"content": "x"}}) + "\n")
        os.utime(p, (now_ts - 60, now_ts - 60))
    stop_ts = datetime.datetime(2026, 11, 4, 12, 10, tzinfo=datetime.timezone.utc).timestamp()
    log4("parent", "2026-11-04T12:00:00")
    log4("parent", "2026-11-04T12:20:30", sub=True)
    m_s1 = last_turn_minutes(now_ts, tmp4, own="own-run", stopped_ts=stop_ts)
    m_s0 = last_turn_minutes(now_ts, tmp4, own="own-run")
    log4("parent", "2026-11-04T12:15:00")
    m_s2 = last_turn_minutes(now_ts, tmp4, own="own-run", stopped_ts=stop_ts)
    # A killed session, then hourly runs that each ended at WAIT (7 November): the runs must not read as activity, so
    # the idle time reaches DEAD_MIN and the next run goes; a run that said WAIT and then worked still counts.
    tmp2 = tempfile.mkdtemp(prefix="fresh_gate_wait_")

    def run_log(name, turn_utc, gate_line, extra=0):
        with open(os.path.join(tmp2, name + ".jsonl"), "w", encoding="utf-8") as fh:
            fh.write(json.dumps({"type": "user", "timestamp": turn_utc + ".000Z", "message": {"content": "prompt"}}) + "\n")
            fh.write(json.dumps({"type": "user", "timestamp": turn_utc + ".100Z", "message": {"content": [
                {"type": "tool_result", "content": [{"type": "text", "text": gate_line}]}]}}) + "\n")
            for _ in range(extra):
                fh.write(json.dumps({"type": "assistant", "timestamp": turn_utc + ".500Z", "message": {"content": []}}) + "\n")
        os.utime(os.path.join(tmp2, name + ".jsonl"), (now_ts - 60, now_ts - 60))

    run_log("killed", "2026-11-04T08:00:00", "GO the last session stopped", extra=40)
    run_log("wait-1", "2026-11-04T10:21:00", "WAIT the last session (started 04 Nov 09:00) has not stopped", extra=2)
    run_log("wait-2", "2026-11-04T11:21:00", "WAIT the last session (started 04 Nov 09:00) has not stopped", extra=2)
    m6 = last_turn_minutes(now_ts, tmp2, own="own-run")
    run_log("rehearsal-wait", "2026-11-04T11:40:00", "REHEARSAL WAIT a session wrote a turn", extra=2)
    m7 = last_turn_minutes(now_ts, tmp2, own="own-run")
    run_log("waited-then-worked", "2026-11-04T11:50:00", "WAIT a session wrote a turn 2 minutes ago", extra=30)
    m8 = last_turn_minutes(now_ts, tmp2, own="own-run")
    # A background job of the newest session: pending until its <task-id> notification is in the same log.
    jl = os.path.join(tmp2, "job-session.jsonl")
    with open(jl, "w", encoding="utf-8") as fh:
        fh.write(json.dumps({"type": "user", "timestamp": "2026-11-04T11:55:00.000Z", "toolUseResult": {
            "backgroundTaskId": "bjob1"}, "message": {"content": "x"}}) + "\n")
    os.utime(jl, (now_ts - 60, now_ts - 60))
    m9, log9 = last_turn_minutes(now_ts, tmp2, own="own-run", with_log=True)
    pend = pending_jobs(log9) if log9 else set()
    with open(jl, "a", encoding="utf-8") as fh:
        fh.write(json.dumps({"type": "user", "timestamp": "2026-11-04T12:00:00.000Z", "message": {
            "content": "<task-notification>\n<task-id>bjob1</task-id>\n<status>completed</status>"}}) + "\n")
    os.utime(jl, (now_ts - 60, now_ts - 60))
    done = pending_jobs(jl)
    cases += [
        ("the newest session's log is named", "%s" % (log9 == jl), "True"),
        ("a started job without its finish is pending", "%s" % (pend == {b"bjob1"}), "True"),
        ("a job with its finish is not pending", "%s" % (done == set()), "True"),
        ("killed, then WAIT runs: they are not activity, 261 min", "%s" % (m6 is not None and 255 < m6 < 265), "True"),
        ("killed, then WAIT runs: the next run goes", decide(d, r, m6), "GO"),
        ("a rehearsal's WAIT is not activity either", "%s" % (m7 is not None and 255 < m7 < 265), "True"),
        ("a run that waited and then worked counts", "%s" % (m8 is not None and m8 < 32), "True"),
        ("untimed bookkeeping on an idle log does not count: 196 min", "%s" % (m1 is not None and 190 < m1 < 200), "True"),
        ("this run's own log left out", "%s" % (m2 is not None and m2 > 190), "True"),
        ("a left-out log does not count", "%s" % (m3 is not None and m3 > 190), "True"),
        ("a real turn 2 min ago counts", "%s" % (m4 is not None and m4 < 3), "True"),
        ("a helper's turn counts", "%s" % (m5 is not None and m5 < 4), "True"),
        ("251: a stopped parent's helper does not count", "%s" % (m_s1 is not None and m_s1 > 20), "True"),
        ("251: without a Stopped time it still counts", "%s" % (m_s0 is not None and m_s0 < 1), "True"),
        ("251: a parent awake after the stop: its helper counts", "%s" % (m_s2 is not None and m_s2 < 1), "True"),
    ]
    # Every minute from 00:45 to 05:10 on a day after the one-week branch: WAIT only inside the walk hold (advisor 92).
    night_bad = []
    for m in range(45, 5 * 60 + 10):
        t = datetime.datetime(2026, 11, 12, m // 60, m % 60)
        for rep in (False, True):
            got = decide(t, h, 400, rep)
            hold = WALK_HOLD_FROM <= m < WALK_HOLD_UNTIL and not rep
            if got.startswith("WAIT") != hold:
                night_bad.append("%02d:%02d" % (m // 60, m % 60))
    # The priority mark (advisor 126): far ahead after a clean stop waits without it and goes with it.
    pf = os.path.join(tmp, "pace.json")
    mk = os.path.join(tmp, "priority-open.json")
    with open(pf, "w", encoding="utf-8") as fh:
        json.dump({"at": "2026-11-04 12:15", "percent": 55, "ahead": 28.6}, fh)
    no_mark = decide(d, hs, 40, pace=read_pace(pf, mk))
    set_mark(["119"], mk)
    with_mark = decide(d, hs, 40, pace=read_pace(pf, mk))
    clear_mark(mk)
    cleared = decide(d, hs, 40, pace=read_pace(pf, mk))
    cases += [("far ahead, no priority mark: WAIT", no_mark, "WAIT the week was"),
              ("far ahead, the priority mark set: GO (advisor 126)", with_mark, "GO"),
              ("far ahead, the mark cleared: WAIT again", cleared, "WAIT the week was")]
    # A stated quiet spell (advisor 160): no start before the next due time, but a page check each QUIET_CHECK_MIN.
    hq = hs + "**Next due:** 2026-11-04 15:00 (quiet spell until round 9)\n"
    at = lambda hh, mm: datetime.datetime(2026, 11, 4, hh, mm)
    set_mark(["160"], mk)
    quiet_mark = decide(at(12, 40), hq, 25, pace=read_pace(pf, mk))
    clear_mark(mk)
    cases += [("quiet spell, 25 min after the stop: WAIT", decide(at(12, 40), hq, 25), "WAIT a stated quiet spell"),
              ("quiet spell, 56 min after the stop: the page check goes", decide(at(13, 11), hq, 56), "GO"),
              ("quiet spell, due time 10 min after the stop: GO at it", decide(at(12, 26), hs + "**Next due:** 2026-11-04 12:25 (quiet)\n", 11), "GO"),
              ("quiet spell, a due time already past: GO", decide(at(12, 20), hs + "**Next due:** 2026-11-04 11:00 (quiet)\n", 5), "GO"),
              ("quiet spell, the priority mark set: not held by it", quiet_mark, "GO"),
              ("quiet spell, a session not stopped is never held by it", decide(at(12, 40), r + "**Next due:** 2026-11-04 15:00\n", 40), "GO the last session (started"),
              ("no Next due line: as before", decide(at(12, 40), hs, 25), "GO"),
              ("a Next due line not stating quiet (the hourly row's time, 16 Nov): never holds",
               decide(at(12, 40), hs + "**Next due:** 2026-11-04 15:00 (the hourly row; last row 12:09)\n", 25), "GO"),
              ("a Row due line never holds", decide(at(12, 40), hs + "**Row due:** 2026-11-04 15:00\n", 25), "GO"),
              ("a full hold, 5 h after the stop: WAIT, no page check (advisor 307)",
               decide(at(17, 20), hs + "**Hold until:** 2026-11-05 07:00\n", 300), "WAIT a full hold"),
              ("a full hold past its time: GO", decide(at(12, 40), hs + "**Hold until:** 2026-11-04 12:30\n", 25), "GO"),
              ("a full hold never holds a session not stopped",
               decide(at(12, 40), r + "**Hold until:** 2026-11-05 07:00\n", 40), "GO the last session (started")]
    # The run's model (advisor 162): read from the logs; wrong model: no page check, due work goes and says so.
    fable, opus = "claude-fable-5-2", "claude-opus-5-5"
    mlogs = os.path.join(tmp, "model-logs")
    os.makedirs(mlogs, exist_ok=True)

    def mlog(name, model, age):
        p = os.path.join(mlogs, name + ".jsonl")
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(json.dumps({"type": "user", "message": {"content": "x"}}) + "\n")
            if model:
                fh.write(json.dumps({"type": "assistant", "message": {"model": model, "content": []}}) + "\n")
        t = datetime.datetime.now().timestamp() - age
        os.utime(p, (t, t))
    mlog("old", opus, 900)
    mlog("newer", fable, 300)
    mlog("own-empty", None, 0)
    from_other = run_model(mlogs, "own-empty")
    mlog("own", opus, 0)
    go_wrong = decide(at(13, 11), hq, 56, model=fable)
    cases += [("model: own log has no turn yet, the newest other run's is read", from_other, fable),
              ("model: this run's own log wins", run_model(mlogs, "own"), opus),
              ("model: no log names one: None, nothing held", str(run_model(os.path.join(tmp, "none"))), "None"),
              ("model wrong, quiet spell, page check time: WAIT, no page check", go_wrong, "WAIT a stated quiet spell on the wrong model"),
              ("model wrong, work due: GO and says MODEL WRONG", "x" if "MODEL WRONG" not in decide(at(15, 1), hq, 60, model=fable) else decide(at(15, 1), hq, 60, model=fable), "GO"),
              ("model wrong, no Next due line: GO and says so", str("MODEL WRONG" in decide(at(12, 40), hs, 25, model=fable)), "True"),
              ("model Opus, quiet spell, page check time: GO, no warning", str(decide(at(13, 11), hq, 56, model=opus).startswith("GO") and "MODEL" not in decide(at(13, 11), hq, 56, model=opus)), "True"),
              ("model Opus with a date suffix counts as Opus", str(model_wrong("claude-opus-5-5-20261001")), "False"),
              ("model unknown: as before", decide(at(13, 11), hq, 56, model=None), "GO the last session stopped"),
              ("model wrong never turns a WAIT into GO", decide(at(12, 15), h, 0.17, model=fable), "WAIT a session wrote")]
    cases.append(("no night WAIT outside the walk hold, 00:45 to 05:10", "none" if not night_bad else night_bad[0], "none"))
    # THE NIGHT OF 17 NOVEMBER, from its real logs' times (UTC; Swiss is an hour later). Fault b, 01:07: the session
    # started 00:22 (log A) waits on its own background command (started 23:28:45, last turn 23:29:37); another
    # session's helper wrote the newest turn at 23:34:21. Fault a, 02:22: A and the second session (C) ended by 00:38:48;
    # the walk's `claude -p` eyes wrote turns 01:12:41 to 01:13:03 (entrypoint sdk-cli); the walk reported at 02:13.
    tmp3 = tempfile.mkdtemp(prefix="fresh_gate_17nov_")
    ho17 = "**Started:** 2026-11-17 00:22 (x)\n**Stopped:** 2026-11-17 00:20 (y)\n"
    utc = lambda s: datetime.datetime.strptime(s, "%Y-%m-%dT%H:%M:%S").replace(tzinfo=datetime.timezone.utc).timestamp()

    def nlog(rel, rows, entry="claude-desktop"):
        p = os.path.join(tmp3, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "a", encoding="utf-8") as fh:
            for kind, ts, extra in rows:
                row = {"type": kind, "timestamp": ts + ".000Z", "entrypoint": entry, "message": {"content": "x"}}
                row.update(extra)
                fh.write(json.dumps(row, separators=(",", ":")) + "\n")
        return p
    nlog("A.jsonl", [("user", "2026-11-16T23:21:48", {}),
                     ("user", "2026-11-16T23:28:45", {"toolUseResult": {"backgroundTaskId": "b3hb2una6"}}),
                     ("assistant", "2026-11-16T23:29:37", {})])
    nlog("B.jsonl", [("user", "2026-11-16T19:16:45", {}), ("assistant", "2026-11-16T23:19:11", {})])
    nlog(os.path.join("B", "subagents", "agent-k.jsonl"), [("assistant", "2026-11-16T23:34:21", {})])
    at107 = utc("2026-11-17T00:07:02")
    m_b, job_b = last_turn_minutes(at107, tmp3, own="C", with_jobs=True)
    no_job_dir = tempfile.mkdtemp(prefix="fresh_gate_17nov_nojob_")
    for name in ("B.jsonl",):
        with open(os.path.join(tmp3, name), encoding="utf-8") as src_fh, open(os.path.join(no_job_dir, name), "w", encoding="utf-8") as dst_fh:
            dst_fh.write(src_fh.read())
    with open(os.path.join(no_job_dir, "A.jsonl"), "w", encoding="utf-8") as fh:
        fh.write(json.dumps({"type": "assistant", "timestamp": "2026-11-16T23:29:37.000Z", "entrypoint": "claude-desktop",
                             "message": {"content": "x"}}) + "\n")
    os.makedirs(os.path.join(no_job_dir, "B", "subagents"))
    with open(os.path.join(no_job_dir, "B", "subagents", "agent-k.jsonl"), "w", encoding="utf-8") as fh:
        fh.write(json.dumps({"type": "assistant", "timestamp": "2026-11-16T23:34:21.000Z", "message": {"content": "x"}}) + "\n")
    m_q, job_q = last_turn_minutes(at107, no_job_dir, own="C", with_jobs=True)
    nlog("A.jsonl", [("queue-operation", "2026-11-17T00:19:37", {"content": "<task-id>b3hb2una6</task-id>"}),
                     ("user", "2026-11-17T00:19:37", {"message": {"content": "<task-notification><task-id>b3hb2una6</task-id>"}}),
                     ("assistant", "2026-11-17T00:35:29", {})])
    nlog("C.jsonl", [("user", "2026-11-17T00:06:57", {}), ("assistant", "2026-11-17T00:38:48", {})])
    eyes = nlog("eyes.jsonl", [("user", "2026-11-17T01:12:41", {}), ("assistant", "2026-11-17T01:13:03", {})], entry="sdk-cli")
    at222 = utc("2026-11-17T01:22:02")
    m_a, job_a = last_turn_minutes(at222, tmp3, own="D", with_jobs=True)
    # a command that timed out and was ended by TaskStop (the 23:32 session's two, 16 Nov) is not pending
    stopped_job = nlog("S.jsonl", [("user", "2026-11-17T01:00:00", {"toolUseResult": {"backgroundTaskId": "bstop1", "timedOutAfterMs": 120000}}),
                                   ("user", "2026-11-17T01:00:05", {"toolUseResult": {"message": "Successfully stopped task: bstop1", "task_id": "bstop1", "task_type": "local_bash", "command": "x"}})])
    cases.append(("a command ended by TaskStop is not pending", str(pending_jobs(stopped_job)), "set()"))
    os.remove(stopped_job)
    # a session killed with a command still pending: it holds only while its log wrote a turn in DEAD_JOB_MIN
    nlog("K.jsonl", [("user", "2026-11-16T22:00:00", {"toolUseResult": {"backgroundTaskId": "bkilled1"}})])
    m_k, job_k = last_turn_minutes(at222, tmp3, own="D", with_jobs=True)
    cases += [
        ("17 Nov 01:07: the quiet session's own pending command is found (not only the newest turn's log)",
         os.path.basename(job_b or "None"), "A.jsonl"),
        ("17 Nov 01:07: idle 32.7 min, as the night's gate read it", "%s" % (m_b is not None and 32 < m_b < 33.5), "True"),
        ("17 Nov 01:07: fault b, WAIT, not a second session",
         decide(datetime.datetime(2026, 11, 17, 1, 7), ho17, m_b, False, job_b is not None), "WAIT the last session"),
        ("17 Nov 01:07 without the pending command: GO taken as stopped, as before",
         decide(datetime.datetime(2026, 11, 17, 1, 7), ho17, m_q, False, job_q is not None), "GO the last session (started"),
        ("17 Nov 02:22: the walk's claude -p eyes are not a session's turn: idle 43 min, not 9",
         "%s" % (m_a is not None and 43 < m_a < 43.6), "True"),
        ("17 Nov 02:22: the finished command no longer holds", str(job_a), "None"),
        ("17 Nov 02:22: fault a, GO at the first run after the walk's report",
         decide(datetime.datetime(2026, 11, 17, 2, 22), ho17, m_a, True, job_a is not None), "GO the last session (started"),
        ("a pending command in a log quiet over DEAD_JOB_MIN holds nothing (a killed session)", str(job_k), "None"),
        ("a script's run is recognised by its entrypoint", "%s/%s" % (script_run(eyes), script_run(os.path.join(tmp3, "A.jsonl"))), "True/False"),
        ("backup: 21 h old at 16:40, nothing running: start",
         str(backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), 21.0, "", None)[0]), "True"),
        ("backup: no good backup ever: start", str(backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), None, "", None)[0]), "True"),
        ("backup: 19 h old: fresh", backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), 19.0, "", None)[1], "backup fresh"),
        ("backup: due at 02:00: held for the night",
         backup_should_start(datetime.datetime(2026, 11, 17, 2, 0), 30.0, "", None)[1], "backup due, held for the night"),
        ("backup: due beside a Kiln gate: held",
         backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), 30.0, "python.exe", None)[1], "backup due, held: python.exe"),
        ("backup: started 30 min ago: not again",
         backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), 30.0, "", 30)[1], "backup due, started 30"),
        ("backup: own start 4 h ago and still stale: start again",
         str(backup_should_start(datetime.datetime(2026, 11, 17, 16, 40), 30.0, "", 240)[0]), "True"),
    ]
    bad = [n for n, got, want in cases if not got.startswith(want)]
    print("fresh_gate selftest:", "passed (%d cases)" % len(cases) if not bad else "FAILED " + ", ".join(bad))
    return 1 if bad else 0


def main(a):
    if "--selftest" in a:
        return selftest()
    if "--priority-open" in a:
        ids = a[a.index("--priority-open") + 1:]
        set_mark(" ".join(ids).split())
        print("priority mark set:", " ".join(ids))
        return 0
    if "--priority-done" in a:
        clear_mark()
        print("priority mark cleared")
        return 0
    now = datetime.datetime.now()
    own = os.environ.get("CLAUDE_CODE_SESSION_ID")
    r = rehearsal(now)
    path = os.path.join(ROOT, r["handover"]) if r else HANDOVER
    text = open(path, encoding="utf-8").read() if os.path.isfile(path) else ""
    reported = os.path.isfile(os.path.join(NIGHTLY, now.strftime("%Y-%m-%d") + ".md"))
    st, sp = line_time(text, "Started"), line_time(text, "Stopped")
    stopped_ts = sp.timestamp() if (st is not None and sp is not None and sp >= st) else None
    idle, job_log = last_turn_minutes(now.timestamp(), leave_out=tuple(r["leave_out"]) if r else (), own=own, with_jobs=True,
                                      stopped_ts=stopped_ts)
    job = job_log is not None
    line = decide(now, text, idle, reported, job, None if r else read_pace(), None if r else run_model(own=own))
    print(("REHEARSAL " + line + " (rehearsal handover %s; left out %s)" % (r["handover"], ", ".join(r["leave_out"])))
          if r else line)
    if not r and "--no-backup" not in a:
        print("backup: " + maybe_start_backup(now))   # advisor 203; a second line, the first keeps its meaning
        # advisor 205: the start gate also reports the rulings' enforcers (a line of its own, never a WAIT)
        import subprocess
        rc = subprocess.run([sys.executable, os.path.join(ROOT, "tools", "rulings_check.py")], capture_output=True,
                            text=True, timeout=60).stdout.splitlines()
        print("rulings: " + (rc[0] if rc else "rulings_check gave no line"))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
