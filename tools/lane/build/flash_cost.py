#!/usr/bin/env python3
"""A Flash builder slice's tokens and dollars (ACCT2-NIGHT-5 job M; build.md step 9).

  python3 tools/lane/build/flash_cost.py OUT.json --start ISO --end ISO [--state STATE.json --run RUN --step STEP --write]
  python3 tools/lane/build/flash_cost.py --selftest

OUT.json is the slice's claude -p --output-format json output. The tokens are taken from its "modelUsage" (every
model the command used, the small fast model included, all deepseek-flash here), summed, else from its "usage":
fresh input (input tokens), cache reads, cache writes and output. The dollar figure Claude Code prints
(total_cost_usd, costUSD) is never used: it is at Anthropic's prices.

DeepSeek's prices for deepseek-flash (DeepSeek-V4.1-Flash-1017), read 8 Dec 2026 at
https://api-docs.deepseek.com/quick_start/pricing/: per million tokens, input on a cache hit US$0.006, on a cache
miss US$0.30, output US$1.20, at peak; off-peak half of each. Peak is 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday
to Friday; every other hour is off-peak, and so are Chinese public holidays in full (STATE.json's flash block may
list them as "cn_holidays", UTC dates; none is listed by default). DeepSeek bills input only as hit or miss, so cache
writes are priced as misses. A slice whose start and end fall in different windows is priced at peak, the safe side,
and its window is "mixed".

Prints one JSON object: builder_tokens {fresh_input, cache_read, cache_write, output}, builder_ms, num_turns,
is_error, models (as the output names them), window, rates, dollars. With --write it also adds the slice to
STATE.json's flash block (slices, week_from, week_dollars: the sum since the Monday 13:00 reset) and writes the file.
When OUT.json holds no token counts, or cannot be read as JSON (empty or cut short, as after a timeout), it prints an error and exits 3; with --write it then still adds the slice, with
builder_tokens "not reported" and US$1.00 (heartbeat.py's estimate before a slice is recorded), the safe side.
"""
import datetime as dt, json, os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from heartbeat import t, last_reset  # noqa: E402

PEAK = {"hit": 0.006, "miss": 0.30, "output": 1.20}  # US$ a million tokens, deepseek-flash, read 8 Dec 2026
PEAK_HOURS_UTC = ((1, 4), (6, 10))
NO_TOKENS_DOLLARS = 1.0  # heartbeat.FLASH_SLICE_DEFAULT


def tokens(out):
    """{fresh_input, cache_read, cache_write, output} from claude -p's JSON output, or None."""
    mu = out.get("modelUsage")
    if isinstance(mu, dict) and mu:
        tot = {"fresh_input": 0, "cache_read": 0, "cache_write": 0, "output": 0}
        for m in mu.values():
            tot["fresh_input"] += int(m.get("inputTokens") or 0)
            tot["cache_read"] += int(m.get("cacheReadInputTokens") or 0)
            tot["cache_write"] += int(m.get("cacheCreationInputTokens") or 0)
            tot["output"] += int(m.get("outputTokens") or 0)
        return tot
    u = out.get("usage")
    if isinstance(u, dict) and any(k in u for k in ("input_tokens", "output_tokens")):
        return {"fresh_input": int(u.get("input_tokens") or 0), "cache_read": int(u.get("cache_read_input_tokens") or 0),
                "cache_write": int(u.get("cache_creation_input_tokens") or 0), "output": int(u.get("output_tokens") or 0)}
    return None


def window_at(when, holidays=()):
    u = when.astimezone(dt.timezone.utc)
    if u.weekday() >= 5 or u.date().isoformat() in set(holidays):
        return "off-peak"
    return "peak" if any(a <= u.hour < b for a, b in PEAK_HOURS_UTC) else "off-peak"


def window(start, end, holidays=()):
    a, b = window_at(start, holidays), window_at(end, holidays)
    return a if a == b else "mixed"


def price(tk, win):
    k = 0.5 if win == "off-peak" else 1.0
    rates = {x: round(v * k, 6) for x, v in PEAK.items()}
    dollars = ((tk["fresh_input"] + tk["cache_write"]) * rates["miss"] + tk["cache_read"] * rates["hit"] + tk["output"] * rates["output"]) / 1e6
    return rates, round(dollars, 4)


def slice_record(out, start, end, holidays=()):
    tk = tokens(out)
    if tk is None:
        return None
    win = window(start, end, holidays)
    rates, dollars = price(tk, win)
    return {"builder_tokens": tk, "builder_ms": out.get("duration_ms", "not reported"), "num_turns": out.get("num_turns"),
            "is_error": out.get("is_error"), "models": sorted((out.get("modelUsage") or {}).keys()) or "not reported",
            "window": win, "rates": dict(rates, unit="US$ a million tokens, deepseek-flash"), "dollars": dollars}


def write_state(state, rec, run, step, start):
    fb = state.setdefault("flash", {})
    fb.setdefault("slices", []).append({"run": run, "step": step, "at": start.isoformat(), "window": rec["window"],
                                        "tokens": rec["builder_tokens"], "dollars": rec["dollars"]})
    reset = last_reset(start)
    fb["week_from"] = reset.isoformat()
    fb["week_dollars"] = round(sum(float(x.get("dollars") or 0) for x in fb["slices"] if x.get("at") and t(x["at"]) >= reset), 4)
    return state


def selftest():
    out = []
    def chk(name, ok, info=""):
        out.append((name, bool(ok), info))
    mu = {"modelUsage": {"deepseek-flash": {"inputTokens": 1000000, "cacheReadInputTokens": 10000000, "cacheCreationInputTokens": 0, "outputTokens": 100000, "costUSD": 99.0}},
          "usage": {"input_tokens": 5, "output_tokens": 5}, "total_cost_usd": 99.0, "duration_ms": 1200000, "num_turns": 80, "is_error": False}
    wed_peak = (t("2026-12-09T07:30:00+01:00"), t("2026-12-09T08:40:00+01:00"))   # 06:30 to 07:40 UTC, a Wednesday
    wed_off = (t("2026-12-09T12:00:00+01:00"), t("2026-12-09T13:10:00+01:00"))
    r = slice_record(mu, *wed_peak)
    chk("tokens from modelUsage, not usage", r["builder_tokens"] == {"fresh_input": 1000000, "cache_read": 10000000, "cache_write": 0, "output": 100000}, str(r))
    chk("peak: 1M miss 0.30 + 10M hit 0.06 + 0.1M out 0.12 = US$0.48, never Claude Code's 99", r["window"] == "peak" and r["dollars"] == 0.48, str(r))
    r = slice_record(mu, *wed_off)
    chk("off-peak is half: US$0.24", r["window"] == "off-peak" and r["dollars"] == 0.24, str(r))
    chk("a slice across 10:00 UTC is mixed and priced at peak",
        slice_record(mu, t("2026-12-09T10:30:00+01:00"), t("2026-12-09T11:30:00+01:00"))["window"] == "mixed"
        and slice_record(mu, t("2026-12-09T10:30:00+01:00"), t("2026-12-09T11:30:00+01:00"))["dollars"] == 0.48)
    chk("the windows' edges: 01:00 UTC peak, 04:00 off-peak, 05:59 off-peak, 06:00 peak, 10:00 off-peak",
        [window_at(t("2026-12-09T%s:00+00:00" % h)) for h in ("01:00", "04:00", "05:59", "06:00", "10:00")] == ["peak", "off-peak", "off-peak", "peak", "off-peak"])
    chk("Saturday 07:00 UTC is off-peak", window_at(t("2026-12-12T07:00:00+00:00")) == "off-peak")
    chk("a listed Chinese holiday is off-peak", window_at(t("2027-01-01T07:00:00+00:00"), ["2027-01-01"]) == "off-peak"
        and window_at(t("2027-01-01T07:00:00+00:00")) == "peak")
    cw = {"usage": {"input_tokens": 0, "cache_creation_input_tokens": 1000000, "cache_read_input_tokens": 0, "output_tokens": 0}}
    chk("cache writes are priced as misses (usage only): US$0.30", slice_record(cw, *wed_peak)["dollars"] == 0.30 and tokens(cw)["cache_write"] == 1000000)
    chk("planted: an output with no token counts gives no record", slice_record({"result": "done", "total_cost_usd": 3.0}, *wed_peak) is None)
    st = {"flash": {"slices": [{"run": "old", "step": "A4a", "at": "2026-12-05T10:00:00+01:00", "dollars": 5.0}]}}
    write_state(st, slice_record(mu, *wed_peak), "hb-1", "A4a", wed_peak[0])
    write_state(st, slice_record(mu, *wed_off), "hb-2", "A4a", wed_off[0])
    fb = st["flash"]
    chk("--write adds the slices and sums this week only (0.48 + 0.24; last week's 5.00 left out)",
        len(fb["slices"]) == 3 and fb["week_dollars"] == 0.72 and fb["week_from"].startswith("2026-12-07T13:00"), json.dumps(fb)[:300])
    import heartbeat, tempfile, subprocess
    chk("the no-tokens figure is heartbeat's estimate", NO_TOKENS_DOLLARS == heartbeat.FLASH_SLICE_DEFAULT)
    d = tempfile.mkdtemp()
    json.dump({"result": "x"}, open(os.path.join(d, "o.json"), "w"))
    json.dump({"flash": {"slices": []}}, open(os.path.join(d, "s.json"), "w"))
    r = subprocess.run([sys.executable, os.path.abspath(__file__), os.path.join(d, "o.json"), "--start", "2026-12-09T07:30:00+01:00", "--end", "2026-12-09T08:40:00+01:00",
                        "--state", os.path.join(d, "s.json"), "--run", "hb-x", "--step", "A4a", "--write"], capture_output=True, text=True)
    s2 = json.load(open(os.path.join(d, "s.json")))
    chk("planted: no token counts with --write exits 3 and records US$1.00, tokens not reported",
        r.returncode == 3 and s2["flash"]["week_dollars"] == 1.0 and s2["flash"]["slices"][0]["tokens"] == "not reported", r.stdout + r.stderr)
    for label, body in (("an empty output (a timed-out slice)", ""), ("a cut-short output", '{"type": "result", "is_err')):
        open(os.path.join(d, "o.json"), "w").write(body)
        json.dump({"flash": {"slices": []}}, open(os.path.join(d, "s.json"), "w"))
        r = subprocess.run([sys.executable, os.path.abspath(__file__), os.path.join(d, "o.json"), "--start", "2026-12-09T07:30:00+01:00", "--end", "2026-12-09T08:40:00+01:00",
                            "--state", os.path.join(d, "s.json"), "--run", "hb-y", "--step", "A4a", "--write"], capture_output=True, text=True)
        s3 = json.load(open(os.path.join(d, "s.json")))
        chk("planted: %s with --write exits 3 and records US$1.00" % label, r.returncode == 3 and s3["flash"]["week_dollars"] == 1.0, r.stdout + r.stderr)
    sp, one, n = heartbeat.flash_spend(st, t("2026-12-09T14:00:00+01:00"))
    chk("heartbeat reads the same week's spend from the slices (0.72, the dearest slice 0.48, 2 slices)", abs(sp - 0.72) < 1e-9 and one == 0.48 and n == 2, str((sp, one, n)))
    bad = 0
    for name, ok, info in out:
        bad += not ok
        print(("ok   " if ok else "FAIL ") + name + ("" if ok else " (" + info + ")"))
    print("%d of %d hold" % (len(out) - bad, len(out)))
    return 1 if bad else 0


def main():
    a = sys.argv[1:]
    if "--selftest" in a:
        return selftest()
    arg = lambda k: a[a.index(k) + 1] if k in a else None
    if not a or a[0].startswith("--") or not arg("--start") or not arg("--end"):
        print(__doc__)
        return 2
    try:
        out = json.load(open(a[0], encoding="utf-8"))
        if not isinstance(out, dict):
            raise ValueError("not a JSON object")
    except (OSError, ValueError) as e:  # empty or cut short (a timed-out or killed slice): no token counts, the safe side
        print("unreadable output %s: %s" % (a[0], e))
        out = {}
    start, end = t(arg("--start")), t(arg("--end"))
    state = json.load(open(arg("--state"), encoding="utf-8")) if arg("--state") else {}
    rec = slice_record(out, start, end, (state.get("flash") or {}).get("cn_holidays") or ())
    code = 0
    if rec is None:
        code = 3
        rec = {"builder_tokens": "not reported", "builder_ms": out.get("duration_ms", "not reported"), "window": window(start, end),
               "dollars": NO_TOKENS_DOLLARS, "error": "no token counts in %s: US$%.2f recorded, the safe side" % (a[0], NO_TOKENS_DOLLARS)}
    print(json.dumps(rec))
    if "--write" in a:
        if not (arg("--state") and arg("--run") and arg("--step")):
            print("refused: --write needs --state, --run and --step")
            return 2
        write_state(state, rec, arg("--run"), arg("--step"), start)
        with open(arg("--state"), "w", encoding="utf-8") as fh:
            fh.write(json.dumps(state, indent=1, ensure_ascii=False) + "\n")
    return code


if __name__ == "__main__":
    sys.exit(main())
