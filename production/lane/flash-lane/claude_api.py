#!/usr/bin/env python3
"""The Flash lane's Claude critiques and judges through the Claude API, paid from his plan's monthly API credit
(advisor, 11 Dec 2026; his A at 14:33: put Ultra's US$200 a month of API credit to work). Claude Code sessions are not
covered by that credit, so the lane's runner calls the Messages API itself for these, instead of starting subagents.

  python3 claude_api.py check                      "ok" if a one-word call works, else "no: why" (never the key)
  python3 claude_api.py run --line "critique: ..." one critique line from lane.py begin, done by the API
  python3 claude_api.py run --line "judge: ..."    one judge line from lane.py begin, done by the API
  python3 claude_api.py selftest

The key is read from LEDGER_CLAUDE_KEY inside this process only; it is never printed, logged or written. Each call
appends its tokens and list-price dollars to HOME/api-usage.jsonl, which lane.py end adds to the firing's record.
Exit 0 on success; any other exit means the runner falls back to a fresh Sonnet subagent for that line.
"""
import base64, glob, io, json, os, re, subprocess, sys, urllib.error, urllib.request

HOME = os.environ.get("LANE_HOME", "/home/claude")
URL = "https://api.anthropic.com/v1/messages"
MODEL = os.environ.get("LANE_API_MODEL", "claude-sonnet-5-5")
PRICES = {"claude-sonnet-5-5": (2.0, 10.0), "claude-opus-5-5": (4.0, 20.0), "claude-haiku-5-5": (0.10, 0.50),
          "claude-fable-5-2": (8.0, 40.0)}  # US$ a million, platform.claude.com/docs/en/about-claude/pricing, read 14 Dec 2026
WIDTH = 1024        # frames are sent at this width at most, to keep requests small
MAX_IMAGES = 90


def key():
    k = os.environ.get("LEDGER_CLAUDE_KEY", "").strip()
    return k or None


def call(content, max_tokens=4000, system=None, model=None):
    model = model or MODEL
    k = key()
    if not k:
        raise RuntimeError("LEDGER_CLAUDE_KEY is not set in this environment")
    body = {"model": model, "max_tokens": max_tokens, "messages": [{"role": "user", "content": content}]}
    if system:
        body["system"] = system
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), method="POST", headers={
        "x-api-key": k, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            out = json.loads(r.read())
    except urllib.error.HTTPError as e:
        detail = e.read()[:300].decode("utf-8", "replace")
        raise RuntimeError("HTTP %s: %s" % (e.code, detail.replace(k, "[key]")))
    except urllib.error.URLError as e:
        raise RuntimeError("no connection: %s" % e.reason)
    if out.get("stop_reason") == "max_tokens":
        raise RuntimeError("the reply was cut off at %d tokens" % max_tokens)
    u = out.get("usage", {})
    pin, pout = PRICES.get(model, (8.0, 40.0))
    dollars = (u.get("input_tokens", 0) + u.get("cache_creation_input_tokens", 0)) / 1e6 * pin + u.get("output_tokens", 0) / 1e6 * pout
    with open(os.path.join(HOME, "api-usage.jsonl"), "a") as fh:
        fh.write(json.dumps({"model": model, "input": u.get("input_tokens", 0), "output": u.get("output_tokens", 0),
                             "dollars": round(dollars, 4)}) + "\n")
    return "".join(b.get("text", "") for b in out.get("content", []) if b.get("type") == "text")


def image_block(path):
    data = open(path, "rb").read()
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data)).convert("RGB")
        if im.width > WIDTH:
            im = im.resize((WIDTH, round(im.height * WIDTH / im.width)))
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=82)
        data = buf.getvalue()
    except Exception:
        pass  # sent as it is (frames are JPEGs under 500 KB)
    return {"type": "image", "source": {"type": "base64", "media_type": "image/jpeg", "data": base64.b64encode(data).decode()}}


def section(text, start_pat, level):
    """The lines from the heading matching start_pat to the next heading of the same or a higher level."""
    lines, out, on = text.split("\n"), [], False
    for ln in lines:
        m = re.match(r"^(#+) ", ln)
        if on and m and len(m.group(1)) <= level:
            break
        if re.match(start_pat, ln):
            on = True
        if on:
            out.append(ln)
    return "\n".join(out)


def judge_context(jd):
    parts = []
    sp = os.path.join(jd, "STAGE-1-PROMPT.md")
    if os.path.exists(sp):
        parts.append(section(open(sp, encoding="utf-8").read(), r"^### C5 ", 3))
    bp = os.path.join(jd, "BLUEPRINT-05-looks-sound.md")
    if os.path.exists(bp):
        t = open(bp, encoding="utf-8").read()
        for p in ("5.4.1", "5.4.3", "5.10", "5.12.2", "5.12.5", "5.12.9"):
            parts.append(section(t, r"^### %s " % re.escape(p), 3))
    return "\n\n".join(x for x in parts if x.strip())


def do_critique(m):
    brief, frames, refs, out = m.group("brief"), m.group("frames"), m.group("refs"), m.group("out")
    content = [{"type": "text", "text": open(brief, encoding="utf-8").read() + "\n\nYour reply is saved as that file as it stands, so reply with the critique itself and nothing else. The reference pictures come first, then the frames, each named before it."}]
    for p in sorted(glob.glob(os.path.join(refs, "*.jpg"))):
        content += [{"type": "text", "text": "Reference: " + os.path.basename(p)}, image_block(p)]
    fr = sorted(glob.glob(os.path.join(frames, "*.jpg")))
    if not fr:
        raise RuntimeError("no frames in " + frames)
    for p in fr:
        content += [{"type": "text", "text": "Frame: " + os.path.basename(p)}, image_block(p)]
    text = call(content, 12000)
    if len(text) < 800 or not re.search(r"(?m)^\W*10[.)]", text):
        raise RuntimeError("the critique came back short (fewer than ten faults)")
    open(out, "w", encoding="utf-8").write(text.strip() + "\n\n(Critique by %s through the Claude API.)\n" % MODEL)


def do_judge(m):
    brief, frames, order, out = m.group("brief"), m.group("frames"), m.group("order"), m.group("out")
    labels = [x.strip() for x in order.split(",") if x.strip()]
    jd = os.path.dirname(brief)
    ctx = judge_context(jd)
    content = [{"type": "text", "text": open(brief, encoding="utf-8").read() + "\n\nThe two files the brief names, in the parts it names:\n\n" + ctx +
                "\n\nYour reply is saved as that report as it stands, so reply with the report itself. The sets follow in the order " + ", ".join(labels) + ", each frame named before it."}]
    n = 0
    for lab in labels:
        for p in sorted(glob.glob(os.path.join(frames, lab, "*.jpg"))):
            n += 1
            content += [{"type": "text", "text": "Set %s, frame %s" % (lab, os.path.basename(p))}, image_block(p)]
    if n == 0 or n > MAX_IMAGES:
        raise RuntimeError("%d frames (between 1 and %d needed)" % (n, MAX_IMAGES))
    text = call(content, 16000)
    if not re.search(r"RANKING:\s*[A-H](\s*>\s*[A-H])+", text):
        raise RuntimeError("no RANKING line in the judge's report")
    open(out, "w", encoding="utf-8").write(text.strip() + "\n\n(Judged by %s through the Claude API, sets viewed %s.)\n" % (MODEL, ", ".join(labels)))


def do_review(m, model=None):
    rd, out = m.group("dir"), m.group("out")
    parts = [open(m.group("brief"), encoding="utf-8").read()]
    for f in sorted(glob.glob(os.path.join(rd, "*.md"))):
        if os.path.basename(f) != "BRIEF.md":
            parts.append("=== %s ===\n%s" % (os.path.basename(f), open(f, encoding="utf-8").read()))
    if os.path.exists(os.path.join(rd, "SAMPLE.csv")):
        parts.append("=== SAMPLE.csv ===\n" + open(os.path.join(rd, "SAMPLE.csv"), encoding="utf-8").read())
    parts.append("Your reply is saved as the report as it stands, so reply with the report itself.")
    text = call([{"type": "text", "text": "\n\n".join(parts)}], 16000, model=model)
    if not re.search(r"AGREEMENT:\s*\d+\s+of\s+\d+|VERDICT:\s*(PASS|PARTLY|FAIL)\b", text):
        raise RuntimeError("no AGREEMENT or VERDICT line in the review")
    open(out, "w", encoding="utf-8").write(text.strip() + "\n\n(Reviewed by %s through the Claude API.)\n" % (model or MODEL))


CRIT = re.compile(r"^critique: (?P<id>\S+) brief (?P<brief>\S+) frames (?P<frames>\S+) refs (?P<refs>\S+) write (?P<out>\S+)\s*$")
SHADOW = re.compile(r"^shadow: (?P<id>\S+) model (?P<model>\S+) brief (?P<brief>\S+) dir (?P<dir>\S+) write (?P<out>\S+)\s*$")
REVIEW = re.compile(r"^review: (?P<id>\S+) brief (?P<brief>\S+) dir (?P<dir>\S+) write (?P<out>\S+)\s*$")
JUDGE = re.compile(r"^judge: (?P<id>\S+) judge (?P<k>\d+) brief (?P<brief>\S+) frames (?P<frames>\S+) view sets in the order (?P<order>[A-H](?:, [A-H])*) write (?P<out>\S+)\s*$")


def run(line):
    m = CRIT.match(line.strip())
    if m:
        do_critique(m)
        return "critique written: " + m.group("out")
    m = JUDGE.match(line.strip())
    if m:
        do_judge(m)
        return "judge report written: " + m.group("out")
    m = SHADOW.match(line.strip())
    if m:  # the same check by another model, beside the real one; it never decides anything (his ask, 14 Dec 16:47)
        if m.group("model") not in PRICES:
            raise RuntimeError("unknown model " + m.group("model"))
        do_review(m, m.group("model"))
        return "shadow review written: " + m.group("out")
    m = REVIEW.match(line.strip())
    if m:
        do_review(m)
        return "review written: " + m.group("out")
    raise RuntimeError("not a critique, judge or review line")


def selftest():
    bad = 0
    l1 = "critique: J05 brief /x/CRITIQUE-BRIEF.md frames /home/claude/jobs/J05/lane/frames refs /home/claude/crit-J05 write /home/claude/jobs/J05/lane/CRITIQUE.md"
    l2 = "judge: J56 judge 2 brief /home/claude/judge-J56/BRIEF.md frames /home/claude/judge-J56/FRAMES view sets in the order D, C, B, A write /home/claude/jobs/J56/lane/judge-2.md"
    for name, ok in (("a critique line parses", bool(CRIT.match(l1))), ("a judge line parses, four labels", bool(JUDGE.match(l2)) and JUDGE.match(l2).group("order") == "D, C, B, A"),
                     ("a review line parses", bool(REVIEW.match("review: R09 brief /home/claude/review-R09/BRIEF.md dir /home/claude/review-R09 write /home/claude/jobs/R09/lane/REVIEW.md"))),
                     ("a stray line does not parse", not CRIT.match("job: J01 x") and not JUDGE.match("job: J01 x"))):
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name)
    t = "# x\n### C4 a\nno\n### C5 The grade\nyes\nmore\n### C6 b\nno\n"
    ok = section(t, r"^### C5 ", 3) == "### C5 The grade\nyes\nmore"
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "a block is cut from its heading to the next")
    saved = os.environ.pop("LEDGER_CLAUDE_KEY", None)
    try:
        call([{"type": "text", "text": "hi"}])
        ok = False
    except RuntimeError as e:
        ok = "not set" in str(e)
    if saved is not None:
        os.environ["LEDGER_CLAUDE_KEY"] = saved
    bad += not ok
    print(("ok   " if ok else "FAIL ") + "with no key it refuses before any request")
    print("%d fault%s" % (bad, "" if bad == 1 else "s"))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if not a or a[0] not in ("check", "run", "selftest"):
        print(__doc__)
        return 2
    if a[0] == "selftest":
        return selftest()
    try:
        if a[0] == "check":
            if not key():
                print("no: LEDGER_CLAUDE_KEY is not set")
                return 1
            text = call([{"type": "text", "text": "Reply with the single word ok."}], 5)
            print("ok" if "ok" in text.lower() else "no: unexpected reply")
            return 0 if "ok" in text.lower() else 1
        line = a[a.index("--line") + 1]
        print(run(line))
        return 0
    except (RuntimeError, OSError, ValueError, IndexError) as e:
        print("no: %s" % str(e)[:300])
        return 1


if __name__ == "__main__":
    sys.exit(main())
