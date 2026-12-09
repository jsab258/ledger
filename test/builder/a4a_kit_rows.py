#!/usr/bin/env python3
"""A4a: the building kit's measures as rows of data/tune.json (group kit), each with its src. Run again safely: a
row already there is left as it is, and no other row is rewritten. Numbers only in data files (STAGE-1-PROMPT heading 2)."""
import json, pathlib
P = pathlib.Path(__file__).resolve().parents[2] / 'data' / 'tune.json'
FIRST = "builder's first value (A4a)"
ROWS = [
 ('kit.parade.ground_m', 3.4, 'm', '5.3.1 prior research TERRACE-KIT-TABLE (parade 3.4 m and 2.8 m)', 'real'),
 ('kit.parade.upper_m', 2.8, 'm', '5.3.1 prior research TERRACE-KIT-TABLE (parade 3.4 m and 2.8 m)', 'real'),
 ('kit.terrace.storey_m', 2.925, 'm', '5.3.1 prior research TERRACE-KIT-TABLE (storey 2,925 mm)', 'real'),
 ('kit.window.width_m', 1.03, 'm', '5.3.1 prior research TERRACE-KIT-TABLE (windows 1.00 to 1.06 m wide)', 'real'),
 ('kit.window.height_m', 1.65, 'm', '5.3.1 prior research TERRACE-KIT-TABLE (windows 1.62 to 1.69 m high)', 'real'),
 ('kit.quay.cope_deep_m', 0.3, 'm', '4.2.1 prior research south-quay (granite cope 0.60 across, 0.30 deep)', 'real'),
 ('kit.quay.cope_proud_m', 0.05, 'm', '4.2.1 prior research south-quay (cope 50 mm proud; chosen there, no source)', 'none'),
 ('kit.quay_street.flat_m', 12, 'm', 'data/map.json roads quay_street built.climb_note (flat for the first 12 m, then 1 in 12 to the top)', 'real'),
 ('kit.yard.gate_m', 1.6, 'm', "data/rooms.json mickeys_yard gate_quay (w 1.6)", 'real'),
 ('kit.door.width_m', 0.9, 'm', "data/rooms.json inner doors (w 0.9); " + FIRST, 'none'),
 ('kit.door.height_m', 2.0, 'm', FIRST, 'none'),
 ('kit.roof.pitch_deg', 32, 'deg', FIRST, 'none'),
 ('kit.yard.wall_m', 2.0, 'm', FIRST, 'none'),
 ('kit.shelter.height_m', 2.6, 'm', FIRST + '; over the 2.4 m a storey A4a-O1 asks', 'none'),
 ('kit.rank.width_m', 2.5, 'm', FIRST + "; a car's bay, the width A4a-O1's outlines give the ranks", 'none'),
 ('kit.landing.gangway_m', 3.0, 'm', FIRST, 'none'),
 ('kit.hill.full_m', 31, 'm', FIRST + ": ways with no levels in map.json take Quay Street's climb in full within this of its centre line (the yards' lane lies 30 m off)", 'none'),
 ('kit.hill.zero_m', 60, 'm', FIRST + ': and none of it beyond this', 'none'),
 ('kit.zone.x0_m', -20, 'm', FIRST + ": the part of the map drawn so far (S01's places and their neighbours)", 'none'),
 ('kit.zone.x1_m', 175, 'm', FIRST + ": the part of the map drawn so far", 'none'),
 ('kit.zone.y0_m', -30, 'm', FIRST + ": the part of the map drawn so far", 'none'),
 ('kit.zone.y1_m', 82, 'm', FIRST + ": the part of the map drawn so far", 'none'),
 ('kit.old_town.offset_z_m', -3000, 'm', FIRST + ": where the prototype's town is kept, out of sight of the map's, until Frank's walk moves onto the map (B-069)", 'none'),
 ('kit.shopfront.riser_m', 0.55, 'm', FIRST + ': the stall riser under a shop window', 'none'),
 ('kit.shopfront.head_m', 2.5, 'm', FIRST + ': the head of a shop window, the fascia over it', 'none'),
 ('kit.shopfront.pier_m', 0.35, 'm', FIRST + ': the pier each side of a shopfront', 'none'),
 ('kit.streets', 'quay_street quay_road back_parade north_road', '', "A4a step block (Quay Street from the map; D19 and INV-22: the map fixed from S01) and 4.1.5 (a view along the street ends on a building or a turn: The Quay's north side, the head of Quay Street on Back Parade and the foot of North Road); the streets whose plots are drawn so far within kit.zone, a space between ids; the quay's apron plots (the landing, its shelter) come with them", 'real'),
 ('kit.interiors', 'qs_mickeys', '', "INV-24 (enterable rooms: 1, S01 Mickey's office); plots whose rooms are built, a space between ids", 'real'),
 ('kit.land.step_m', 1.5, 'm', FIRST + ": the mesh of the land between the ways, which runs through every way's levels (INV-23)", 'none'),
 ('kit.land.skirt_m', 0.7, 'm', FIRST + ": how far a way's edge and a garden wall run down into the land", 'none'),
]
text = P.read_text(encoding='utf8')
d = json.loads(text)
have = {n['key'] for n in d['numbers']}
rows = [{'key': key, 'value': value, 'unit': unit, 'group': 'kit', 'src': src, 'basis': basis, 'chosen': basis == 'none', 'status': 'working'} for key, value, unit, src, basis in ROWS if key not in have]
# the new rows are written in after the last one, as text, so no other row's bytes change
TAIL = '\n ]\n}'
body = text.rstrip('\n')
assert body.endswith(TAIL) and list(d)[-1] == 'numbers', 'data/tune.json no longer ends with its numbers'
if rows:
    add = ',\n'.join('\n'.join('  ' + line for line in json.dumps(r, indent=1, ensure_ascii=False).split('\n')) for r in rows)
    out = body[:-len(TAIL)] + ',\n' + add + TAIL + '\n'
    json.loads(out)
    P.write_text(out, encoding='utf8')
print('kit rows added:', len(rows))
