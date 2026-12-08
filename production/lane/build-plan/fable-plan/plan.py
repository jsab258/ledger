#!/usr/bin/env python3
"""FABLE-PLAN-1 arithmetic: scores, weeks and the Fable assignment at three Fable rates.
Reads the 60 steps from STATE.json (stage-1-build), writes plan.json and prints the tables."""
import json, sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
state = json.load(open(sys.argv[1]))
steps = state["steps"]

# Fable need: N new mechanism, J judgement no oracle fully tests, A later work builds on it, R redo cost. Each 0-3.
S = {
 "A1": (3,0,3,3, "the fixed step, clock and timing every later step stands on; all checks are numbers"),
 "A2": (1,0,1,1, "clearing dead rules in code that exists; a script counts the result"),
 "A3": (1,0,3,2, "loading and checking data files to schemas; many readers, but a checker tests it whole"),
 "A4a": (3,2,3,2, "the first 3D street from the map; every later street step and look builds on it"),
 "A4": (3,3,3,2, "walking, camera and input: the feel every minute of play rests on"),
 "A5": (3,2,3,2, "the first talk: the path every later conversation extends"),
 "A6": (3,0,3,3, "the save and its converters; a weak format costs a migration at every later record"),
 "C5": (3,3,2,2, "the grade and the light: judged by eye, and every later view is judged on it"),
 "C6": (2,3,1,1, "wet rows on C5's materials: mostly look, little that builds on it"),
 "C7": (2,3,1,1, "night on C5's light: mostly look, little that builds on it"),
 "B1": (2,1,2,1, "the labs frame (menu, reset, notes) that every lab reuses; checks are plain"),
 "B2": (3,2,3,2, "the first car on a fixed physics step: driving, fares and chases all rest on it"),
 "B3": (2,3,2,2, "driving feel tuned in six drills on B2's car"),
 "B4": (3,3,3,3, "the fight core: feel, timing and weight, reused by the ring, the town's fights and the guns"),
 "B5": (2,3,2,2, "the ring's bots and tempers on B4's core; feel judged, shares tested (scout note done)"),
 "B6": (3,1,3,3, "the sight and sound map: stealth, witnesses, memory and recognition all read it"),
 "B7": (2,2,1,1, "glance and foot tail on B6's map; a small new behaviour"),
 "B8": (3,2,2,2, "the player's gun: new aiming and shot rules, feel judged; the range's next steps build on it"),
 "B8b": (2,2,2,1, "armed men and cover on B8's rules"),
 "B8c": (2,3,1,1, "crews and flanks: group behaviour judged by eye; the range only in stage 1"),
 "B9": (0,1,0,0, "publishing a page of built labs"),
 "C1": (3,3,3,2, "the crowd and schedules: people's behaviour and look, every world line rests on it (crowd scout before it)"),
 "C1b": (2,3,1,1, "bodies, faces and clothes from the existing pack: look judged, little builds on it"),
 "C2": (1,2,0,0, "a walk-round on the routine and talk paths already built"),
 "C2b": (2,2,1,1, "the Hook's sound loops and walls; heard, judged partly by ear"),
 "C2c": (2,1,1,1, "the radio station's hours and filter; plain checks"),
 "C3": (3,2,3,3, "the act menu and the deed record: every talk and every memory reads deeds"),
 "C4": (3,2,3,2, "the Ledger and its trace from deeds; the trace is an invariant from here"),
 "C7b": (2,2,2,1, "traffic and the rest of the map; fares, chases and the day shift drive on it"),
 "C8": (3,1,3,3, "money as a thing and recorded flows: every later money step and the invariant rest on it"),
 "C8b": (1,1,0,0, "the radio set and phone on proven sound paths"),
 "C9": (1,1,0,0, "clocks and dusk on the proven clock"),
 "C10": (3,2,2,2, "jobs, asks, decisions and the wait key: a new kind of system"),
 "C11": (3,1,3,3, "things with owners: searching, theft and the coat slot all rest on it"),
 "C12": (1,0,2,1, "one owner per fact: a tidy-up of existing code; checks are plain"),
 "C13": (3,3,2,2, "the constable: a person's judgement of what he saw, staged by routine, not by Frank"),
 "C14": (2,2,1,1, "chase and search on the street graph and C13's constable"),
 "C15": (2,3,2,2, "fail forward: what each failure opens is story staging no oracle fully tests"),
 "C16": (1,2,0,1, "S05 on systems already built; gate 2 follows"),
 "C17": (3,1,3,3, "the ledger of obligations: debts and the economy every later deal reads"),
 "C18": (2,3,2,2, "ties decide who gathers and steps in: people's behaviour, read again later"),
 "C19": (3,3,3,3, "memory, news and the town's reading of Frank: the heart of the game, all later stories rest on it"),
 "C20": (2,2,1,1, "the count and the wash on C8's money flows"),
 "C21": (1,1,0,0, "more acts on the proven suggested-line path"),
 "C22": (1,1,0,0, "more acts by pad and typed on proven paths"),
 "C23": (1,2,0,0, "S07 on fares and systems already built"),
 "C24": (2,3,1,1, "three routes and watchers' reading: staging judged"),
 "C25": (2,3,2,2, "bystanders gather and step in: people's behaviour, the first fight in the town"),
 "C26": (2,3,2,2, "recognition by relationship: behaviour, and later witness logic builds on it"),
 "C27": (2,1,1,1, "searching a downed man on C11's owned things"),
 "C28": (1,2,0,1, "the town by hour and weather on C1's crowd"),
 "C29": (2,2,1,1, "happenings by repeat rules"),
 "C30": (1,2,0,0, "one side story on systems already built"),
 "C31": (1,1,0,0, "the minding job by its data"),
 "C32": (2,2,1,1, "a weapon drawn at a counter answered by the rules"),
 "C33": (1,2,0,0, "quiet routes on proven stealth and locks"),
 "C34": (2,2,1,1, "the counter lift and the coat slot on owned things"),
 "D1": (1,1,0,0, "guards run over every story"),
 "D2": (1,1,0,0, "first-hour bars measured on the stepped clock"),
 "D3": (1,1,0,0, "the chain replay and the hand-off"),
}
assert set(S) == {s["id"] for s in steps}, set(S) ^ {s["id"] for s in steps}

LINE, RESERVE, SCOUT_H = 95.0, 15.0, 1.0       # Fable line; rescue reserve in Fable points; a scout ~1 Fable hour
USED_W1 = 34.0                                  # Fable meter at 08:31 on 8 Dec
A1_LEFT_H = 1.0                                 # A1's two slices left
WEEKS = ["W1 to 14 Dec", "W2 14-21 Dec", "W3 21-28 Dec", "W4 28 Dec-4 Jan", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12", "W13", "W14", "W15", "W16", "W17", "W18", "W19", "W20"]

def kind(s):
    m = s["mark"]
    if "trial" in m: return "trial"
    if m.startswith("volume"): return "volume"
    return "first"

def weeks_for(hours_w1, hours_wk, factor):
    """the week each step falls in: the week holding the midpoint of its planned hours (top of range x factor),
    weeks of hours_w1 (the rest of this week) then hours_wk builder hours each."""
    bounds = [hours_w1 + hours_wk * k for k in range(40)]
    out, cum, ends = {}, 0.0, {}
    for s in steps:
        h = A1_LEFT_H if s["id"] == "A1" else s["planned_hours"][1] * factor
        mid = cum + h / 2
        out[s["id"]] = next(k for k, b in enumerate(bounds) if mid <= b)
        cum += h
        ends[s["id"]] = cum
    return out, ends

def assign(week_of, f, factor):
    res, weekly = {}, {}
    for w in sorted(set(week_of.values())):
        ids = [s for s in steps if week_of[s["id"]] == w]
        used = USED_W1 if w == 0 else 0.0
        scout = SCOUT_H * f if any(s["id"] == "C1" for s in ids) else 0.0
        budget_pts = LINE - RESERVE - used - scout
        budget_h = max(budget_pts, 0) / f
        cand = [s for s in ids if kind(s) == "first"]
        cand.sort(key=lambda s: (-sum(S[s["id"]][:4]), steps.index(s)))
        spent = A1_LEFT_H if any(s["id"] == "A1" for s in cand) else 0.0
        for s in cand:
            h = A1_LEFT_H if s["id"] == "A1" else s["planned_hours"][1] * factor
            if s["id"] == "A1":
                res[s["id"]] = "Fable"; continue
            if spent + h <= budget_h + 1e-9:
                res[s["id"]] = "Fable"; spent += h
            else:
                res[s["id"]] = "Opus, Fable rescue"
        for s in ids:
            if kind(s) == "trial": res[s["id"]] = "Opus (trial)"
            elif kind(s) == "volume": res[s["id"]] = "Opus, Fable rescue"
        weekly[w] = dict(budget_h=round(budget_h, 1), fable_h=round(spent, 1), fable_pts=round(spent * f + used + scout, 1),
                         n=len(ids), first_h=round(sum((A1_LEFT_H if s["id"] == "A1" else s["planned_hours"][1] * factor) for s in cand), 1))
    return res, weekly

cases = {}
for name, w1, wk, factor in [("central", 4.5, 11.0, 1.0), ("a1pace", 4.5, 11.0, 2.0), ("lowm", 5.6, 13.4, 1.0)]:
    wo, ends = weeks_for(w1, wk, factor)
    cases[name] = {"weeks": wo, "ends": ends, "w1": w1, "wk": wk, "factor": factor}
    for f in (3.5, 7.0, 14.0):
        cases[name][f] = assign(wo, f, factor)

out = []
for s in steps:
    n, j, a, r, why = S[s["id"]]
    out.append(dict(id=s["id"], title=s["title"], mark=s["mark"], kind=kind(s), share=s["share"], hours=s["planned_hours"],
                    N=n, J=j, A=a, R=r, score=n + j + a + r, why=why,
                    week=cases["central"]["weeks"][s["id"]], week_a1=cases["a1pace"]["weeks"][s["id"]],
                    at7=cases["central"][7.0][0][s["id"]], at14=cases["central"][14.0][0][s["id"]], at35=cases["central"][3.5][0][s["id"]],
                    at7_lowm=cases["lowm"][7.0][0][s["id"]], at14_lowm=cases["lowm"][14.0][0][s["id"]]))
json.dump(dict(steps=out, weekly={k: {str(f): cases[k][f][1] for f in (3.5, 7.0, 14.0)} for k in cases}), open(os.path.join(HERE, "plan.json"), "w"), indent=1)

for s in out:
    print("%-4s %-38s %-22s %2d  %-20s %-20s W%d  W%d | lowm7 %-18s lowm14 %s" % (s["id"], s["title"][:38], s["mark"][:22], s["score"], s["at7"], s["at14"], s["week"] + 1, s["week_a1"] + 1, s["at7_lowm"], s["at14_lowm"]))
for k in cases:
    for f in (3.5, 7.0, 14.0):
        print(k, f, cases[k][f][1])
print("first steps", sum(1 for s in out if s["kind"] == "first"), "volume", sum(1 for s in out if s["kind"] == "volume"), "trial", sum(1 for s in out if s["kind"] == "trial"))
for k in ("at7", "at14", "at35", "at7_lowm", "at14_lowm"):
    print(k, "Fable steps:", sum(1 for s in out if s[k] == "Fable"))
for k in cases:
    c = cases[k]; by31 = c["w1"] + 3 * c["wk"]
    done = [s for s in steps if c["ends"][s["id"]] <= by31 + 1e-9]
    tot = c["ends"][steps[-1]["id"]]
    print(k, "by 31 Dec builder h", by31, "steps done", len(done), "last", done[-1]["id"], "shares", round(sum(s["share"] for s in done), 1),
          "| stage builder h left", round(tot, 1), "+ fix reserve", round(0.25 * tot, 1), "weeks after W1", round((tot * 1.25 - c["w1"]) / c["wk"], 1))
print("sum planned low/high", round(sum(s["hours"][0] for s in out), 1), round(sum(s["hours"][1] for s in out), 1))
first_h = sum(s["hours"][1] for s in out if s["kind"] == "first"); tot_h = sum(s["hours"][1] for s in out)
print("first-step share of planned hours (top):", round(first_h, 1), round(tot_h, 1), round(first_h / tot_h, 3))
