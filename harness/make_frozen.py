#!/usr/bin/env python3
"""Make, or check, the harness's frozen copies of what the monitors judge by (BUILD-METHOD 4.3, 4.12).

  python harness/make_frozen.py make      write harness/whitelist.json and harness/scans.json from the data
  python harness/make_frozen.py check     exit 1 if either file disagrees with the data it was made from

harness/whitelist.json: every door with the building it belongs to (map.json doors, plots, rooms.json rooms,
places.json places), every vehicle (vehicles.json), and every spawn point with who may appear there: the soft
edges, the bus stop and the ferry gangway serve the named people whose routine row says they arrive there
(routines.json) and the unnamed crowd; the crowd may also appear at the places crowd.json's spawn rule names
(road ends, side-street mouths, doors, the gangway, the dock gate), out of sight and at least its distance from
Frank. Canon's rule kept: the school is never entered (rooms.json never_entered), so its doors serve nobody.

harness/scans.json: the cheap scans' word patterns, copied from content-words.json (the slurs are read from
content/rules/slurs-v1.json, outside the builder's paths, as content-words.json says), with the marker words and
the gun kinds the scans use. The monitors never read data/ at run time (4.4: the builder may write data/), so a
weakened data file cannot weaken a scan; the check here says when the data moved and the copy needs a verifier.
"""
import hashlib, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
DATA = os.path.join(REPO, "production", "lane", "blueprint", "data")
OUT_WL = os.path.join(HERE, "whitelist.json")
OUT_SC = os.path.join(HERE, "scans.json")
SOURCES = ["map.json", "places.json", "rooms.json", "routines.json", "vehicles.json", "crowd.json", "content-words.json"]

# Fixed by the harness (sources named): how near a door or spawn point a pass must be.
DOOR_RADIUS_M = 2.5        # a person passes a door within this of its centre (pavement 2.0 m, map.json chosen_values)
VEHICLE_RADIUS_M = 3.5     # a person gets in or out within this of the vehicle's centre (a saloon is 4.4 m long)
EDGE_RADIUS_M = 8.0        # a soft edge is a road end; arriving or leaving within this of its point
STOP_RADIUS_M = 6.0        # the bus stop and the gangway
# The words a marker, meter or level would show (RULINGS, What the game is: no minimap, waypoint, marker, meter,
# stat or level; Q20). Matched whole-word, case-insensitive, on what is drawn on screen only.
MARKER_WORDS = ["waypoint", "minimap", "mini-map", "objective marker", "quest marker", "xp", "experience points",
                "level up", "levelled up", "skill points", "stamina bar", "health bar", "wanted level", "mission complete",
                "mission failed", "objective complete", "new objective"]
GUN_KINDS = ["gun", "pistol", "revolver", "rifle", "shotgun", "handgun", "firearm"]


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


def load(name):
    return json.load(open(os.path.join(DATA, name), encoding="utf-8"))


def make_whitelist():
    m, pl, rm, rt, vh, cr = (load(n) for n in SOURCES[:6])
    plots = {p["id"]: p for p in m["plots"]}
    never = {r.get("plot") for r in rm.get("never_entered", []) if r.get("plot")}
    buildings = {}
    for p in m["plots"]:
        if p.get("building"):
            buildings[p["id"]] = {"name": p.get("name", p["id"]), "place": p.get("place"), "rooms": [],
                                  "never_entered": p["id"] in never}
    spaces = {}  # any id a person's space may hold, mapped to the building (plot id) it is inside
    for r in rm["rooms"]:
        if r.get("plot") in buildings:
            buildings[r["plot"]]["rooms"].append(r["id"])
            spaces[r["id"]] = r["plot"]
    for pid in buildings:
        spaces[pid] = pid
    for p in pl["places"]:
        if p.get("plot") in buildings:
            spaces[p["id"]] = p["plot"]
    doors = []
    for d in m["doors"]:
        b = d["plot"]
        if b not in plots:
            continue
        doors.append({"id": d["id"], "x": d["x"], "y": d["y"], "building": b, "kind": d.get("kind"),
                      "serves": "nobody" if b in never else "anyone"})
        spaces[d["id"]] = b  # a routine names a home by its door id
    vehicles = []
    for c in vh["firm_fleet"].get("cars", []):
        vehicles.append({"id": c["id"], "kind": "firm car"})
    oc = vh.get("other_firm", {})
    for c in oc.get("cars", []) if isinstance(oc.get("cars"), list) else []:
        if isinstance(c, dict) and c.get("id"):
            vehicles.append({"id": c["id"], "kind": "other firm car"})
    for vid in vh.get("special_vehicles", {}):
        vehicles.append({"id": vid, "kind": "special"})
    # named arrivals by routine row (rules.from_off_the_hook)
    arrive = {}
    for r in rt["routines"]:
        for row in r["rows"]:
            if row["place"] in ("edge_north", "edge_west", "bus_stop_qs", "ferry_landing"):
                arrive.setdefault(row["place"], set()).add(r["person"])
    furniture = {s["id"]: s for s in m.get("street_furniture", [])}
    spawn = []
    for e in m["soft_edges"]:
        spawn.append({"id": e["id"], "x": e["x"], "y": e["y"], "r": EDGE_RADIUS_M, "kind": "soft edge",
                      "crowd": True, "named": sorted(arrive.get(e["id"], ()))})
    bs = furniture.get("bus_stop_qs")
    if bs:
        # a person whose row before is a 'by bus' row appears at the stop (routines.json rules.from_off_the_hook)
        spawn.append({"id": "bus_stop_qs", "x": bs["x"], "y": bs["y"], "r": STOP_RADIUS_M, "kind": "bus stop",
                      "crowd": True, "named": sorted(arrive.get("bus_stop_qs", ()) | arrive.get("edge_north", ()))})
    gw = next((d for d in m["doors"] if d["id"] == "d_landing_gangway"), None)
    if gw:
        spawn.append({"id": "ferry_gangway", "x": gw["x"], "y": gw["y"], "r": STOP_RADIUS_M, "kind": "ferry gangway",
                      "crowd": True, "named": sorted(arrive.get("ferry_landing", ()))})
    dock = next((d for d in m["doors"] if d["plot"] == "dock_gate" or d["id"].startswith("d_dock_gate")), None)
    if dock:
        spawn.append({"id": "dock_gate", "x": dock["x"], "y": dock["y"], "r": STOP_RADIUS_M, "kind": "dock gate",
                      "crowd": True, "named": []})
    mouths = [n for n in m["graph"]["nodes"] if n.get("kind") in ("junction", "end", "road_end")]
    for n in mouths:
        spawn.append({"id": n["id"], "x": n["x"], "y": n["y"], "r": DOOR_RADIUS_M * 2, "kind": "street mouth",
                      "crowd": True, "named": []})
    sr = cr["spawn_rule"]
    wl = {
        "file": "harness/whitelist.json",
        "made_by": "harness/make_frozen.py make; frozen with the harness (4.3, 4.12); only a verifier amends it, with an audit line",
        "made_from": {n: sha(os.path.join(DATA, n)) for n in SOURCES[:6]},
        "frame": "map.json's: metres, origin the ferry landing, x east, y north",
        "rules": {
            "door_radius_m": DOOR_RADIUS_M, "vehicle_radius_m": VEHICLE_RADIUS_M,
            "crowd_spawn_min_distance_m": sr["spawn_min_distance_m"]["value"],
            "crowd_spawn_out_of_sight": bool(sr.get("spawn_out_of_sight", True)),
            "crowd_doors": "a crowd figure may also appear at any door that serves anyone, out of sight (crowd.json spawn_where)",
            "src": "BUILD-METHOD 4.5 point 5; crowd.json spawn_rule; routines.json rules.from_off_the_hook",
        },
        "buildings": buildings,
        "spaces": dict(sorted(spaces.items())),
        "doors": doors,
        "vehicles": vehicles,
        "spawn_points": spawn,
    }
    return wl


def make_scans():
    cw = load("content-words.json")
    cats = []
    for c in cw["categories"]:
        pats = [{"id": p["id"], "pattern": p["pattern"], "cased": bool(p.get("cased"))} for p in c.get("patterns") or []]
        words = list(c.get("words") or [])
        if c["id"] in ("real_brand", "real_people"):
            continue  # need a reader (content-words.json clauses); not a cheap scan
        cats.append({"id": c["id"], "patterns": pats, "words": words,
                     "reference": c.get("reference") if c["id"] == "slurs" else None})
    return {
        "file": "harness/scans.json",
        "made_by": "harness/make_frozen.py make; frozen with the harness; never read from data/ at run time",
        "made_from": {"content-words.json": sha(os.path.join(DATA, "content-words.json"))},
        "slurs_file": "content/rules/slurs-v1.json",
        "categories": cats,
        "markers": MARKER_WORDS,
        "markers_src": "RULINGS.md, What the game is: no minimap, waypoint, marker, meter, stat or level; Q20",
        "gun_kinds": GUN_KINDS,
        "gun_src": "decisions 52 to 57: guns only in the range, by CS-36 to CS-46; never in the town",
        "frank_never_dies_src": "FINISH-1 section 5 (Frank dead or a game over is a break); blueprint 7.1",
    }


def dump(obj):
    return json.dumps(obj, indent=1, ensure_ascii=False, sort_keys=False) + "\n"


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "check"
    wl, sc = dump(make_whitelist()), dump(make_scans())
    if mode == "make":
        open(OUT_WL, "w", encoding="utf-8").write(wl)
        open(OUT_SC, "w", encoding="utf-8").write(sc)
        w = json.loads(wl)
        print("whitelist: %d doors, %d buildings, %d vehicles, %d spawn points; scans: %d categories"
              % (len(w["doors"]), len(w["buildings"]), len(w["vehicles"]), len(w["spawn_points"]), len(json.loads(sc)["categories"])))
        return 0
    bad = []
    for path, want in ((OUT_WL, wl), (OUT_SC, sc)):
        have = open(path, encoding="utf-8").read() if os.path.exists(path) else ""
        if have != want:
            bad.append(os.path.relpath(path, REPO))
    if bad:
        print("frozen copies disagree with the data: " + ", ".join(bad) + " (a verifier remakes them, with an audit line)")
        return 1
    print("frozen copies match the data")
    return 0


if __name__ == "__main__":
    sys.exit(main())
