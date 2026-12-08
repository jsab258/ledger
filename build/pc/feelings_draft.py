"""Writes build/pc/FEELINGS-DRAFT.json and .md: one feeling per held line of Ron and Darren.

ACCT2-NIGHT-2 job D. The labels below were judged from the scene each line plays in
(its situation, conditions, delivery and the story records' "for" and "when" notes in
stage-1-build's production/lane/blueprint/data/lines), never from the words alone.
The script refuses to write if any id is missing from, or extra to, BRIEF.json's
Ron and Darren lines, or if a feeling is outside the closed set.

Run: python3 build/pc/feelings_draft.py --brief <BRIEF.json> --lines <data/lines dir>
"""
import argparse, collections, glob, json, os, sys

FEELINGS = [
    ("calm", "Level and unhurried, the everyday voice: a remark, a greeting, a report or plain advice, warm where the line is kind."),
    ("joke", "Light and cheeky, playing for a smile: a dry aside, a tease, patter or a sales pitch; the timing matters more than the volume."),
    ("upset", "Hurt or troubled, held in rather than shown off: regret, grief, wounded pride or a wince of pain; slower, lower energy."),
    ("threat", "Cold and steady, meant to land: a warning or pressure on someone, never shouted unless the line is marked raised; the menace is in the calm."),
    ("wary", "Low and guarded, keeping something back: careful words after trouble, a confidence, a scheme or a sound in the night; near a murmur when the line is marked hushed."),
    ("nervous", "Afraid and trying not to show it: quick, a little high, eager to please or to be left out of it."),
    ("stern", "Firm disapproval: a reproach or a line drawn, said straight to the face, with no menace and no shouting."),
    ("alarm", "Startled and sharp, the first second of a surprise: a bump, a crash or a shout to stop someone; louder and quicker than the rest."),
]

# id: feeling, or (feeling, why) where the words alone would mislead.
L = {}
def put(feeling, *ids, why=None):
    for i in ids:
        assert i not in L, i
        L[i] = (feeling, why)

# Ron's way-finding lines (voice.ron, the landmark cues on a drive)
for p in ["mickeys", "chapel", "caff", "cold_stores", "dock_gate", "ferry_landing", "basin_bridge", "burned_warehouse",
          "fish_dock", "boxing_club", "car_lot", "harbour_board", "snooker_hall", "school", "old_pub", "basin"]:
    put("calm", f"way.{p}.01")

D = "darren."
put("joke", *[f"{D}greet-nowak.{n:02d}" for n in range(1, 11)])
put("joke", *[f"{D}greet-frank.{n:02d}" for n in range(1, 10)])
put("alarm", D + "bumped.01", why="The \"Oi\" is a yelp at being knocked into, not a challenge: startled first, then fussing over the jacket.")
put("joke", D + "bumped.02", D + "bumped.03", D + "bumped.04", D + "bumped.05", D + "bumped.06", D + "bumped.08")
put("alarm", D + "bumped.07")
put("joke", D + "rain-starts.01", D + "rain-starts.03", D + "rain-starts.04", D + "rain-starts.05", D + "rain-starts.06",
    D + "rain-starts.07", D + "rain-starts.09")
put("calm", D + "rain-starts.02", D + "rain-starts.08")
put("joke", D + "in-rain.01", D + "in-rain.03", D + "in-rain.06", D + "in-rain.07", D + "in-rain.08", D + "in-rain.09")
put("joke", D + "in-rain.04", why="Comic self-pity in a shower of rain, not distress: his pager and he are wet, nothing worse.")
put("calm", D + "in-rain.02", D + "in-rain.05")
put("alarm", D + "crime-noise.01")
put("joke", D + "crime-noise.02", D + "crime-noise.05")
put("nervous", D + "crime-noise.03", why="Said just after a crime nearby is heard: he means it, and wants no part of it.")
put("nervous", D + "crime-noise.04", D + "crime-noise.08")
put("calm", D + "crime-noise.06")
put("wary", D + "crime-noise.07")
put("wary", D + "crime-shape.01", D + "crime-shape.03", D + "crime-shape.06", D + "crime-shape.07")
put("nervous", D + "crime-shape.02", D + "crime-shape.05")
put("joke", D + "crime-shape.04", D + "crime-shape.08")
put("joke", D + "crime-face.01", D + "crime-face.03", D + "crime-face.04")
put("threat", D + "crime-face.02", why="Shouted (delivery raised) at the culprit as they go: \"Nice face\" is a warning, not a compliment.")
put("nervous", D + "crime-face.05")
put("wary", D + "crime-face.06", D + "crime-face.07", D + "crime-face.08")
put("wary", *[f"{D}after-deed.{n:02d}" for n in range(1, 9)])
put("joke", *[f"{D}way.{n:02d}" for n in range(1, 8)])
put("calm", D + "way.08")
put("calm", D + "farewell.01", D + "farewell.03", D + "farewell.06")
put("joke", D + "farewell.02", D + "farewell.04", D + "farewell.05", D + "farewell.08")
put("wary", D + "farewell.07")

R = "ron."
put("calm", *[f"{R}greet-nowak.{n:02d}" for n in range(1, 11)])
put("calm", R + "greet-frank.01", R + "greet-frank.02", R + "greet-frank.03", R + "greet-frank.04", R + "greet-frank.07",
    R + "greet-frank.08", R + "greet-frank.09")
put("joke", R + "greet-frank.05", R + "greet-frank.06")
put("joke", R + "greet-frank.10", why="A fond tease of a man he likes (regard likes), not a complaint about him.")
put("calm", R + "bumped.01", R + "bumped.04", R + "bumped.06")
put("alarm", R + "bumped.02")
put("upset", R + "bumped.03", why="A wince: the knock has caught his back, so it is pain, not anger at the one who bumped him.")
put("joke", R + "bumped.05", R + "bumped.07", R + "bumped.08")
put("calm", *[f"{R}rain-starts.{n:02d}" for n in range(1, 10) if n != 2])
put("joke", R + "rain-starts.02")
put("calm", *[f"{R}in-rain.{n:02d}" for n in (1, 2, 4, 6, 7, 8, 9)])
put("joke", R + "in-rain.03", R + "in-rain.05")
put("wary", *[f"{R}crime-noise.{n:02d}" for n in range(1, 9)])
put("wary", *[f"{R}crime-shape.{n:02d}" for n in (1, 3, 4, 5, 6, 7, 8)])
put("alarm", R + "crime-shape.02")
put("threat", R + "crime-face.01", R + "crime-face.04")
put("alarm", R + "crime-face.03", why="Raised: a shout to stop the culprit in the moment, startled and sharp, not slow menace.")
put("wary", R + "crime-face.02", R + "crime-face.06", R + "crime-face.07", R + "crime-face.08")
put("calm", R + "crime-face.05")
put("wary", *[f"{R}after-deed.{n:02d}" for n in range(1, 9)])
put("calm", *[f"{R}farewell.{n:02d}" for n in range(1, 9)])

S = "s1."
put("upset", S + "l02.ron_kirby.01", why="Ron was late, and the old firm's man came to the office door because of it: he is owning a fault, not just naming the man.")
put("upset", S + "l02.ron_kirby.02")
put("wary", S + "l02.ron_kirby.03", why="Night, in the office: he hands Frank the choice that could end Mickey's arrangement, low and careful.")
put("upset", S + "l02.ron_kirby.04", why="What thirty years of carrying bought Mickey, who is dead: plain words over grief.")
put("calm", S + "l02.ron_kirby.05")
put("wary", S + "fail_forward.ron_kirby.01")
put("calm", S + "fail_forward.ron_kirby.03")
put("calm", S + "fail_forward.ron_kirby.04", why="After Frank lost the fight with Lee: Ron offers to stand with him next time, said gently to Frank, not as a threat.")
put("wary", S + "fail_forward.darren_milner.01")
put("joke", S + "name_said.darren_milner.01")
put("calm", S + "lead.ron_kirby.01", S + "lead.ron_kirby.04", S + "lead.ron_kirby.06", S + "lead.ron_kirby.07")
put("stern", S + "lead.ron_kirby.02")
put("wary", S + "lead.darren_milner.01", S + "lead.ron_kirby.03", S + "lead.darren_milner.03")
put("joke", S + "lead.darren_milner.02")
put("calm", S + "lead.ron_kirby.05", why="He offers to collect from Lee alone so Frank need not be there: matter-of-fact to Frank, the menace is for later.")
put("calm", S + "route.ron_kirby.01", S + "route.ron_kirby.03", S + "route.ron_kirby.04", S + "route.ron_kirby.09", S + "route.ron_kirby.10")
put("threat", S + "route.ron_kirby.05", S + "route.ron_kirby.06", S + "route.ron_kirby.07")
put("stern", S + "route.ron_kirby.08", why="To Lee, at his door: an appeal to his late father's standards, reproach rather than menace.")
put("joke", S + "route.darren_milner.01", S + "route.darren_milner.02", S + "route.darren_milner.03",
    S + "route.darren_milner.04", S + "route.darren_milner.05")
put("joke", S + "route.darren_milner.06", why="An act to keep the constable talking: bright and innocent on purpose, not nervous.")
put("joke", S + "key_fact.darren_milner.01")
put("calm", S + "key_fact.ron_kirby.01", S + "key_fact.ron_kirby.02")
put("nervous", S + "key_fact.darren_milner.02", why="The notebook is the debt list and he owes twenty-two pounds: the joke covers real worry.")
put("calm", S + "stf.carry.ron_kirby.01")
put("joke", S + "stf.carry.darren_milner.01", S + "stf.run.darren_milner.01", S + "stf.run.darren_milner.02",
    S + "stf.cab_landing.darren_milner.01")
put("stern", S + "stf.cab_landing.ron_kirby.01")
put("calm", S + "stf.stopped.ron_kirby.01")
put("wary", S + "stf.stopped.darren_milner.01", S + "stf.stopped.darren_milner.02")
put("upset", S + "stf.refusal.ron_kirby.01", why="He says what was done and keeps his opinion: hurt held down, not a reproach out loud.")
put("joke", S + "stf.refusal.darren_milner.01", S + "stf.refusal.darren_milner.02", S + "stf.drive.darren_milner.01")
put("joke", S + "stf.collar.ron_kirby.01", S + "stf.collar.darren_milner.01")
put("calm", S + "stf.fight_won.ron_kirby.01", S + "stf.fight_won.ron_kirby.02")
put("nervous", S + "stf.fight_won.darren_milner.01", why="His regard is afraid after seeing the fight: the flattery is fear, not warmth.")
put("joke", S + "stf.fight_lost.darren_milner.01")
put("calm", S + "stf.helped_up.ron_kirby.01")
put("joke", S + "stf.helped_up.darren_milner.01")
put("stern", S + "stf.blow_downed.ron_kirby.01")
put("stern", S + "stf.blow_downed.ron_kirby.02", why="Regard angry: he draws his own line and goes back to the door; a threat to nobody.")
put("nervous", S + "stf.blow_downed.darren_milner.01")
put("stern", S + "stf.search_downed.ron_kirby.01")
put("joke", S + "stf.search_downed.darren_milner.01")
put("stern", S + "stf.hard_look.ron_kirby.01")
put("upset", S + "stf.hard_look.darren_milner.01", why="He was the one given the hard look in front of the rank: wounded pride, half for show.")
put("stern", S + "stf.threat.ron_kirby.01")
put("nervous", S + "stf.threat.darren_milner.01", why="Regard afraid: asked as a joke, meant as a real question about his own safety.")
put("calm", S + "stf.terms.ron_kirby.01", S + "stf.terms.ron_kirby.02", S + "stf.mercy.ron_kirby.01")
put("joke", S + "stf.mercy.darren_milner.01")
put("upset", S + "stf.goods.ron_kirby.01", why="Ron has run car two's engine every morning since Mickey died: grief under the plain words.")
put("joke", S + "stf.goods.darren_milner.01")
put("stern", S + "stf.minding.ron_kirby.01")
put("joke", S + "stf.minding.darren_milner.01", S + "stf.free_fare.darren_milner.01")
put("stern", S + "stf.lie.ron_kirby.01")
put("joke", S + "stf.lie.darren_milner.01", S + "stf.lie.darren_milner.02")
put("stern", S + "stf.window.ron_kirby.01", S + "stf.door_forced.ron_kirby.01", S + "stf.theft.ron_kirby.01",
    S + "stf.robbery.ron_kirby.01", S + "stf.hit_run.ron_kirby.01")
put("wary", S + "stf.window.darren_milner.01", S + "stf.hit_run.darren_milner.01")
put("joke", S + "stf.theft.darren_milner.01")
put("nervous", S + "stf.robbery.darren_milner.01")
put("calm", S + "stf.hit_helped.ron_kirby.01")
put("calm", S + "stf.hit_helped.darren_milner.01", why="For once no joke: he means the praise.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--brief", required=True)
    ap.add_argument("--lines", required=True)
    ap.add_argument("--out", default=os.path.dirname(os.path.abspath(__file__)))
    a = ap.parse_args()
    brief = json.load(open(a.brief))
    items = [i for i in brief["items"] if i["speaker"] in ("ron_kirby", "darren_milner")]
    want = [i["id"] for i in items]
    recs = {}
    def walk(o):
        if isinstance(o, dict):
            if o.get("id") in L:
                recs[o["id"]] = o
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    for f in sorted(glob.glob(os.path.join(a.lines, "*.json"))):
        walk(json.load(open(f)))
    names = {f for f, _ in FEELINGS}
    errs = [f"missing label: {i}" for i in want if i not in L]
    errs += [f"label for a line not in the brief: {i}" for i in L if i not in set(want)]
    errs += [f"feeling outside the set: {i} {L[i][0]}" for i in L if L[i][0] not in names]
    errs += [f"no data/lines record: {i}" for i in want if i not in recs]
    errs += [f"words differ from data/lines: {i}" for i in items if i["id"] in recs and recs[i["id"]]["text"] != i["words"]]
    if len(FEELINGS) > 8:
        errs.append("more than eight feelings")
    if errs:
        sys.exit("refused:\n" + "\n".join(errs))
    entries = []
    for i in items:
        f, why = L[i["id"]]
        entries.append({"id": i["id"], "feeling": f, "why": why or ""})
    count = collections.Counter(e["feeling"] for e in entries)
    by = {s: collections.Counter(L[i["id"]][0] for i in items if i["speaker"] == s) for s in ("ron_kirby", "darren_milner")}
    out = {
        "version": 1,
        "made": "2026-12-08",
        "by": "ACCT2-NIGHT-2 job D (Claude Opus 5.5, his work Mac), a draft for the advisor",
        "from": "pc-inbox build/pc/BRIEF.json (" + brief.get("made", "") + "), scenes from stage-1-build production/lane/blueprint/data/lines",
        "feelings": [{"name": f, "for_the_director": d} for f, d in FEELINGS],
        "lines": entries,
        "count": dict(count),
    }
    json.dump(out, open(os.path.join(a.out, "FEELINGS-DRAFT.json"), "w"), indent=1, ensure_ascii=False)
    words = {i["id"]: i["words"] for i in items}
    spk = {i["id"]: i["speaker"] for i in items}
    md = ["# Feelings for Ron's and Darren's held lines (draft)", "",
          "ACCT2-NIGHT-2 job D, 8 December 2026, a draft for the advisor. One feeling per line of Ron's 153 and Darren's 134 in pc-inbox's build/pc/BRIEF.json, judged from the scene each line plays in (stage-1-build's data/lines: its situation, conditions, delivery and the story records' notes), never from the words alone. Written by build/pc/feelings_draft.py, which refuses to write if an id is missing or extra or a feeling is outside the set. \"Why\" is filled only where the words alone would mislead.", "",
          "## The feelings", ""]
    for f, d in FEELINGS:
        md.append(f"- {f}: {d}")
    md += ["", "## Count per feeling", "", "| Feeling | Ron | Darren | All |", "|---|---|---|---|"]
    for f, _ in FEELINGS:
        md.append(f"| {f} | {by['ron_kirby'][f]} | {by['darren_milner'][f]} | {count[f]} |")
    md.append(f"| all | {sum(by['ron_kirby'].values())} | {sum(by['darren_milner'].values())} | {sum(count.values())} |")
    md += ["", "## For the listening page", "",
           "RON-DARREN-VOICE-OPTIONS.md picked four sample lines a man, one a feeling. Seven of the eight keep their feeling here. Darren's upset sample, darren.in-rain.04 (\"My pager's wet. I'm wet. We're both useless.\"), is labelled joke: in its scene it is comic self-pity in the rain. Darren has one upset line in the set, s1.stf.hard_look.darren_milner.01 (\"The look, in front of the rank. I've a reputation, mate.\"), which would serve as his upset sample instead. Nervous, wary, stern and alarm have no sample yet; the four first feelings cover 201 of the 287 lines.",
           "", "Points for the advisor: Darren has no stern line and Ron no nervous line, which fits their parts; the set is closed at eight, so a line that sits between two feelings carries the nearer one and, where it matters, a why."]
    for s, name in (("ron_kirby", "Ron"), ("darren_milner", "Darren")):
        md += ["", f"## {name}", "", "| Id | Words | Feeling | Why |", "|---|---|---|---|"]
        for e in entries:
            if spk[e["id"]] == s:
                w = words[e["id"]].replace("|", "/")
                md.append(f"| {e['id']} | {w} | {e['feeling']} | {e['why']} |")
    open(os.path.join(a.out, "FEELINGS-DRAFT.md"), "w").write("\n".join(md) + "\n")
    print("written:", len(entries), dict(count))


if __name__ == "__main__":
    main()
