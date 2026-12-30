#!/usr/bin/env python3
"""Turn tracker.json into the one database document the Meridian page reads.

  python3 push_tracker.py OUT.json

Checks tracker.json, stamps it with the time of now, renews the copy inside index.html, writes OUT.json and prints
the doc_id. Then write OUT.json as a NEW document: ArtifactData set, collection tracker, that doc_id, file_path
OUT.json, no if_version (his rule, 12 Dec: no approval for each update). The page itself is published again only
when index.html's drawing changes."""
import datetime, json, os, re, sys, zoneinfo

here = os.path.dirname(os.path.abspath(__file__))
src, page = os.path.join(here, "tracker.json"), os.path.join(here, "index.html")
STEP, JOB = ("done", "running", "next", "ahead"), ("running", "paused", "waiting", "done", "stopped", "parked")


def faults(t):
    """Everything that would make the page wrong or untrue."""
    f = []
    steps = [s for p in t["pieces"] for s in p["steps"]]
    by = {s["id"]: s for s in steps}
    if t.get("shape") != 2:
        f.append("shape must be 2, or the page ignores the data")
    if len(by) != len(steps):
        f.append("a step stands there twice")
    counted = sum(sum(s.get("parts", [])) for s in steps)
    if counted != t["parts_total"]:
        f.append("the parts add up to %d, not %d: a part was lost or counted twice (or change parts_total)" % (counted, t["parts_total"]))
    running = {i for j in t["jobs"] if j["state"] == "running" for i in j["steps"]}
    for j in t["jobs"]:
        if j["state"] not in JOB or j["where"] not in ("pc", "mac", "cloud", "main", "later"):
            f.append("job %s: state or place unknown" % j["name"])
        if j["state"] in ("waiting", "paused") and not j.get("wait") or j["state"] in ("running", "done") and not j.get("at"):
            f.append("job %s: say what it waits for (wait) or since when (at)" % j["name"])
        if j["where"] != "later" and j.get("q") not in {q["id"] for q in t["questions"]}:
            f.append("job %s: q names the question it answers" % j["name"])
        if j.get("start") and not re.fullmatch(r"20\d\d-\d\d-\d\d(T\d\d:\d\d)?", j["start"]):
            f.append("job %s: start is a day, or a day and a time" % j["name"])
        f += ["job %s names step %s, which does not exist" % (j["name"], i) for i in j["steps"] if i not in by]
    if sum(j["state"] == "running" and j["where"] == "pc" for j in t["jobs"]) > 13:
        f.append("more than thirteen jobs run on his PC; the starter allows thirteen")
    if sum(j["state"] == "running" and j["where"] == "cloud" for j in t["jobs"]) > 2:
        f.append("more than two sessions on the third account; his limit is two")
    for x in t.get("dates", []):
        if not re.fullmatch(r"20\d\d-\d\d-\d\d(T\d\d:\d\d)?", x.get("at", "")) or not x.get("what"):
            f.append("date %r: at is a day, or a day and a time, and what says what happens" % x)
    f += ["question %s: state is yes, no, half or open" % q["id"] for q in t["questions"] if q["state"] not in ("yes", "no", "half", "open")]
    f += ["map, %s: state is game, beside, making, next or open" % p["name"] for g in t.get("map", {}).get("groups", []) for p in g["parts"] if p.get("state") not in ("game", "beside", "making", "next", "open") or not p.get("text")]
    for s in steps:
        if s["state"] not in STEP:
            f.append("step %s: state %s unknown" % (s["id"], s["state"]))
        if s["state"] == "done" and not s.get("proof"):
            f.append("step %s is done without proof: add \"proof\": who played it, or which report shows it" % s["id"])
        if s["state"] == "running" and s["id"] not in running:
            f.append("step %s is being built, but no running job names it" % s["id"])
        if s["state"] in ("next", "ahead") and s["id"] in running:
            f.append("a job runs for step %s, but the step says %s" % (s["id"], s["state"]))
    for r in t["speed"]:
        if not r["times"] or any(not isinstance(x[0], (int, float)) or x[0] <= 0 for x in r["times"]):
            f.append("speed, %s: every time is [hours, what it was]" % r["what"])
    text = json.dumps(t, ensure_ascii=False)
    f += ["sign %r is not wanted on his page" % c for c in "\u2013\u2014\u00b7\u2022" if c in text]
    ahead = json.dumps([t["goal"], t["now"], t["questions"], [{k: v for k, v in j.items() if k not in ("start", "at")} for j in t["jobs"]], t["pieces"], t["play"], t["needs"]], ensure_ascii=False)
    f += ["looks like a forecast or a percentage: %s" % m for m in re.findall(
        r"\b20(?:2[7-9]|3\d)\b|\d ?%|\bper ?cent\b|\bby (?:January|February|March|April|May|June|July|August|September|October|November|December|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b", ahead)]
    return f


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    raw = open(src, encoding="utf-8").read()
    t = json.loads(raw)
    if t.get("join") != json.load(open(os.path.join(here, "join.json"), encoding="utf-8")):
        sys.exit("Nothing written: join in tracker.json is not the same as join.json. The plan page is built from join.json too: change it there, copy it into tracker.json, build both pages.")
    bad = faults(t)
    if bad:
        sys.exit("Nothing written.\n- " + "\n- ".join(bad))
    now = datetime.datetime.now(zoneinfo.ZoneInfo("Europe/Zurich")).isoformat(timespec="minutes")
    raw, n = re.subn(r'("updated": ")[^"]*(")', lambda m: m[1] + now + m[2], raw, count=1)
    t["updated"] = now
    html = open(page, encoding="utf-8").read()
    copy = json.dumps(t, ensure_ascii=False).replace("<", "\\u003c")
    html, k = re.subn(r'(<script type="application/json" id="copy">).*?(</script>)', lambda m: m[1] + copy + m[2], html, count=1, flags=re.S)
    if n != 1 or k != 1:
        sys.exit("Nothing written: the updated line in tracker.json or the copy in index.html was not found.")
    for path, body in ((src, raw), (page, html), (sys.argv[1], json.dumps({"json": json.dumps(t, ensure_ascii=False), "updated": now}, ensure_ascii=False))):
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(body)
    c = [sum(s["state"] == x for p in t["pieces"] for s in p["steps"]) for x in STEP]
    print("updated %s; steps: %d done, %d being built, %d next, %d ahead" % (now, *c))
    print("doc_id: u-" + "".join(ch for ch in now[:16] if ch.isdigit()))


if __name__ == "__main__":
    main()
