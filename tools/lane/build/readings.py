#!/usr/bin/env python3
"""The allowance readings' source (BUILD-METHOD 4.6; phase 0 item 10).

THE SOURCE. Readings arrive as rows on his page's database: the artifact https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8,
collection "reports", one document a row, {"at": Swiss time ISO, "text": ...}. Two posters write them: the PC
session in its hourly row ("... Allowance: 19% at 17:24 ...") and the advisor in a reading row ("Advisor reading
row. Allowance: 14% at 16:32 (his reading from the usage page). Build only since the last reading: no (...)").
A reading is "Allowance: N%" with an optional "at HH:MM" (the time he read it, on the row's date; otherwise the
row's own time). THE BUILD ONLY MARK: "Build only since the last reading: yes" (any case), written only when the
poster knows no other work of his ran in between (overnight, the PC idle, no advisor job); "no", or no mark, is
not build only. "Build only since HH:MM: yes" (8 Dec 2026, his choice that nights with his PC quiet count as build
only; the PC's small use then counts as the build's, so the rate errs high, the safe side) marks the whole stretch from
the reading at HH:MM, whatever readings came between. Only readings after the last Monday 13:00 Zurich count (heartbeat.py works out the reset).

HOW A SESSION READS IT. The session (a scheduled heartbeat firing) queries the collection with its ArtifactData
tool (action query, order_by at desc, limit 40, out_dir a scratch folder) and passes the folder or file here:
  python tools/lane/build/readings.py ROWS_DIR_OR_FILE [--now ISO] [--state STATE.json] [--json]
      the readings found, the newest counted one, and the projection P with the build's session hours
  python tools/lane/build/readings.py ROWS --rows-out rows.json     the rows file heartbeat.py --readings takes
  python tools/lane/build/readings.py --selftest
"""
import datetime as dt, glob, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import heartbeat as hb  # noqa: E402

SOURCE = {"artifact": "https://claude.ai/artifact/1VZHkCBAHdw8HBdNHrByL8", "collection": "reports",
          "query": {"order_by": {"field": "at", "direction": "desc"}, "limit": 40}}
READ = re.compile(r"Allowance:\s*(\d+(?:\.\d+)?)\s*%(?:\s*at\s*(\d{1,2}):(\d{2}))?")
BUILD_ONLY = re.compile(r"build only since the last reading:\s*(yes|no)", re.I)
# 8 Dec 2026 (his choice: nights with his PC quiet count as build only): "Build only since HH:MM: yes" names the
# reading the interval starts from, so the PC's readings in between do not cut it into pieces too short to measure.
BUILD_ONLY_SINCE = re.compile(r"build only since (\d{1,2}):(\d{2}):\s*yes", re.I)


def load_rows(path):
    if os.path.isdir(path):
        files = sorted(glob.glob(os.path.join(path, "**", "*.json"), recursive=True))
        rows = []
        for f in files:
            d = json.load(open(f, encoding="utf-8"))
            d = d.get("data", d) if isinstance(d, dict) else d
            if isinstance(d, dict) and "text" in d:
                rows.append({"id": os.path.splitext(os.path.basename(f))[0], "at": d.get("at"), "text": d["text"]})
        return rows
    d = json.load(open(path, encoding="utf-8"))
    if isinstance(d, dict):
        d = d.get("rows") or d.get("documents") or []
    return [dict(r.get("data", r), id=r.get("id")) if isinstance(r, dict) else r for r in d]


def parse(rows):
    out = []
    for r in rows:
        text = str(r.get("text", ""))
        m = READ.search(text)
        if not (m and r.get("at")):
            continue
        at = hb.t(r["at"])
        if m.group(2):
            local = at.astimezone(hb.ZURICH)
            read_at = local.replace(hour=int(m.group(2)), minute=int(m.group(3)), second=0, microsecond=0)
            if read_at > local + dt.timedelta(minutes=5):  # read before midnight, posted after it
                read_at -= dt.timedelta(days=1)
            at = read_at
        bo = BUILD_ONLY.search(text)
        rec = {"id": r.get("id"), "at": at, "percent": float(m.group(1)), "build_only": bool(bo and bo.group(1).lower() == "yes")}
        bs = BUILD_ONLY_SINCE.search(text)
        if bs:
            local = at.astimezone(hb.ZURICH)
            since = local.replace(hour=int(bs.group(1)), minute=int(bs.group(2)), second=0, microsecond=0)
            if since > local:
                since -= dt.timedelta(days=1)
            rec["build_only"], rec["since"] = True, since
        out.append(rec)
    return sorted(out, key=lambda x: x["at"])


def report(readings, now, state=None):
    reset = hb.last_reset(now)
    counted = [x for x in readings if reset <= x["at"] <= now]
    ok, why, _ = hb.allowance(state or {"sessions": []}, readings, now)
    return {"source": SOURCE, "reset": reset.isoformat(), "readings": [dict(x, at=x["at"].isoformat()) for x in readings],
            "counted": len(counted), "newest_counted": dict(counted[-1], at=counted[-1]["at"].isoformat()) if counted else None,
            "work": ok, "why": why}


def selftest():
    now = hb.t("2026-12-07T18:00:00+01:00")
    rows = [
        {"id": "r1", "at": "2026-12-07T16:32:00+01:00", "text": "Advisor reading row. Allowance: 14% at 16:32 (his reading). Build only since the last reading: no (other work)."},
        {"id": "r2", "at": "2026-12-07T17:25:00+01:00", "text": "Hourly run. Space C 95 GB. Allowance: 19% at 17:24; my spend not read yet."},
        {"id": "r3", "at": "2026-12-07T12:40:00+01:00", "text": "Advisor reading row. Allowance: 71% at 12:40. Build only since the last reading: yes."},
        {"id": "r4", "at": "2026-12-07T17:40:00+01:00", "text": "Build row. Groundwork: P9 done, next P10, 72 minutes this session."},
        {"id": "r5", "at": "2026-12-07T17:50:00+01:00", "text": "Allowance 22 percent, read by eye."},
        {"id": "r6", "at": "2026-12-08T00:10:00+01:00", "text": "Night reading. Allowance: 25% at 23:55. BUILD ONLY SINCE THE LAST READING: YES (the PC idle)."},
    ]
    rd = parse(rows)
    by = {x["id"]: x for x in rd}
    results = [
        ("three readings and one night reading found; a build row and a reading with no 'Allowance:' are not readings", set(by) == {"r1", "r2", "r3", "r6"}),
        ("the build only mark: 'no' is not build only", by["r1"]["build_only"] is False),
        ("no mark is not build only", by["r2"]["build_only"] is False),
        ("'yes' in any case is build only", by["r3"]["build_only"] and by["r6"]["build_only"]),
        ("the time in the text wins over the row's time (17:24, not 17:25)", by["r2"]["at"].astimezone(hb.ZURICH).strftime("%H:%M") == "17:24"),
        ("a reading at 23:55 posted after midnight belongs to the day before", by["r6"]["at"].astimezone(hb.ZURICH).strftime("%Y-%m-%d %H:%M") == "2026-12-07 23:55"),
    ]
    rep = report([x for x in rd if x["id"] != "r6"], now)
    results.append(("a reading from before the Monday 13:00 reset is not counted (71% at 12:40); the newest counted is 19%",
                    rep["counted"] == 2 and rep["newest_counted"]["percent"] == 19))
    results.append(("projection from the newest counted reading: 19 + 0 session hours, work under 85", rep["work"] and "P 19.0" in rep["why"]))
    bad = 0
    for name, ok in results:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name)
    print("%d of %d hold" % (len(results) - bad, len(results)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    if not a:
        print(__doc__)
        return 2
    arg = lambda n: a[a.index(n) + 1] if n in a else None
    rows = load_rows(a[0])
    if arg("--rows-out"):
        json.dump([{"id": r.get("id"), "at": r.get("at"), "text": r.get("text")} for r in rows], open(arg("--rows-out"), "w"), indent=1)
    now = hb.t(arg("--now")) if arg("--now") else dt.datetime.now(hb.ZURICH)
    state = json.load(open(arg("--state"))) if arg("--state") else None
    rep = report(parse(rows), now, state)
    if "--json" in a:
        print(json.dumps(rep, indent=1))
    else:
        print("source: %s, collection %s" % (SOURCE["artifact"], SOURCE["collection"]))
        print("reset: %s; readings: %d, counted since the reset: %d" % (rep["reset"], len(rep["readings"]), rep["counted"]))
        for x in rep["readings"]:
            print("  %s  %s%%  %s" % (x["at"], x["percent"], "build only" if x["build_only"] else "not build only"))
        print("rule: %s (%s)" % ("work" if rep["work"] else "wait", rep["why"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
