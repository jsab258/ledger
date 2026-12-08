#!/usr/bin/env python3
"""The radio fold: pc2/radio-writing's RADIO-DRAFT.json into BRIEF.json (BUILD-METHOD 4.13; ACCT2-NIGHT-4 job K).

  python3 build/pc/radio_fold.py fold RADIO-DRAFT.json [--brief build/pc/BRIEF.json] [--play build/pc/RADIO-PLAY.json]
  python3 build/pc/radio_fold.py check [--brief build/pc/BRIEF.json] [--play build/pc/RADIO-PLAY.json]

Under the advisor's decisions of 8 Dec 2026 16:45 (DECISIONS.md, lane-2026-11):
  - the station's voices (radio_presenter, radio_newsreader) are new, cast only on his yes (blueprint 5.6.1, Q8;
    BUILD-METHOD 4.13): each of their items carries "owed": "his casting" and the PC makes no file for it; the
    game plays silence for its length until a file arrives;
  - music items are Ogg Vorbis (point 4): their path ends .ogg and their brief names the format;
  - the national headline that named an MP called Frank (the game's lead is Frank) says "Birkenhead's MP" instead,
    and its length is worked again by pc_brief.py's rule;
  - "pub rock" is "blues-boogie rock" (point 5), checked.
Voice items keep BRIEF.json's shape (id, kind, speaker, words, length_s, path); music items carry "music" in place
of words. When each item plays is the game's, not the PC's: the draft's "play" map goes whole to RADIO-PLAY.json,
keyed by id. BRIEF.json becomes version 2; the 343 voice lines of version 1 are kept as they are.
check re-reads both files and exits 1 on any fault, printing each.
"""
import datetime as dt, json, math, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
STATION_VOICES = ("radio_presenter", "radio_newsreader")
OWED = "his casting"
OWED_WHY = ("The station's voices are new; the blueprint casts new voices only on his yes (5.6.1, Q8; BUILD-METHOD 4.13). "
            "Make no file for this item until the brief says he has cast it; the game plays silence for its length.")
HEADLINE_ID = "radio.news.nat.1990-10-17.cammell_laird"
HEADLINE_OLD = "The town's MP, Frank Field, told the Commons"
HEADLINE_NEW = "Birkenhead's MP told the Commons"
WORDS_PER_S = 2.5


def length_range(words):
    """pc_brief.py's rule, as radio_draft.py has it."""
    base = len(words.split()) / WORDS_PER_S
    lo = max(1.0, math.floor(base * 0.7 * 10) / 10)
    hi = max(math.ceil(base * 1.3 * 10) / 10, round(lo + 0.5, 1))
    return [lo, hi]


def fold(brief, draft):
    old_ids = {i["id"] for i in brief["items"]}
    added = []
    for it in draft["items"]:
        it = json.loads(json.dumps(it))
        if it["id"] in old_ids:
            raise SystemExit("refused: %s is already in BRIEF.json" % it["id"])
        if it["id"] == HEADLINE_ID:
            if HEADLINE_OLD not in it["words"]:
                raise SystemExit("refused: the headline's words are not the draft's as expected")
            it["words"] = it["words"].replace(HEADLINE_OLD, HEADLINE_NEW)
            it["length_s"] = length_range(it["words"])
        if it["kind"] == "voice" and it.get("speaker") in STATION_VOICES:
            it["owed"] = OWED
        added.append(it)
    notes = [n for n in brief["notes"] if not n.startswith("Not in this brief: the radio's links")]
    notes += [
        "Version 2 (8 Dec 2026, ACCT2-NIGHT-4 job K, the radio fold, for the advisor to move to pc-inbox): the 343 voice lines of version 1 unchanged, and the radio's %d items from pc2/radio-writing's RADIO-DRAFT.json (made %s by %s), folded by build/pc/radio_fold.py under the advisor's decisions of 8 Dec 16:45." % (len(added), draft.get("made"), draft.get("by")),
        "The station: %s, %s (decision 1). Its two voices, radio_presenter and radio_newsreader, are owed his casting: every item of theirs carries \"owed\": \"%s\". %s" % (draft["station"]["name"], draft["station"]["dial"], OWED, OWED_WHY),
        "Music: 11 period instrumentals and 2 jingle beds, each a music brief in place of words, as Ogg Vorbis, mono, about 48 kbit/s, under 500 KB (decision 4); its path ends .ogg. Voices stay WAV as README says.",
        "One national headline changed in the fold: %s now says \"%s\" in place of naming the MP, since the game's lead is Frank (the advisor's job K)." % (HEADLINE_ID, HEADLINE_NEW),
        "When each radio item plays is the game's, not the PC's: RADIO-PLAY.json beside this file, keyed by id.",
    ]
    out = dict(brief, version=2, made=dt.datetime.now().astimezone().isoformat(timespec="minutes"),
               by="ACCT2-NIGHT-4 job K (the radio fold, a draft for the advisor)", items=brief["items"] + added, notes=notes)
    return out, {"version": 1, "station": draft["station"], "made_from": "pc2/radio-writing build/pc/RADIO-DRAFT.json", "play": draft["play"]}


def check(brief, play):
    bad = []
    ids = [i["id"] for i in brief["items"]]
    if len(ids) != len(set(ids)):
        bad.append("ids repeat")
    for it in brief["items"]:
        p = it.get("path", "")
        if not p.startswith("media/pc/"):
            bad.append("%s: path outside media/pc/" % it["id"])
        if it["kind"] == "voice":
            if not p.endswith(".wav"):
                bad.append("%s: a voice not WAV" % it["id"])
            if it.get("speaker") in STATION_VOICES and it.get("owed") != OWED:
                bad.append("%s: a station voice not marked owed his casting" % it["id"])
            if it.get("speaker") not in STATION_VOICES and "owed" in it:
                bad.append("%s: a cast voice marked owed" % it["id"])
            if it.get("length_s") != length_range(it["words"]) and it["id"].startswith("radio."):
                bad.append("%s: length_s %s, the rule gives %s" % (it["id"], it.get("length_s"), length_range(it["words"])))
            if "Frank" in it["words"] and it["id"].startswith("radio."):
                bad.append("%s: a radio item names Frank" % it["id"])
        elif it["kind"] == "music":
            if not p.endswith(".ogg") or "Ogg Vorbis" not in it["music"].get("format", ""):
                bad.append("%s: music not Ogg Vorbis" % it["id"])
            if "pub rock" in json.dumps(it["music"]).lower():
                bad.append("%s: says pub rock" % it["id"])
        else:
            bad.append("%s: kind %s" % (it["id"], it["kind"]))
    radio = [i for i in brief["items"] if i["id"].startswith("radio.")]
    missing = sorted(set(play["play"]) - {i["id"] for i in radio})
    if missing:
        bad.append("RADIO-PLAY names items the brief lacks: %s" % ", ".join(missing[:5]))
    return bad, len(radio)


def main():
    a = sys.argv[1:]
    arg = lambda k, d: a[a.index(k) + 1] if k in a else d
    brief_path, play_path = arg("--brief", os.path.join(HERE, "BRIEF.json")), arg("--play", os.path.join(HERE, "RADIO-PLAY.json"))
    if a[:1] == ["fold"] and len(a) > 1:
        brief, play = fold(json.load(open(brief_path, encoding="utf-8")), json.load(open(a[1], encoding="utf-8")))
        for p, o in ((brief_path, brief), (play_path, play)):
            with open(p, "w", encoding="utf-8") as fh:
                fh.write(json.dumps(o, indent=1, ensure_ascii=False) + "\n")
        a = ["check"] + a[2:]
    if a[:1] == ["check"]:
        bad, n = check(json.load(open(brief_path, encoding="utf-8")), json.load(open(play_path, encoding="utf-8")))
        for b in bad:
            print("FAULT " + b)
        print("%s: %d radio items, %d faults" % ("CLEAN" if not bad else "FAULTS", n, len(bad)))
        return 1 if bad else 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
