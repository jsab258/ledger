#!/usr/bin/env python3
"""pc_brief.py: the voice list for his PC (BUILD-METHOD 4.13), made by script from data/lines.

    python3 tools/lane/build/pc_brief.py --ref origin/stage-1-build --summary
    python3 tools/lane/build/pc_brief.py --ref origin/stage-1-build --list OUT.json
    python3 tools/lane/build/pc_brief.py --ref origin/stage-1-build --brief build/pc/BRIEF.json --test-line ID
    python3 tools/lane/build/pc_brief.py --lines DIR ...      read a folder instead of a git ref
    python3 tools/lane/build/pc_brief.py --selftest           accepting cases first, then rejecting

4.13: "The list of voice lines (every line of Ron's, Sheila's and Darren's that stage 1
plays, with its id and words) is made by script from data/lines." Nobody edits the list
by hand; change the data or this rule and run it again.

THE RULE, read from the data and the stage 1 prompt, never from a list of ids:
  1. A line is a record in data/lines/*.json whose "who" is ron_kirby, sheila_dunn or
     darren_milner. Lines whose "who" is a kind (kind:office_worker, kind:passenger) are
     not these three's lines: Sheila keeps the shared lines (3.6.3), and the shared and
     passenger lines are voiced, when they are, by the street pool (SND-34).
  2. Every file of data/lines is built into stage 1 (STAGE-1-PROMPT A3; directions at C8,
     GV-03), so a record is in unless the data itself says it is not:
       - a TO WRITE record is a placeholder, not a line;
       - a record whose src says "not final script" is a frame sample that the stage 1
         lines (jobs w1 and w1b, marked stage1) replace (story.json's own open point);
       - a record with "stage1": false is out;
       - a record whose "when" cannot hold on any day of stage 1 (Monday to Wednesday of
         week one, STAGE-1-PROMPT heading 1) is out.
  3. A line whose words hold a token ({amount}, {person}) is a template: it is listed,
     but it is not a brief item, since one fixed file cannot say a figure that changes.
     It stays a subtitle until a later brief asks for its parts.
  4. Length: about 2.5 words a second, plus or minus 30%, never under 1 s, and the top
     at least 0.5 s above the bottom so a two-word line has a range to land in; the
     bottom is rounded down and the top up, to a tenth of a second.
  5. Path: media/pc/voice/<speaker>/<line id>.wav.
"""
import argparse
import datetime
import json
import math
import pathlib
import re
import subprocess
import sys
import tempfile

SPEAKERS = ("ron_kirby", "sheila_dunn", "darren_milner")
LINES_DIR = "production/lane/blueprint/data/lines"
DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
WINDOW = [(1, "mon"), (1, "tue"), (1, "wed")]   # stage 1: Monday to Wednesday night of week one
WORDS_PER_S = 2.5
SPREAD = 0.30
FLOOR_S = 1.0
MIN_WIDTH_S = 0.5
TOKEN = re.compile(r"\{[^}]*\}")
SAFE_ID = re.compile(r"^[A-Za-z0-9._-]+$")


def read_lines_from_ref(ref, repo="."):
    """{file name: parsed JSON} for every data/lines/*.json at a git ref, plus the ref's commit."""
    run = lambda *a: subprocess.run(["git", "-C", repo, *a], capture_output=True, text=True, check=True).stdout
    commit = run("rev-parse", "--short=12", ref).strip()
    names = [n for n in run("ls-tree", "-r", "--name-only", ref, LINES_DIR + "/").split() if n.endswith(".json")]
    if not names:
        raise SystemExit("nothing measured: no data/lines/*.json at %s" % ref)
    return {pathlib.Path(n).name: json.loads(run("show", "%s:%s" % (ref, n))) for n in names}, commit


def read_lines_from_dir(path):
    files = sorted(pathlib.Path(path).glob("*.json"))
    if not files:
        raise SystemExit("nothing measured: no *.json in %s" % path)
    return {f.name: json.loads(f.read_text(encoding="utf-8")) for f in files}, "folder " + str(path)


def admits(when):
    """True when a line's "when" can hold on some day of stage 1 (lines/README.md: a day with no week is week 1)."""
    if not when:
        return True
    fw = when.get("from_week", 1)
    fd = DAYS.index(when.get("from_day", "mon"))
    uw = when.get("until_week", 1 if "until_day" in when else 99)
    ud = DAYS.index(when.get("until_day", "sun"))
    days = when.get("days")
    for w, d in WINDOW:
        if (fw, fd) <= (w, DAYS.index(d)) <= (uw, ud) and (days is None or d in days):
            return True
    return False


def length_range(words):
    n = len(words.split())
    base = n / WORDS_PER_S
    lo = max(FLOOR_S, math.floor(base * (1 - SPREAD) * 10) / 10)
    hi = max(FLOOR_S, math.ceil(base * (1 + SPREAD) * 10) / 10)
    hi = max(hi, round(lo + MIN_WIDTH_S, 1))
    return [round(lo, 1), round(hi, 1)]


def select(files):
    """(listed, excluded): listed lines (templates marked) and every excluded record with its reason."""
    listed, excluded = [], []
    for fname in sorted(files):
        for rec in files[fname].get("lines", []):
            who = rec.get("who")
            if who not in SPEAKERS:
                continue
            text = rec.get("text", "")
            src = rec.get("src", "")
            rid = rec.get("id", "?")
            why = None
            if text.strip().startswith("TO WRITE"):
                why = "TO WRITE placeholder"
            elif "not final script" in src:
                why = "frame sample, not final script (the stage 1 lines replace it)"
            elif rec.get("stage1") is False:
                why = "marked stage1 false"
            elif not admits(rec.get("when")):
                why = "its when cannot hold Monday to Wednesday of week one: %s" % json.dumps(rec.get("when"), sort_keys=True)
            if why:
                excluded.append({"id": rid, "speaker": who, "file": fname, "why": why})
                continue
            if not SAFE_ID.match(rid):
                raise SystemExit("line id not safe as a file name: %r (%s)" % (rid, fname))
            listed.append({
                "id": rid,
                "speaker": who,
                "words": text,
                "length_s": length_range(text),
                "path": "media/pc/voice/%s/%s.wav" % (who, rid),
                "file": fname,
                "template": bool(TOKEN.search(text)),
            })
    ids = [x["id"] for x in listed]
    dup = sorted({i for i in ids if ids.count(i) > 1})
    if dup:
        raise SystemExit("duplicate line ids: %s" % ", ".join(dup))
    return listed, excluded


def summary(listed, excluded):
    out = {"listed": len(listed), "items": sum(1 for x in listed if not x["template"]),
           "templates": sum(1 for x in listed if x["template"]), "excluded": len(excluded), "by": {}}
    for x in listed:
        k = "%s %s" % (x["speaker"], x["file"])
        out["by"][k] = out["by"].get(k, 0) + 1
    out["excluded_by_reason"] = {}
    for x in excluded:
        k = x["why"].split(":")[0]
        out["excluded_by_reason"][k] = out["excluded_by_reason"].get(k, 0) + 1
    return out


def swiss_now():
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("Europe/Zurich")).isoformat(timespec="minutes")
    except Exception:   # no tz database: say so rather than guess the offset
        return datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="minutes")


def brief(listed, excluded, source, test_line=None, by="advisor (PC-BRIEF-1)"):
    items = [{"id": x["id"], "kind": "voice", "speaker": x["speaker"], "words": x["words"],
              "length_s": x["length_s"], "path": x["path"]} for x in listed if not x["template"]]
    if test_line and test_line not in {i["id"] for i in items}:
        raise SystemExit("the test line %s is not a brief item" % test_line)
    s = summary(listed, excluded)
    held = [x for x in listed if x["template"]]
    by_reason = {}
    for x in excluded:
        by_reason.setdefault(x["why"].split(":")[0], []).append(x["id"])
    notes = [
        "Made by tools/lane/build/pc_brief.py from data/lines at %s (BUILD-METHOD 4.13: made by script, never by hand)." % source,
        "%d voice lines: every line of Ron (ron_kirby), Sheila (sheila_dunn) and Darren (darren_milner) that stage 1 can play "
        "(Monday to Wednesday night of week one), less %d templates held back (below)." % (len(items), len(held)),
        "Voices (blueprint 5.6.1, his ruling of 24 Nov): Sheila p267, Ron p227, Darren p286, all on Pocket. Ron's and Darren's "
        "prepared lines use an acted reference (5.6.2; RULINGS 25 Sep). Generated speech keeps a watermark (D50); Pocket has "
        "no watermark code yet (BLUEPRINT-08), so the watermark stays an open point and nothing here waits on it.",
        "Length: about 2.5 words a second, plus or minus 30%, never under 1 s, the top at least 0.5 s above the bottom. "
        "A file outside its range is refused at the fold.",
        "Held back, templates (their words carry a token one fixed file cannot say; they stay subtitles until a later brief "
        "asks for their parts): %s." % ", ".join(x["id"] for x in held),
        "Not in the list: lines whose speaker is a kind (shared street lines, which Sheila keeps by 3.6.3, and the passenger "
        "direction lines) belong to the street voice pool (SND-34), cast later on his yes.",
    ]
    for why, ids in sorted(by_reason.items()):
        notes.append("Not in the list (%s): %s." % (why, ", ".join(ids)))
    if test_line:
        notes.append("Route test first: voice %s, push it on pc-results with its manifest, then the rest." % test_line)
    notes.append("Not in this brief: the radio's links, bulletins, adverts and instrumentals (they come from the writing-lane "
                 "job before step C2c) and the sounds C2b's pass marks owed (a verifier appends them).")
    return {"version": 1, "made": swiss_now(), "by": by, "items": items, "notes": notes}, s


# ------------------------------------------------------------------ selftest
def selftest():
    ok = fail = 0

    def check(name, cond):
        nonlocal ok, fail
        print(("ok   " if cond else "FAIL ") + name)
        ok, fail = ok + bool(cond), fail + (not cond)

    rec = lambda **k: dict({"id": "x", "who": "ron_kirby", "text": "Aye, boss.", "src": "test"}, **k)
    files = {
        "story.json": {"lines": [
            rec(id="a.1", stage1=True, text="Every fare goes in the book, love."),
            rec(id="a.2", who="sheila_dunn", stage1=True, when={"from_day": "tue"}),
            rec(id="a.3", who="darren_milner", stage1=True, when={"days": ["mon", "wed"], "until_week": 1}),
            rec(id="a.4", stage1=True, text="That's {amount} through, love."),
            rec(id="b.1", src="FRAME (sample line, not final script: the story lane owns it)"),
            rec(id="b.2", text="TO WRITE (story lane): ten lines."),
            rec(id="b.3", stage1=True, when={"from_day": "fri", "story": ["x"]}),
            rec(id="b.4", stage1=False),
            rec(id="b.5", when={"from_week": 2}),
            rec(id="b.6", who="kind:office_worker"),
            rec(id="b.7", who="pauline_kitching"),
        ]},
    }
    listed, excluded = select(files)
    ids = {x["id"] for x in listed}
    # accepting cases first
    check("accept: a stage 1 story line", "a.1" in ids)
    check("accept: a line from Tuesday on", "a.2" in ids)
    check("accept: a line on Mondays and Wednesdays of week one", "a.3" in ids)
    check("accept: a template is listed and marked", "a.4" in ids and [x for x in listed if x["id"] == "a.4"][0]["template"])
    check("accept: path shape", [x for x in listed if x["id"] == "a.1"][0]["path"] == "media/pc/voice/ron_kirby/a.1.wav")
    check("accept: 7 words give 2.8 s, so 1.9 to 3.7 s", length_range("Every fare goes in the book, love.") == [1.9, 3.7])
    check("accept: 2 words floor at 1.0 to 1.5 s", length_range("Aye, boss.") == [1.0, 1.5])
    b, _ = brief(listed, excluded, "test", test_line="a.1")
    check("accept: a template is no brief item", "a.4" not in {i["id"] for i in b["items"]})
    check("accept: brief fields", set(b["items"][0]) == {"id", "kind", "speaker", "words", "length_s", "path"})
    # rejecting cases
    for rid, name in (("b.1", "a frame sample"), ("b.2", "a TO WRITE placeholder"), ("b.3", "a Friday line"),
                      ("b.4", "stage1 false"), ("b.5", "a week 2 line"), ("b.6", "a kind's line"), ("b.7", "another speaker")):
        check("reject: " + name, rid not in ids)
    try:
        brief(listed, excluded, "test", test_line="a.4")
        check("reject: a template as the test line", False)
    except SystemExit:
        check("reject: a template as the test line", True)
    try:
        select({"x.json": {"lines": [rec(id="bad/id", stage1=True)]}})
        check("reject: an id unsafe as a file name", False)
    except SystemExit:
        check("reject: an id unsafe as a file name", True)
    print("%d of %d hold" % (ok, ok + fail))
    return fail == 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    src = ap.add_mutually_exclusive_group()
    src.add_argument("--ref", help="git ref holding data/lines (for example origin/stage-1-build)")
    src.add_argument("--lines", help="a folder of data/lines/*.json")
    ap.add_argument("--repo", default=".", help="the repository for --ref")
    ap.add_argument("--summary", action="store_true", help="print counts")
    ap.add_argument("--list", metavar="OUT", help="write the whole list (templates marked) and the exclusions as JSON")
    ap.add_argument("--brief", metavar="OUT", help="write BRIEF.json")
    ap.add_argument("--test-line", help="the route test line named in the brief's notes")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    if a.selftest:
        sys.exit(0 if selftest() else 5)
    if not (a.ref or a.lines):
        ap.error("give --ref or --lines")
    files, source = read_lines_from_ref(a.ref, a.repo) if a.ref else read_lines_from_dir(a.lines)
    if a.ref:
        source = "%s (commit %s)" % (a.ref.replace("origin/", ""), source)
    listed, excluded = select(files)
    s = summary(listed, excluded)
    if a.list:
        pathlib.Path(a.list).write_text(json.dumps({"source": source, "listed": listed, "excluded": excluded}, indent=1,
                                                   ensure_ascii=False) + "\n", encoding="utf-8")
    if a.brief:
        b, _ = brief(listed, excluded, source, a.test_line)
        p = pathlib.Path(a.brief)
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(b, indent=1, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    if a.summary or not (a.list or a.brief):
        print(json.dumps(s, indent=1))


if __name__ == "__main__":
    main()
