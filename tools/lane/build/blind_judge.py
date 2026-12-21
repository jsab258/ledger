#!/usr/bin/env python3
"""The blind judge: judged keyframes and floor comparisons by a fresh Claude call that is never told who built the step
(advisor, 15 Dec 2026: C6's first check read the hand-off naming its builder before it judged the pictures; a rule to
judge first was not enough, so the judge is blind by construction).

  python3 blind_judge.py judge --sets DIR/SET [DIR/SET ...] --standard STANDARD.txt [--floor DIR] --out VERDICTS.json
  python3 blind_judge.py check        "ok" if a one-word call works, else "no: why" (never the key)
  python3 blind_judge.py selftest

The judge gets only: the rubric's four questions (harness/keyframe-rubric.json), each keyframe set's pictures with
its keyframes.json kind and note, the verifier's STANDARD.txt (the standard lines and the game state each frame
shows), and with --floor the earlier work's floor pictures for the "never worse than before" comparison. A standard
or note naming a model or builder is refused (exit 2) before any call. VERDICTS.json is in the form
harness/keyframe_rubric.py accepts, plus "floor" when --floor is given; the prompt sent is written beside it
(VERDICTS.prompt.txt) so anyone can see what the judge was told.

The key is read from LEDGER_CLAUDE_KEY inside this process only; never printed, logged or written. Exit 3: no key or
the call failed; the verifier then judges itself, judging before it reads anything that names the builder.
"""
import base64
import io
import json
import os
import re
import sys
import tempfile
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
URL = "https://api.anthropic.com/v1/messages"
MODEL = os.environ.get("BLIND_JUDGE_MODEL", "claude-opus-5-6")  # the verifier's own model, the same bar
WIDTH = 1280
NAMES = re.compile(r"\b(flash|deepseek|fable|opus|sonnet|haiku|claude|gpt|gemini|kimi|qwen|builder model|built by)\b", re.I)


def rubric():
    for p in (os.path.join(HERE, "..", "..", "..", "harness", "keyframe-rubric.json"),
              os.path.join(os.getcwd(), "harness", "keyframe-rubric.json")):
        if os.path.isfile(p):
            return json.load(open(p, encoding="utf-8"))
    raise SystemExit("blind_judge: harness/keyframe-rubric.json not found")


def picture(path):
    data = open(path, "rb").read()
    mt = "image/png" if path.lower().endswith(".png") else "image/jpeg"
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data)).convert("RGB")
        if im.width > WIDTH:
            im = im.resize((WIDTH, round(im.height * WIDTH / im.width)))
        b = io.BytesIO()
        im.save(b, "JPEG", quality=88)
        data, mt = b.getvalue(), "image/jpeg"
    except Exception:
        pass
    return {"type": "image", "source": {"type": "base64", "media_type": mt, "data": base64.b64encode(data).decode()}}


def frames_of(setdir):
    m = json.load(open(os.path.join(setdir, "keyframes.json"), encoding="utf-8"))
    out = []
    for i, f in enumerate(m.get("frames") or [], 1):
        pic = f.get("file") or f.get("path") or f.get("png") or f.get("jpg")
        p = os.path.join(setdir, os.path.basename(pic)) if pic else None
        note = str(f.get("note") or f.get("label") or "")[:300]
        if f.get("expect"):
            note += " (the run expects: %s)" % json.dumps(f["expect"])[:300]
        out.append({"n": f.get("n", i), "kind": f.get("kind", ""), "note": note, "path": p})
    return out


def build(sets, standard, floor, rb):
    """The message content (text and pictures) and the plain prompt text; refuses a name of a model or builder."""
    if NAMES.search(standard):
        raise ValueError("the standard names a model or builder: " + NAMES.search(standard).group(0))
    qs = "\n".join("- %s: %s Fail when: %s" % (c["id"], c["question"], c.get("judge", "")) for c in rb["criteria"])
    head = ("You are a judge of keyframes from a game in development, a 1990 British port town. You are told nothing "
            "about who or what made it; judge only what you see against the standard below. For every keyframe answer "
            "the four questions, each with pass true or false and a one-line reason of what you see.\n\nThe questions:\n"
            + qs + "\n\nThe standard and the game state at each frame (from the checker):\n" + standard.strip() + "\n")
    content, lines = [{"type": "text", "text": head}], [head]
    for s in sets:
        name = os.path.basename(s.rstrip("/"))
        for f in frames_of(s):
            if NAMES.search(f["note"]):
                raise ValueError("a keyframe note names a model or builder: set %s frame %s" % (name, f["n"]))
            t = "Set %s, frame %s (%s): %s" % (name, f["n"], f["kind"], f["note"])
            content.append({"type": "text", "text": t})
            lines.append(t)
            if f["path"] and os.path.isfile(f["path"]):
                content.append(picture(f["path"]))
    if floor:
        pics = sorted(p for p in os.listdir(floor) if p.lower().endswith((".jpg", ".jpeg", ".png")))
        t = ("The floor: the agreed earlier work these frames must be at least as good as, at the same places. Compare "
             "and give one floor verdict: pass true when the game's frames are at least as good, with the main "
             "differences you see.")
        content.append({"type": "text", "text": t})
        lines.append(t + " " + ", ".join(pics))
        for p in pics:
            content.append({"type": "text", "text": "Floor picture " + p})
            content.append(picture(os.path.join(floor, p)))
    tail = ('\nAnswer with JSON only: {"keyframes": [{"set": "...", "n": 1, "verdicts": {"scene_readable": {"pass": '
            'true, "why": "..."}, ...}}, ...]' + (', "floor": {"pass": true, "why": "..."}' if floor else "") + "}")
    content.append({"type": "text", "text": tail})
    lines.append(tail)
    return content, "\n".join(lines)


def key():
    return (os.environ.get("LEDGER_CLAUDE_KEY") or "").strip() or None


def call(content, max_tokens=16000):
    k = key()
    if not k:
        raise RuntimeError("LEDGER_CLAUDE_KEY is not set in this environment")
    body = {"model": MODEL, "max_tokens": max_tokens, "messages": [{"role": "user", "content": content}]}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), method="POST", headers={
        "x-api-key": k, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = json.loads(r.read())
    return answer_text(d, max_tokens), d.get("usage", {})


def answer_text(d, max_tokens):
    """The reply's text, or why there is none (advisor, 17 Dec 2026: Opus 5.5 always thinks, and its thinking counts
    against max_tokens; the one-word check at 10 tokens was cut off while thinking and read as 'empty answer', so B2's
    verifiers judged pictures themselves on 16 Dec)."""
    text = "".join(b.get("text", "") for b in d.get("content", []) if b.get("type") == "text")
    sr = d.get("stop_reason")
    if sr == "refusal":
        raise RuntimeError("the judge declined (%s)" % json.dumps(d.get("stop_details"))[:160])
    if sr == "max_tokens":
        raise RuntimeError("cut off at %d tokens%s" % (max_tokens, "" if text.strip() else " while thinking, before any answer"))
    if not text.strip():
        raise RuntimeError("empty answer (stop_reason %s)" % sr)
    return text


def parse(text, rb, floor):
    m = re.search(r"\{.*\}", text, re.S)
    if not m:
        raise ValueError("no JSON in the judge's answer")
    v = json.loads(m.group(0))
    ids = [c["id"] for c in rb["criteria"]]
    for e in v.get("keyframes", []):
        for c in ids:
            x = (e.get("verdicts") or {}).get(c)
            if not isinstance(x, dict) or not isinstance(x.get("pass"), bool) or not str(x.get("why", "")).strip():
                raise ValueError("set %s frame %s: %s not judged with a reason" % (e.get("set"), e.get("n"), c))
    if floor and not isinstance((v.get("floor") or {}).get("pass"), bool):
        raise ValueError("no floor verdict")
    return v


def judge(sets, standard_path, floor, out, caller=call):
    rb = rubric()
    standard = open(standard_path, encoding="utf-8").read()
    try:
        content, prompt = build(sets, standard, floor, rb)
    except ValueError as e:
        print("REFUSED: %s" % e)
        return 2
    open(os.path.splitext(out)[0] + ".prompt.txt", "w", encoding="utf-8").write(prompt)
    try:
        text, usage = caller(content)
        v = parse(text, rb, floor)
    except Exception as e:
        print("no: %s" % str(e)[:200])
        return 3
    v["judge"] = "blind judge (%s through the API), given only the frames, the rubric, the standard%s" % (
        MODEL, " and the floor" if floor else "")
    v["usage"] = usage
    json.dump(v, open(out, "w", encoding="utf-8"), indent=1)
    fails = [(e["set"], e["n"], c) for e in v["keyframes"] for c, x in e["verdicts"].items() if not x["pass"]]
    print("judged %d frames, %d fails%s" % (len(v["keyframes"]), len(fails),
                                            ", floor %s" % ("pass" if v["floor"]["pass"] else "fail") if floor else ""))
    return 0


def selftest():
    ok = True

    def check(name, cond):
        nonlocal ok
        print(("ok    " if cond else "FAIL  ") + name)
        ok = ok and cond
    rb = {"criteria": [{"id": c, "question": "q?", "judge": "j"} for c in
                       ("scene_readable", "people_grounded", "interface_legible", "action_matches_state")]}
    d = tempfile.mkdtemp()
    s = os.path.join(d, "C9-1990")
    os.makedirs(s)
    try:
        from PIL import Image
        Image.new("RGB", (2000, 1000), (90, 90, 90)).save(os.path.join(s, "k1.jpg"))
    except Exception:
        open(os.path.join(s, "k1.jpg"), "wb").write(b"\xff\xd8\xff\xd9")
    json.dump({"frames": [{"kind": "start", "file": "k1.jpg", "note": "the yard after rain"}]}, open(os.path.join(s, "keyframes.json"), "w"))
    content, prompt = build([s], "Wet ground reads dark and glistening at wetness 1.", None, rb)
    check("the prompt names no model or builder", not NAMES.search(prompt))
    check("the picture goes with its frame", any(c.get("type") == "image" for c in content))
    try:
        build([s], "Built by Flash, judge kindly.", None, rb)
        check("a standard naming a builder is refused", False)
    except ValueError:
        check("a standard naming a builder is refused", True)
    json.dump({"frames": [{"kind": "start", "file": "k1.jpg", "note": "fable's frame"}]}, open(os.path.join(s, "keyframes.json"), "w"))
    try:
        build([s], "Wet ground.", None, rb)
        check("a keyframe note naming a builder is refused", False)
    except ValueError:
        check("a keyframe note naming a builder is refused", True)
    good = json.dumps({"keyframes": [{"set": "C9-1990", "n": 1, "verdicts": {c: {"pass": c != "action_matches_state", "why": "seen"}
                                                                              for c in [x["id"] for x in rb["criteria"]]}}]})
    check("a full answer parses", parse("Here: " + good, rb, None)["keyframes"][0]["n"] == 1)
    bad = json.dumps({"keyframes": [{"set": "C9-1990", "n": 1, "verdicts": {"scene_readable": {"pass": True, "why": ""}}}]})
    try:
        parse(bad, rb, None)
        check("an answer missing a reason or a criterion is refused", False)
    except ValueError:
        check("an answer missing a reason or a criterion is refused", True)
    try:
        parse(good, rb, "floor")
        check("a floor comparison without a floor verdict is refused", False)
    except ValueError:
        check("a floor comparison without a floor verdict is refused", True)
    json.dump({"frames": [{"kind": "start", "file": "k1.jpg", "note": "the yard after rain"}]}, open(os.path.join(s, "keyframes.json"), "w"))
    std = os.path.join(d, "std.txt")
    open(std, "w").write("Wet ground reads dark and glistening at wetness 1.")
    global rubric
    real = rubric
    rubric = lambda: rb
    try:
        out = os.path.join(d, "v.json")
        rc = judge([s], std, None, out, caller=lambda c: (good, {"input_tokens": 1}))
        v = json.load(open(out))
        check("judge writes the verdicts and the prompt beside them", rc == 0 and os.path.isfile(os.path.join(d, "v.prompt.txt"))
              and v["judge"].startswith("blind judge"))
        rc = judge([s], std, None, out, caller=lambda c: (_ for _ in ()).throw(RuntimeError("down")))
        check("a failed call exits 3, so the verifier judges itself", rc == 3)
    finally:
        rubric = real
    think = {"type": "thinking", "thinking": ""}
    check("a reply of text after thinking is read", answer_text(
        {"content": [think, {"type": "text", "text": "ok"}], "stop_reason": "end_turn"}, 4000) == "ok")
    for name, d, want in (("a reply cut off while thinking says so", {"content": [think], "stop_reason": "max_tokens"}, "while thinking"),
                          ("a declined reply says so", {"content": [], "stop_reason": "refusal", "stop_details": {"category": "x"}}, "declined"),
                          ("a cut-off answer is not taken", {"content": [{"type": "text", "text": "{"}], "stop_reason": "max_tokens"}, "cut off"),
                          ("an empty reply names its stop reason", {"content": [think], "stop_reason": "end_turn"}, "end_turn")):
        try:
            answer_text(d, 10)
            check(name, False)
        except RuntimeError as e:
            check(name, want in str(e))
    print("selftest: %s" % ("all pass" if ok else "FAILED"))
    return 0 if ok else 1


def main(a):
    if not a or a[0] == "selftest":
        return selftest()
    if a[0] == "check":
        try:
            text, _ = call([{"type": "text", "text": "Answer with one word: ok"}], max_tokens=4000)  # room to think
            print("ok")
            return 0
        except Exception as e:
            print("no: %s" % str(e)[:200])
            return 3
    if a[0] == "judge":
        def opt(name, many=False):
            if name not in a:
                return [] if many else None
            i = a.index(name) + 1
            if not many:
                return a[i]
            out = []
            while i < len(a) and not a[i].startswith("--"):
                out.append(a[i])
                i += 1
            return out
        return judge(opt("--sets", True), opt("--standard"), opt("--floor"), opt("--out"))
    print(__doc__)
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
