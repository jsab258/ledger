#!/usr/bin/env python3
"""Keeps build/STATE.json under the commit guard's 500 KB (512,000 bytes): the long texts and token counts of old session
lines and the long texts of old reviews move out; the lines and entries themselves stay, because heartbeat.py counts them.

  state_split.py split [--state build/STATE.json] [--over 450000] [--hours 24 | --before ISO] [--now ISO]
      does nothing while STATE.json is at or under --over bytes. Else: every session line that ended, and every review
      made, before the cut (--hours before now, or --before) and in no archive yet is written whole and unchanged into the
      next free SESSIONS-N.json or REVIEWS-N.json beside STATE.json (a second one when the first would pass 450,000
      bytes), and in STATE.json only its long parts are replaced by "in SESSIONS-N.json" or "in REVIEWS-N.json". A line
      an archive already holds whole gives up what is still long. Commit all the files together.
  state_split.py rebuild --out FILE [--state build/STATE.json]      puts every part back; the file as it was
  state_split.py selftest

What stays, in every line and entry: each field a tool reads (READ below), every single number, every part of 60 bytes
or less, and a "did" or "note" that opens with words heartbeat.py looks for (KEEP). A field heartbeat.py starts to read
belongs in READ. A step's own findings, open or closed, are never touched. Before writing, split checks itself: the parts
put back give the old file byte for byte, and heartbeat.py's own functions give the same answers on both; a difference
writes nothing and exits 1.
Exit codes: 0 done or nothing to do; 1 refused, nothing written.
Made by the advisor, 22 Dec 2026, when STATE.json stood 15 KB under the guard's cap; reviews and token counts the same night.
"""
import datetime as dt
import glob
import json
import os
import re
import subprocess
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import heartbeat as hb

READ = {"sessions": {"run", "role", "step", "start", "end", "minutes", "status", "unclean", "builder", "builder_model", "model", "checkpoint"},
        "reviews": {"n", "at", "by", "at_builder_minutes", "record", "review"}}
PARTS = {"sessions": ("SESSIONS", "end", ("run", "role", "step", "start")), "reviews": ("REVIEWS", "at", ("n", "at"))}  # its files' name, its date, its key
KEEP = tuple(hb.NOBUILD_PREFIXES) + ("no slice run",)
SHORT, FILE_MAX = 60, 450000
NAME = re.compile(r"(SESSIONS|REVIEWS)-(\d+)\.json")


def dump(o):
    return json.dumps(o, indent=1, ensure_ascii=False) + "\n"


def size(o):
    return len(dump(o).encode("utf-8"))


def key(part, x):
    return (part,) + tuple(str(x.get(k)) for k in PARTS[part][2])


def moves(part, k, v):
    """True for a long part no tool reads: a text, a list or a table of over SHORT bytes outside READ."""
    if k in READ[part] or not isinstance(v, (str, list, dict)) or len(json.dumps(v, ensure_ascii=False).encode("utf-8")) <= SHORT:
        return False
    return not (isinstance(v, str) and k in ("did", "note") and v.strip().lower().startswith(KEEP))


def pointer(name):
    return "in " + name


def archives(folder):
    """{name: (part, its entries)} of every SESSIONS-N.json and REVIEWS-N.json in the folder, or in the commit checked out
    when a sparse copy does not hold it (so a number is never used twice)."""
    git = lambda *a: subprocess.run(["git", "-C", folder] + list(a), capture_output=True, text=True, encoding="utf-8")
    out, tracked = {}, git("ls-tree", "--name-only", "HEAD", "./")
    names = [os.path.basename(p) for w in ("SESSIONS", "REVIEWS") for p in glob.glob(os.path.join(folder, w + "-*.json"))]
    names += tracked.stdout.split("\n") if tracked.returncode == 0 else []
    for n in sorted({os.path.basename(n) for n in names if NAME.fullmatch(os.path.basename(n))}):
        p = os.path.join(folder, n)
        text = open(p, encoding="utf-8").read() if os.path.exists(p) else git("show", "HEAD:./" + n).stdout
        part = "sessions" if n.startswith("SESSIONS") else "reviews"
        out[n] = (part, json.loads(text)[part])
    return out


def rebuilt(state, arch):
    """STATE.json with every archived entry whole again. An entry's kept fields must equal the archive's."""
    whole = {key(part, x): (n, x) for n, (part, xs) in arch.items() for x in xs}
    out = json.loads(json.dumps(state))
    for part in PARTS:
        for i, x in enumerate(out.get(part, [])):
            if key(part, x) in whole:
                name, full = whole[key(part, x)]
                if list(x) != list(full) or any(x[k] != full[k] and x[k] != pointer(name) for k in x):
                    raise ValueError("%s differs from its archive beyond the moved parts" % (key(part, x),))
                out[part][i] = full
        lost = [key(part, x) for x in out.get(part, []) if any(isinstance(v, str) and v.startswith("in ") and NAME.fullmatch(v[3:]) for v in x.values())]
        if lost:
            raise ValueError("no archive holds the parts of %s" % ", ".join(map(str, lost[:5])))
    return out


def answers(state, now):
    """What heartbeat.py makes of the session lines and reviews, without readings: every function that walks them."""
    z = hb.last_reset(now)
    steps = [s.get("id") for s in state.get("steps", [])]
    return json.dumps([
        [hb.session_hours(state, a, now) for a in (z, now - dt.timedelta(hours=24), now - dt.timedelta(days=60))],
        [hb.fable_hours(state, a, now) for a in (z, now - dt.timedelta(days=60))],
        [hb.session_builder(x) for x in state["sessions"]],
        [[(x.get("run"), str(x.get("did"))[:160]) for x in hb.nobuild_run(state, i)] for i in steps],
        [hb.cost_stop(state, s) for s in state.get("steps", [])],
        [hb.unpriced_flash_runs(state, a, now, set()) for a in (z, now - dt.timedelta(days=60))],
        [str((hb.flash_unavailable(state, a) or {}).get("did")) for a in [now] + [now - dt.timedelta(days=n) for n in range(1, 21)]],
        [[u.get("run") for u in hb.unclean_run(state, i)] for i in steps],
        hb.stuck_rows(state), max([r.get("at_builder_minutes", 0) for r in state.get("reviews", [])] or [0]), hb.focus("review", "", state)], default=str)


def split(path, over, before, now):
    raw = open(path, encoding="utf-8").read()
    n = len(raw.encode("utf-8"))
    if n <= over:
        return 0, "STATE SPLIT: nothing to do, %d bytes (over %d it moves old texts out)" % (n, over)
    state = json.loads(raw)
    if dump(state) != raw:
        return 1, "STATE SPLIT REFUSED: STATE.json is not in its own form (indent 1, a newline at the end)"
    folder = os.path.dirname(os.path.abspath(path))
    arch = archives(folder)
    home = {key(part, x): n for n, (part, xs) in arch.items() for x in xs}
    old = {part: [x for x in state.get(part, []) if x.get(PARTS[part][1]) and hb.t(x[PARTS[part][1]]) < before] for part in PARTS}
    if not any(moves(part, k, v) for part in PARTS for x in old[part] for k, v in x.items()):
        return 0, "STATE SPLIT: nothing to do, nothing long in a session line or review from before %s; STATE.json is %d bytes: the advisor looks at its other parts" % (before.isoformat(timespec="minutes"), n)
    for part in PARTS:
        if len({key(part, x) for x in state.get(part, [])}) != len(state.get(part, [])):
            return 1, "STATE SPLIT REFUSED: two %s share %s" % (part, ", ".join(PARTS[part][2]))
    files = {}
    def about(name, part, xs):
        return {"about": "%s of build/STATE.json from %s to %s, whole and unchanged, moved here by state_split.py on %s to keep that file under its cap. "
                         "They stay there with their long parts replaced by '%s'. Nothing is added here."
                         % ("Session lines" if part == "sessions" else "Reviews", xs[0][PARTS[part][1]][:10], xs[-1][PARTS[part][1]][:10],
                            now.astimezone(hb.ZURICH).date(), pointer(name)), part: xs}
    for part, (word, _, _) in PARTS.items():
        num, cur = max([int(NAME.fullmatch(a).group(2)) for a in arch if a.startswith(word)] or [0]) + 1, []
        for x in old[part]:
            if key(part, x) in home:
                continue
            name = "%s-%d.json" % (word, num)
            if cur and size(about(name, part, cur + [x])) > FILE_MAX:
                files[name], cur, num = (part, about(name, part, cur)), [], num + 1
            cur.append(x)
        if cur:
            files["%s-%d.json" % (word, num)] = (part, about("%s-%d.json" % (word, num), part, cur))
    home.update({key(part, x): name for name, (part, f) in files.items() for x in f[part]})
    new, count = json.loads(raw), {}
    for part in PARTS:
        olds = {key(part, x) for x in old[part]}
        for x in new.get(part, []):
            if key(part, x) in olds:
                for k in x:
                    if moves(part, k, x[k]):
                        x[k] = pointer(home[key(part, x)])
                        count[part + "." + k] = count.get(part + "." + k, 0) + 1
    try:
        same = dump(rebuilt(new, dict(arch, **{a: (part, f[part]) for a, (part, f) in files.items()}))) == dump(rebuilt(state, arch))
    except ValueError as e:
        return 1, "STATE SPLIT REFUSED: %s" % e
    if not same:
        return 1, "STATE SPLIT REFUSED: the archive and the new file do not give the old file back"
    for h in range(0, 49, 6):
        if answers(state, now + dt.timedelta(hours=h)) != answers(new, now + dt.timedelta(hours=h)):
            return 1, "STATE SPLIT REFUSED: heartbeat.py answers differently %d hours from now" % h
    for name, (part, f) in files.items():
        with open(os.path.join(folder, name), "x", encoding="utf-8") as fh:
            fh.write(dump(f))
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(dump(new))
    return 0, "STATE SPLIT: %s; STATE.json %d to %d bytes; moved %s" % (
        ", ".join("%d %s whole in %s (%d bytes)" % (len(f[part]), part, a, size(f)) for a, (part, f) in files.items()) or "no new file", n, size(new),
        ", ".join("%s %d" % kv for kv in sorted(count.items())))


def selftest():
    res = []
    chk = lambda name, ok, info="": res.append((name, bool(ok), info))
    now = hb.t("2026-12-20T12:00:00+01:00")
    L = "a long account of what was built and why, over the sixty bytes that stay "
    line = lambda i, **k: dict({"run": "hb-%d" % i, "role": "build", "step": "B1", "start": "2026-12-%02dT08:00:00+01:00" % i,
                                "end": "2026-12-%02dT09:00:00+01:00" % i, "minutes": 60, "builder": "flash", "session_tokens": {"output": i}}, **k)
    base = {"state": "running", "steps": [{"id": "B1", "status": "red", "attempts": 2, "slices_left": 4, "builder_minutes": 90, "planned_hours": [1, 2]}],
            "sessions": [line(14, note=L), line(15, did="Flash builder not available: 401 " + L), line(16, note="no slice run: " + L, status="ready"),
                         line(17, guard_faults=[L, L], note="short"), line(20, end="2026-12-20T09:30:00+01:00", note=L)],
            "reviews": [{"n": 1, "at": "2026-12-15T10:00:00+01:00", "by": "hb-1", "at_builder_minutes": 40, "played": "S01", "findings": [{"n": 1, "what": L}], "record": "build/REVIEWS/review-1.json"},
                        {"n": 2, "at": "2026-12-20T10:00:00+01:00", "by": "hb-2", "at_builder_minutes": 80, "findings": [{"n": 1, "what": L}]}],
            "unclean_stops": [], "flash": {"slices": []}, "note": "the state's own é"}
    base["sessions"][0]["session_tokens"] = {"fresh_input": 113, "cache_read": 6716815, "cache_write": 166120, "output": 27708}
    d = tempfile.mkdtemp()
    p = os.path.join(d, "STATE.json")
    put = lambda s: open(p, "w", encoding="utf-8").write(dump(s))
    get = lambda: json.load(open(p, encoding="utf-8"))
    cut = now - dt.timedelta(hours=24)
    put(base)
    rc, say = split(p, 450000, cut, now)
    chk("under the limit it does nothing", rc == 0 and "nothing to do" in say and get() == base and not archives(d), say)
    rc, say = split(p, 0, cut, now)
    s, a = get(), archives(d)
    chk("over it, no line disappears and the old texts are pointers", rc == 0 and len(s["sessions"]) == 5 and s["sessions"][0]["note"] == "in SESSIONS-1.json"
        and s["sessions"][3]["guard_faults"] == "in SESSIONS-1.json", say)
    chk("what heartbeat.py looks for stays whole", s["sessions"][1]["did"] == base["sessions"][1]["did"] and s["sessions"][2]["note"] == base["sessions"][2]["note"])
    chk("numbers, short parts and the newest line are untouched", s["sessions"][3]["note"] == "short" and s["sessions"][4] == base["sessions"][4]
        and s["sessions"][1]["session_tokens"] == {"output": 15} and s["sessions"][0]["minutes"] == 60)
    chk("an old line's token counts move too", s["sessions"][0]["session_tokens"] == "in SESSIONS-1.json")
    chk("an old review keeps its number, minutes and record, its findings move; the newest review is untouched", s["reviews"][0] == dict(base["reviews"][0], findings="in REVIEWS-1.json")
        and s["reviews"][1] == base["reviews"][1])
    chk("the archive holds the whole lines", a == {"SESSIONS-1.json": ("sessions", base["sessions"][:4]), "REVIEWS-1.json": ("reviews", base["reviews"][:1])})
    chk("the texts put back give the old file", dump(rebuilt(s, a)) == dump(base))
    rc, say = split(p, 0, cut, now)
    chk("a second run does nothing", rc == 0 and "nothing to do" in say and get() == s and list(archives(d)) == ["REVIEWS-1.json", "SESSIONS-1.json"], say)
    fat = json.loads(dump(s)); fat["sessions"][0]["session_tokens"] = base["sessions"][0]["session_tokens"]; put(fat)
    rc, say = split(p, 0, cut, now)
    chk("a line its archive already holds gives up what is still long, with no new file", rc == 0 and get() == s and "no new file" in say and len(archives(d)) == 2, say)
    later = json.loads(dump(s))
    later["sessions"].append(line(21, note=L + "newer"))
    put(later)
    rc, say = split(p, 0, hb.t("2026-12-22T00:00:00+01:00"), hb.t("2026-12-22T12:00:00+01:00"))
    want = json.loads(dump(base)); want["sessions"].append(line(21, note=L + "newer"))
    chk("the next split goes into the next file and all of it still comes back", rc == 0 and sorted(archives(d)) == ["REVIEWS-1.json", "REVIEWS-2.json", "SESSIONS-1.json", "SESSIONS-2.json"]
        and dump(rebuilt(get(), archives(d))) == dump(want), say)
    bad = get(); bad["sessions"][0]["minutes"] = 61
    try:
        rebuilt(bad, archives(d)); ok = False
    except ValueError:
        ok = True
    chk("planted: a changed number in a split line is caught", ok)
    g = lambda *a: subprocess.run(["git", "-C", d, "-c", "user.name=t", "-c", "user.email=t@example.invalid"] + list(a), capture_output=True)
    g("init", "-q"); g("add", "-A"); g("commit", "-q", "-m", "x"); whole = archives(d)
    os.remove(os.path.join(d, "SESSIONS-1.json"))
    chk("an archive a sparse copy leaves out is read from the commit, so its number is not used again", archives(d) == whole and len(whole) == 4)
    d3 = tempfile.mkdtemp(); lone = os.path.join(d3, "STATE.json")
    s3 = json.loads(dump(s)); s3["sessions"][4]["end"] = "2026-12-18T09:30:00+01:00"; open(lone, "w", encoding="utf-8").write(dump(s3))
    rc, say = split(lone, 0, cut, now)
    chk("planted: pointers whose archive is nowhere are refused and nothing is written", rc == 1 and "no archive" in say and not archives(d3), say)
    d2 = tempfile.mkdtemp(); p = os.path.join(d2, "STATE.json"); put(base)
    keep, globals()["KEEP"] = KEEP, ("nothing",)
    try:
        rc, say = split(p, 0, cut, now)
    finally:
        globals()["KEEP"] = keep
    chk("planted: a text heartbeat.py looks for, moved out, is refused and nothing is written", rc == 1 and "heartbeat.py" in say and get() == base and not archives(d2), say)
    put(dict(base, sessions=base["sessions"] + [base["sessions"][0]]))
    rc, say = split(p, 0, cut, now)
    chk("planted: two lines with one key are refused", rc == 1 and not archives(d2), say)
    put(dict(base, reviews=base["reviews"] + [base["reviews"][0]]))
    rc, say = split(p, 0, cut, now)
    chk("planted: two reviews with one key are refused", rc == 1 and not archives(d2), say)
    for name, ok, info in res:
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else "  (%s)" % info))
    print("%d of %d hold" % (sum(r[1] for r in res), len(res)))
    return 0 if all(r[1] for r in res) else 1


def main(a):
    arg = lambda n, d=None: a[a.index(n) + 1] if n in a else d
    if a[:1] == ["selftest"]:
        return selftest()
    path = arg("--state", "build/STATE.json")
    if a[:1] == ["rebuild"] and arg("--out"):
        text = dump(rebuilt(json.load(open(path, encoding="utf-8")), archives(os.path.dirname(os.path.abspath(path)))))
        open(arg("--out"), "w", encoding="utf-8").write(text)
        print("STATE SPLIT: rebuilt, %d bytes" % len(text.encode("utf-8")))
        return 0
    if a[:1] == ["split"]:
        now = hb.t(arg("--now")) if arg("--now") else dt.datetime.now(dt.timezone.utc)
        before = hb.t(arg("--before")) if arg("--before") else now - dt.timedelta(hours=float(arg("--hours", 24)))
        rc, say = split(path, int(arg("--over", 450000)), before, now)
        print(say)
        return rc
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
